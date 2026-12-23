// A 1967 fastback turned show car as the casting of 1970 drew it, one of the 2022 Red Line Club releases, in the
// form of road26.js: no bonnet over the blown eight, slats over the rear window, the tail one framed panel.
// From the maker's photographs and published dimensions; no scans, third-party meshes or badges.
import {clubTools} from './roadclub.js?v=5';
import {forms26} from './road26.js?v=3';
import {parts26} from './road26f.js?v=3';
const unit=t=>Math.min(1,Math.max(0,t)),smooth=t=>unit(t)**2*(3-2*unit(t)),mix=(a,b,t)=>a+(b-a)*t;
const bump=(v,w)=>Math.exp(-((v/w)**2));
const FINE=[[0,.03,.07,.11,.16,.22,.29,.36,.43,.50,.57,.64,.71,.78,.85,.92,1],[0,.08,.16,.28,.42,.56,.68,.80,.90,1]];
// The bay between the wings: where it begins and ends, half its width.
const BAY=[.100,1.390],bay=d=>.560+.090*smooth((d-.1)/1.0);
const SEAM=[[1.728,.880],[1.712,.800],[1.708,.420],[1.730,.345],[2.740,.345],[2.776,.380],[2.790,.560],[2.796,.900]];

export const SHAPES22C={
 bosshoss:{
  thin:true,front:.800,length:4.610,fairing:.10,crisp:.012,clearance:.028,ownDoors:true,
  shoulder:[.095,.075],sill:.300,flare:[0,.5,.6],sidewall:[.006,.006],
  shoulderAt(d){const e=1-smooth(d/.24),b=1-smooth((4.610-d)/.26);return [.095-.050*e-.040*b,.075-.042*e-.034*b];},
  body:[[0,.722,.706,.846],[.05,.750,.732,.866],[.18,.782,.766,.882],[.42,.812,.798,.892],[.80,.842,.824,.898],[1.20,.868,.848,.898],[1.55,.888,.862,.894],[2.10,.900,.874,.890],[2.60,.908,.890,.892],[3.00,.922,.920,.902],
   [3.30,.940,.950,.914],[3.54,.956,.966,.918],[3.90,.976,.974,.912],[4.30,.998,.988,.896],[4.50,1.008,.998,.880],[4.610,1.010,1.000,.868]],
  nose:[[.250,.130],[.310,.070],[.370,.034],[.420,.016],[.540,.004],[.650,0],[.704,.010]],
  tail:[[.400,.130],[.460,.060],[.520,.036],[.620,.040],[.760,.032],[.860,.014],[.980,0]],
  sweep:[.085,.045],
  roof:[[1.66,.950],[1.80,1.068],[1.94,1.176],[2.08,1.254],[2.30,1.306],[2.60,1.326],[2.90,1.314],[3.20,1.266],[3.50,1.196],[3.80,1.122],[4.05,1.058],[4.20,1.018]],pull:.080,
  cabin:{a:1.560,b:2.060,c:3.050,d:4.180,base:.740,roof:.565,door:2.780,quarter:2.860,taper:.50,crown:.040,round:.085,blend:.24,margin:[.930,.780],trim:.020,frit:.930},
  seat:2.46,trimming:['#17181b','#2a2c31'],cuts:FINE,
  lid:{start:BAY[0],end:BAY[1],half:bay,open:.42},
  bonnet(d,x,{yc,yh,t,f}){return yc+(yh-yc)*f*f+.006*bump(x-bay(d)-.030,.022)*(1-smooth((d-1.40)/.10));},
  sideWidth(d,y,{w,t,top,axles}){
   // the long hollow of the flank, ending in a step ahead of the rear wheel; a hip over that
   let o=0;axles.forEach(([a,r],k)=>{const q=Math.hypot(d-a,Math.max(0,y-r))-r;o=Math.max(o,(k?.024:.016)*smooth(((k?.110:.080)-q)/.075)*smooth((top-.010-y)/.09));});
   const in1=smooth((d-1.15)/.50)*(1-smooth((d-2.86)/.09)),c=y-.730;
   return w-.012+(c>0?.010*Math.exp(-c/.08):.010*bump(c,.10))-in1*.024*smooth((.715-y)/.040)*smooth((y-.360)/.10)-.054*t**2.4+o;
  },
  hem:(d,open)=>Math.max(open,mix(.060,0,smooth(d/.30)),.430*smooth((d-3.95)/.32)),floor:d=>mix(.270,.440,smooth((d-3.82)/.4)),
 },
};

