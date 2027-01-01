// The first small coupes of two sister makers that share a roof: the Chevrolet of 1969 and the Pontiac of 1967, drawn with the tools of
// roadchevelle.js. What they share is the level roof with a broad post behind, a side window without a centre post that closes in a forward
// slanting edge, a short boot and a hip over the hind wheel. The Chevrolet has a pressed line that streams back from the top of each wheel
// opening, a wide mouth of squares with a round lamp in each end, three upright gills and lamps in three parts; the Pontiac a beak between
// two openings in one loop of plate with two lamps in each, vent panes, and slits for lamps. Measured off square side views of the castings;
// what those do not show follows the published dimensions of the full-size cars. No badges.
import {coupeBay} from './road13.js?v=5';
import {base,blade,backlight,daylight,dense,draw,lamp,lips,mirror,seams,windscreen} from './roadchevelle.js?v=2';
const unit=t=>Math.min(1,Math.max(0,t)),smooth=t=>unit(t)**2*(3-2*unit(t)),mix=(a,b,t)=>a+(b-a)*t,bump=(v,w)=>Math.exp(-((v/w)**2));
const range=(n,f)=>Array.from({length:n+1},(_,i)=>f(i/n));
const EDGED=[[0,-.2],[.04,.62],[.40,.84],[.50,.98],[.62,1],[.90,.92],[.97,.60],[1,-.2]];
// The same shell and parts set lower (h < 0) or higher over the wheels: sink gives the shape, sunk what the parts are drawn with, so that all heights
// in the drawings stay those of the shell as it was measured.
export const sink=(S,h)=>{const up=(l,...k)=>l.map(r=>r.map((v,i)=>k.includes(i)?+(v+h).toFixed(4):v));return {...S,sill:S.sill+h,body:up(S.body,1,2),nose:up(S.nose,0),tail:up(S.tail,0),roof:up(S.roof,1),
 relief:S.relief&&((a,y,dir)=>S.relief(a,y-h,dir)),cuts:typeof S.cuts==='function'?(d,y1,y0,hero)=>S.cuts(d,y1-h,y0-h,hero).map(y=>y+h):S.cuts,
 bonnet:(d,x,o)=>S.bonnet(d,x,{...o,yc:o.yc-h,yh:o.yh-h})+h,sideWidth:(d,y,o)=>S.sideWidth(d,y-h,{...o,top:o.top-h,axles:o.axles.map(([a,r])=>[a,r-h*.5])}),
 hem:(d,open)=>Math.max(open,S.hem(d,0)+h),floor:d=>S.floor(d)+h};};
export const sunk=(ctx,h)=>{if(!h)return ctx;const of=new Map(),low=f=>{const q=(x,y,l)=>f(x,y+h,l);of.set(q,f);return q;},own={prow:low(ctx.prow),stern:low(ctx.stern),side:low(ctx.side)};
 return Object.assign(Object.create(ctx),own,{blob:(f,p,...r)=>of.has(f)?ctx.blob(of.get(f),p.map(([x,a,b])=>[x,a+h,b+h]),...r):ctx.blob(f,p,...r),line:(f,p,...r)=>of.has(f)?ctx.line(of.get(f),p.map(([x,y])=>[x,y+h]),...r):ctx.line(f,p,...r)});};
const satinOf=C=>C(.42,.1,.35),DEEP=[.006,.007,.008],INK=[.012,.013,.015];
const boxes=(...l)=>(a,y)=>l.reduce((s,[a0,a1,y0,y1,q,ra=.04,ry=.022])=>s+q*(a0<=0?1:smooth((a-a0)/ra))*smooth((a1-a)/ra)*smooth((y-y0)/ry)*smooth((y1-y)/ry),0);

// ---- the roof, as distances from the front axle ----
const roof=(f,L,o={})=>({
 roof:[[.840,1.034],[.970,1.138],[1.090,1.234],[1.170,1.283],[1.280,1.310],[1.500,1.327],[1.780,1.334],[2.040,1.328],[2.220,1.308],[2.380,1.266],[2.540,1.206],[2.700,1.142],[2.850,1.086],[2.950,1.054]].map(([x,y])=>[+(x+f).toFixed(3),y]),pull:.050,
 cabin:{a:f+.750,b:f+1.200,c:f+2.260,d:f+3.010,base:.780,roof:.600,door:f+1.960,quarter:f+2.300,drop:.200,crown:.028,round:.090,blend:.18,margin:[.930,.800],trim:.012,header:.052,pillarless:true,frit:.90},seat:f+1.60,...o,
});
const stern=(L,d)=>smooth((L-d)/.30);

// ==== the Chevrolet, 1969 ====
export const FC=.880,LC=4.640,LIDC=FC+.640;
const EDGEC=d=>mix(.640,.700,unit(d/1.5)),FACEC=boxes([0,.965,.505,.690,-.050,.022,.014]);
// the pressed lines: where they lie, how strong they are
const CREASE=d=>d<2.7?mix(.735,.700,unit((d-.88)/1.6)):mix(.760,.800,unit((d-2.9)/.5)),STRONG=d=>Math.max(smooth((d-.30)/.35)*(1-smooth((d-1.45)/1.25)),smooth((d-3.02)/.32)*(1-.35*smooth((d-4.2)/.4)));
const WC=d=>mix(.200,.360,unit(d/1.5));
// Rows along the flank that follow a pressed line at every station: two above it, two below, the rest shared out; over a wheel they close up on its edge.
const folds=line=>(d,y1,y0,hero)=>{const c=Math.min(line(d),y1-.05),k=[c+.045,c+.014,c-.012,c-.048],l=hero?[y1,mix(y1,k[0],.36),mix(y1,k[0],.70),...k,...[.18,.38,.58,.80,1].map(t=>mix(k[3],y0,t))]:[y1,mix(y1,k[0],.5),...k,...[.30,.65,1].map(t=>mix(k[3],y0,t))],n=l.length-1,s=Math.min(.007,(y1-y0)/n*.98);
 return l.map((y,i)=>Math.min(y1-i*s*.5,Math.max(y,y0+(n-i)*s)));};
