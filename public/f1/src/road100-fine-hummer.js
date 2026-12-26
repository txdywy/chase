// The Hummer H1 wagon of the 100% castings, drawn as a box: upright cab walls with real window openings, a hood with
// folded wings that tips forward, riveted seams, a tubular guard and lugged tyres.
// From photographs of the 26796 and 56577 castings (both sides, front, rear, underside). No scans or third-party meshes.
import {tidy} from './road100-fine.js?v=1';
import {clubTools} from './roadclub.js?v=5';
import {parts26} from './road26f.js?v=3';
const unit=t=>Math.min(1,Math.max(0,t)),smooth=t=>unit(t)**2*(3-2*unit(t)),mix=(a,b,t)=>a+(b-a)*t;
const lerp=(p,x)=>{let k=1;while(k<p.length-1&&p[k][0]<x)k++;const [a,u]=p[k-1],[b,v]=p[k];return mix(u,v,unit((x-a)/(b-a)));};
const L=4.600,A=.618,WB=3.300,R=.505,BELT=1.262,EAVE=1.880,COWL=1.360;
// The fold in the hood runs from the lamps out to the corners of the cab: flat inside it, falling away outside.
const FOLD=d=>mix(.500,.905,unit((d-.05)/1.22));
const HEM=[[0,.720],[A-.52,.700],[A-.46,.700],[A+.46,.700],[A+.55,.660],[1.330,.478],[3.180,.478],[3.400,.640],[4.430,.690],[L,.700]];

export const hummerShape={
 front:A,length:L,fairing:.03,crisp:.006,clearance:.07,ownDoors:true,eye:.24,thin:true,
 shoulder:[.030,.028],sill:.478,flare:[0,.5,.6],well:.60,sweep:[.020,.012],
 arches:[[R,.000,0,1],[R,.000,0,1]],
 body:[[0,1.010,.985,.955],[.05,1.045,1.000,.985],[.20,1.085,1.020,1.000],[.618,1.153,1.068,1.004],[1.00,1.222,1.130,1.004],[1.30,1.272,1.200,1.004],[1.40,1.262,1.262,1.004],[2.5,1.262,1.262,1.004],[4.50,1.262,1.262,1.004],[L,1.262,1.262,.996]],
 nose:[[.70,.040],[.76,.010],[.84,0],[.96,.004],[1.00,.014]],tail:[[.70,.030],[.80,.006],[1.00,0],[1.24,.004]],
 bonnet(d,x,{yc,yh}){if(d>1.38)return yh;const k=FOLD(d),e=Math.max(0,x-k);return Math.max(yh-.004,yc-e*.42-.004*(x/.5)**2);},
 sideWidth:(d,y,{w})=>w-.012*smooth((.62-y)/.14)+.010*smooth((A+R+.10-d)/.10)*smooth((y-.70)/.10)*smooth((1.02-y)/.05),
 cuts:[[0,.06,.14,.26,.40,.55,.70,.82,.92,1],[0,.10,.28,.50,.74,.90,1]],columns:20,
 hem:(d,open)=>Math.max(open,lerp(HEM,d)),floor:d=>d<1.2||d>3.3?.66:.47,
 lid:{start:1.455,end:4.550,half:d=>d<1.36?FOLD(d):.930,c:'#141416',m:[.60,.02,.10]},
 cabin:{a:COWL+.030,b:1.520,c:4.51,d:4.59,base:.930,roof:.86,door:2.38,quarter:4.5,solo:true,open:{foot:[COWL+.045,.900],top:[1.530,.835,1.830],bow:.004,bare:true,plain:true}},
 seat:2.18,
};
export const hummerWheel=(tone,plated)=>({count:8,lip:.012,twist:0,dish:.030,ribs:[.90],tone,cap:tone,unpolished:!plated,enamel:!plated,polished:plated,bright:plated});

