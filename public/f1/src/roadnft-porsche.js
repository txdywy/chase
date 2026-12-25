// Common tooling for the three NFT Porsches. All offsets are relative to the
// current shell, so the shut lines, brightwork and ducts follow its curvature.
export function porscheParts({grid,range,grille,black,steel,METAL,CHROME},ctx){
 const {g,hero,close,hi,far,paint,PAINT,blob,dz}=ctx;
 // A dark throat with a return up to the rolled edge of the casting. Sample
 // both edges from the same spline as the grille, including the round corners.
 const duct=(face,profile,{lip=.026,lift=.009,r=.034,n=22,c=paint,m=PAINT}={})=>{
  const at=blob(face,profile,black,grille,lift,{n,across:5,r0:r,r1:r});
  if(!hi)return;
  const a=profile[0][0],b=profile.at(-1)[0],u=(a+b)/2;
  const h=at(u),v=(h[0]+h[1])/2;
  const perimeter=range(hero?n:close?13:7,t=>u-(b-a)*.5*Math.cos(t*Math.PI));
  const rim=perimeter.map(x=>[x,at(x)[1]]).concat(perimeter.reverse().slice(1).map(x=>[x,at(x)[0]]));
  const rows=rim.map(([x,y])=>{
   const p=(w,l)=>face(x+(x-u)*w/(b-u),y+(y-v)*w/(h[1]-v),lift+l);
   return [p(-.004,-.002),p(.008,lip*.83),p(.017,lip),p(.035,-lift-.006)];
  });
  grid(g,rows.map(r=>r.slice(0,2)),black,grille);
  grid(g,rows.map(r=>r.slice(1)),c,m,true);
 };
 // [station, width, bottom, top] sections of a solid fin, pylon or mirror.
 const form=(x,rows,c=paint,m=PAINT,e=4)=>{
  g.loft(rows.map(([d,w,bot,top])=>({x,z:dz(d),w,bot,top,e})),
   {seg:hero?16:close?10:hi?8:4,sub:hero?3:close?2:1,c,m});
 };
 const mirror=(x,y,d,stem)=>{
  if(!hi)return;
  g.tube([stem,[x-.048,y-.027,dz(d)]],.021,.020,{sides:close?9:5,c:paint,m:PAINT,up:[0,1,0]});
  form(x,[[d-.082,.040,y-.016,y+.014],[d-.036,.139,y-.043,y+.042],[d+.036,.164,y-.041,y+.050],[d+.058,.149,y-.039,y+.040]],paint,PAINT,2.35);
  if(close)form(x,[[d+.058,.143,y-.035,y+.038],[d+.062,.126,y-.028,y+.030]],steel,CHROME,2.35);
 };
 // White lip and turned centre on both gold mesh wheels. Keep the same wheel
 // transforms as the tyres for steering, rolling and the motion-blur pass.
 const racingRim=(rear,white,mat)=>{
  if(far)return;
  const {G,spec}=ctx,x=(rear?G.trackR:G.trackF)/2,y=rear?G.rR:G.rF,z=rear?G.zr:G.zf;
  const h=(rear?G.wR:G.wF)/2,r=(rear?spec.tyres.rimR:spec.tyres.rimF)*.0127;
  const ring=(profile,c,m)=>g.lathe([x,y,z],profile,{segs:hero?52:close?36:hi?18:12,c,m,e:[x,y,z,rear?1:2]});
  ring([[r+.006,h],[r+.002,h+.006],[r-.017,h+.006],[r-.024,h-.008]],white,mat);
  if(close)ring([[.044,h-.047],[.036,h-.018],[.030,h-.013],[.001,h-.013]],steel,METAL);
 };
 return {duct,form,mirror,racingRim};
}