export const shapeC69={
 ...base,front:FC,length:LC,fairing:.10,eye:.12,sidewall:[.018,.030],
 shoulder:[.105,.085],sill:.215,
 shoulderAt(d){const e=1-smooth(d/.28),b=1-stern(LC,d);return [.105-.050*e-.045*b,.085-.045*e-.040*b];},
 arches:[[.378,-.002,0,1],[.402,.004,0,1]],
 body:[[0,.722,.698,.864],[.04,.750,.726,.884],[.16,.792,.768,.904],[.42,.838,.812,.920],[.88,.884,.856,.930],[1.40,.922,.898,.924],[1.72,.936,.922,.914],[2.20,.946,.944,.900],[2.62,.956,.966,.902],[3.00,.976,.996,.918],[3.35,1.006,1.028,.940],[3.62,1.022,1.040,.948],[3.95,1.026,1.036,.940],[4.25,1.022,1.020,.918],[4.48,1.012,1.004,.890],[LC,.990,.972,.860]],
 nose:[[.245,.190],[.300,.120],[.380,.066],[.460,.040],[.520,.034],[.600,.028],[.680,.010],[.722,0]],
 tail:[[.330,.200],[.400,.120],[.480,.066],[.560,.040],[.660,.034],[.780,.030],[.880,.010],[.950,0],[.990,.004]],sweep:[.095,.050],
 relief(a,y,dir){return dir<0?FACEC(a,y)+.022*(1-smooth(a/.5))*smooth((y-.40)/.06):-.022*smooth((y-.670)/.018)*smooth((.872-y)/.018)*smooth((.93-a)/.03);},
 crease:{half:d=>WC(d)+.004,share:.50},cuts:folds(CREASE),
 bonnet(d,x,{yc,yh,f}){
  // a broad raised middle that widens to the cowl, where it stands open
  const lie=1-smooth((d-LIDC+.012)/.024),w=WC(d);return yc+(yh-yc)*f*f+lie*mix(.014,.052,smooth((d-.30)/1.0))*(1-smooth((x-w)/.050))*smooth((d-.20)/.20);
 },
 sideWidth(d,y,{w,top,axles}){
  const c=y-CREASE(d),k=STRONG(d);
  return w-.010-.026*unit(c/.20)**1.7+k*(.020*bump(c+.006,.020)-.026*smooth(-(c+.004)/.075))-(1-k)*.012*smooth(-c/.18)-.044*smooth((.46-y)/.24)-.012*bump(d-2.25,.62)*bump(y-.55,.22)+lips(axles,d,y,top-.03,.024,.110,-.004,.010);
 },
 hem:(d,open)=>Math.max(open,d<.46?mix(.300,.235,smooth(d/.42)):d>4.06?mix(.260,.385,smooth((d-4.06)/.45)):.220),floor:d=>d<.46?.290:d>4.1?.370:.205,
 ...roof(FC,LC),trimming:['#18191b','#2b2d30'],
};
const GLASSC=[[1.020,.986],[1.275,1.236,.05],[1.560,1.264],[1.900,1.262],[2.020,1.244,.10],[2.262,1.078,.05],[2.200,1.004,.06],[1.960,.984],[1.500,.978]].map(([x,y,r])=>[x+FC,y,r]);
// o: face (colour and material of the bumpers, the surround of the mouth and the lamps' rings), trim (lines round the windows), lens, chin (a black lip under the nose),
// lip (colour and material of the one on the tail), gill, doors ([colour and material of the ribs, of the panel]: hidden lamps), h (how much lower or higher than measured, as in sink)
export const partsC69=(o={})=>draw((whole,kit)=>{
 const {h=0}=o,ctx=sunk(whole,h);
 const {g,hero,close,hi,far,paint,PAINT,bonnet,side,dz,line,twin,blob,prow,stern}=ctx,{C,LIGHT,LENS,CHROME,METAL,steel,grille,seal,tint,grid}=kit;
 const satin=satinOf(C),chrome=[steel,CHROME],plate=o.face||chrome,trim=o.trim||chrome,amber=[.95,.30,.02],ruby=[.74,.030,.022],n=hero?20:close?14:6,bars=o.bars||[[.50,.51,.53],METAL];
 twin(()=>{
  // ---- the mouth: squares between two round lamps, all of it set back ----
  blob(prow,[[-.02,.512,.682],[.800,.512,.682],[.882,.522,.674]],...(o.mouth||[DEEP,grille]),.003,{n,across:4,r0:0,r1:.018,rim:!hi?null:[.0100,...plate,.012]});
  if(hi){for(let j=0;j<(close?6:3);j++){const y=mix(.532,.662,j/(close?5:2));line(prow,[[0,y],[.300,y],[.625,y]],close?.0050:.008,...bars,.014);}
   for(let j=0;j<(close?13:6);j++){const x=close?.024+j*.050:.05+j*.105;line(prow,[[x,.516],[x,.678]],.0046,...bars,.012);}}
  if(hi)blob(prow,[[.640,.516,.678],[.866,.518,.676]],...(o.mouth||[INK,satin]),.010,{n:close?14:6,across:3,r0:.016,r1:.020});
  if(o.doors){ // (the lamps hidden behind a pair of ribbed doors)
   blob(prow,[[.640,.520,.674],[.866,.522,.672]],...o.doors[1],.012,{n:close?14:6,across:4,r0:.010,r1:.018,rim:!hi?null:[.0085,...o.doors[0],.016]});
   if(hi)for(let j=0;j<(close?7:4);j++){const x=mix(.668,.840,j/(close?6:3));line(prow,[[x,.530],[x,.664]],.0110,...o.doors[0],.018);}if(hi)for(const y of [.572,.622])line(prow,[[.652,y],[.750,y],[.856,y]],.0050,...o.doors[0],.020);
  }else lamp(ctx,prow,.752,.597,.080,.016,{ring:1.12,...o.lens&&{glass:o.lens}});
  // ---- a slim bumper, below it a slot and a round lamp a side ----
  blade(ctx,prow,[[-.02,.398,.500,.066],[.120,.398,.500,.066],[.340,.400,.500,.062],[.600,.404,.500,.054],[.780,.408,.500,.046],[.880,.412,.498,.036],[.960,.420,.492,.022],[1.060,.434,.480,.006]],...plate,EDGED);
  if(hi)blob(prow,[[-.02,.310,.362],[.330,.310,.362],[.356,.320,.352]],DEEP,grille,.004,{n:6,across:2,r0:0,r1:.012});
  if(hi)lamp(ctx,prow,.545,.340,.036,.004,{glass:[.95,.62,.28]});
  if(o.chin&&hi){const at=(t,k)=>{const x=.80*t,p=prow(x,.262,0);return [x,mix(.262,.176,k)+.018*t*t,p[2]-mix(.004,.082,k)];};grid(g,range(close?12:6,t=>[0,.5,1].map(k=>at(t,k))),INK,satin,true);grid(g,range(close?12:6,t=>[at(t,1),[at(t,1)[0],at(t,1)[1]+.004,at(t,1)[2]+.060]]),INK,satin,true);}
  // ---- the tail: a hollow panel, a wide lamp of three parts in each half of it, a slim bumper, a turned-up lip ----
  blade(ctx,stern,[[-.02,.502,.620,.052],[.300,.502,.620,.052],[.600,.504,.620,.050],[.780,.508,.619,.043],[.870,.514,.616,.031],[.945,.524,.608,.014],[1.010,.536,.596,.004]],...plate,EDGED);
  blob(stern,[[.290,.692,.846],[.302,.684,.854],[.778,.686,.854],[.796,.694,.846]],INK,satin,.006,{n:close?12:5,across:3,r0:.010,r1:.010,rim:!hi?null:[.0085,...plate,.012]});
  for(const [a,b] of far?[[.310,.780]]:[[.312,.456],[.474,.618],[.636,.778]])blob(stern,[[a,.708,.830],[b,.710,.830]],ruby,LIGHT,.012,{n:close?8:4,across:3,r0:.012,r1:.012});
  if(close)blob(stern,[[.496,.744,.794],[.596,.744,.794]],[.80,.82,.84],LENS,.017,{n:5,across:2,r0:.008,r1:.008,rim:[.0038,...plate,.019]});
  if(hi)for(const [a,b,y,c] of [[.185,.330,.560,amber],[4.310,4.440,.690,ruby]])blob(side,[[a,y-.020,y+.020],[a+.008,y-.024,y+.024],[b-.008,y-.024,y+.024],[b,y-.020,y+.020]],c,LENS,.007,{n:6,across:2,r0:.005,r1:.005,rim:[.0050,...trim,.008]});
  // ---- three upright gills ahead of the hind wheel ----
  if(hi)for(let j=0;j<3;j++){const d=3.012+j*.052;blob(side,[[d,.500+j*.010,.716],[d+.034,.506+j*.010,.722]],...(o.gill||[INK,satin]),.005,{n:5,across:3,r0:.008,r1:.008,rim:[.0048,...(o.gill?o.gill:chrome),.009]});}
  // ---- the window ----
  daylight(whole,h?GLASSC.map(([d,y,r])=>[d,y+h,r]):GLASSC,{c:trim[0],m:trim[1],w:.0105});
  if(far)return;
  // the dark slot at the foot of the raised middle, the vents of the cowl, shut lines, handle, mirror, pipe
  line(bonnet,[...(hi?[[.115,0],[.120,.40],[.150,.605]]:[]),...range(close?12:4,t=>{const d=mix(.190,LIDC-.03,t);return [d,EDGEC(d)+.012];}),[LIDC,.660],[LIDC+.006,0]],.0060,DEEP,seal,.004);
  if(hi)blob((x,d,l)=>bonnet(d,x,l),[[-.02,LIDC+.014,LIDC+.060],[.350,LIDC+.014,LIDC+.060]],DEEP,satin,.004,{n:6,across:2,r0:0,r1:.010});
  if(hi)line(bonnet,dense([[3.990,0],[3.990,.640],[4.080,.670],[4.500,.650],[4.530,.590],[4.530,0]],.14),.0044,tint(paint,.14),seal,.004);
  if(hi)seams(ctx,[[1.725,.930],[1.690,.800],[1.670,.580],[1.688,.300],[1.716,.272],[2.850,.272],[2.890,.304],[2.900,.560],[2.878,.800],[2.872,.950]],side);
  blob(side,[[2.640,.842,.872],[2.652,.836,.878],[2.806,.836,.878],[2.818,.842,.872]],...trim,.012,{n:8,across:3,r0:.010,r1:.010});
  if(hi&&o.mirror!==false)mirror(ctx,1.880,.900,1.015+h,.85);
  if(hi){g.tube([[.560,.300+h,dz(4.10)],[.560,.300+h,dz(4.62)]],.030,.030,{sides:close?10:6,c:steel,m:CHROME});g.lathe([.560,.300+h,dz(4.621)],[[.024,0],[.0005,0]],{axis:'z',segs:8,c:DEEP,m:satin});}
  if(hi)line(side,[[1.36,.246],[2.20,.244],[3.13,.248]],.0130,...trim,.004);
 });
 ducktail(ctx,kit,{d0:LC-.245,d1:LC-.012,x1:.866,h:.052,c:o.lip});
 windscreen(ctx,...trim);backlight(ctx,{t0:.10,t1:.91,u0:.80,u1:.80,r:.08,c:trim[0],m:trim[1]});
 if(!far)g.box(0,.205+h,-.05,1.36,.04,2.0,INK,satin);
});
export const EDGE69=EDGEC;
// What stands in the open bay: h as above.
export const bayC69=(kit,api,h=0)=>coupeBay(kit,api,{LID:LIDC,EDGE:EDGEC,half:.600,high:.914+h,lip:9,D:.040,Y:h-.020,start:.118,shelf:-.050,floor:.300+h});
// A wide plate that rises from the end of the boot, bent down at its ends on to the wings. top: the height of its middle; drop: how much lower its ends lie;
// d0, d1: how far from the end of the car it begins and ends.
export const plateWing=(ctx,{grid},{L,x1,top,c,m,drop=.150,d0=.320,d1=.045,lean=.030,thick=.030})=>{
 const {g,hero,close,hi,far,bonnet,dz,twin}=ctx,N=hero?24:close?15:hi?8:4,sec=[[0,0],[.10,.55],[.55,1],[1,.86],[1,.33],[.55,.12],[.10,-.12],[0,0]],at=t=>top-drop*smooth((Math.abs(t)-.80)/.20);
 grid(g,range(N,u=>{const t=u*2-1,x=t*x1,y=at(t);return sec.map(([k,h])=>[x,y+h*thick-.012-(1-k)*lean,dz(mix(L-d0,L-d1,k))]);}),c,m,true);
 if(far)return;
 twin(()=>{const x=x1+.002,A=L-d0+.020,B=L-d1-.005,end=t=>mix(at(1)-lean+.006,at(1)+thick*.5,t),foot=d=>bonnet(d,Math.min(x1-.01,.80))[1]-.03,wall=X=>range(4,t=>{const d=mix(A,B,t);return [[X,foot(d),dz(d)],[X,end(t),dz(d)]];});
  grid(g,wall(x),c,m,false);grid(g,wall(x-.045),c,m,true);grid(g,range(2,t=>[0,1].map(v=>[x-.045*t,mix(foot(B),end(1),v),dz(B)])),c,m,true);grid(g,range(2,t=>[0,1].map(v=>[x-.045*t,mix(foot(A),end(0),v),dz(A)])),c,m,false);});
};
// A lip that grows out of the end of the boot and turns down over the ends of the wings.
const ducktail=(ctx,{grid},{d0,d1,x1,h,c,back=.020})=>{
 const {g,hero,close,hi,bonnet,dz,twin}=ctx,[ink,mat]=c||[ctx.paint,ctx.PAINT],n=hero?22:close?14:hi?7:3;
 twin(()=>{const at=x=>{const e=smooth((x-x1+.10)/.10),H=h*(1-.65*e),y=d=>bonnet(d,x)[1];return [[d0,-.002],[mix(d0,d1,.45),H*.22],[mix(d0,d1,.85),H*.80],[d1,H],[d1+back*.7,H-.004],[d1+back,H*.55],[d1+.004,-.060]].map(([d,l])=>[x,y(Math.min(d,d1))+l,bonnet(Math.min(d,d1),x)[2]+Math.max(0,d-d1)]);};
  grid(g,range(n,t=>at(x1*t)),ink,mat);const p=at(x1),q=p.reduce((a,v)=>a.map((k,i)=>k+v[i]/p.length),[0,0,0]);grid(g,[p,p.map(()=>q)],ink,mat);});
};