export function hummerFeature(kit,{snorkel='#17181a',plated=false}={}){
 const {C,GLASS,LIGHT,LENS,CHROME,METAL,RUBBER,steel,seal,range,tint,grid,lin,glass,tyre}=kit;
 const {shop,stud}=clubTools(kit),{turning}=parts26(kit);
 const satin=C(.42,.1,.35),mat=C(.45,.07,.25),ink=[.010,.011,.013],coal=[.022,.023,.026],amber=[.90,.20,.012],hide=C(.60,.02,.08);
 return ctx=>{
  const {g,G,S,hero,close,hi,far,paint,PAINT,bonnet,side,dz,line,twin,prow,stern,trim}=ctx,first=g.n,{rod,box,drum}=shop(ctx),P=[paint,PAINT],shut=tint(paint,.30),soft=tint(paint,.62);
  // Lay a grid so that it faces along `way`.
  const lay=(rows,c,m,way)=>{const [a,b,d]=[rows[0][0],rows[1][0],rows[0][1]],u=b.map((v,i)=>v-a[i]),w=d.map((v,i)=>v-a[i]);
   const n=[u[1]*w[2]-u[2]*w[1],u[2]*w[0]-u[0]*w[2],u[0]*w[1]-u[1]*w[0]];grid(g,rows,c,m,n[0]*way[0]+n[1]*way[1]+n[2]*way[2]>0);};
  const wall=y=>mix(1.002,.905,unit((y-BELT)/(EAVE-BELT)));
  const flank=(d,y,l=0)=>[wall(y)+l,y,dz(d+.150*unit((y-BELT)/(EAVE-BELT))*unit((1.75-d)/.35))];
  const brow=(x,y,l=0)=>[x*wall(y),y,dz(COWL+.150*(y-BELT)/(EAVE-BELT)-l)];
  const back=(x,y,l=0)=>[x*wall(y),y,dz(L-.004-.030*unit((y-BELT)/(EAVE-BELT))+l)];
  // A panel [u0, u1, v0, v1] with one rounded opening in it, the return of its edge and the pane behind.
  const pierced=(at,way,[u0,u1,v0,v1],hole)=>{
   if(!hole){lay(range(close?6:hi?3:1,t=>range(close?3:1,s=>at(mix(u0,u1,t),mix(v0,v1,s)))),...P,way);return;}
   const [a,b,c,d,r=.045,lean=0]=hole,k=hero?4:close?3:hi?2:1,cx=(a+b)/2,cy=(c+d)/2,ring=[],skew=v=>lean*(v-c)/(d-c);
   for(const [x,y,q,m] of [[b-r,d-r,0,[b,cy]],[a+r,d-r,1,[cx,d]],[a+r,c+r,2,[a,cy]],[b-r,c+r,3,[cx,c]]]){ring.push(m);for(let j=0;j<=k;j++){const w=(q+j/k)*Math.PI/2;ring.push([x+r*Math.cos(w),y+r*Math.sin(w)]);}}
   // (each point of the opening looks outwards to the edge of the panel; the panel's own corners go in between)
   const out=([x,y])=>{const p=x-cx,q=y-cy,s=Math.min(p>0?(u1-cx)/p:p<0?(u0-cx)/p:9,q>0?(v1-cy)/q:q<0?(v0-cy)/q:9);return [cx+p*s,cy+q*s];};
   const inn=[],ext=[];ring.push(ring[0]);
   ring.forEach((p,i)=>{const e=out(p),o=i&&ext.at(-1);if(o&&Math.abs(o[0]-e[0])>1e-6&&Math.abs(o[1]-e[1])>1e-6){const onU=Math.abs(o[0]-u0)<1e-6||Math.abs(o[0]-u1)<1e-6;ext.push(onU?[o[0],e[1]]:[e[0],o[1]]);inn.push(ring[i-1].map((v,j)=>(v+p[j])/2));}ext.push(e);inn.push(p);});
   const at2=([x,y],l)=>at(x+skew(y),y,l);
   lay(inn.map((p,i)=>[at(ext[i][0],ext[i][1]),at2(p,0)]),...P,way);
   if(hi)grid(g,inn.map(p=>[at2(p,0),at2(p,-.026)]),soft,PAINT);
   if(close)g.tube(inn.map(p=>at2(p,.001)),.0065,.0065,{sides:4,c:paint,m:PAINT,up:way});
   lay([a-.004,b+.004].map(x=>[c-.004,d+.004].map(y=>at2([x,y],-.024))),glass,GLASS,way);
  };
  twin(()=>{
   // ---- the cab: two doors a side, a solid pillar, two small panes behind ----
   const X=[1,0,0],T=EAVE,B=BELT-.006;
   pierced(flank,X,[COWL,2.385,B,T],[1.560,2.250,1.375,1.745]);
   pierced(flank,X,[2.385,3.270,B,T],[2.520,3.110,1.375,1.745]);
   pierced(flank,X,[3.270,3.530,B,T]);
   pierced(flank,X,[3.530,4.030,B,T],[3.600,3.985,1.440,1.745,.040,.030]);
   pierced(flank,X,[4.030,L-.004,B,T],[4.075,4.405,1.440,1.745,.040]);
   // the screen's surround with a post down the middle
   grid(g,range(close?4:2,t=>[0,.034].map(x=>brow(x,mix(B,T,t),.006))),...P,true);
   pierced(brow,[0,0,-1],[.032,1,B,T],[.060,.905,1.372,1.790,.050]);
   // the back: half of a pair of doors with a pane each, a slim light beside them
   pierced(back,[0,0,1],[0,.600,B,T],[.150,.500,1.370,1.690,.045]);
   pierced(back,[0,0,1],[.600,1,B,T],[.790,.915,1.330,1.750,.040]);
   // ---- the roof: flat, rolled over at the eaves, a lip over the screen ----
   const W0=.905,sec=hi?[[W0+.006,EAVE-.030],[W0+.012,EAVE],[W0-.002,EAVE+.036],[W0-.040,EAVE+.064],[W0-.105,EAVE+.079],[.55,EAVE+.086],[0,EAVE+.090]]:[[W0+.006,EAVE-.030],[W0,EAVE+.045],[W0-.070,EAVE+.078],[0,EAVE+.090]];
   const ds=[[COWL+.100,.020],[COWL+.108,.004],[COWL+.150,0],...(hi?[[2.6,0],[3.7,0]]:[]),[L-.110,0],[L-.060,.014],[L-.034,.050],[L-.026,.100]];
   lay(ds.map(([d,k])=>sec.map(([x,y])=>[x,Math.max(EAVE-.030,y-k),dz(d)])),...P,[0,1,0]);
   lay([[COWL+.100,EAVE+.068],[COWL+.104,EAVE-.030]].map(([d,y])=>[0,.5,1].map(t=>[t*(W0+.006),y,dz(d)])),...P,[0,0,-1]);
   // ---- front: seven upright slots between round lamps, a marker on each wing, the bumper beam ----
   const bar=(f,a,b,lo,up,c,m,l)=>lay(range(hi?3:1,t=>[f(mix(a,b,t),lo,l),f(mix(a,b,t),up,l)]),c,m,f===prow?[0,0,-1]:[0,0,1]);
   bar(prow,0,.440,.775,.945,...P,.006);
   if(hi)for(let j=0;j<4;j++){const x=j*.118;bar(prow,Math.max(0,x-.030),x+.030,.796,.926,ink,seal,.010);}
   {const p=prow(.590,.865,0);shop(ctx).lamp([p[0],p[1],p[2]-G.z0],[0,.02,-1],.082,{c:[.72,.74,.76],m:LENS,ring:soft,ringM:PAINT,out:.016,bucket:.02});}
   g.box(.835,1.018,dz(.018),.150,.044,.070,amber,LENS);
   box(0,.640,.035,.90,.120,.100,...P);if(hi)for(const x of [.500]){box(x,.640,.020,.045,.16,.10,...P);}
   // ---- the guard: a bent tube frame ahead of it all, two uprights a side ----
   const N=close?10:hi?7:4,bent=(p,r)=>g.tube(p.map(([x,y,d])=>[x,y,dz(d)]),r,r,{sides:N,c:ink,m:satin,up:[0,0,1]}),D=-.160;
   bent([[0,1.022,D],[.400,1.022,D],[.480,1.046,D],[.950,1.046,D+.004],[1.020,1.030,D+.010],[1.045,.985,D+.014],[1.045,.640,D+.014],[1.024,.590,D+.010],[.960,.570,D+.004],[0,.570,D]],.034);
   for(const x of far?[.50]:[.420,.610])bent([[x,.580,D],[x,1.030,D]],.026);
   if(!far)for(const y of [.700,.940])rod([[.610,y,D],[.610,y,.060]],.018,ink,satin,5);
   // the seam under the doors
  g.tube([1.470,2.375,3.245].map(d=>side(d,.640,.004)),hi?.0055:.008,hi?.0055:.008,{sides:4,c:shut,m:mat,up:X});
  // the beam at the back with its hitch
  box(0,.735,L+.012,1.560,.100,.060,...P);box(0,.735,L+.050,.130,.110,.040,soft,PAINT);
  // ---- lamps at the back ----
   for(const [y,r,c] of [[.985,.046,[.62,.016,.022]],[.845,.030,[.60,.60,.58]]])drum([.905,y,L+.004],'z',[[r*1.25,-.02],[r*1.22,.010],[r,.012]],...P,close?16:8),drum([.905,y,L+.004],'z',[[r,.010],[r*.6,.018],[.0005,.020]],c,LIGHT,close?16:8);
   if(far)return;
   // ---- hood: the slotted panel, the fold, catches ----
   for(let j=0;j<(close?9:5);j++){const d=.345+j*(close?.050:.095);line(bonnet,[[d,0],[d,.245]],close?.011:.018,tint(paint,plated?.10:.45),mat,.006,true);}
   if(hi)line(bonnet,[[.300,0],[.300,.275],[.800,.275],[.800,0]],.0050,shut,mat,.004,true);
   if(hi)line(bonnet,range(close?9:4,t=>{const d=mix(.05,1.29,t);return [d,FOLD(d)];}),.0050,soft,mat,.003,true);
   if(hi)line(bonnet,[[.330,.330],[.420,.350]],.010,soft,mat,.010,true);
   if(hi)line(bonnet,[[1.330,0],[1.330,.940]],.0065,ink,seal,.004);
   if(hi)line(side,[[1.335,1.215],[1.300,1.060],[1.130,.860],[1.118,.800]],.0065,ink,seal,.004);
   // ---- flanks: the pressed panels of the doors, hinges, handles, rivets along the frames ----
   if(hi)for(const [a,b] of [[1.470,2.375],[2.395,3.245]]){
    line(side,[[a,1.255],[a,.640]],.0055,shut,seal,.004);line(side,[[b,.640],[b,1.255]],.0055,shut,seal,.004);
    line(flank,[[a+(a<2?.02:0),1.262],[a+(a<2?.05:.03),1.840],[b-.02,1.840],[b,1.262]],.0050,shut,seal,.003);
   }
   if(close)for(const [a,b] of [[1.550,2.290],[2.470,3.150]])line(side,[[a,1.130],[a,.860],[a+.120,.735],[b-.120,.735],[b,.860],[b,1.130],[b-.090,1.185],[a+.090,1.185],[a,1.130]],.0060,soft,PAINT,.006,true);
   const tab=(d,y,l,h,o=.016,c=P)=>{const p=side(d,y,0);g.box(p[0]+o/2,y,p[2],o,h,l,...c);};
   if(hi)for(const [d,q] of [[1.500,1],[2.425,1]])for(const y of [.780,1.110])tab(d,y,.130,.052,.020);
   if(hi)for(const d of [2.260,3.130]){tab(d,1.130,.090,.055,.012,[soft,PAINT]);tab(d+.010,1.140,.050,.020,.022,[ink,satin]);}
   if(hi)for(const [d,y] of [[3.420,1.150],[4.480,1.150]])drum([side(d,y)[0],y,d],'x',[[.045,-.004],[.045,.012],[.034,.016],[.0005,.010]],...P,close?16:8);
   if(hi)line(side,[[3.300,1.215],[L-.02,1.215]],.0050,soft,PAINT,.004,true);
   if(hi)line(side,[[3.320,1.120],[3.420,.980],[4.340,.980],[4.440,.870]],.0060,soft,PAINT,.006,true);
   if(close){const rivet=(at,u,v)=>stud(g,at,u,v,.0085,...P,5),sd=(d,y,l)=>side(d,y,l+.001);
    for(let j=0;j<9;j++)rivet(sd,1.420,.560+j*.075);for(let j=0;j<7;j++)rivet(sd,3.295,.560+j*.095);
    for(let j=0;j<8;j++)rivet(sd,1.180+j*.028,.740-j*.026+.045);
    for(let j=0;j<22;j++)rivet((d,y,l)=>flank(d,y,l),1.620+j*.138,1.858);
    for(let j=0;j<8;j++)rivet((x,y,l)=>brow(x,y,l),.10+j*.115,1.832);
    for(let j=0;j<8;j++)rivet((x,y,l)=>back(x,y,l),.05+j*.115,1.838);
    for(let j=0;j<9;j++)for(const x of [.560,.640])rivet((u,y,l)=>back(u,y,l),x,1.300+j*.058);}
   // ---- tail: door edges, hinges like beads, catches, the beam below with its hook ----
   if(hi){const t=(x,y,l)=>back(x,y,l);line(t,[[0,1.262],[0,1.780]],.0050,shut,seal,.004);line(t,[[0,1.780],[.590,1.780],[.596,1.262]],.0050,shut,seal,.004);
    line(stern,[[0,1.250],[0,.930]],.0050,shut,seal,.004);line(stern,[[0,.930],[.560,.930],[.590,1.000],[.590,1.250]],.0050,shut,seal,.004);
    for(let j=0;j<(close?9:5);j++){const y=.990+j*(close?.088:.16),p=y<BELT-.02?stern(.600,y,.010):back(.606,y,.010);g.box(p[0],p[1],p[2],.034,close?.052:.08,.022,...P);}
    for(const x of [.120]){const p=stern(x,1.080,.010);g.box(p[0],p[1],p[2],.110,.090,.016,...P);g.box(p[0],p[1],p[2]+.010,.040,.040,.012,soft,PAINT);}
    line(stern,[[.700,1.240],[.700,1.120],[.800,1.060],[.800,.920],[.660,.800],[.640,.720]],.0055,soft,PAINT,.005,true);
    line(stern,[[0,.850],[.62,.850]],.012,...P,.010,true);}
   box(.860,.735,L+.010,.200,.120,.050,...P);if(hi)rod([[.440,.735,L+.040],[.440,.690,L+.062],[.500,.690,L+.062],[.500,.735,L+.040]],.010,ink,satin,5);
   // wipers, and seats behind the glass
   if(hi)rod([[.330,1.400,COWL+.018],[.560,1.610,COWL+.070]],.007,ink,satin,4);
   for(const d of [2.180,3.080]){const x=.480,c=lin('#4a463b'),q=tint(c,.8);
    g.loft([[d-.02,.44,1.24,1.60],[d+.03,.48,1.24,1.66],[d+.12,.46,1.24,1.64]].map(([v,w,bot,top])=>({z:dz(v),x,w,bot,top,e:3.4})),{seg:hi?12:7,sub:1,c,m:hide});
    if(hi)g.loft([[d+.02,.20,1.66,1.77],[d+.09,.22,1.65,1.78]].map(([v,w,bot,top])=>({z:dz(v),x,w,bot,top,e:3})),{seg:8,sub:1,c:q,m:hide});}
  });
  if(!far){
   // three amber markers over the screen, the air intake on the right-hand corner of the hood
   for(const x of [-.150,0,.150])g.box(x,EAVE+.020,dz(COWL+.094),.070,.030,.030,amber,LENS);
   const c=lin(snorkel),m=plated?CHROME:satin;box(.900,1.215,1.270,.150,.10,.150,ink,satin);
   drum([.900,1.250,1.270],'y',[[.052,-.06],[.052,.060],[.064,.066],[.064,.100],[.050,.108],[.0005,.108]],c,m,close?16:8);
   box(0,1.290,1.660,1.70,.10,.22,ink,satin);
   if(hi){const s=g.n,x=-.480,y=1.360,d=1.880;g.tube(range(close?24:10,t=>[x+.150*Math.cos(t*2*Math.PI),y+.150*Math.sin(t*2*Math.PI),dz(d+.05*Math.sin(t*2*Math.PI))]),.012,.012,{sides:4,c:ink,m:satin,up:[0,0,1]});rod([[x,1.29,1.72],[x,y,d]],.016,ink,satin,5);box(x,y,d,.27,.030,.016,ink,satin);
    for(let j=s;j<g.n;j++){const k=j*17;g.v[k+13]=x;g.v[k+14]=y;g.v[k+15]=dz(d);g.v[k+16]=3;}}
  }
  // ---- underneath: two long boxes, axles with their portals, the driveline ----
  if(!far){box(0,.500,2.24,1.500,.100,1.70,coal,satin);for(const [d,r] of [[A,G.rF],[A+WB,G.rR]]){rod([[-.74,r,d],[.74,r,d]],.046,coal,satin,close?10:6);drum([0,r+.02,d],'z',[[.0005,-.17],[.105,-.14],[.120,0],[.090,.10],[.0005,.14]],plated?steel:coal,plated?METAL:satin,close?16:8);}rod([[0,.46,A+.1],[0,.46,A+WB-.1]],.036,plated?steel:coal,plated?METAL:satin,6);}
  // ---- tyres: staggered lugs round the tread; discs with two rings of bolts ----
  if(hi)for(const k of [0,1])twin(()=>turning(ctx,k,1,()=>{
   const h=(k?G.wR:G.wF)/2,X=(k?G.trackR:G.trackF)/2,r=k?G.rR:G.rF,z=k?G.zr:G.zf,n=hero?40:close?22:0;
   const lug=(a,v,w,l,o,skip=-1)=>{const p=(u,q,e)=>{const t=a+u/r;return [X+q,r+e*Math.cos(t),z+e*Math.sin(t)];},q=[[-l,v-w],[l,v-w],[l,v+w],[-l,v+w]],T=q.map(([u,x])=>p(u*.8,x*.98,r+o)),B=q.map(([u,x])=>p(u,x,r-.022));
    grid(g,[[T[0],T[1]],[T[3],T[2]]],tyre,RUBBER);for(let j=0;j<4;j++)if(j!==skip){const i=(j+1)%4;grid(g,[[B[j],T[j]],[B[i],T[i]]],tyre,RUBBER);}};
   for(let j=0;j<n;j++){const a=j*2*Math.PI/n;lug(a,h-.052,.046,.019,.006,0);lug(a+Math.PI/n,-h+.052,.046,.019,.006,2);if(hero){lug(a+Math.PI/n*.6,.034,.030,.016,.005);lug(a-Math.PI/n*.4,-.034,.030,.016,.005);}}
   if(close){const c=ctx.spec.wheel?lin(ctx.spec.wheel):paint,m=plated?CHROME:C(.40,.05,.40),at=(u,v,l)=>[X+h-.020+l,r+u,z+v];
    for(let j=0;j<8;j++){const a=j*Math.PI/4;stud(g,at,.082*Math.cos(a),.082*Math.sin(a),.015,c,m,6);stud(g,at,.160*Math.cos(a+.39),.160*Math.sin(a+.39),.013,c,m,6);}
    g.lathe([X+h-.022,r,z],[[.050,-.01],[.048,.016],[.036,.026],[.0005,.028]],{segs:hero?20:12,c,m});}
  }));
  tidy(ctx,first);
 };
}

