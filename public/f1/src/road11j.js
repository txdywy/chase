// The dream car that a toy maker drew in 1971, brought back by the Red Line Club in 2011: a low coupe with full hips, a white roof,
// and no bonnet at all over a sixteen with a trumpet to every cylinder. In the form of road17.js, from photographs of the casting
// and the drawing on its card; it copies no real car. No scans, third-party meshes or badges.
import {clubTools} from './roadclub.js?v=5';
import {forms26} from './road26.js?v=3';
import {parts26} from './road26f.js?v=3';
const unit=t=>Math.min(1,Math.max(0,t)),smooth=t=>unit(t)**2*(3-2*unit(t)),mix=(a,b,t)=>a+(b-a)*t;
const bump=(v,w)=>Math.exp(-((v/w)**2));
const FINE=[[0,.03,.07,.12,.19,.28,.37,.46,.56,.66,.77,.88,1],[0,.08,.17,.30,.46,.62,.78,.90,1]];
// The opening over the engine: where it begins and ends, half its width.
const BAY=[.440,1.780],L0=4.620,half=d=>.560+.020*smooth((d-.4)/1.2);
const SEAM=[[2.120,.930],[2.090,.820],[2.096,.440],[2.112,.352],[2.140,.326],[3.080,.326],[3.112,.352],[3.150,.560],[3.180,.940]];

export const SHAPES11J={
 showoff:{
  thin:true,front:.850,length:L0,fairing:.12,crisp:.012,clearance:.036,ownDoors:true,eye:.10,
  shoulder:[.120,.090],sill:.280,flare:[0,.5,.6],sidewall:[.004,.004],
  shoulderAt(d){const e=1-smooth(d/.30),b=1-smooth((L0-d)/.34);return [.120-.066*e-.060*b,.090-.052*e-.044*b];},
  arches:[[.400,.014,0,1],[.432,.014,0,1]],
  body:[[0,.760,.720,.780],[.05,.800,.752,.808],[.18,.846,.800,.836],[.45,.890,.846,.862],[.85,.920,.872,.880],[1.30,.928,.880,.890],[1.75,.928,.880,.896],[2.20,.922,.874,.892],[2.60,.920,.872,.888],[2.90,.932,.884,.896],[3.20,.956,.906,.922],[3.55,.972,.922,.944],[3.90,.962,.914,.946],[4.25,.934,.888,.932],[4.48,.904,.858,.916],[L0,.872,.830,.900]],
  nose:[[.240,.170],[.320,.100],[.420,.050],[.520,.016],[.620,0],[.700,.012],[.750,.034]],
  tail:[[.300,.190],[.400,.100],[.500,.044],[.600,.012],[.700,0],[.800,.004],[.880,.022]],
  sweep:[.120,.080],
  roof:[[1.990,.930],[2.120,1.044],[2.250,1.154],[2.370,1.238],[2.500,1.290],[2.700,1.320],[2.900,1.322],[3.120,1.296],[3.340,1.238],[3.560,1.156],[3.760,1.070],[3.920,1.000],[4.020,.962]],pull:.070,
  cabin:{a:1.950,b:2.400,c:3.140,d:4.040,base:.760,roof:.540,door:3.140,quarter:3.170,taper:.40,crown:.040,round:.110,blend:.26,margin:[.920,.740],trim:.012,frit:.930,paint:'#e9e5da'},
  seat:2.760,trimming:['#e4dfd0','#cfc9b8'],cuts:FINE,
  lid:{start:BAY[0],end:BAY[1],half,open:.42},
  bonnet:(d,x,{yc,yh,t,f})=>yc+(yh-yc)*f*f+.012*bump(x,.30)*smooth((d-4.1)/.4),
  sideWidth(d,y,{w,t,top,axles}){
   // one long soft crease that climbs over the hip, flanks tucked in under it, lips round the wheels
   let o=0;axles.forEach(([a,r])=>{const q=Math.hypot(d-a,Math.max(0,y-r))-r;o=Math.max(o,.030*smooth((.120-q)/.095)*smooth((top-.020-y)/.10));});
   const c=y-mix(.680,.790,smooth((d-2.70)/.50)),e=smooth((d-.2)/.4)*(1-smooth((d-4.3)/.3));
   return w-.014-(c>0?.030*unit(c/.20)**1.6:.020*smooth(-c/.16))+e*.010*bump(c,.028)-.052*smooth((.50-y)/.24)+o;
  },
  hem:(d,open)=>Math.max(open,d<.45?mix(.330,.285,smooth(d/.45)):d>4.12?mix(.285,.360,smooth((d-4.12)/.48)):.285),floor:d=>d<.45?.320:d>4.2?.350:.270,
 },
};
export const WHEELS11J={
 // plated discs turned in rings round a small hub
 showoff:{polished:true,ribs:[.90,.70,.46],width:.0400,lip:.026,twist:0,dish:.012,cap:'#d9dcdf',caliper:'#1c1d20'},
};