// ==== the Pontiac, 1967, lowered over big wheels, with a dark louvred lid and a blade on the boot ====
export const FB=.850,LB=4.620,LIDB=FB+.640;
const EDGEB=d=>mix(.560,.690,unit(d/1.5)),BROW=d=>d<2.4?mix(.800,.830,unit((d-.6)/1.6)):mix(.850,.890,unit((d-2.4)/1.0)),
 HIPS=d=>Math.max(smooth((d-.25)/.35)*(1-smooth((d-1.35)/.75)),smooth((d-2.75)/.45)*(1-.55*smooth((d-4.05)/.45)));
const FACEB=boxes([.060,.915,.530,.742,-.040,.030,.020]);
export const shapeB67={
 ...base,front:FB,length:LB,fairing:.10,eye:.12,sidewall:[.028,.036],
 shoulder:[.115,.080],sill:.235,
 shoulderAt(d){const e=1-smooth(d/.32),b=1-stern(LB,d);return [.115-.050*e-.050*b,.080-.036*e-.036*b];},
 arches:[[.380,.004,0,1],[.408,.012,0,1]],
 body:[[0,.800,.770,.846],[.05,.828,.798,.872],[.18,.862,.828,.898],[.45,.900,.858,.922],[.85,.934,.886,.936],[1.35,.954,.908,.928],[1.70,.956,.922,.916],[2.15,.952,.938,.900],[2.60,.958,.960,.904],[2.95,.972,.996,.926],[3.30,.996,1.030,.950],[3.59,1.012,1.040,.958],[3.95,1.018,1.030,.944],[4.25,1.010,1.008,.914],[4.46,.992,.984,.880],[LB,.950,.940,.842]],
 nose:[[.250,.230],[.310,.150],[.390,.076],[.460,.034],[.520,.012],[.600,.004],[.700,.004],[.770,.018],[.800,.032]],
 tail:[[.350,.230],[.420,.140],[.500,.080],[.580,.050],[.680,.034],[.800,.016],[.900,0],[.948,.004]],sweep:[.070,.050],
 relief(a,y,dir){return dir<0?FACEB(a,y)+.060*(1-smooth(a/.13))*smooth((y-.44)/.08)*.75:-.020*smooth((y-.630)/.016)*smooth((.838-y)/.016)*smooth((.94-a)/.03);},
 cuts:folds(BROW),
 bonnet(d,x,{yc,yh,f}){
  // a ridge down the middle that runs into the beak
  const lie=1-smooth((d-LIDB+.05)/.05);return yc+(yh-yc)*f*f+lie*(.030*(1-smooth(x/mix(.10,.20,unit(d/1.4))))+.010*(1-smooth((x-EDGEB(d)+.10)/.05))*smooth((d-.16)/.2));
 },
 sideWidth(d,y,{w,top,axles}){
  // a soft brow over each wheel, a flank that is drawn in between them
  const c=y-BROW(d),k=HIPS(d);
  return w-.010-.030*unit(c/.16)**1.7+k*(.012*bump(c+.012,.030)-.010*smooth(-(c+.01)/.10))-(1-k)*.010*smooth(-c/.2)-.056*smooth((.50-y)/.27)-.018*bump(d-2.20,.70)*bump(y-.60,.24)+lips(axles,d,y,top-.03,.022,.120,.010,.010);
 },
 hem:(d,open)=>Math.max(open,d<.46?mix(.300,.255,smooth(d/.42)):d>4.02?mix(.290,.400,smooth((d-4.02)/.45)):.240),floor:d=>d<.46?.300:d>4.0?.385:.225,
 ...roof(FB,LB,{seat:FB+1.62}),trimming:['#17181a','#2a2c2f'],
};
shapeB67.cabin={...shapeB67.cabin,c:FB+2.300,d:FB+2.990,quarter:FB+2.420,base:.770};
const GLASSB=[[.990,.968],[1.245,1.236,.04],[1.540,1.268],[1.950,1.266],[2.140,1.238,.14],[2.395,1.040,.04],[2.330,.984,.07],[1.960,.966],[1.500,.960]].map(([x,y,r])=>[x+FB,y,r]);
// o: lid (colour and material of the louvred insert), wing (the same for the blade), dark (what the lines round the windows are drawn in)
export const partsB67=(o={})=>draw((ctx,kit)=>{
 const {g,hero,close,hi,far,paint,PAINT,bonnet,side,pane,rail,dz,line,twin,blob,prow,stern}=ctx,{C,LIGHT,LENS,CHROME,METAL,steel,grille,seal,tint,grid}=kit;
 const satin=satinOf(C),chrome=[steel,CHROME],trim=o.dark||chrome,ruby=[.74,.030,.022],amber=[.95,.30,.02],n=hero?22:close?15:6,[ink,mat]=o.lid||[[.004,.0045,.005],C(.66,.03,.04)];
 twin(()=>{
  // ---- the loop of plate round both openings, parted by a beak; in each a grille of level bars and two lamps ----
  blob(prow,[[0,.462,.800],[.070,.470,.796],[.300,.484,.782],[.700,.490,.778],[.830,.510,.770],[.900,.560,.735]],...chrome,.010,{n:n+6,across:8,r0:0,r1:.060});
  blob(prow,[[.066,.560,.704],[.120,.544,.724],[.700,.546,.732],[.806,.566,.724],[.850,.600,.700]],DEEP,grille,.017,{n,across:5,r0:.040,r1:.050,rim:!hi?null:[.0070,...chrome,.022]});
  if(hi)for(let j=0;j<(close?6:3);j++){const y=mix(.568,.712,j/(close?5:2));line(prow,[[.092,y],[.260,y],[.445,y]],close?.0040:.007,[.34,.35,.37],METAL,.022);}
  for(const x of [.540,.714])lamp(ctx,prow,x,.640,.075,.020,{ring:1.08});
  if(hi)blob(prow,[[-.02,.330,.392],[.360,.330,.392],[.390,.340,.382]],DEEP,grille,.004,{n:6,across:2,r0:0,r1:.014});
  if(hi)blob(prow,[[.500,.348,.386],[.512,.340,.394],[.660,.344,.394],[.674,.352,.386]],amber,LENS,.006,{n:6,across:2,r0:.010,r1:.010,rim:[.0050,...chrome,.008]});
  // ---- the lid: a dark insert that runs to a point in front, a row of louvres along each side of it ----
  {const from=x=>.210+x*.55+1.75*x**2.6,half=d=>{let a=0,b=.570;for(let k=0;k<14;k++){const m=(a+b)/2;if(from(m)<d)a=m;else b=m;}return a;};
   grid(g,range(close?18:hi?8:4,t=>{const d=mix(.212,LIDB-.006,t),w=half(d);return range(close?12:5,u=>bonnet(d,u*w,.0065));}),ink,mat,false);}
  if(hi)for(let j=0;j<(close?9:4);j++){const d=.800+j*(close?.066:.148);grid(g,[[0,.001],[.012,.024],[.046,.018],[.050,.001]].map(([e,l])=>range(3,t=>{const x=mix(.330,.520,t),p=bonnet(d+e,x);return [p[0],p[1]+.007+l,p[2]];})),INK,satin,false);}
  // ---- the tail: two slits a side in a hollow panel, a slim bumper, a blade that stands up from the boot ----
  blade(ctx,stern,[[-.02,.490,.600,.052],[.300,.490,.600,.052],[.600,.492,.600,.049],[.760,.498,.598,.042],[.850,.506,.594,.030],[.920,.518,.584,.013],[.985,.530,.572,.004]],...chrome,EDGED);
  if(hi)blob(stern,[[-.02,.636,.832],[.800,.638,.832],[.830,.650,.822]],INK,satin,.004,{n:close?12:6,across:3,r0:0,r1:.014});
  for(const y of [.690,.775])blob(stern,[[.330,y-.022,y+.022],[.344,y-.028,y+.028],[.784,y-.026,y+.030],[.800,y-.020,y+.024]],ruby,LIGHT,.010,{n:close?12:5,across:2,r0:.010,r1:.010,rim:!hi?null:[.0068,...chrome,.014]});
  if(hi)for(const [a,b,y,c] of [[.230,.340,.560,amber],[4.290,4.400,.700,ruby]])blob(side,[[a,y-.018,y+.018],[a+.008,y-.022,y+.022],[b-.008,y-.022,y+.022],[b,y-.018,y+.018]],c,LENS,.007,{n:6,across:2,r0:.006,r1:.006,rim:[.0045,...chrome,.008]});
  // ---- the window with its vent pane ----
  daylight(ctx,GLASSB,{c:trim[0],m:trim[1],w:.0100});
  if(far)return;
  if(hi){const at=(d,y,l)=>{const q=pane(d,Math.min(y,rail(d)[1]-.004));return [q[0]+l,q[1],q[2]];};line(at,[[FB+1.330,.972],[FB+1.385,1.11],[FB+1.420,1.255]],.0125,...trim,.0076,true);}
  // ---- two scoops ahead of the hind wheel, one over the other ----
  if(hi)for(const [y0,y1] of [[.620,.700],[.722,.800]]){const a=FB+2.045,b=FB+2.215,at=(u,v)=>side(mix(a,b,u),mix(y0,y1,v),.002+.030*smooth(Math.min(v,1-v)/.16)*(1-unit((u-.10)/.9)**1.7));grid(g,range(close?9:4,u=>range(close?7:4,v=>at(u,v))),paint,PAINT,true);grid(g,[range(close?7:4,v=>at(0,v)),range(close?7:4,v=>side(a+.004,mix(y0,y1,v),.001))],DEEP,grille,true);}
  line(bonnet,[...(hi?[[.120,0],[.150,.30],[.200,.470]]:[]),...range(close?12:4,t=>{const d=mix(.260,LIDB-.03,t);return [d,EDGEB(d)+.010];}),[LIDB,.660],[LIDB+.004,0]],.0060,DEEP,seal,.004);
  if(hi)line(bonnet,dense([[3.990,0],[3.990,.610],[4.080,.640],[4.440,.620],[4.480,.560],[4.480,0]],.14),.0044,tint(paint,.14),seal,.004);
  if(hi)seams(ctx,[[1.690,.920],[1.655,.800],[1.632,.580],[1.650,.310],[1.680,.284],[2.830,.284],[2.866,.316],[2.876,.560],[2.852,.800],[2.846,.940]],side);
  blob(side,[[2.620,.846,.876],[2.632,.840,.882],[2.790,.840,.882],[2.802,.846,.876]],...chrome,.012,{n:8,across:3,r0:.010,r1:.010});
  if(hi){g.tube([[.520,.330,dz(4.08)],[.520,.330,dz(4.58)]],.036,.036,{sides:close?10:6,c:steel,m:CHROME});g.lathe([.520,.330,dz(4.581)],[[.030,0],[.0005,0]],{axis:'z',segs:8,c:DEEP,m:satin});}
 });
 plateWing(ctx,kit,{L:LB,x1:.820,top:1.120,c:o.wing?.[0]||INK,m:o.wing?.[1]||satin});
 windscreen(ctx,...trim);backlight(ctx,{t0:.10,t1:.90,u0:.82,u1:.78,r:.08,c:trim[0],m:trim[1]});
 if(!far)g.box(0,.225,-.05,1.36,.04,2.0,INK,satin);
});