// The whole hood with its wings tips forward on a hinge in the nose, over the engine.
export function hummerOpener(kit,{carve,beside,hull,tools,lacquer}){
 const {CHROME,METAL,C,black,rubber,steel,lin,pair}=kit,iron=lin('#4a4c4e'),satin=C(.42,.1,.35);
 return (ctx,parts)=>{
  const {bonnet,g}=ctx,{box,pipe,drum,form,rod}=tools(ctx),d1=1.328,y0=.760,hinge=[7,0,.88,.10],cut=beside(hull([[-.30,y0],[1.105,y0],[1.150,.84],[1.300,1.050],[d1,1.20],[d1,2],[-.30,2]]));
  carve(ctx,[{pick:(c,t)=>t<parts.cabin&&c[2]<d1+.02&&c[1]>y0-.03,cut,hinge,back:r=>lacquer(r)?[.012,ctx.paint.map(v=>v*.62),ctx.PAINT]:null},
   {pick:(c,t)=>t>=parts.features&&c[2]>-.05&&c[2]<d1-.004&&c[1]>y0-.02&&(c[2]<1.17||Math.abs(c[0])<.81)&&!(Math.abs(c[0])>.55&&c[2]<.065&&c[2]>-.05&&Math.abs(c[0])<.66&&(Math.abs(c[1]-.94)<.02||Math.abs(c[1]-.70)<.03)),hinge}],kit);
  box(0,.640,.72,1.10,.06,1.20,black,rubber);box(0,.850,1.340,1.80,.66,.020,ctx.paint.map(v=>v*.5),ctx.PAINT);
  pair(g,()=>{box(.560,.700,.70,.060,.14,1.22,black,satin);box(.720,.900,1.250,.20,.20,.10,black,satin);});
  // cooler with its shroud, the block, covers, manifolds and the air drum on top
  box(0,.830,.250,.86,.260,.070,black,rubber);drum([0,.830,.330],'z',[[.150,-.03],[.150,.03],[.140,.04],[.0005,.020]],black,satin,24);
  box(0,.800,.760,.42,.26,.70,iron,satin);
  pair(g,()=>{form(.200,[[.46,.16,.86,.960],[.50,.18,.85,.975],[1.04,.18,.85,.975],[1.08,.16,.86,.960]],steel,METAL,{seg:14});for(let i=0;i<4;i++){const d=.54+i*.15;pipe([[.240,.880,d],[.360,.870,d],[.420,.740,d+.03]],.024,iron,satin,7);}rod([[.430,.740,.55],[.430,.740,1.10]],.032,iron,satin,8);});
  drum([0,.930,.760],'y',[[.150,0],[.156,.016],[.150,.052],[.100,.062],[.0005,.062]],steel,CHROME,24);
  drum([-.420,.900,.420],'y',[[.070,-.10],[.070,.05],[.050,.060],[.0005,.060]],black,satin,14);box(.440,.860,.420,.16,.17,.22,black,satin);
 };
}
