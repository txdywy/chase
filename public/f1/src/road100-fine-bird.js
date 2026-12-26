// The 1970 Superbird of the 100% castings, redrawn on the section tables of the winged car of 2007 (road07.js):
// a blunter nose, black lids over the lamps, chrome slotted wheels, straps over the backlight, a net in the driver's window.
// From photographs of the 20286 casting (both sides, front, rear). No scans or third-party meshes.
import {tidy} from './road100-fine.js?v=1';
import {SHAPES07} from './road07.js?v=1';
import {clubTools} from './roadclub.js?v=5';
import {forms26} from './road26.js?v=3';
import {parts26} from './road26f.js?v=3';
import {coupeBay} from './road13.js?v=4';
const unit=t=>Math.min(1,Math.max(0,t)),smooth=t=>unit(t)**2*(3-2*unit(t)),mix=(a,b,t)=>a+(b-a)*t;
const Q=.440,L=5.600,LID=2.130,START=.600,EDGE=d=>mix(.640,.735,unit((d-START)/1.5)),base=SHAPES07.superbird;
const SEAM=[[2.175,.850],[2.130,.800],[2.100,.240],[2.122,.208],[3.340,.208],[3.370,.240],[3.384,.560],[3.380,.880]];

export const birdShape={...base,fan:28,
 shoulderAt(d){const e=1-smooth(d/.95),b=1-smooth((L-d)/.40);return [.115+.055*e-.055*b,.080+.010*e-.040*b];},
 body:[[0,.520,.508,.742],[.05,.566,.552,.776],[.20,.632,.610,.826],[.50,.708,.672,.884],[.85,.778,.736,.920],[1.20,.834,.796,.940],[1.60,.862,.832,.950],...base.body.filter(([d])=>d>1.9)],
 nose:[[.250,.190],[.300,.100],[.360,.038],[.430,.004],[.480,0],[.520,.012]],sweep:[.200,.170],
 arches:[[.394,-.018,0,1],[.390,-.046,0,1]],
 bonnet(d,x,{yc,yh,f}){return yc+(yh-yc)*f*f+.010*smooth((d-.55)/.4)*(1-smooth((d-LID+.10)/.10))*(1-smooth(Math.abs(x)/.30));},
 hem:(d,open)=>Math.max(open,d<.80?mix(.270,.206,smooth(d/.78)):d>4.88?mix(.206,.320,smooth((d-4.88)/.66)):.196),
 cabin:{...base.cabin,margin:[.900,.700],trim:.008},
};
export const birdWheel={count:5,lip:.026,twist:0,dish:.010,polished:true,bright:true,ribs:[.86,.66],tone:'#d3d5d6',cap:'#dfe0e0'};

