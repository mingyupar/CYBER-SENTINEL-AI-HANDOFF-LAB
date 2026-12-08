// Pure synthetic state; never reads/writes live storage.
export async function verifyBytes(bytes,expected){const hash=await globalThis.crypto.subtle.digest('SHA-256',bytes);return [...new Uint8Array(hash)].map(x=>x.toString(16).padStart(2,'0')).join('')===expected;}
export const initial=()=>({status:'empty',error_code:'none',last:null,rows:[]});
export function replay(state,input){
  // A stopping point: B implements failure transitions and recovery validation.
  if(input.error)return state;
  if(!Number.isFinite(input.value)||!/^\d{4}-\d{2}-\d{2}$/.test(input.date))throw new Error('Invalid synthetic input');
  const row={id:`synthetic|${input.date}`,date:input.date,value:input.value};
  return {...state,status:'fresh',error_code:'none',last:row,rows:[...state.rows.filter(r=>r.id!==row.id),row].sort((a,b)=>a.date.localeCompare(b.date))};
}
export const delta=s=>s.rows.length<2?null:s.rows.at(-1).value-s.rows.at(-2).value;