// ==== the Pontiac, 1969: the roof, the doors and the boot of the Chevrolet above; its own nose with a plated beak round two deep openings and a pair of
// lamps a side in the painted panel beside it, its own flank with one long line, two scoops low behind the front wheel, two slits a side for lamps ====
export const FP=.875,LP=4.655,LIDP=FP+.640;
const EDGEP=d=>mix(.590,.690,unit(d/1.5)),LINEP=d=>d<2.6?mix(.640,.600,unit((d-.15)/2.0)):mix(.790,.830,unit((d-2.83)/.6)),
 FIRMP=d=>Math.max(smooth((d-.05)/.30)*(1-smooth((d-1.83)/1.1)),smooth((d-2.97)/.35)*(1-.45*smooth((d-4.1)/.4)));
const FACEP=boxes([.030,.362,.444,.696,-.058,.030,.020],[.432,.592,.478,.682,-.030,.024,.018],[.600,.772,.484,.682,-.030,.024,.018]);
export const shapeP69={
 ...base,front:FP,length:LP,fairing:.10,eye:.12,sidewall:[.018,.030],
 shoulder:[.120,.090],sill:.215,
 shoulderAt(d){const e=1-smooth(d/.34),b=1-stern(LP,d);return [.120-.058*e-.052*b,.090-.046*e-.042*b];},
 arches:[[.378,-.002,0,1],[.392,.002,0,1]],
 body:[[0,.760,.716,.850],[.05,.784,.744,.876],[.18,.816,.788,.900],[.42,.852,.828,.920],[.875,.894,.872,.932],[1.375,.926,.902,.926],[1.715,.938,.922,.916],[2.195,.946,.942,.902],[2.615,.954,.962,.902],[2.995,.972,.990,.918],[3.345,1.000,1.020,.938],[3.620,1.014,1.032,.946],[3.945,1.016,1.028,.936],[4.25,1.006,1.010,.912],[4.50,.990,.988,.880],[LP,.966,.954,.848]],
 nose:[[.250,.130],[.310,.096],[.380,.070],[.440,.050],[.520,.034],[.600,.022],[.680,.008],[.730,0],[.756,.012]],
 tail:[[.340,.210],[.410,.120],[.490,.062],[.570,.036],[.670,.028],[.790,.022],[.890,.006],[.945,0],[.968,.004]],sweep:[.130,.060],
 relief(a,y,dir){return dir<0?FACEP(a,y)+.085*(1-smooth((a-.345)/.050))*smooth((y-.385)/.050)*(1-.30*smooth(a/.36))+.018*(1-smooth(a/.05))*smooth((y-.42)/.05):-.020*smooth((y-.655)/.018)*smooth((.850-y)/.018)*smooth((.93-a)/.03);},
 cuts:folds(LINEP),
 bonnet(d,x,{yc,yh,f}){
  // a spine from the beak to the glass, two raised mouths near the nose that sink towards the cowl
  const lie=1-smooth((d-LIDP+.05)/.05),n=smooth((d-.500)/.022)*(1-smooth((d-.580)/.560));
  return yc+(yh-yc)*f*f+lie*(.016*(1-smooth(x/mix(.05,.14,unit(d/1.4))))*smooth((d-.02)/.2)+.044*n*(1-smooth((Math.abs(x-.255)-.085)/.040)));
 },
 sideWidth(d,y,{w,top,axles}){
  const c=y-LINEP(d),k=FIRMP(d);
  return w-.010-.036*unit(c/.24)**1.6+k*(.014*bump(c+.004,.024)-.026*smooth(-(c+.004)/.10))-(1-k)*.014*smooth(-c/.18)-.044*smooth((.46-y)/.24)-.012*bump(d-2.27,.62)*bump(y-.55,.22)+lips(axles,d,y,top-.03,.020,.110,0,.010);
 },
 hem:(d,open)=>Math.max(open,d<.52?mix(.300,.235,smooth(d/.46)):d>4.06?mix(.260,.375,smooth((d-4.06)/.48)):.220),floor:d=>d<.52?mix(.420,.290,smooth((d-.22)/.20)):d>4.08?.360:.205,
 ...roof(FP,LP),trimming:['#1b1b1e','#101012'],
};
// o: h (as in sink), wing (colour and material of the blade; false: none), lamp (what the lamps are glazed with)
export const partsP69=(o={})=>draw((whole,kit)=>{
 const {h=0}=o,ctx=sunk(whole,h),{g,hero,close,hi,far,paint,PAINT,bonnet,side,dz,line,twin,blob,prow,stern}=ctx,{C,LIGHT,LENS,CHROME,METAL,steel,grille,seal,tint,grid}=kit;
 const satin=satinOf(C),chrome=[steel,CHROME],own=[paint,PAINT],ruby=[.74,.030,.022],amber=[.95,.30,.02],n=hero?22:close?15:6;
 twin(()=>{
  // ---- the beak: one loop of plate round two openings, parted by a post that stands forward ----
  if(far)blob(prow,[[.050,.470,.670],[.345,.470,.670]],DEEP,grille,.004,{n:4,across:1,r0:0,r1:0});
  else{
   blob(prow,[[.028,.440,.700],[.120,.440,.700],[.330,.444,.696],[.368,.450,.690]],DEEP,grille,.022,{n:n+4,across:6,r0:0,r1:.004});
   for(let j=0;j<(close?6:3);j++){const y=mix(.482,.658,j/(close?5:2));line(prow,[[.074,y],[.200,y],[.328,y]],close?.0040:.007,[.20,.21,.22],METAL,.030);}
   if(close)for(let j=0;j<6;j++)line(prow,[[.098+j*.042,.468],[.098+j*.042,.672]],.0030,[.17,.18,.19],METAL,.029);
   // (the plate: over the openings, down the outer edge, below them, and up the middle)
   const band=(p,w,l)=>line(prow,dense(p,close?.05:.12),w,...chrome,l);
   band([[0,.708],[.190,.706],[.350,.698],[.374,.672],[.376,.570],[.372,.462],[.350,.436],[.190,.430],[0,.428]],.0400,.020);band([[0,.432],[0,.704]],.064,.026);
  }
  // ---- two round lamps a side, each in its own hollow with a rounded frame ----
  for(const [x,r] of [[.512,.070],[.686,.068]]){if(hi)blob(prow,[[x-.078,.502,.660],[x-.066,.490,.672],[x+.066,.492,.672],[x+.078,.504,.660]],[.60,.61,.62],CHROME,.002,{n:close?9:5,across:3,r0:.012,r1:.012});lamp(ctx,prow,x,.581,r,.012,{ring:1.10,...o.lamp&&{glass:o.lamp}});}
  // ---- a line of shadow under the painted panel, small lamps low in the corner, a slot in the middle ----
  if(hi)line(prow,dense([[.400,.420],[.600,.424],[.800,.436],[.880,.452]],.08),.0065,tint(paint,.16),seal,.003);
  if(hi)blob(prow,[[.520,.326,.374],[.534,.318,.382],[.670,.322,.384],[.684,.330,.376]],amber,LENS,.005,{n:close?8:5,across:2,r0:.010,r1:.010,rim:[.0055,...chrome,.008]});
  if(hi)blob(prow,[[-.02,.322,.376],[.330,.322,.376],[.360,.332,.366]],DEEP,grille,.004,{n:6,across:2,r0:0,r1:.012});
  // ---- the tail: two slits a side, a slim bumper ----
  blade(ctx,stern,[[-.02,.506,.616,.054],[.300,.506,.616,.054],[.600,.508,.616,.051],[.770,.512,.615,.044],[.858,.518,.612,.031],[.930,.528,.604,.014],[.995,.540,.592,.004]],...chrome,EDGED);
  if(hi)blob(stern,[[-.02,.664,.842],[.790,.666,.842],[.812,.676,.832]],...own,.002,{n:close?10:5,across:3,r0:0,r1:.012});
  for(const y of [.712,.794])blob(stern,[[.330,y-.022,y+.022],[.344,y-.029,y+.029],[.782,y-.027,y+.029],[.798,y-.020,y+.022]],ruby,LIGHT,.010,{n:close?12:5,across:2,r0:.010,r1:.010,rim:!hi?null:[.0072,...chrome,.014]});
  if(hi)for(const [a,b,y,c] of [[.225,.335,.520,amber],[4.315,4.435,.690,ruby]])blob(side,[[a,y-.018,y+.018],[a+.008,y-.022,y+.022],[b-.008,y-.022,y+.022],[b,y-.018,y+.018]],c,LENS,.007,{n:6,across:2,r0:.005,r1:.005,rim:[.0045,...chrome,.008]});
  // ---- the window ----
  daylight(whole,GLASSC.map(([d,y,r])=>[d-FC+FP,y+h,r]),{...{c:chrome[0],m:chrome[1]},w:.0105});
  if(far)return;
  // ---- the mouths on the lid: black, open to the front ----
  if(hi)blob((x,l1,l)=>{const p=bonnet(.500,x),q=bonnet(.524,x);return [x,mix(p[1],q[1],l1)+.001,mix(p[2],q[2],l1)-.014-l];},[[.178,.12,.60],[.190,.10,.86],[.320,.10,.86],[.332,.12,.60]],DEEP,grille,.002,{n:close?9:5,across:2,r0:.010,r1:.010});
  // ---- two scoops low behind the front wheel ----
  if(hi)for(const [y0,y1] of [[.430,.500],[.530,.602]]){const a=1.355,b=1.615,at=(u,v)=>side(mix(a,b,u)+.030*(1-v)*0,mix(y0,y1,v),.002+.030*smooth(Math.min(v,1-v)/.20)*(1-unit((u-.12)/.88)**1.6));grid(g,range(close?9:4,u=>range(close?7:4,v=>at(u,v))),paint,PAINT,true);grid(g,[range(close?7:4,v=>at(0,v)),range(close?7:4,v=>side(a+.005,mix(y0,y1,v),.001))],DEEP,grille,true);}
  line(bonnet,[...(hi?[[.095,0],[.120,.30],[.170,.500]]:[]),...range(close?12:4,t=>{const d=mix(.220,LIDP-.03,t);return [d,EDGEP(d)+.012];}),[LIDP,.660],[LIDP+.006,0]],.0060,DEEP,seal,.004);
  if(hi)line(bonnet,dense([[3.985,0],[3.985,.640],[4.075,.670],[4.500,.640],[4.540,.580],[4.540,0]],.14),.0044,tint(paint,.14),seal,.004);
  if(hi)seams(ctx,[[1.720,.930],[1.685,.800],[1.665,.580],[1.683,.300],[1.711,.272],[2.845,.272],[2.885,.304],[2.895,.560],[2.873,.800],[2.867,.950]],side);
  blob(side,[[2.635,.836,.866],[2.647,.830,.872],[2.801,.830,.872],[2.813,.836,.866]],...chrome,.012,{n:8,across:3,r0:.010,r1:.010});
  if(hi)mirror(ctx,1.875,.900,1.015+h,.85);
  if(hi){for(const x of [.500,.580]){g.tube([[x,.290+h,dz(4.10)],[x,.290+h,dz(4.630)]],.030,.030,{sides:close?10:6,c:steel,m:CHROME});g.lathe([x,.290+h,dz(4.631)],[[.024,0],[.0005,0]],{axis:'z',segs:8,c:DEEP,m:satin});}}
  if(hi)line(side,[[1.355,.246],[2.195,.244],[3.125,.248]],.0130,...chrome,.004);
 });
 if(o.wing!==false)plateWing(whole,kit,{L:LP,x1:.850,top:1.108+h,c:o.wing?.[0]||paint,m:o.wing?.[1]||PAINT,drop:.110,d0:.300,d1:.020,lean:.036,thick:.030});
 windscreen(ctx,...chrome);backlight(ctx,{t0:.10,t1:.91,u0:.80,u1:.80,r:.08,c:chrome[0],m:chrome[1]});
 if(!far)g.box(0,.205+h,-.05,1.36,.04,2.0,INK,satin);
});
export const bayP69=(kit,api,h=0)=>coupeBay(kit,api,{LID:LIDP,EDGE:EDGEP,half:.560,high:.914+h,lip:9,D:.110,Y:h-.030,start:.100,shelf:-.050,floor:.300+h});
