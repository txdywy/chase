// The Skyline of the 100% castings: the hand-drawn body of the 1989 car (road26b.js) in the racing kit of this
// tool, with wider wings, a blade on two tall posts, and a black lower half on the street-racer pair.
// From photographs of the 85735 and B2260 castings (both sides, front, rear). No scans or third-party meshes.
import {clubTools} from './roadclub.js?v=5';
import {SHAPES26B,WHEELS26B,features26b} from './road26b.js?v=3';
import {alike,recoat,sift,tidy} from './road100-fine.js?v=1';
const unit=t=>Math.min(1,Math.max(0,t)),smooth=t=>unit(t)**2*(3-2*unit(t)),base=SHAPES26B.r32;

export const r32Shape={...base,
 // (a row right above the line where the black apron ends)
 nose:[...base.nose.slice(0,4),[.402,.014],[.416,.010],...base.nose.slice(5)],tail:[...base.tail.slice(0,3),[.402,.002],[.416,.002],...base.tail.slice(4)],
 trimming:['#1b1c1e','#1b1c1e',true],
 sideWidth(d,y,s){
  // (the racing wings: a wider lip over each wheel, running out into the sill between them)
  let o=0;s.axles.forEach(([a,r],k)=>{const q=Math.hypot((d-a)/1.10,Math.max(0,y-r));o=Math.max(o,(k?.046:.040)*smooth((r+.235-q)/.16)*smooth((s.top+.02-y)/.20));});
  const [f,b]=s.axles,sill=d>f[0]&&d<b[0]?.040*smooth((.345-y)/.030):0;
  return base.sideWidth(d,y,s)+Math.max(o,sill);
 }};
export const r32Wheel={...WHEELS26B.r32,count:5,width:.0270,lip:.034,dish:.034,taper:[.95,.88,.92,1.25],tone:'#dadbd9',cap:'#c9cac8',bright:true};

