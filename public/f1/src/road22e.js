// The coupe of 1932 as a hot rod, one of the 2022 Red Line Club releases, in the form of road26.js: no wings, no
// bonnet, a blown V8 between the cowl and a tall shell, wide slicks behind.
// From the maker's photographs and published dimensions; no scans, third-party meshes or badges.
import {clubTools} from './roadclub.js?v=5';
import {forms26} from './road26.js?v=3';
import {blownV8,burnt,along} from './road22d.js?v=1';
const unit=t=>Math.min(1,Math.max(0,t)),smooth=t=>unit(t)**2*(3-2*unit(t)),mix=(a,b,t)=>a+(b-a)*t;
const SEAM=[[1.480,1.040],[1.480,.430],[1.496,.402],[2.134,.402],[2.150,.430],[2.150,1.040]],HEAD=1.352;
// Down the middle: the cowl and the deck; half the width of the body.
const TOP=along([[1.125,1.050],[1.150,1.078],[1.190,1.096],[1.385,1.130],[2.50,1.150],[2.68,1.186],[2.90,1.160],[3.12,1.106],[3.28,1.038],[3.38,.960],[3.435,.870],[3.465,.780],[3.480,.715],[3.6,.2]]);
const EDGE=along([[1.125,.960],[1.150,1.000],[1.385,1.040],[2.10,1.046],[2.50,1.060],[2.75,1.062],[2.95,1.040],[3.12,.992],[3.28,.920],[3.38,.850],[3.435,.785],[3.480,.710],[3.6,.2]]);
const CORE=along([[0,.007],[.360,.007],[.400,.215],[1.085,.215],[1.122,.505],[1.200,.545],[1.400,.592],[1.80,.612],[2.30,.614],[2.70,.604],[3.05,.580],[3.30,.548],[3.42,.525],[3.480,.500]]);
const skinAt=(d,x)=>{
 const w=CORE(d),u=Math.min(1,x/w);if(d<1.10)return mix(.345,.560,smooth((d-.36)/.03));
 // (a panel down the middle of the deck, a step above the quarters)
 const lid=.007*smooth((.428-x)/.060)*smooth((d-2.70)/.03)*smooth((3.405-d)/.02);
 return mix(.560,mix(TOP(d),EDGE(d),u**3)+lid,smooth((d-1.098)/.028));
};
export const SHAPES22E={
 ford32:{
  thin:true,front:.300,length:3.480,fairing:.05,crisp:.012,ownDoors:true,
  well:d=>d<.37?.004:d<1.11?.20:.545,sill:.385,flare:[0,.5,.6],sidewall:[0,0],shoulder:[.040,.040],shoulderAt:d=>d<.38?[.002,.003]:[.040,.040],
  arches:[[.008,-.200,0,1],[.452,.024,0,.81]],
  body:[0,.34,.365,.38,.40,.42,.60,.90,1.06,1.090,1.102,1.112,1.122,1.135,1.16,1.22,1.40,1.80,2.10,2.50,2.66,2.72,2.80,2.95,3.10,3.20,3.28,3.34,3.385,3.41,3.435,3.455,3.470,3.480].map(d=>[d,skinAt(d,0),skinAt(d,9),CORE(d)]),
  nose:[[.420,.010],[.500,0]],tail:[[.692,.004],[.706,0]],sweep:[0,.030],
  roof:[[1.400,1.180],[1.425,1.320],[1.450,1.428],[1.500,1.470],[1.62,1.496],[1.85,1.512],[2.15,1.514],[2.40,1.500],[2.520,1.476],[2.570,1.420],[2.620,1.310]],pull:.030,
  cabin:{a:1.385,b:1.452,c:2.550,d:2.690,heel:1.170,base:.588,roof:.500,door:1.900,quarter:2.500,crown:.034,round:.050,blend:.24,margin:[.900,.600],trim:.014,drop:.10,header:.150,pillarless:true,closed:true,pull:[.050,.040,-.030,-.040]},
  seat:2.090,trimming:['#c25a10','#e2851f'],cuts:[[0,.10,.22,.36,.52,.68,.84,1],[0,.20,.46,.74,1]],columns:16,fan:22,
  bonnet:(d,x)=>skinAt(d,x),
  sideWidth(d,y,{w,axles}){
   const [a,r]=axles[1],q=Math.hypot(d-a,y-r-.024)-.452;
   // a rolled lip round the wheel opening, a fold along the waist and along the sill
   return w-.012*smooth((y-1.00)/.05)+.016*Math.exp(-((Math.max(0,q)/.050)**2))*smooth((d-2.3)/.2)*smooth((y-.42)/.05)+.008*Math.exp(-(((y-.415)/.018)**2))*smooth((d-1.12)/.05)*smooth((2.52-d)/.05);
  },
  hem:(d,open)=>d<1.11?mix(.335,.440,smooth((d-.36)/.03)):Math.max(open,mix(.392,.690,smooth((d-3.30)/.10))),floor:d=>d<1.11?mix(.338,.445,smooth((d-.36)/.03)):mix(.400,.700,smooth((d-3.26)/.10)),
 },
};

