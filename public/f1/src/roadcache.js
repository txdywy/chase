// Small least-recently-used cache for GPU assets. A race can have at most eight
// road cars; retain them all but release resources when browsing a large garage.
export function boundedCache(limit,dispose=()=>{}){
 if(!Number.isInteger(limit)||limit<1)throw new TypeError('invalid cache capacity');
 const items=new Map();return {
  get size(){return items.size;},
  get(key){const v=items.get(key);if(v!==undefined){items.delete(key);items.set(key,v);}return v;},
  set(key,value){if(items.has(key)){const old=items.get(key);items.delete(key);if(old!==value)dispose(old);}
   items.set(key,value);while(items.size>limit){const first=items.keys().next().value,old=items.get(first);items.delete(first);dispose(old);}return value;},
  has:key=>items.has(key),
 };
}
