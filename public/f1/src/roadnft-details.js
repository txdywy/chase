// Small parts shared by the physical NFT castings. All stations use the same
// longitudinal coordinate as the shell, measured from the front of the car.
export function castingTools(kit,ctx){
 const {grid,range,black,steel,CHROME,METAL,LENS,grille}=kit;
 const {g,dz,bonnet,hi,close,hero,far,paint,PAINT}=ctx;
 const deck=(x,d,l)=>bonnet(d,x,l);
 // Sculpted solids, including thin fins that are visible from both sides.
 // Sections are [station, width, bottom, top, optional lateral centre].
 const solid=(x,sections,c=paint,m=PAINT,e=3.6)=>{
  g.loft(sections.map(([z,w,bot,top,cx=x])=>({z:dz(z),x:cx,w,bot,top,e})),
   {seg:hero?16:close?10:hi?6:4,sub:hero?3:close?2:1,c,m});
 };
 // Projected reflector rings and lenses. Follow the panel under each sample
 // so a pod on a steep wing never floats in front of the bumper.
 const lens=(face,u,v,r,c,m=LENS,{aspect=1,l=.014,ring=steel,rim=CHROME}={})=>{
  const n=hero?26:close?16:hi?9:6;
  const surface=(rows,color,mat)=>grid(g,range(n,t=>{
   const a=2*Math.PI*t;
   return rows.map(([k,h])=>face(u+k*r*Math.cos(a),v+aspect*k*r*Math.sin(a),l+h*r));
  }),color,mat,face===ctx.prow||face===ctx.side);
  if(hi)surface([[1.18,-.12],[1.11,.075],[.96,.14],[.8,.06]],ring,rim);
  surface(hi?[[.94,.055],[.72,.17],[.4,.223],[.001,.24]]:[[1,0],[.001,.18]],c,m);
 };
 // Join a grille floor, dark inner return and the painted outer roll.
 // The same perimeter interpolation is used for all three bands.
 const recess=(face,sections,{lip=paint,mat=PAINT,base=black,back=grille,r=.025,n=18,l=.009,depth=.026}={})=>{
  const at=ctx.blob(face,sections,base,back,l,{n,across:5,r0:r,r1:r});
  if(!hi)return;
  const a=sections[0][0],b=sections.at(-1)[0],mid=(a+b)*.5,[lo,up]=at(mid),center=(lo+up)*.5;
  const s=range(hero?n:close?12:6,t=>mid-(b-a)*.5*Math.cos(Math.PI*t));
  const edge=s.map(u=>[u,at(u)[1]]).concat(s.reverse().slice(1).map(u=>[u,at(u)[0]]));
  const rows=edge.map(([u,v])=>{
   const p=(q,h)=>face(u+q*(u-mid)/(b-mid),v+q*(v-center)/(up-center),h);
   return [p(-.003,l-.002),p(.005,l+.75*depth),p(.014,l+depth),p(.028,-.005)];
  });
  grid(g,rows.map(row=>row.slice(0,2)),black,grille);
  grid(g,rows.map(row=>row.slice(1)),lip,mat,true);
 };
 // Rim highlights are tied to each axle so the rings steer with the hub.
 const bead=(rear,color=steel,material=METAL,width=.014)=>{
  if(far)return;
  const {G,spec}=ctx,x=(rear?G.trackR:G.trackF)/2,y=rear?G.rR:G.rF,z=rear?G.zr:G.zf;
  const h=(rear?G.wR:G.wF)*.5,r=(rear?spec.tyres.rimR:spec.tyres.rimF)*.0127;
  g.lathe([x,y,z],[[r+.007,h],[r+.003,h+.006],[r-width,h+.006],[r-width-.004,h-.008]],
   {segs:hero?48:close?32:hi?18:12,c:color,m:material,e:[x,y,z,rear?1:2]});
 };
 return {deck,solid,lens,recess,bead};
}