export const WHEELS22E={
 // five stubby spokes in a deep dish behind, a dozen thin ones in front
 ford32:{count:5,width:.0300,lip:.028,twist:0,caliper:'#33363a',dish:.050,polished:true,bright:true,hub:true,taper:[1.45,.95,.95,1.55],cap:'#b9b39f',
  front:{count:12,width:.0085,lip:.016,twist:0,caliper:'#33363a',dish:.012,polished:true,bright:true,hub:true,taper:[1.2,1.0,1.0,1.3],cap:'#c3beb0'}},
};

export function features22e(kit){
 const {C,LIGHT,LENS,CHROME,METAL,steel,rubber,grille,seal,range,tint,grid}=kit;
 const tools=clubTools(kit),{dense}=forms26(kit);
 const satin=C(.42,.1,.35),deep=[.004,.005,.007],ink=[.010,.011,.013],clear=[.80,.81,.82],frost=[.62,.63,.64],silver=C(.34,.72,.20),chrome=[steel,CHROME];
 return {
 ford32(ctx){
  const {g,G,S,hero,close,hi,far,paint,PAINT,bonnet,side,screen,pane,dz,line,twin,blob}=ctx,{rod,box,drum,tip}=tools.shop(ctx),shut=tint(paint,.15);
  const at=(x,y,d)=>[x,y,dz(d)],n1=close?(hero?28:15):hi?8:5;
  // ---- the shell: a tall tombstone of paint round a bright frame and a dark mesh ----
  {const edge=(t,i)=>{ // half the outline from the top middle to the bottom middle, drawn in by i
    const w=.252-i,y1=1.066-i,y0=.345+i,c=.095-i*.55,k=.120-i*.5,p=[[0,y1+.010]];
    for(let j=0;j<=6;j++){const a=j/6*Math.PI/2;p.push([w-c+c*Math.sin(a),y1-c+c*Math.cos(a)]);}
    p.push([w-.004,.80],[w-.016,.60]);for(let j=0;j<=6;j++){const a=j/6*Math.PI/2;p.push([w-.030-k+k*Math.cos(a),y0+k-k*Math.sin(a)]);}p.push([0,y0-.006]);
    const s=t*(p.length-1),q=Math.min(p.length-2,Math.floor(s)),u=s-q;return p[q].map((v,j)=>mix(v,p[q+1][j],u));};
   const N=close?17:hi?12:6,ring=(prof,c,m)=>twin(()=>grid(g,range(N,t=>prof.map(([i,d])=>{const [x,y]=edge(t,i);return at(x,y,d+.022*(1-y)/.6);})),c,m,false));
   ring(!close?[[.004,.440],[0,.300],[.030,.280]]:[[.050,.446],[.012,.446],[0,.432],[0,.310],[.005,.294],[.016,.283],[.030,.280]],paint,PAINT);
   ring(far?[[.030,.280],[.056,.290]]:[[.030,.281],[.035,.272],[.048,.272],[.054,.282],[.056,.296]],frost,silver);
   twin(()=>grid(g,range(N,t=>[0,.35,.7,1].map(k=>{const [x,y]=edge(t,.054);return at(x*k,y,.294+.022*(1-y)/.6);})),deep,grille,true));
   if(close){const n=hero?11:8;twin(()=>{for(let j=0;j<n;j++){const x=.010+j*.180/n;rod([[x,.420+.030*(j/n)**3,.312],[x,1.000-.030*(j/n)**3,.292]],close?.0030:.0045,[.045,.047,.052],satin,4);}});}
   box(0,.720,.468,.40,.60,.050,ink,grille);
   if(hi)rod([[0,1.080,.318],[0,1.092,.350],[0,1.084,.390]],.012,paint,PAINT,close?7:4);}
  twin(()=>{
   // Lamps in painted bowls on the ends of a bar.
   {const o=[.418,.648,.310],prof=far?[[.0005,-.02],[.108,.01],[.080,.15]]:!hi?[[.0005,-.034],[.098,-.010],[.108,.030],[.088,.115],[.0005,.166]]:[[.098,-.010],[.106,.006],[.108,.030],[.104,.070],[.088,.115],[.056,.150],[.0005,.166]];
    drum(o,'z',prof,paint,PAINT,n1);if(!far){drum(o,'z',[[.0005,-.034],[.036,-.032],[.066,-.024],[.088,-.012],[.098,-.006]],clear,LENS,n1);if(hi)drum(o,'z',[[.092,-.016],[.100,-.020],[.107,-.012],[.108,.004]],...chrome,n1);rod([[.418,.560,.390],[.330,.520,.420],[.200,.520,.430]],.018,paint,PAINT,close?7:4);}}
   // ---- cowl, door, waist ----
   if(hi)line(side,close?dense(SEAM.map(([d,y])=>[d,Math.min(y,1.034)]),.10):SEAM,.0052,shut,seal,.004);
   if(hi){const h=l=>side(2.070,1.000,l)[0];rod([[h(.002),1.000,2.090],[h(.030),1.000,2.088],[h(.034),1.002,1.990]],.0095,...chrome,close?7:4);}
   if(hi)line(side,dense([[2.700,1.040],[2.95,1.022],[3.12,.974],[3.28,.900],[3.38,.828]],.08),.0040,shut,seal,.003);
   // ---- cabin sides: paint round two openings ----
   {const Y0=1.046,sup=(c,s,p)=>[Math.sign(c)*Math.abs(c)**p,Math.sign(s)*Math.abs(s)**p];
    const top=d=>ctx.rail(d)[1]-.004,P=(d,y,l)=>{const q=pane(d,Math.min(top(d),y));return [q[0]+l,q[1],q[2]];};
    // [centre, half width] both ways, squareness, the sheet it sits in: from, to, up to
    for(const [cd,cy,rd,ry,p,d0,d1,y1] of [[1.795,1.190,.258,.098,.34,1.480,2.150,HEAD],[2.325,1.226,.112,.098,.46,2.150,2.640,2]]){
     const N=hero?48:close?32:hi?12:8,ring=k=>range(N,t=>{
      const a=t*2*Math.PI,[c,s]=sup(Math.cos(a),Math.sin(a),p),x=cd+(rd+k)*c,y=cy+(ry+k)*s;return [x,y];});
     // (outside the rolled rim the sheet runs on to its square edge)
     const out=range(N,t=>{const a=t*2*Math.PI,c=Math.cos(a),s=Math.sin(a),m=Math.max(Math.abs(c),Math.abs(s)),u=c/m,v=s/m;return [u<0?mix(cd,d0,-u):mix(cd,d1,u),v<0?mix(cy,Y0,-v):mix(cy,y1===2?1.60:y1,v)];});
     const rows=(close?[[0,.002],[.004,.012],[.014,.017],[.026,.014],[.036,.008]]:[[0,.008],[.036,.008]]).map(([k,l])=>ring(k).map(([d,y])=>P(d,y,l)));
     const r=ring(.036),mid=(k,l)=>r.map((v,i)=>P(mix(v[0],out[i][0],k),mix(v[1],out[i][1],k),l));rows.push(...(close?[mid(.5,.008)]:[]),mid(1,.008));
     grid(g,range(N,t=>{const i=Math.round(t*N);return rows.map(q=>q[i]);}),paint,PAINT,false);
    }
    // over the door, up to the roof
    grid(g,range(close?14:5,t=>{const d=mix(1.440,2.150,t);return range(close?3:2,u=>P(d,mix(HEAD,1.6,u)>top(d)?top(d):mix(HEAD,Math.max(HEAD,top(d)),u),.008));}),paint,PAINT,true);
    grid(g,range(3,t=>{const d=mix(1.440,1.480,t);return range(3,u=>P(d,mix(Y0,HEAD,u),.008));}),paint,PAINT,true);
    if(hi)line((d,y,l)=>P(d,y,l+.008),dense([[1.480,Y0],[1.480,HEAD-.030],[1.498,HEAD],[2.132,HEAD],[2.150,HEAD-.030],[2.150,Y0]],.08),.0050,shut,seal,.002);}
   // The windscreen: a low wide pane in a bright frame, paint round that.
   {const pw=(v,e)=>Math.sign(v)*Math.abs(v)**e,N=hero?30:close?18:hi?9:5,q=(a,k,e)=>[.490+pw(Math.sin(a),e)*mix(.300,.512,k),pw(Math.cos(a),e)*mix(.830,1,k)];
    const row=(list,c,m)=>grid(g,range(N,t=>{const a=mix(-Math.PI/2,Math.PI/2,t);return list.map(([k,e,l])=>{const [v,u]=q(a,k,e),p=screen(0,unit(v),Math.max(0,u));return [p[0]+(u>.95?l*.6:0),p[1]+l*.25,p[2]-l];});}),c,m,false);
    row([[0,.30,.002],[.06,.29,.016],[.20,.27,.018],[.27,.26,.008]],frost,silver);row([[.26,.26,.009],[.60,.18,.009],[1,.08,.004]],paint,PAINT);
    grid(g,[[0,.95,.002,-.004],[1,0,.006,-.002],[1,.03,.005,0],[1,.05,.001,0]].map(([k,t,y,z])=>range(close?14:5,u=>{const p=screen(k,t,u);return [p[0],p[1]+y,p[2]+z];})),paint,PAINT,true);}
   // The foot of the cabin, let down on to the cowl and the deck.
   for(const [k,t,o] of [[0,0,-.012],[2,1,.010]])grid(g,range(close?14:5,u=>{const p=screen(k,t,u),d=p[2]-dz(0)+o;return [[p[0],p[1]+.004,p[2]],[p[0]*1.004,p[1]-.006,dz(d)],[p[0]*1.004,Math.min(p[1]-.010,skinAt(d,p[0])-.014),dz(d+o*(k?1:2.2))]];}),paint,PAINT,k===2);
   // The window in the back.
   {const back=(x,y,l=0)=>{let a=0,b=1,u=0;for(let k=0;k<6;k++){a=0;b=1;for(let j=0;j<14;j++){const m=(a+b)/2;if(screen(2,m,u)[1]>y)a=m;else b=m;}u=Math.min(.98,x/screen(2,a,1)[0]);}const p=screen(2,a,u);return [p[0],p[1]+l*.4,p[2]+l];};
    const N=hero?20:close?14:7,q=range(N,t=>{const a=mix(Math.PI/2,-Math.PI/2,t),c=Math.cos(a),s=Math.sin(a);return [.285*Math.abs(c)**.30*(c<1e-6?0:1),1.332+.066*Math.sign(s)*Math.abs(s)**.30];});
    grid(g,[.0,.55,.98].map(k=>q.map(([x,y])=>back(x*k,1.332+(y-1.332)*k,.004))),[.018,.022,.028],C(.10,.05,.7),false);
    if(hi)grid(g,[[1.10,1.36,.001],[1.06,1.22,.012],[1.01,1.05,.013],[.96,.94,.004]].map(([a,b,l])=>q.map(([x,y])=>back(x*a,1.332+(y-1.332)*b,l))),paint,PAINT,true);}
   // ---- tail: the lid's edge, two lamps, the plate, a black pan under it ----
   const tail=(x,y,l=0)=>{let a=2.75,b=3.60;for(let k=0;k<16;k++){const m=(a+b)/2;if(skinAt(m,x)>y)a=m;else b=m;}const e=.01,s=(skinAt(a+e,x)-skinAt(a-e,x))/(2*e),h=Math.hypot(1,s);return at(x,y+l/h,a-s/h*l);};
   if(hi)line(bonnet,dense([[2.705,0],[2.705,.405],[2.730,.436],[3.390,.436],[3.412,.410],[3.412,0]],.08),.0044,shut,seal,.003);
   {const z=tail(.310,.800)[2]-dz(0);drum([.310,.800,z],'z',far?[[.044,-.03],[.0005,.03]]:[[.044,-.05],[.050,.004],[.052,.016],[.044,.022]],...(far?[[.85,.10,.02],LIGHT]:chrome),n1);if(!far)drum([.310,.800,z],'z',[[.044,.018],[.034,.032],[.018,.040],[.0005,.043]],[.86,.13,.02],LIGHT,n1);}
   {const z=tail(0,.800)[2]-dz(0);if(hi)g.tube([[0,.864],[.128,.864],[.137,.856],[.137,.744],[.128,.736],[0,.736]].map(([x,y])=>at(x,y,z+.010-(y-.8)*.42)),.0050,.0050,{sides:close?6:4,c:steel,m:CHROME});}
   grid(g,range(close?10:4,t=>{const x=.560*t,z=3.482-.075*t**3;return [[.718,-.05],[.716,.002],[.690,.016],[.655,.010],[.640,-.04],[.640,-.30]].map(([y,o])=>at(x,y,z+o));}),ink,satin,true);
   if(far)return;
   rod([[.185,.650,3.440],[.190,.470,3.450]],.026,ink,satin,close?8:5);rod([[.440,.650,3.420],[.470,.440,3.380]],.020,ink,satin,close?7:4);
   // ---- running gear: dropped axle, finned drums, shocks, the frame ----
   rod([[0,.262,.246],[.30,.262,.250],[.46,.290,.290],[.74,G.rF,.300]],.028,frost,silver,close?9:5);
   rod([[0,.345,.240],[.24,.335,.245],[.44,.300,.262]],.016,...chrome,close?7:4);
   drum([.640,G.rF,S.front],'x',close?[[.050,-.085],[.126,-.070],[.134,-.050],[.126,-.036],[.134,-.022],[.126,-.008],[.134,.006],[.126,.020],[.134,.034],[.110,.060]]:[[.050,-.085],[.130,-.070],[.130,.035],[.100,.060]],frost,silver,close?18:9);
   if(hi){rod([[.440,.215,.222],[.360,.520,.300]],.019,frost,silver,close?8:4);rod([[.430,.330,.310],[.400,.420,.900],[.360,.430,1.120]],.013,...chrome,close?7:4);if(close)drum([.440,.210,.215],'z',[[.0005,-.034],[.022,-.026],[.030,0],[.022,.026],[.0005,.034]],frost,silver,9);}
   rod([[.420,.370,1.080],[.440,.360,1.70],[.430,.372,2.50]],.034,ink,satin,close?7:4);
   // red braces from the cowl to the shell, the panel they spring from
   if(hi){rod([[.400,1.005,1.130],[.190,1.000,.440]],.0125,paint,PAINT,close?8:5);rod([[.400,.985,1.125],[.225,.760,1.090]],.0125,paint,PAINT,close?7:4);}
   // four coloured pipes a side running back into one fat one
   for(let j=0;j<4;j++)burnt(kit,ctx,[[.300,.706,.650+j*.125],[.400,.700,.655+j*.125],[.470,.610,.675+j*.122],[.500,.470,.720+j*.112],[.520,.335,.830+j*.075],[.530,.292,.990+j*.040]],close?.037:.043);
   rod([[.530,.290,1.000],[.560,.280,1.180],[.620,.270,1.420],[.640,.268,1.540]],.050,...chrome,close?(hero?14:9):5);
   if(hi)drum([.560,.280,1.180],'z',[[.050,-.012],[.056,-.006],[.056,.006],[.050,.012]],...chrome,close?14:7);
   tip(.640,.268,1.560,.052,...chrome);
  });
  // ---- the engine and what stands on it: six stacks under a long ribbed scoop ----
  blownV8(kit,ctx,tools,{D:.840,Y:.780});
  {const F=(rows,c,m,o)=>g.loft(rows.map(([d,w,bot,top])=>({x:0,z:dz(d),w,bot,top,e:o?.e||4})),{seg:far?8:hero?26:close?16:8,sub:1,c,m});
   F([[.650,.200,.930,.958],[.662,.225,.926,.964],[1.018,.225,.926,.964],[1.030,.200,.930,.958]],...chrome,{e:5});
   if(hi)twin(()=>{for(let j=0;j<3;j++)drum([.058,.955,.722+j*.118],'y',close?[[.046,0],[.046,.020],[.036,.026],[.036,.076],[.048,.084],[.048,.104]]:[[.044,0],[.044,.104]],...chrome,close?14:7);});
   F([[.610,.268,1.066,1.176],[.596,.300,1.050,1.192],[.608,.312,1.044,1.198],[.640,.300,1.050,1.194],[.700,.280,1.054,1.186],[1.010,.270,1.056,1.180],[1.050,.230,1.064,1.164],[1.058,.160,1.080,1.144]],...chrome,{e:3.2});
   F([[.622,.256,1.070,1.172],[.626,.004,1.119,1.123]],deep,grille,{e:3});
   if(hi){twin(()=>{for(let j=0;j<(close?4:2);j++)rod([[.016+j*(close?.030:.055),1.074,.612],[.016+j*(close?.030:.055),1.168,.612]],.0060,...chrome,close?6:4);});rod([[-.125,1.121,.610],[.125,1.121,.610]],.0055,...chrome,5);
    for(let j=0;j<(close?6:3);j++)box(-.085+j*(close?.034:.085),1.186,.845,.012,.016,.320,...chrome);}}
  if(!far){
   if(hi){rod([[-.080,.955,.500],[-.120,.960,.560],[-.060,.900,.640]],.024,ink,rubber,8);rod([[.110,.500,.500],[.150,.500,.560],[.100,.580,.620]],.022,ink,rubber,7);}
   box(0,.350,1.80,1.00,.020,1.30,ink,satin);box(0,.470,.70,.34,.060,.80,ink,satin);
   rod([[-.60,G.rR,S.front+G.WB],[.60,G.rR,S.front+G.WB]],.046,ink,satin);drum([0,G.rR,S.front+G.WB+.05],'z',[[.140,-.10],[.140,.02],[.100,.070],[.0005,.090]],steel,METAL);
  }
 },
 };
}

export function openers22e(kit,{doors}){
 return {
 // Two square doors on an orange cabin.
 ford32(ctx,parts){
  doors(ctx,parts,{seam:SEAM,post:1.480,top:HEAD,hinge:[8,.612,.70,1.484],wide:[.440,1.000],lining:[.10,.012,.016],
   tub:{w:.52,y0:.400,d0:1.392,d1:2.600,cushion:.22,ty:.10,rug:[.42,.17,.02]}});
 },
 };
}

// What this file adds to the garage (roadload.js fetches it when one of its cars is wanted).
export const pack={shapes:SHAPES22E,wheels:WHEELS22E,features:features22e,openers:openers22e};
