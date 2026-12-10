// Array order preserves global lesson, exam and world IDs. Display order is in TRACKS.
export const COURSE_PARTS=['stocks-base','stocks-extension','etfs','crypto','stocks-expansion','stocks-expansion-accounting','stocks-expansion-research','etfs-expansion','crypto-expansion','stocks-curriculum-v2','etfs-curriculum-v2','crypto-curriculum-v2','technical-curriculum-v1','crypto-curriculum-v3'];
export const LEGACY_CASE_PARTS=['cases-stocks','cases-etfs-crypto','cases-stocks-expansion','cases-stocks-expansion-accounting','cases-stocks-expansion-research','cases-etfs-expansion','cases-crypto-expansion','cases-crypto-archive-2025'];
// Same order as CASE_WORLD_IDS: published cases first, the 2026 crypto cases last.
export const CASE_PARTS=[...LEGACY_CASE_PARTS.filter(name=>name!=='cases-crypto-archive-2025'),'cases-stocks-v2','cases-etfs-v2','cases-crypto-archive-2025','cases-technical-v1','cases-crypto-v3'];
export const PARTS_BY_TRACK={stocks:['stocks-curriculum-v2'],etfs:['etfs-curriculum-v2'],crypto:['crypto-curriculum-v3'],technical:['technical-curriculum-v1']};