export function features11j(kit){
 const {C,LIGHT,LENS,CHROME,METAL,steel,red,rubber,enamel,grille,seal,range,tint,grid}=kit;
 const {shop}=clubTools(kit),{blade,dense}=forms26(kit),{hoop,tag}=parts26(kit);
 const satin=C(.42,.1,.35),gloss=C(.16,.05,.89),deep=[.004,.005,.007],ink=[.010,.011,.013],coal=[.022,.023,.026],chrome=[steel,CHROME],amber=[.96,.36,.03],clear=[.80,.83,.86],ruby=[.74,.030,.022];
 // The bay lined in the body's colour, two eights end to end on one plated tray, two rows of trumpets.
 const sixteen=ctx=>{
  const {g,G,S,hero,close,hi,far,paint,PAINT,bonnet,dz,twin}=ctx,{rod,box,drum,tip}=shop(ctx),body=paint.map(v=>v*.62),A=S.front,[b0,b1]=BAY;
  const form=(x,rows,c,m,{e=4,seg=14}={})=>g.loft(rows.map(([d,w,bot,top])=>({x,z:dz(d),w,bot,top,e})),{seg:far?6:hero?seg:close?10:hi?6:4,sub:1,c,m});
  twin(()=>{
   grid(g,range(hi?7:3,t=>{const d=mix(b0,b1,t),x=half(d)-.004;return [[x,bonnet(d,x)[1]-.004],[x-.010,.740],[x-.040,.600],[x-.055,.430]].map(([u,y])=>[u,y,dz(d)]);}),body,PAINT,true);
   for(const o of [.600,1.190]){
    // a cover lying over on its bank, ribbed, bolted; a header diving away under it
    const v=g.n;g.loft([[0,.066],[.016,.088],[.484,.088],[.500,.066]].map(([d,w])=>({z:dz(o+d),x:0,w,top:.040,bot:-.040,e:3.4})),{seg:close?14:hi?8:5,sub:1,c:steel,m:CHROME});
    if(hero)for(let j=0;j<4;j++)g.loft([[-.006,.8],[0,1],[.006,.8]].map(([q,k])=>({z:dz(o+.085+j*.110+q),x:0,w:.074,top:.040+.010*k,bot:.030,e:3})),{seg:8,sub:1,c:steel,m:CHROME});
    const a=-.55,co=Math.cos(a),sn=Math.sin(a);for(let i=v;i<g.n;i++){const k=i*17,x=g.v[k],y=g.v[k+1],nx=g.v[k+3],ny=g.v[k+4];g.v[k]=.345+x*co-y*sn;g.v[k+1]=.800+x*sn+y*co;g.v[k+3]=nx*co-ny*sn;g.v[k+4]=nx*sn+ny*co;}
    if(close)for(let j=0;j<4;j++){const d=o+.070+j*.120;rod(close?[[.370,.700,d],[.440,.660,d+.012],[.470,.560,d+.03],[.450,.440,d+.06]]:[[.370,.700,d],[.470,.600,d],[.450,.440,d]],.024,...chrome,hero?9:close?6:4);}
   }
   // eight trumpets on this side, in pairs, each on its own flange
   for(let k=0;k<4;k++)for(const q of [-.055,.055]){const d=.725+k*.295+q-(k>1?.0:.0),x=.150;
    drum([x,.905,d],'y',far?[[.034,-.03],[.040,.150]]:hi?[[.040,-.030],[.040,-.012],[.029,-.006],[.028,.080],[.034,.116],[.045,.142],[.047,.150],[.041,.148],[.026,.110],...(close?[[.024,.040],[.0005,.040]]:[])].filter((_,i)=>close||![1,2,8].includes(i)):[[.032,-.03],[.044,.150]],...chrome,close?(hero?22:11):4);}
   if(close)rod([[.205,.960,.640],[.205,.960,1.700]],.0080,...chrome,close?7:5);
   if(close)for(let k=0;k<4;k++)rod([[.205,.960,.725+k*.295],[.150,.948,.725+k*.295]],.0060,...chrome,5);
   // bright leads from a pair of caps
   if(close)for(const o of [.600,1.190])for(let j=0;j<4;j++)rod([[.360,.838,o+.085+j*.110],[.300,.880,o+.110+j*.105],[.060,.905,1.150+(o<1?-.02:.02)]],.0055,red,enamel,5);
  });
  box(0,.560,1.120,.52,.36,1.20,coal,satin);form(0,[[.580,.24,.700,.850],[.604,.27,.690,.866],[1.706,.27,.690,.866],[1.730,.24,.700,.850]],...chrome,{e:5,seg:16});
  form(0,[[.620,.195,.850,.890],[.636,.210,.846,.898],[1.674,.210,.846,.898],[1.690,.195,.850,.890]],...chrome,{e:5,seg:14});
  // the tie between the two blocks, a cap each side of it, the drive in front
  drum([0,.905,1.150],'y',[[.050,-.01],[.056,.010],[.056,.056],[.040,.080],[.0005,.084]],[.50,.05,.02],enamel,close?18:5);
  drum([0,.760,.560],'z',[[.0005,-.030],[.070,-.030],[.092,-.022],[.092,.030]],...chrome,close?22:6);if(close)for(const x of [-.150,.150])drum([x,.700,.562],'z',[[.0005,-.030],[.044,-.028],[.050,-.020],[.050,.02]],...chrome,close?16:8);
  if(far)return;
  box(0,.660,.500,.86,.290,.050,ink,grille);box(0,.812,.500,.76,.034,.066,...chrome);if(close)drum([.180,.838,.500],'y',[[.028,-.01],[.028,.010],[.0005,.014]],...chrome,close?14:7);
  for(const [d,f] of [[b0+.004,false],[b1-.004,true]])grid(g,[.420,.62,1].map(k=>range(6,u=>{const x=mix(-half(d)+.006,half(d)-.006,u);return [x,k===1?bonnet(d,x)[1]-.004:k,dz(d)];})),body,PAINT,f);
  grid(g,range(2,t=>range(2,u=>[mix(-.55,.55,u),.425,dz(mix(b0,b1,t))])),coal,satin,true);
  // a painted bead round the opening
  const P=[...range(close?12:6,t=>[mix(b0,b1,t),half(mix(b0,b1,t))]),[b1,.30],[b1,0]];twin(()=>g.tube([[b0,0],[b0,.30],...P].map(([d,x])=>{const p=bonnet(d,x,.002);return [p[0],p[1],p[2]];}),.011,.009,{sides:close?6:4,c:paint,m:PAINT}));
 };
 return {
 showoff(ctx){
  const {g,G,S,hero,close,hi,far,paint,PAINT,bonnet,side,screen,rail,pane,dz,line,twin,blob,prow,stern}=ctx,{rod,box,drum}=shop(ctx);
  const shut=tint(paint,.14),n=hero?22:close?14:hi?8:4,A=S.front,Z=A+G.WB;
  sixteen(ctx);
  twin(()=>{
   // Nose: one dark slot from wing to wing with a square lamp at each end of it, a plated blade under that and a deep plated pan.
   blob(prow,[[-.02,.560,.690],[.700,.560,.690],[.770,.572,.680]],deep,satin,.004,{n,across:4,r0:0,r1:.020,rim:!hi?null:[.009,...chrome,.014]});
   if(hi)for(let i=0;i<(hero?16:close?11:5);i++){const x=.018+i*(hero?.030:close?.044:.095);grid(g,[.566,.684].map(y=>[-.0032,.0032].map(k=>prow(x+k,y,.012))),[.10,.104,.11],satin,true);}
   blob(prow,[[.520,.576,.676],[.534,.570,.682],[.720,.570,.682],[.744,.582,.670]],clear,LENS,.016,{n:close?10:5,across:close?4:2,r0:.012,r1:.016,rim:!hi?null:[.008,...chrome,.022]});
   if(hi)line(prow,[[.628,.574],[.628,.678]],.0050,...chrome,.022);
   blade(ctx,prow,0,far?[[.480,0],[.512,.056],[.544,0]]:[[.474,-.02],[.480,.030],[.496,.052],[.512,.058],[.528,.052],[.540,.030],[.546,-.02]],...chrome,{end:1.03,tuck:.024});
   grid(g,(far?[.482,.270]:hi?[.484,.470,.420,.350,.285,.262]:[.484,.380,.264]).map((y,k,all)=>range(close?14:5,t=>prow(mix(0,.830,t),y,(k?(k===all.length-1?.004:.020):.008)-(t>.99?.024:0)))),...chrome,true);
   if(hi)blob(prow,[[.560,.384,.440],[.720,.386,.438]],amber,LENS,.026,{n:close?8:4,across:3,r0:.016,r1:.018,rim:[.006,...chrome,.030]});
   // Tail: a bright band with two long lamps in it, the blade and the pan again.
   blob(stern,[[-.02,.606,.780],[.730,.606,.780],[.790,.622,.766]],...chrome,.008,{n,across:5,r0:0,r1:.026,rim:!hi?null:[.010,...chrome,.018]});
   blob(stern,[[.250,.650,.738],[.270,.642,.746],[.700,.642,.746],[.740,.656,.734]],ruby,LIGHT,.018,{n:close?12:6,across:close?5:3,r0:.014,r1:.024,rim:!hi?null:[.007,...chrome,.026]});
   if(hi)for(const x of [.410,.560])line(stern,[[x,.646],[x,.742]],.0060,...chrome,.028);
   blade(ctx,stern,0,far?[[.500,0],[.540,.050],[.580,0]]:[[.496,-.02],[.502,.034],[.520,.046],[.542,.050],[.564,.044],[.576,.030],[.580,-.02]],...chrome,{end:1.04,back:true,tuck:.024});
   grid(g,(far?[.502,.300]:hi?[.502,.488,.440,.380,.320,.300]:[.502,.400,.302]).map((y,k,all)=>range(close?12:5,t=>stern(mix(0,.830,t),y,(k?(k===all.length-1?.004:.018):.008)-(t>.99?.024:0)))),...chrome,false);
   if(far)return;
   // ---- cowl, doors with a flush handle, bright edges of the glass, the lid of the boot ----
   if(close)for(let j=0;j<12;j++){const x=.040+j*(close?.0460:.092);line(bonnet,[[1.838,x],[1.888,x-.002]],.0070,shut,seal,.004);}
   if(hi)line(side,dense(SEAM,close?.10:.18),.0046,shut,seal,.003);
   blob(side,[[2.950,.802,.832],[2.964,.796,.838],[3.080,.796,.838],[3.094,.802,.832]],...chrome,.008,{n:8,across:3,r0:.010,r1:.010});
   if(hi)g.tube([...range(8,t=>{const p=screen(0,mix(0,.97,t),.985);return [p[0]+.003,p[1]+.006,p[2]];}),...range(8,t=>{const p=screen(0,.985,mix(.97,0,t));return [p[0],p[1]+.006,p[2]];})],.0080,.0065,{sides:hero?6:4,c:steel,m:CHROME});
   if(close)rod([[.24,.915,1.930],[.30,.950,2.010],[.06,.985,2.080]],.0050,ink,satin,5);
   if(hi)line(bonnet,dense([[4.130,0],[4.130,.560],[4.165,.610],[4.560,.590]],.12),.0044,shut,seal,.004);
   // ---- plated chassis along the sill, pipes behind ----
   box(.770,.276,2.250,.120,.050,1.900,...chrome);
   if(close)for(const x of [.300,.400])drum([x,.320,4.520],'z',[[.0005,-.40],[.032,-.40],[.032,.10],[.027,.104],[.024,.06],[.0005,.05]],...chrome,close?16:8);
  });
  if(!far){
   box(0,.262,2.250,1.36,.030,1.90,...chrome);for(const [d,r] of [[A,G.rF],[Z,G.rR]])rod([[-.72,r,d],[.72,r,d]],.032,...chrome,close?12:5);
   drum([0,G.rR,Z],'z',[[.0005,-.15],[.100,-.12],[.135,-.02],[.110,.06],[.0005,.12]],steel,METAL,close?20:8);}
  if(hi)for(const k of [0,1]){const R=k?G.rR:G.rF;hoop(ctx,k,[[R-.030,.0010],[R-.032,.0060],[R-.056,.0060],[R-.058,.0010]],[.80,.80,.76],enamel);}
  if(hero)tag(ctx,.424,stern(0,.424,.018)[2],1,'SHOW 71',[.012,.012,.013],[.86,.86,.84],.220,.070);
 },
 };
}

export function openers11j(kit,{doors}){
 return {
 // Two long doors on a pale cabin.
 showoff(ctx,parts){doors(ctx,parts,{seam:SEAM,post:2.330,hinge:[8,.880,.62,2.120],wide:[.440,.880],tub:{w:.69,y0:.300,d0:2.020,d1:3.480,cushion:.18,ty:.06,rug:[.30,.28,.24]}});},
 };
}

// What this file adds to the garage (roadload.js fetches it when one of its cars is wanted).
export const pack={shapes:SHAPES11J,wheels:WHEELS11J,features:features11j,openers:openers11j};
