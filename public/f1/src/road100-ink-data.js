// What the artwork of the redrawn 100% castings shares (road100-fine-*-data.js): distances from the nose, and flames.
// S turns a distance from the car's nose into the artwork's own measure from the middle of the wheelbase.
export const at=(front,wb)=>d=>d-front-wb/2;
// A path whose points are [distance, height, ...] laid out with S.
export const along=(S,pts)=>pts.map(p=>p.map((v,i)=>i%2?v:S(v)));

// Flames in one sheet that runs back from the nose and breaks into tongues. S: distance to the artwork's z; from: where the sheet begins,
// lo and hi: its foot and top there; root: [distance, ...] of the round bays between the tongues; rows: [middle of the tongue's root,
// half its height there, where it ends, how high it ends], from the lowest to the highest. paint: a colour or [[share, colour], ...] from nose to tip.
export function flames(a,S,{from,lo,hi,root,rows,paint,edge,w=.012,cx=.5}){
 const p=[[S(from),lo]],n=rows.length,bay=j=>root[Math.min(j,root.length-1)];
 rows.forEach(([y,h,tip,end],j)=>{
  const back=j?bay(j-1):from,l=tip-bay(j),sw=(end-y);
  if(j)p.push([S(back-.035),(rows[j-1][0]+rows[j-1][1]+y-h)/2-.004,S(back-.01),y-h,S(back+.10),y-h]);else p.push([S(bay(0)),lo]);
  // (it swells once more behind the bay, then draws out in a double curve)
  p.push([S(bay(j)+l*.22),y-h*1.0,S(bay(j)+l*.30),y-h*.45,S(bay(j)+l*.42),y-h*.62+sw*.10]);
  p.push([S(bay(j)+l*.56),y-h*.80+sw*.30,S(bay(j)+l*.70),y-h*.05+sw*.55,S(bay(j)+l*.80),y+h*.02+sw*.86]);
  p.push([S(bay(j)+l*.88),y+h*.10+sw,S(bay(j)+l*.94),end-h*.10,S(tip),end]);
  p.push([S(bay(j)+l*.88),end+h*.42,S(bay(j)+l*.74),y+h*1.00+sw*.84,S(bay(j)+l*.58),y+h*.58+sw*.45]);
  p.push([S(bay(j)+l*.44),y+h*.26+sw*.15,S(bay(j)+l*.26),y+h*1.10,S(bay(j)+.06),y+h]);
 });
 const last=rows[n-1];p.push([S(bay(n-1)),last[0]+last[1],S(bay(n-1)-.10),hi,S(bay(n-1)-.22),hi]);p.push([S(from),hi]);
 let ink=paint;
 if(Array.isArray(paint)){const far=Math.max(...rows.map(r=>r[2]));ink=a.c.createLinearGradient(a.X(S(from)),0,a.X(S(far)),0);for(const [t,c] of paint)ink.addColorStop(t,c);}
 a.fill(ink,...p);if(edge)a.line(edge,w,...p.slice(1,-1));
}
// (the same on the bonnet, both halves from the middle outwards)
export const lid=(a,S,o)=>a.top(()=>a.sides(s=>flames({...a,fill:(c,...q)=>a.fill(c,...q.map(p=>p.map((v,i)=>i%2?v*s:v))),line:(c,w,...q)=>a.line(c,w,...q.map(p=>p.map((v,i)=>i%2?v*s:v)))},S,o)));
