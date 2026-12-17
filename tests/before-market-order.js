// Restore only the three navigation entries for pre-reorder snapshot comparisons.
export function beforeMarketOrder(catalog){
 const old={...catalog};
 for(const id of [45,47,48]){
  const key='skip-world-'+id;
  old[key]={...catalog[key],previousWorldId:id===45?-1:id-1,cost:id===45?0:200};
 }
 return old;
}
export const oldFile=(path,bytes)=>path==='src/content/game-catalog.json'?Buffer.from(JSON.stringify(beforeMarketOrder(JSON.parse(bytes)),null,2)+'\n'):bytes;
