import {mkdir,writeFile} from 'node:fs/promises';
import {fileURLToPath} from 'node:url';

// Original short bell phrases, synthesized locally. No recordings or downloads.
const rate=44100;
const phrases={
  correct:{duration:.28,notes:[[0,587.33,.15],[.066,880,.205]]},
  wrong:{duration:.24,volume:.68,notes:[[0,392,.12],[.08,293.66,.15]]},
  reward:{duration:.32,notes:[[0,659.25,.18],[.105,987.77,.2]]},
  chest:{duration:.84,notes:[[0,293.66,.14],[.08,440,.17],[.17,587.33,.23],[.26,739.99,.25],[.35,880,.29],[.46,1174.66,.36],[.46,587.33,.3]]},
  badge:{duration:.76,notes:[[0,440,.19],[.11,587.33,.23],[.21,739.99,.2],[.36,880,.38],[.36,1108.73,.34],[.36,587.33,.32]]},
  lesson:{duration:.49,notes:[[0,523.25,.17],[.09,659.25,.18],[.19,783.99,.29],[.19,523.25,.24]]},
  exam:{duration:.8,notes:[[0,392,.17],[.11,523.25,.19],[.22,659.25,.22],[.36,783.99,.23],[.47,1046.5,.32],[.47,523.25,.29]]},
  level:{duration:.94,notes:[[0,392,.2],[.085,493.88,.18],[.17,587.33,.23],[.31,783.99,.18],[.46,987.77,.16],[.57,1174.66,.36],[.57,783.99,.31],[.57,587.33,.33]]},
};
const directory=fileURLToPath(new URL('../public/sounds/',import.meta.url));await mkdir(directory,{recursive:true});
for(const [kind,{duration,notes,volume=1}] of Object.entries(phrases)){
  const count=Math.ceil(rate*duration),pcm=Buffer.alloc(count*2),wav=Buffer.alloc(44+pcm.length);
  for(let i=0;i<count;i++){
    const t=i/rate;let value=0;
    for(const [start,freq,length] of notes){
      const age=t-start;if(age<0||age>length)continue;
      const attack=Math.min(1,age/.006),release=Math.min(1,(length-age)/.035);
      const envelope=attack*release*Math.exp(-age*8);
      const phase=2*Math.PI*freq*age;
      const bell=Math.sin(phase*2.01)*.26+Math.sin(phase*3.97)*.12;
      const body=Math.sin(phase)+.17*Math.sin(phase*.5);
      value+=.23*volume*envelope*(body+bell*Math.exp(-age*18));
    }
    pcm.writeInt16LE(Math.round(Math.max(-1,Math.min(1,value))*32767),i*2);
  }
  wav.write('RIFF');wav.writeUInt32LE(36+pcm.length,4);wav.write('WAVEfmt ',8);wav.writeUInt32LE(16,16);wav.writeUInt16LE(1,20);wav.writeUInt16LE(1,22);wav.writeUInt32LE(rate,24);wav.writeUInt32LE(rate*2,28);wav.writeUInt16LE(2,32);wav.writeUInt16LE(16,34);wav.write('data',36);wav.writeUInt32LE(pcm.length,40);pcm.copy(wav,44);
  await writeFile(directory+'/'+kind+'.wav',wav);
  console.log(`${kind}: ${Math.round(duration*1000)} ms, ${wav.length} bytes`);
}