export function birdFeature(kit){
 const {C,LIGHT,LENS,CHROME,METAL,steel,grille,seal,range,tint,grid,lin}=kit;
 const {shop,stud}=clubTools(kit),{dense}=forms26(kit),{hoop,turning}=parts26(kit);
 const satin=C(.42,.1,.35),gloss=C(.16,.05,.89),deep=[.004,.005,.007],ink=[.010,.011,.013],lid=[.020,.022,.026],chrome=[steel,CHROME],amber=[.98,.36,.02],ruby=[.62,.016,.022];
 return ctx=>{
  const {g,G,S,hero,close,hi,far,paint,PAINT,bonnet,side,screen,rail,pane,dz,line,twin,blob,prow,stern}=ctx,first=g.n,{rod,box,drum}=shop(ctx),P=[paint,PAINT],shut=tint(paint,.18);
  const deck=(x,d,l)=>bonnet(d,x,l),A=S.front,Z=A+G.WB;
  twin(()=>{
   // ---- nose: a black panel over each lamp, with the lid itself outlined in it; a small mouth underneath ----
   blob(deck,[[.050,.150,.402],[.300,.150,.402],[.560,.176,.404],[.700,.262,.392]],lid,gloss,.005,{n:close?18:8,across:close?5:3,r0:.020,r1:.060,rim:!hi?null:[.004,shut,PAINT,.004]});
   if(hi)line(deck,dense([[.205,.198],[.500,.206],[.548,.250],[.548,.340],[.510,.372],[.205,.368],[.205,.198]],.07),.0045,[.30,.31,.33],METAL,.0085,true);
   blob(prow,[[-.02,.292,.342],[.420,.292,.342],[.480,.300,.334]],deep,grille,.004,{n:close?12:6,across:3,r0:0,r1:.018});
   if(hi)line(prow,dense([[0,.352],[.500,.352],[.560,.330]],.08),.0040,shut,seal,.004);
   // ---- tail: long red lamps, pointed towards the middle, and a deep plated bumper ----
   blob(stern,[[.400,.664,.676],[.480,.616,.722],[.760,.612,.724],[.800,.630,.710]],ruby,LIGHT,.010,{n:close?14:6,across:close?4:3,r0:.004,r1:.016,rim:!hi?null:[.0065,...P,.014]});
   if(hi)line(stern,dense([[0,.600],[.800,.598],[.846,.640],[.840,.740],[0,.752]],.10),.0040,shut,seal,.004);
   {const sec=hi?[[.572,-.010],[.566,.046],[.538,.076],[.486,.090],[.430,.080],[.392,.052],[.386,-.010]]:[[.570,0],[.480,.088],[.388,0]];
    grid(g,range(close?20:hi?10:5,t=>{const u=.960*t,k=1-.30*smooth((t-.72)/.28);return sec.map(([y,l])=>stern(u,mix(.480,y,k),l*mix(.5,1,k)));}),...chrome,false);}
   if(close)for(const x of [.355])drum([x,.438,S.length+.078],'z',[[.046,-.03],[.044,.010],[.030,.018],[.0005,.020]],...chrome,14);
   // ---- the side window, a dark opening in a thin painted frame ----
   const W=(d,y,l)=>{const p=pane(d,Math.min(y,rail(d)[1]-.004));return [p[0]+l,p[1],p[2]];},T=d=>rail(d)[1]-.032;
   line(W,[[2.340,.908],[2.500,1.010],[2.670,T(2.670)-.012],[2.780,T(2.780)],...range(close?9:3,t=>{const d=mix(2.88,3.560,t);return [d,T(d)];}),[3.700,T(3.70)-.012],[3.860,1.130],[4.000,1.020],[4.050,.960],[4.030,.928],[3.640,.920],[3.390,.916],[2.940,.912],[2.340,.908]],!hi?.014:.0085,tint(paint,.30),satin,.005);
   if(hi)line(W,[[3.390,.916],[3.382,1.05],[3.380,T(3.38)]],.0130,ink,satin,.006);
   // ---- the wing: fins raked back from the haunches, a blade across ----
   {const f=t=>({y:mix(.880,1.530,t),a:mix(4.330,4.965,t**.90)+Q,b:mix(5.030,5.160,t**1.5)+Q,x:mix(.800,.770,t),w:mix(.036,.024,t)}),rows=range(close?8:hi?9:3,t=>f(t));
    const sec=hi?[[0,0],[.06,.62],[.22,1],[.60,.80],[.94,.36],[1,0],[.94,-.36],[.60,-.80],[.22,-1],[.06,-.62],[0,0]]:[[0,0],[.3,1],[1,0],[.3,-1],[0,0]];
    grid(g,rows.map(r=>sec.map(([u,v])=>[r.x+v*r.w,r.y,dz(mix(r.a,r.b,u))])),...P,false);
    const all=[[0,0],[.08,.55],[.30,1],[.65,.75],[1,.10],[1,-.10],[.65,-.45],[.30,-.55],[.08,-.35],[0,0]],B=hi?all:all.filter((_,i)=>i%2===0||i===9);
    grid(g,range(hi?4:2,t=>B.map(([u,v])=>[.800*t,1.534+.026*v+.012*u,dz(mix(4.935,5.165,u)+Q)])),...P,true);
    grid(g,[0,1].map(k=>B.map(([u,v])=>[.800+.002*k,1.534+(.026*v+.012*u)*(1-k)+.004*k,dz(mix(4.935,5.165,k?.5:u)+Q)])),...P,true);
    if(hi)grid(g,range(3,t=>[-1,1].map(s=>[.800+s*mix(.056,.046,t),.884+.004*t,dz(mix(4.300,5.050,t)+Q)])),shut,seal,true);}
   // the low scoop over each front wheel
   grid(g,range(close?8:4,t=>range(close?6:3,u=>{const x=mix(.700,.850,u),d=A-.150+.300*t,p=bonnet(d,x);return [p[0],p[1]+.004+.026*smooth(t*1.15)*(1-smooth((Math.abs(u-.5)-.36)/.14)),p[2]];})),...P,true);
   if(far)return;
   if(close)for(const [k,t0] of [[0,0],[2,1]])g.tube([...range(8,t=>{const p=screen(k,t0?mix(.98,.03,t):mix(.02,.97,t),k?.745:.930);return [p[0]+.002,p[1]+.005,p[2]];}),...range(8,t=>{const p=screen(k,t0?.015:.985,mix(k?.735:.915,0,t));return [p[0],p[1]+.006,p[2]];})],.0085,.0070,{sides:hero?6:4,c:[.30,.32,.30],m:satin});
   // two straps over the backlight, held by a lug at each end
   if(hi){const Y=t=>{const p=screen(2,mix(-.02,1.02,unit(t)),.330);return [p[0],p[1]+.007,p[2]];};
    g.tube(range(close?12:6,t=>Y(t)),.0120,.0050,{sides:close?6:4,c:[.30,.32,.32],m:satin,up:[0,1,0]});
    for(const t of [.02,.98]){const p=Y(t);g.box(p[0],p[1]+.004,p[2],.046,.018,.062,...P);}}
   // louvres ahead of the screen, shut lines of the bonnet, nose, boot and door
   if(hi)for(let j=0;j<(close?11:6);j++){const x=.026+j*(close?.030:.055);line(bonnet,[[2.160,x],[2.186,x]],.0065,shut,seal,.003);}
   line(bonnet,[...(hi?[[START,0],[START,.300],[START+.004,.600]]:[]),...range(close?12:hi?9:4,t=>{const d=mix(START+.030,LID-.035,t);return [d,EDGE(d)+.010];}),[LID,.690],[LID+.004,0]],.0064,deep,seal,.004);
   if(hi)line(bonnet,dense([[4.690,0],[4.700,.560],[4.740,.640],[5.500,.680]],.14),.0044,shut,seal,.004);
   if(hi)line(side,dense(SEAM,close?.10:.18),.0052,shut,seal,.004);
   if(hi)blob(side,[[3.190,.770,.794],[3.204,.764,.800],[3.306,.764,.800],[3.320,.770,.794]],...P,.012,{n:8,across:3,r0:.012,r1:.012,rim:[.0030,shut,PAINT,.004]});
   // the blind scoop behind the door is only a pressing on this casting
   if(hi)line(side,[[3.590,.590],[3.596,.700],[3.720,.704],[3.756,.690],[3.752,.602],[3.590,.590]],.0048,shut,seal,.004);
   if(hi)line(side,[[1.800,.300],[2.6,.296],[3.900,.300]],.0040,shut,seal,.004);
  });
  if(far)return;
  // ---- one side only: bright pipes under the driver's door, and the net in the driver's window ----
  if(hi)for(const j of [0,1])rod([[-.44,.215,2.80+j*.10],[-.74,.190,3.10+j*.10],[-.90,.165,3.24+j*.10]],.030,steel,METAL,close?10:6);
  if(close){const at=(d,y)=>{const p=pane(d,y);return [-p[0]-.010,p[1],p[2]];},a=2.800,b=3.250,lo=.940,top=d=>Math.min(1.215,rail(d)[1]-.055);
   for(let j=0;j<6;j++){const d=mix(a,b,j/5);g.tube([at(d,lo),at(d,mix(lo,top(d),.5)),at(d,top(d))],.0085,.0050,{sides:4,c:ink,m:satin,up:[1,0,0]});}
   for(let j=0;j<5;j++)g.tube([a,mix(a,b,.5),b].map(d=>at(d,mix(lo,top(d),j/4))),.0085,.0050,{sides:4,c:ink,m:satin,up:[1,0,0]});}
  // a bright strip down the middle of the windscreen
  if(hi)grid(g,range(close?10:5,t=>[-.011,.011].map(x=>{const p=screen(0,mix(.03,.97,t),0);return [x,p[1]+.007,p[2]-.004];})),steel,METAL);
  box(0,.194,A+1.68,1.40,.030,1.95,ink,satin);for(const [d,r] of [[A,G.rF],[Z,G.rR]])rod([[-.70,r,d],[.70,r,d]],.034,lid,gloss,close?12:6);
  drum([0,G.rR,Z],'z',[[.0005,-.15],[.100,-.12],[.135,-.02],[.110,.06],[.0005,.12]],steel,METAL,close?20:8);
  // ---- plated wheels: rings, a raised centre and five nuts ----
  if(hi)for(const k of [0,1]){const n=hero?32:close?20:10;
   hoop(ctx,k,[[.110,-.012],[.100,.004],[.074,.008],[.060,.002]],...chrome,n);hoop(ctx,k,[[.046,.000],[.044,.030],[.036,.038],[.0005,.040]],...chrome,hero?20:close?14:8);
   if(close)twin(()=>turning(ctx,k,1,()=>{const X=(k?G.trackR:G.trackF)/2+(k?G.wR:G.wF)/2,y=k?G.rR:G.rF,z=k?G.zr:G.zf;for(let j=0;j<5;j++){const a=j*2*Math.PI/5;stud(g,(u,v,l)=>[X+.006+l,y+u,z+v],.086*Math.cos(a),.086*Math.sin(a),.011,...chrome,6);}}));}
  tidy(ctx,first);
 };
}
export const birdOpener=(kit,api)=>coupeBay(kit,api,{LID,EDGE,half:.630,high:.876,lip:9,D:.620,Y:-.066,start:START,shelf:-.075,nose:.560});