export const WHEELS22C={
 // five bright spokes with squared ends in a polished dish, deeper behind
 bosshoss:{count:5,width:.0250,lip:.030,twist:0,caliper:'#33363a',dish:.052,polished:true,hub:true,bright:true,taper:[1.25,1.0,.92,1.10],cap:'#cfd2d5',
  front:{count:5,width:.0250,lip:.022,twist:0,caliper:'#33363a',dish:.026,polished:true,hub:true,bright:true,taper:[1.25,1.0,.92,1.10],cap:'#cfd2d5'}},
};

export function features22c(kit){
 const {C,LIGHT,LENS,CHROME,METAL,steel,red,rubber,enamel,grille,seal,range,tint,grid}=kit;
 const {shop}=clubTools(kit),{blade,dense}=forms26(kit),{hoop}=parts26(kit);
 const satin=C(.42,.1,.35),gloss=C(.16,.05,.89),deep=[.004,.005,.007],ink=[.010,.011,.013],pewter=[.34,.35,.365],silver=C(.30,.80,.20),chrome=[steel,CHROME];
 const disc=(ctx,f,x,y,r,l,rings)=>{const {g,close,hero,hi}=ctx,n=close?(hero?28:16):hi?10:5;for(const [r0,r1,q,c,m] of rings)grid(g,range(n,t=>[r0,r1].map(k=>f(x+r*k*Math.cos(t*2*Math.PI),y+r*k*Math.sin(t*2*Math.PI),l+q))),c,m);};
 return {
 bosshoss(ctx){
  const {g,G,S,hero,close,hi,far,paint,PAINT,bonnet,side,screen,dz,line,twin,blob,prow,stern}=ctx,{rod,box,drum,tip}=shop(ctx),shut=tint(paint,.15);
  const form=(x,rows,c,m,{e=4,seg=14}={})=>g.loft(rows.map(([d,w,bot,top])=>({x,z:dz(d),w,bot,top,e})),{seg:far?6:hero?seg:close?10:hi?6:4,sub:1,c,m});
  const pipe=(pts,r,c,m,n=8)=>{if(hi)g.tube(pts.map(([x,y,d])=>[x,y,dz(d)]),r,r,{sides:hero?8:close?6:4,c,m});void n;};
  twin(()=>{
   // ---- nose: one bright casting round a black mouth, a round lamp at each end of it ----
   blob(prow,[[-.02,.424,.690],[.640,.424,.690],[.790,.430,.690],[.828,.452,.676]],...chrome,.014,{n:hero?26:close?16:8,across:close?6:3,r0:0,r1:.034});
   blob(prow,[[-.02,.476,.648],[.480,.476,.648],[.560,.492,.640],[.592,.530,.612]],deep,grille,.019,{n:hero?22:close?14:7,across:4,r0:0,r1:.030});
   if(close)for(let i=0;i<(hero?11:7);i++)line(prow,[[.022+i*(hero?.048:.078),.484],[.022+i*(hero?.048:.078),.642]],.0060,[.055,.058,.064],satin,.026);
   if(hi)for(const y of [.515,.562,.609])line(prow,[[-.01,y],[.535,y]],.0070,[.055,.058,.064],satin,.024);
   disc(ctx,prow,.706,.560,.082,.016,far?[[.0005,1,.004,[.78,.80,.82],LENS]]:[[.92,1.12,0,...chrome],[.84,.96,.018,...chrome],[.40,.86,.014,[.78,.80,.82],LENS],[.0005,.42,.020,[.92,.93,.94],LENS]]);
   if(!far)disc(ctx,prow,.440,.562,.026,.034,[[.0005,1,.006,[.88,.89,.90],LENS],[.9,1.25,0,...chrome]]);
   // Bumper lip and, under it, the dull chin spoiler.
   blade(ctx,prow,0,far?[[.392,0],[.420,.046],[.448,0]]:[[.388,-.02],[.394,.028],[.410,.044],[.426,.044],[.440,.028],[.446,-.02]],...chrome,{end:1.03,tuck:.020});
   {const at=x=>{const e=smooth((x-.45)/.28);return [[.150+.12*e,.300],[.060+.14*e,.150],[.052+.14*e,.140],[.074+.14*e,.136],[.180+.12*e,.286]];};grid(g,range(far?3:close?12:6,t=>{const x=mix(0,.730,t);return at(x).map(([d,y])=>[x,y,dz(d)]);}),pewter,silver);}
   if(far)return;
   // ---- flanks: door seam, handle, short plated stubs behind the front wheel, bright sill ----
   if(hi)line(side,close?dense(SEAM,.10):SEAM,.0044,shut,seal,.003);
   blob(side,[[2.560,.800,.822],[2.580,.796,.826],[2.690,.802,.820],[2.710,.804,.818]],...chrome,.020,{n:10,across:3,r0:.008,r1:.006});
   if(hi)line(side,dense([[1.180,.316],[3.120,.316]],.16),.0085,ink,satin,.006);
   if(hi)for(let j=0;j<(close?4:3);j++){const d=1.240+j*(close?.066:.095);rod([[.740,.360,d-.030],[.838,.342,d],[.886,.314,d+.018]],.026,...chrome,close?(hero?12:8):5);if(close)drum([.8880,.313,d+.019],'x',[[.019,-.001],[.0005,.001]],deep,grille,8);}
   // Cowl: a black strip of slots at the foot of the screen; slim frame round the glass.
   if(hi)for(let j=0;j<(close?15:7);j++){const x=.060+j*(close?.0400:.085);line(bonnet,[[1.450,x],[1.500,x]],.0070,shut,seal,.004);}
   if(hi){const w=.0075;g.tube([...range(6,t=>{const p=screen(0,mix(0,.97,t),.975);return [p[0]+.002,p[1]+.006,p[2]];}),...range(6,t=>{const p=screen(0,.985,mix(.955,0,t));return [p[0],p[1]+.006,p[2]];})],w,w*.8,{sides:hero?6:4,c:ink,m:satin});}
   // The rear glass under smoked slats, painted bodywork below it.
   {const W=.905,top=.080,low=.560,P=(t,u,l)=>{const p=screen(2,t,u);return [p[0],p[1]+l,p[2]+l*.35];};
    grid(g,range(close?8:3,q=>range(close?6:3,u=>P(mix(low,.985,q),u*W,.0045))),paint,PAINT);
    const n=close?6:3,s=(low-top)/n;for(let j=0;j<n;j++)grid(g,[[0,.006],[.18,.026],[.80,.018],[1.0,.006]].map(([q,l])=>range(close?6:3,u=>P(top+s*(j+q),u*W,l))),[.030,.031,.035],C(.34,.12,.42));
    if(hi)g.tube([...range(5,u=>P(low+.006,u*W,.010)),...range(8,q=>P(mix(low,top-.01,q),W+.006,.010)).slice(1),...range(5,u=>P(top-.014,W*(1-u),.010)).slice(1)],.0085,.0070,{sides:hero?6:4,c:paint,m:PAINT});}
   // ---- tail: a black panel over a painted one, all in one heavy bright frame ----
   blob(stern,[[-.02,.556,.992],[.740,.556,.992],[.814,.580,.986],[.850,.700,.966]],...chrome,.016,{n:hero?26:close?16:8,across:close?8:4,r0:0,r1:.020});
   blob(stern,[[-.02,.806,.950],[.724,.806,.950],[.776,.810,.944],[.790,.822,.934]],ink,satin,.023,{n:14,across:4,r0:0,r1:.014});
   blob(stern,[[-.02,.590,.774],[.724,.590,.774],[.774,.604,.772],[.788,.680,.764]],tint(paint,.80),PAINT,.023,{n:14,across:5,r0:0,r1:.014});
   for(const x of [.560,.634,.708])blob((v,u,l)=>stern(x+u,v,l),[[.612,-.017,.017],[.660,-.019,.019],[.736,-.021,.021],[.758,-.018,.018]],red,LIGHT,.042,{n:hero?14:close?9:6,across:close?4:2,r0:.014,r1:.018,rim:far?null:[.0050,...chrome,.032]});
   // the black bumper under it, stepped up in the middle for the plate
   blob(stern,[[-.02,.436,.556],[.760,.436,.556],[.834,.462,.556]],ink,satin,.030,{n:14,across:4,r0:0,r1:.024});
   line(bonnet,dense([[4.260,0],[4.260,.640],[4.290,.690],[4.560,.680]],.1),.0040,shut,seal,.003);
   // ---- running gear seen under it: header cones, bars, twin pipes ----
   if(hi){for(let j=0;j<(close?4:2);j++)rod([[.300,.560,.62+j*.150],[.420,.540,.66+j*.140],[.470,.420,.84+j*.090],[.440,.310,1.06+j*.030]],.022,...chrome,close?9:5);rod([[.440,.312,1.06],[.420,.286,1.40],[.400,.280,2.10]],.040,[.40,.40,.41],METAL,close?12:6);}
   tip(.420,.360,4.500,.036);
   // The walls of the bay: a black tub with the wheel boxes standing in it.
   grid(g,range(hi?6:3,t=>{const d=mix(BAY[0]+.01,BAY[1]-.01,t),x=bay(d)-.012;return [[x,bonnet(d,x)[1]-.012],[x-.030,.700],[x-.090,.600],[x-.110,.430]].map(([u,y])=>[u,y,dz(d)]);}),ink,satin,true);
   if(hi)form(.470,[[.560,.10,.45,.660],[.640,.20,.45,.722],[.800,.25,.45,.742],[.960,.20,.45,.726],[1.040,.10,.45,.670]],ink,gloss,{e:2.6,seg:18});
  });
  // ---- the engine: block, wide ribbed covers, blower, one tall scoop over a pair of carburettors ----
  box(0,.520,.84,.40,.30,.66,ink,satin);form(0,[[.540,.27,.620,.760],[.562,.31,.610,.772],[1.090,.31,.610,.772],[1.112,.27,.620,.760]],...chrome,{e:5,seg:16});
  form(0,[[.580,.230,.760,.895],[.602,.275,.752,.908],[1.060,.275,.752,.908],[1.082,.230,.760,.895]],...chrome,{e:4,seg:hero?24:16});
  if(hi)for(let j=0;j<(close?8:4);j++)box(0,.830,.640+j*(close?.0550:.128),.298,.140,.014,...chrome);
  form(0,[[.655,.170,.905,.968],[.668,.195,.902,.978],[.985,.195,.902,.978],[1.000,.170,.905,.968]],...chrome,{e:5,seg:14});
  form(0,[[.650,.205,.985,1.100],[.664,.235,.980,1.112],[.940,.225,.980,1.090],[1.020,.170,.982,1.040],[1.036,.120,.985,1.020]],...chrome,{e:4,seg:16});
  if(!far){
   grid(g,range(2,u=>[[mix(-.092,.092,u),1.002,dz(.646)],[mix(-.092,.092,u),1.092,dz(.646)]]),deep,grille,true);if(hi)for(const y of [1.032,1.062])rod([[-.090,y,.644],[.090,y,.644]],.0045,...chrome,5);
   twin(()=>{
    // covers lying over on their banks
    const v=g.n;g.loft([[.540,.150],[.562,.185],[1.090,.185],[1.112,.150]].map(([d,w])=>({z:dz(d),x:0,w,top:.048,bot:-.048,e:3.6})),{seg:close?16:8,sub:1,c:steel,m:CHROME});if(close)for(let j=0;j<5;j++)g.box(-.052+j*.026,.050,dz(.826),.008,.010,.45,...chrome);
    const a=-.62,co=Math.cos(a),sn=Math.sin(a);for(let i=v;i<g.n;i++){const o=i*17,x=g.v[o],y=g.v[o+1],nx=g.v[o+3],ny=g.v[o+4];g.v[o]=.310+x*co-y*sn;g.v[o+1]=.704+x*sn+y*co;g.v[o+3]=nx*co-ny*sn;g.v[o+4]=nx*sn+ny*co;}
    // two bright tubes looping down from the front of the scoop to the block
    pipe([[.040,1.000,.640],[.060,.940,.540],[.075,.840,.500],[.130,.740,.500],[.200,.660,.520]],.024,...chrome);
    if(close)for(let j=0;j<4;j++)rod([[.385,.680,.60+j*.140],[.310,.800,.66+j*.115],[.140,.785,1.130]],.0062,ink,rubber,4);
    if(close)drum([.345,.742,.620],'y',[[.026,-.004],[.026,.026],[.020,.034],[.0005,.036]],...chrome,12);
   });
   drum([0,.830,.545],'z',[[.0005,-.046],[.044,-.046],[.070,-.040],[.070,.030]],...chrome);drum([0,.520,.530],'z',[[.0005,-.026],[.060,-.026],[.090,-.022],[.090,.045]],...chrome);
   twin(()=>grid(g,[[.073,.834],[.093,.520]].map(([x,y])=>[[x,y,dz(.504)],[x,y,dz(.566)]]),ink,rubber));
   // cooler, bulkhead with its servo, distributor, two hoses
   box(0,.560,.250,.70,.240,.060,ink,grille);form(0,[[.216,.60,.668,.712],[.232,.64,.664,.722],[.270,.64,.664,.722],[.286,.60,.668,.712]],...chrome,{e:5,seg:16});
   box(0,.620,1.372,1.20,.360,.018,ink,satin);drum([0,.800,1.165],'y',[[.044,-.10],[.050,0],[.050,.046],[.034,.066],[.0005,.068]],[.55,.05,.02],enamel,16);
   if(hi){drum([-.360,.700,1.310],'z',[[.086,-.05],[.092,0],[.086,.04]],...chrome,close?20:10);pipe([[-.150,.690,.290],[-.190,.690,.400],[-.110,.640,.520]],.026,ink,rubber);form(.420,[[.250,.15,.560,.690],[.266,.18,.550,.704],[.400,.18,.550,.704],[.416,.15,.560,.690]],ink,satin,{e:5});}
   // fuel cap in the middle of the tail; rear axle
   {const z=stern(0,.680,.016)[2]-dz(0);drum([0,.680,z],'z',[[.046,-.004],[.046,.014],[.034,.026],[.0005,.032]],...chrome);form(0,[[z-.02,.34,.450,.590],[z+.030,.34,.452,.588],[z+.036,.31,.465,.575]],ink,satin,{e:6});}
   rod([[-.62,G.rR,S.front+G.WB],[.62,G.rR,S.front+G.WB]],.042,ink,satin);drum([0,G.rR,S.front+G.WB+.05],'z',[[.130,-.10],[.130,.02],[.096,.066],[.0005,.084]],steel,METAL);
   // the bright bar across the middle of the mouth
   {const z=prow(0,.562,.040)[2]-dz(0);form(0,[[z-.030,.24,.542,.582],[z-.014,.25,.538,.586],[z-.006,.20,.550,.574]],...chrome,{e:3});}
  }
  for(const k of [0,1]){const R=k?G.rR:G.rF;hoop(ctx,k,[[R-.026,.0010],[R-.028,.0060],[R-.046,.0060],[R-.048,.0010]],[.66,.020,.016],enamel);}
 },
 };
}

export function openers22c(kit,{doors}){
 return {
 // Two long doors on a black cabin.
 bosshoss(ctx,parts){
  doors(ctx,parts,{seam:SEAM,post:1.900,hinge:[8,.876,.62,1.732],wide:[.440,.900],
   tub:{w:.74,y0:.330,d0:1.500,d1:3.100,cushion:.20,ty:.08,rug:[.030,.031,.034]}});
 },
 };
}

// What this file adds to the garage (roadload.js fetches it when one of its cars is wanted).
export const pack={shapes:SHAPES22C,wheels:WHEELS22C,features:features22c,openers:openers22c};
