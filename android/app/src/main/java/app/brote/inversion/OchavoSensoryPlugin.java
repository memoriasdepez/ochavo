package app.brote.inversion;

import android.app.NotificationManager;
import android.content.BroadcastReceiver;
import android.content.Context;
import android.content.Intent;
import android.content.IntentFilter;
import android.content.res.AssetFileDescriptor;
import android.media.AudioAttributes;
import android.media.AudioManager;
import android.media.SoundPool;
import android.os.Build;
import android.os.SystemClock;
import android.view.HapticFeedbackConstants;
import android.view.View;
import com.getcapacitor.JSObject;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.CapacitorPlugin;
import java.io.IOException;
import java.util.Arrays;
import java.util.HashMap;
import java.util.HashSet;
import java.util.Map;
import java.util.Set;

/** Brief local effects. No recording, audio routing changes, or extra permissions. */
@CapacitorPlugin(name = "OchavoSensory")
public class OchavoSensoryPlugin extends Plugin {
    private static final Set<String> KINDS = new HashSet<>(Arrays.asList(
        "correct", "wrong", "reward", "chest", "badge", "lesson", "exam", "level"
    ));
    private static final long MAX_LOAD_DELAY_MS = 250;
    private SoundPool soundPool;
    private final Map<String, Integer> sounds = new HashMap<>();
    private final Set<Integer> ready = new HashSet<>();
    private int playingStream;
    private int pendingSample;
    private long pendingUntil;
    private boolean foreground = true;
    private boolean receiverRegistered;
    private final BroadcastReceiver quietReceiver = new BroadcastReceiver() {
        @Override public void onReceive(Context context, Intent intent) {
            if (!"allowed".equals(quietReason())) stopSound();
        }
    };

    @Override public void load() {
        try {
            loadSounds();
        } catch (RuntimeException unavailable) {
            // Even a device without a working audio engine can still give haptic feedback.
            if (soundPool != null) soundPool.release();
            soundPool = null;
            sounds.clear();
        }
        IntentFilter filter = new IntentFilter(AudioManager.RINGER_MODE_CHANGED_ACTION);
        filter.addAction(NotificationManager.ACTION_INTERRUPTION_FILTER_CHANGED);
        if (Build.VERSION.SDK_INT >= 33) {
            getContext().registerReceiver(quietReceiver, filter, Context.RECEIVER_NOT_EXPORTED);
        } else {
            getContext().registerReceiver(quietReceiver, filter);
        }
        receiverRegistered = true;
    }

    private void loadSounds() {
        AudioAttributes attributes = new AudioAttributes.Builder()
            .setUsage(AudioAttributes.USAGE_ASSISTANCE_SONIFICATION)
            .setContentType(AudioAttributes.CONTENT_TYPE_SONIFICATION).build();
        soundPool = new SoundPool.Builder().setMaxStreams(1).setAudioAttributes(attributes).build();
        soundPool.setOnLoadCompleteListener((pool, soundId, status) ->
            getActivity().runOnUiThread(() -> onSampleLoaded(pool, soundId, status))
        );
        for (String kind : KINDS) {
            try (AssetFileDescriptor asset = getContext().getAssets().openFd("public/sounds/" + kind + ".wav")) {
                int sample = soundPool.load(asset, 1);
                if (sample != 0) sounds.put(kind, sample);
            } catch (IOException ignored) {
                // Only this sound is unavailable. The corresponding haptic still works.
            }
        }
    }

    private void onSampleLoaded(SoundPool pool, int soundId, int status) {
        if (pool != soundPool) return;
        if (status == 0) ready.add(soundId);
        else sounds.values().remove(soundId);
        if (soundId != pendingSample) return;
        pendingSample = 0;
        if (status == 0 && SystemClock.elapsedRealtime() <= pendingUntil && "allowed".equals(quietReason())) {
            playSound(soundId);
        }
    }