export function r32Feature(kit,{street=false,pane,seats=false}={}){
 const {C,LIGHT,CHROME,GLASS,seal,grille,range,grid,lin,tint,steel}=kit,{shop,letters,spin,turned}=clubTools(kit),donor=features26b(kit).r32;
 const satin=C(.42,.1,.35),gloss=C(.16,.05,.89),ink=[.010,.011,.013],deep=[.004,.005,.007],carbon=C(.36,.10,.55);
 return ctx=>{
  const {g,S,hero,close,hi,far,paint,PAINT,twin,blob,line,side,stern,rear,bonnet,dz}=ctx,{box}=shop(ctx),start=g.i.length,first=g.n;
  donor({...ctx,plate(){}}); // (no number plates here)
  // Left out: the hoop of a wing, its feet and lamp, the pipe, the band and lamps across the tail.
  sift(ctx,start,(p,c)=>p.every(([x,y,d])=>d>3.80&&y>.86)&&(p.some(([x,y,d])=>y>bonnet(d,x)[1]+.014)||p.every(([x,y,d])=>x<.42&&d>4.24))
   ||p.every(([x,y,d])=>d>4.2&&y>.84&&x<.5)&&(c[3]===LIGHT[0]||alike(c.slice(0,3),deep))
   ||p.every(([x,y,d])=>x<.60&&d>4.30&&y<.56&&y>.255)||p.every(([x,y,d])=>x>.40&&x<.58&&y<.28&&d>4.18)
   ||p.every(([x,y,d])=>d>4.36&&x<.82&&y>.578&&y<.80));
  // ---- four small round lamps, sunk in the panel, with a slip of a lamp in each pair ----
  twin(()=>{
   for(const [x,ax] of [[.665,.20],[.420,.07]]){const z=rear(x,.682,0)[2],at=turned([x,.682,z],[ax,.02,1]),n=close?(hero?30:18):hi?12:6;
    if(far){spin(g,at,[[.062,.010],[.0005,.014]],n,[.62,.016,.014],LIGHT);continue;}
    spin(g,at,[[.078,.001],[.074,.010],[.064,.004]],n,tint(paint,.55),PAINT);spin(g,at,[[.064,.004],[.050,.014],[.0005,.020]],n,[.62,.030,.014],LIGHT);}
   if(hi)blob(rear,[[.528,.650,.712],[.560,.650,.712]],tint(paint,.40),PAINT,.004,{n:5,across:3,r0:.010,r1:.010});
   // a square tow eye at each corner of the rear bumper, over a deep apron
   if(!far)blob(stern,[[.560,.236,.312],[.700,.240,.312]],deep,grille,.008,{n:8,across:3,r0:.014,r1:.014,rim:[.012,street?ink:paint,street?gloss:PAINT,.020]});
  });
  if(hi)line(rear,[[-.52,.402],[-.40,.402],[-.36,.432],[.36,.432],[.40,.402],[.52,.402]],.007,street?ink:tint(paint,.5),street?gloss:PAINT,.008);
  // ---- the wing: a thick blade between end plates, on two posts from the boot lid ----
  const c=street?paint:ink,m=street?PAINT:carbon,Y=1.262,D=4.330;
  g.wing({x0:-.800,x1:.800,z:dz(D-.085),y:Y,chord:.330,aoa:.10,th:.052,camber:.026,te:.014,steps:hi?8:3,c,m});
  twin(()=>{
   grid(g,[[-.200,-.070,.052],[-.130,-.105,.058],[.060,-.105,.056],[.190,-.045,.062],[.200,.0,.060]].map(([v,a,b])=>[a,b].map(y=>[.815,Y+y,dz(D+v)])),c,m);
   grid(g,[[-.200,-.070,.052],[-.130,-.105,.058],[.060,-.105,.056],[.190,-.045,.062],[.200,.0,.060]].map(([v,a,b])=>[a,b].map(y=>[.795,Y+y,dz(D+v)])),c,m,true);
   if(!far)grid(g,[[-.200,-.070],[-.130,-.105],[.060,-.105],[.190,-.045],[.200,0],[.200,.060],[.190,.062],[.060,.056],[-.130,.058],[-.200,.052],[-.200,-.070]].map(([v,y])=>[.795,.815].map(x=>[x,Y+y,dz(D+v)])),c,m);
   const y0=bonnet(4.20,.400)[1]-.02;
   // (each post: a slab leaning back, wider at the foot)
   const st=[[y0,4.190,.085],[y0+.05,4.215,.066],[Y-.06,4.300,.056],[Y-.012,4.325,.084]];
   for(const s of [-1,1])grid(g,st.map(([y,d,l])=>[-l,l].map(q=>[.400+s*.017,y,dz(d+q)])),c,m,s<0);
   for(const s of [-1,1])grid(g,st.map(([y,d,l])=>[-.017,.017].map(q=>[.400+q,y,dz(d+s*l)])),c,m,s>0);
  });
  if(hi&&!street)letters(g,(x,y,l)=>{const v=.055+y;return [x,Y+.030+l-.05*v,dz(D-.055)-y];},'SKYLINE',0,0,1.05,.110,[.80,.81,.82],satin,{pen:.15,lift:.006});
  // ---- doors: the step of the race sill, with fixings along it ----
  if(hi)twin(()=>{line(side,[[1.255,.352],[2.980,.352]],.0050,street?ink:tint(paint,.35),street?gloss:PAINT,.004);if(close)for(let j=0;j<7;j++)blob(side,[[1.36+j*.25,.300,.312],[1.375+j*.25,.300,.312]],street?[.03,.031,.034]:tint(paint,.4),satin,.004,{n:3,across:2,r0:.004,r1:.004});});
  // Tinted panes, and seats plated like the wheels.
  const shade=lin(pane),V=g.v;for(let k=0;k<V.length;k+=17){
   if(V[k+9]===GLASS[0]){for(let j=0;j<3;j++)V[k+6+j]=shade[j];V[k+11]=.86;}
   if(seats&&Math.abs(V[k+16]-3.1)<.001){for(let j=0;j<3;j++)V[k+6+j]=steel[j];for(let j=0;j<4;j++)V[k+9+j]=CHROME[j];}
  }
  if(street){
   // The apron, the tail and everything in them below the bumper line are black, and so are the lamps.
   recoat(ctx,0,([x,y,d],q,w)=>y<.409&&(d<.12||d>4.30)&&w[0]===PAINT[0]&&alike(q,paint),ink,gloss);
   // (the flank before that corner keeps the artwork, on a dark ground, so that no paint shows where the two meet)
   recoat(ctx,0,([x,y,d],q,w)=>y<.409&&d>3.70&&w[0]===PAINT[0]&&alike(q,paint),ink,PAINT);
   recoat(ctx,first,([x,y,d],q)=>y<.42&&(d<.60||d>4.1)&&(alike(q,paint)||alike(q,tint(paint,.45))),ink,gloss);
   recoat(ctx,first,([x,y,d])=>d<.75&&y>.565&&y<.690&&x>.28,[.016,.017,.020],gloss);
  }
  tidy(ctx,first);
 };
}