    /** Recheck immediately before every sound and haptic; never infer from preferences. */
    private String quietReason() {
        if (!foreground || getActivity().isFinishing()) return "background";
        AudioManager audio = (AudioManager) getContext().getSystemService(Context.AUDIO_SERVICE);
        if (audio == null) return "audio_state_unknown";
        NotificationManager notifications = (NotificationManager) getContext().getSystemService(Context.NOTIFICATION_SERVICE);
        if (notifications == null) return "audio_state_unknown";
        if (notifications.getCurrentInterruptionFilter() != NotificationManager.INTERRUPTION_FILTER_ALL) return "do_not_disturb";
        int ringer = audio.getRingerMode();
        if (ringer == AudioManager.RINGER_MODE_VIBRATE) return "vibrate_only";
        if (ringer != AudioManager.RINGER_MODE_NORMAL) return "silent";
        if (audio.getStreamVolume(AudioManager.STREAM_SYSTEM) <= 0 || audio.isStreamMute(AudioManager.STREAM_SYSTEM)) return "volume_zero";
        return "allowed";
    }

    private void resolve(PluginCall call, boolean played, boolean hapticPlayed, String reason) {
        JSObject result = new JSObject();
        result.put("played", played);
        result.put("hapticPlayed", hapticPlayed);
        result.put("reason", reason);
        call.resolve(result);
    }

    @PluginMethod public void play(PluginCall call) {
        getActivity().runOnUiThread(() -> {
            stopSound();
            if (!Boolean.TRUE.equals(call.getBoolean("enabled", false))) {
                resolve(call, false, false, "disabled");
                return;
            }
            String kind = call.getString("kind", "");
            if (!KINDS.contains(kind)) { resolve(call, false, false, "invalid_kind"); return; }
            String quiet = quietReason();
            boolean hapticAllowed = "allowed".equals(quiet) || "vibrate_only".equals(quiet) || "volume_zero".equals(quiet);
            boolean haptic = hapticAllowed && Boolean.TRUE.equals(call.getBoolean("haptics", true)) && pulse(kind);
            if (!"allowed".equals(quiet)) { resolve(call, false, haptic, quiet); return; }
            if (!Boolean.TRUE.equals(call.getBoolean("sound", true))) {
                resolve(call, false, haptic, "sound_disabled");
                return;
            }
            Integer soundId = sounds.get(kind);
            if (soundId == null) { resolve(call, false, haptic, "audio_unavailable"); return; }
            if (!ready.contains(soundId)) {
                // The first tap can beat asynchronous decoding. Only the newest sound may play.
                pendingSample = soundId;
                pendingUntil = SystemClock.elapsedRealtime() + MAX_LOAD_DELAY_MS;
                resolve(call, false, haptic, "audio_loading");
                return;
            }
            playSound(soundId);
            resolve(call, playingStream != 0, haptic, playingStream != 0 ? "played" : "audio_unavailable");
        });
    }

    private boolean pulse(String kind) {
        View view = getBridge().getWebView();
        if (view == null) return false;
        // Use the system's touch feedback and honor both view and global preferences.
        int effect = HapticFeedbackConstants.VIRTUAL_KEY;
        if ("reward".equals(kind)) {
            effect = HapticFeedbackConstants.CLOCK_TICK;
        } else if ("chest".equals(kind) || "level".equals(kind)) {
            effect = HapticFeedbackConstants.LONG_PRESS;
        } else if (Build.VERSION.SDK_INT >= 30) {
            effect = "wrong".equals(kind) ? HapticFeedbackConstants.REJECT : HapticFeedbackConstants.CONFIRM;
        }
        return view.performHapticFeedback(effect);
    }

    private void playSound(int soundId) {
        playingStream = soundPool.play(soundId, 1f, 1f, 1, 0, 1f);
    }

    private void stopSound() {
        pendingSample = 0;
        if (soundPool != null && playingStream != 0) soundPool.stop(playingStream);
        playingStream = 0;
    }

    @PluginMethod public void stop(PluginCall call) {
        getActivity().runOnUiThread(() -> { stopSound(); call.resolve(); });
    }

    @Override protected void handleOnPause() {
        foreground = false;
        getActivity().runOnUiThread(this::stopSound);
    }

    @Override protected void handleOnResume() { foreground = true; }

    @Override protected void handleOnDestroy() {
        getActivity().runOnUiThread(() -> {
            foreground = false;
            stopSound();
            if (receiverRegistered) {
                getContext().unregisterReceiver(quietReceiver);
                receiverRegistered = false;
            }
            if (soundPool != null) { soundPool.release(); soundPool = null; }
            ready.clear();
            sounds.clear();
        });
    }
}
