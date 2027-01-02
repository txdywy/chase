// The personal luxury coupe of 1969, one of the 2012 Red Line Club releases, in the form of road13.js: a tall upright grille
// that stands out between hidden lamps, wings that run forward past it, a covered roof with broad rear quarters and the round
// of a spare wheel in the lid of the boot. From photographs of the casting and published dimensions; no scans, third-party
// meshes or badges.
import {clubTools} from './roadclub.js?v=5';
import {forms26} from './road26.js?v=4';
import {parts26} from './road26f.js?v=4';
import {coupeBay} from './road13.js?v=5';
const unit=t=>Math.min(1,Math.max(0,t)),smooth=t=>unit(t)**2*(3-2*unit(t)),mix=(a,b,t)=>a+(b-a)*t;
const bump=(v,w)=>Math.exp(-((v/w)**2));
const FINE=[[0,.03,.07,.12,.18,.26,.35,.44,.53,.62,.71,.81,.90,1],[0,.08,.17,.30,.46,.62,.78,.90,1]];
// Half the width of the bonnet and its rear edge; half the width of the raised middle of the boot.
const EDGE=d=>mix(.655,.735,unit(d/1.5)),LID=1.540,HUMP=d=>mix(.250,.375,smooth((d-4.12)/.75));
const SEAM=[[1.990,.830],[1.972,.800],[1.968,.260],[1.990,.236],[3.330,.236],[3.352,.258],[3.360,.850]];
const L0=5.340;

export const SHAPES12={
 mark3:{
  thin:true,front:.935,length:L0,fairing:.10,crisp:.012,clearance:.040,ownDoors:true,eye:.10,
  shoulder:[.046,.038],sill:.215,flare:[0,.5,.6],sidewall:[.004,.004],
  shoulderAt(d){const e=1-smooth(d/.22),b=1-smooth((L0-d)/.30);return [.046-.020*e-.014*b,.038-.014*e-.010*b];},
  arches:[[.392,.012,0,1],[.392,.012,0,1]],
  body:[[0,.812,.812,.930],[.05,.830,.826,.944],[.16,.846,.836,.956],[.40,.864,.846,.970],[.85,.882,.858,.986],[1.30,.892,.866,.994],[1.75,.892,.870,.998],[2.40,.884,.868,.998],[3.10,.884,.868,.998],[3.45,.886,.882,.998],[3.80,.884,.892,.996],[4.30,.872,.884,.988],[4.80,.850,.866,.970],[5.12,.828,.848,.954],[5.28,.812,.834,.944],[L0,.796,.820,.936]],
  nose:[[.330,.130],[.400,.100],[.470,.080],[.540,.074],[.640,.060],[.720,.050],[.790,.040],[.812,.050]],
  tail:[[.330,.110],[.420,.070],[.500,.046],[.600,.030],[.700,.014],[.780,.004],[.830,.004]],
  sweep:[-.045,-.012],
  roof:[[1.900,.950],[2.060,1.090],[2.210,1.212],[2.330,1.294],[2.440,1.326],[2.700,1.342],[3.050,1.346],[3.400,1.338],[3.560,1.318],[3.680,1.274],[3.820,1.170],[3.980,1.036],[4.080,.950]],pull:.050,
  cabin:{a:1.830,b:2.380,c:3.600,d:4.130,base:.812,roof:.640,door:3.352,quarter:3.500,taper:.150,slant:true,crown:.024,round:.080,blend:.20,margin:[.930,.800],trim:.012,header:.080,frit:.920,paint:'#101114',cap:'#101114',matt:true},
  seat:2.98,trimming:['#1b1c1f','#2a2b2f'],cuts:FINE,
  bonnet(d,x,{yc,yh,t,f}){
   // a high middle that broadens from the grille to the screen, a hollow beside it, the wings standing up again at their edges; the round of the spare wheel runs into the boot
   const on=smooth((d-.02)/.05)*(1-smooth((d-LID)/.10)),X=mix(.300,.440,unit(d/1.5)),r=smooth((d-4.10)/.20)*(1-.35*smooth((d-L0+.08)/.08)),H=HUMP(d);
   return yc+(yh-yc)*f*f+on*.026*(1-smooth((x-X+.030)/.060))-on*.014*bump(x-.590,.110)+.010*bump(x-.900,.046)*smooth((d-.02)/.1)+r*.040*(1-smooth((x-H+.045)/.070))-r*.012*bump(x-.640,.120);
  },
  sideWidth(d,y,{w,t,top,axles}){
   let o=0;axles.forEach(([a,r])=>{const q=Math.hypot(d-a,Math.max(0,y-r))-r;o=Math.max(o,.012*smooth((.070-q)/.050)*smooth((top-.010-y)/.09));});
   // a flat, upright flank under a sharp edge; it swells a little over the rear wheel and tucks in at the foot
   const c=y-.800,k=smooth((d-.10)/.3)*(1-smooth((d-5.20)/.12));
   return w-.004-.010*smooth(c/.06)-.044*smooth((.42-y)/.22)+k*.007*bump(c,.016)-k*.010*bump(y-.62,.16)+.008*smooth((d-3.30)/.40)*(1-smooth((d-4.60)/.50))*bump(y-.70,.14)+o;
  },
  hem:(d,open)=>Math.max(open,d<.56?mix(.340,.240,smooth(d/.55)):d>4.35?mix(.240,.350,smooth((d-4.35)/.80)):.215),floor:d=>d<.56?.330:d>4.6?.360:.205,
 },
};
export const WHEELS12={
 // five bright wedges, broad at the lip, over a dark well
 mark3:{count:5,width:.0400,lip:.030,twist:0,caliper:'#1c1d20',dish:.012,polished:true,hub:true,taper:[.45,.80,1.45,2.30],cap:'#d9dcdf'},
};

export function features12(kit){
 const {C,LIGHT,LENS,CHROME,METAL,steel,red,enamel,grille,seal,range,tint,grid,lin}=kit;
 const {shop}=clubTools(kit),{dense}=forms26(kit),{hoop,tag}=parts26(kit);
 const satin=C(.42,.1,.35),gloss=C(.16,.05,.89),deep=[.004,.005,.007],ink=[.010,.011,.013],coal=[.022,.023,.026],chrome=[steel,CHROME],amber=[.98,.36,.02],cover=[.016,.017,.020],cloth=C(.50,.04,.20);
 const beam=(ctx,f,a,b,n,sec,c,m,shape=(u,s)=>s)=>grid(ctx.g,range(n,t=>{const u=mix(a,b,t);return sec.map(s=>{const [y,l]=shape(u,s);return f(u,y,l);});}),c,m,(sec[0][0]<sec.at(-1)[0])!==(f===ctx.rear||f===ctx.stern));
 return {
 mark3(ctx){
  const original=ctx.S.continental6266;
  const {g,G,S,hero,close,hi,far,paint,PAINT,bonnet,side,screen,rail,pane,dz,line,twin,blob,prow,stern}=ctx,{rod,box,drum}=shop(ctx);
  const shut=tint(paint,.14),n=hero?16:close?14:hi?12:4,A=S.front,Z=A+G.WB;
  // ---- grille: a tall plated shell with its upper corners cut, upright bars in a dark mouth ----
  {const R=[[0,.330],[.150,.330],[.236,.344],[.262,.380],[.274,.560],[.288,.740],[.276,.790],[.200,.866],[.110,.882],[0,.886]],cy=.600,at=(k,d)=>[...R,...R.slice(1,-1).reverse().map(([x,y])=>[-x,y]),R[0]].map(([x,y])=>[x*k,cy+(y-cy)*k,dz(d)]);
   const F=-.098,ring=[[1,.110],[1,F+.014],[.985,F],[.925,F-.004],[.885,F+.012],[.878,F+.060]];
   grid(g,ring.map(([k,d])=>at(k,d)),...chrome,true);
   const M=R.map(([x,y])=>[x*.89,cy+(y-cy)*.89]);grid(g,[-1,0,1].map(s=>M.map(([x,y])=>[s*x,y,dz(F+.052)])),coal,satin,true);
   if(original&&!far){
    // Seven cast flutes with rounded shoulders and capped ends at the rake of the shell.
    const profile=[[-.024,-.042],[-.022,-.069],[-.016,-.083],[0,-.086],[.016,-.083],[.022,-.069],[.024,-.042]];
    for(let j=-3;j<=3;j++){
     const x=.067*j,k=Math.abs(j),lo=.369+.022*smooth((k-1)/2),high=.842-.065*smooth((k-1)/2);
     const rows=profile.map(([u,d])=>[[lo,-.042],[lo+.009,d+.006],[lo+.018,d],[high-.016,d],[high-.007,d+.006],[high,-.042]]
      .map(([y,z])=>[x+u,y,dz(z+.004*k)]));
     grid(g,rows,[.61,.62,.60],kit.C(.265,.79,.34),true);
    }
   }else if(!far){const N=close?8:5,top=x=>x<.098?.846:mix(.838,.770,unit((x-.098)/.147)),bot=x=>x<.13?.366:mix(.366,.400,unit((x-.13)/.10));
    for(let j=-N;j<=N;j++){const x=j*.232/N,r=close?.0062:.009;box(x,(bot(Math.abs(x))+top(Math.abs(x)))/2,F+.030,r*1.7,top(Math.abs(x))-bot(Math.abs(x)),.036,...chrome);}
    box(0,.600,F+.010,.020,.500,.022,...chrome);}
  }
  twin(()=>{
   // ---- nose: lids in the body's colour over the lamps, a clear lamp in the tip of each wing ----
   if(hi){line(prow,[[.330,.586],[.330,.768],[.860,.772],[.874,.752],[.874,.600],[.858,.584],[.330,.586]],.0060,shut,seal,.004);line(prow,[[.340,.672],[.860,.674]],.0045,shut,seal,.004);}
   blob(prow,[[.345,.532,.572],[.870,.532,.572]],coal,satin,.003,{n:close?8:3,across:2,r0:0,r1:0,rim:null});
   if(hi)for(const y of [.541,.552,.563])line(prow,[[.350,y],[.600,y],[.866,y]],.0032,...chrome,.010);
   blob(side,[[.020,.600,.770],[.034,.592,.778],[.076,.592,.778],[.092,.602,.770]],[.84,.85,.86],LENS,.010,{n:8,across:3,r0:.008,r1:.008,rim:far?null:[.008,...chrome,.012]});
   // Bumper: a deep plated blade from the grille round the end of the wing, a slot low in it.
   beam(ctx,prow,.250,1.180,n,(far?[[.520,.010],[.440,.070],[.330,-.02]]:[[.528,.000],[.524,.046],[.508,.070],[.460,.078],[.420,.074],[.392,.064],[.360,.052],[.336,.028],[.320,-.03]]),...chrome,(u,[y,l])=>{const k=smooth((u-.84)/.30);return [y+.016*k*unit((.50-y)/.16),l>0?l*mix(1,.42,k)*(.25+.75*smooth((1.19-u)/.05)):l];});
   blob(prow,[[.420,.386,.422],[.450,.382,.426],[.760,.384,.426],[.790,.390,.420]],amber,LENS,.066,{n:10,across:3,r0:.012,r1:.012,rim:far?null:[.006,...chrome,.068]});
   if(hi)line((x,y,l)=>prow(x,y,l),[[.300,.494],[.560,.496],[.860,.500]],.006,ink,satin,.076);
   // ---- tail: a tall lamp in the end of each wing, a panel of fine bars beside the round of the wheel ----
   blob(stern,[[.800,.560,.796],[.822,.548,.806],[.900,.548,.806],[.918,.560,.796]],original?[.98,.176,.018]:[.74,.030,.022],LIGHT,.016,{n:close?10:5,across:close?6:3,r0:.010,r1:.010,rim:far?null:[.012,...chrome,.022]});
   if(hi&&!original)for(const y of [.632,.720])line(stern,[[.806,y],[.914,y]],.0050,...chrome,.026);
   if(hi)line(stern,[[.400,.566],[.400,.780],[.776,.780],[.776,.566],[.400,.566]],.0050,shut,seal,.003);
   beam(ctx,stern,0,1.180,n,(far?[[.520,.004],[.440,.070],[.330,-.02]]:[[.530,-.01],[.526,.044],[.510,.068],[.470,.076],[.430,.066],[.390,.050],[.346,.030],[.330,-.03]]),...chrome,(u,[y,l])=>{const k=smooth((u-.86)/.30);return [y+.014*k*unit((.50-y)/.2),l>0?l*mix(1,.42,k)*(.25+.75*smooth((1.19-u)/.05)):l];});
   // The round of the spare wheel, standing out of the panel under its hump.
   if(original){
    // Continuous body-colour presswork, with the centre gently proud of the rim.
    const section=far?[[.283,-.005],[.256,.036],[.001,.066]]:
     [[.283,-.008],[.277,.016],[.260,.045],[.246,.056],[.232,.057],[.218,.046],[.201,.044],[.126,.058],[.001,.068]];
    grid(g,section.map(([r,l])=>range(hero?31:close?22:hi?13:6,t=>{
     const a=mix(Math.PI/2,-.144,t);
     return stern(r*Math.cos(a)*1.026,.560+r*Math.sin(a)*1.025,l);
    })),paint,PAINT,false);
   }else{const N=close?18:hi?12:6,W=(r,l)=>range(N,t=>{const a=mix(Math.PI/2,-.16,t);return stern(r*Math.cos(a)*1.02,.560+r*Math.sin(a)*1.06,l);});
    grid(g,(far?[[.262,-.01],[.240,.034],[.0005,.040]]:[[.268,-.01],[.264,.022],[.248,.040],[.216,.046],[.200,.040],[.0005,.042]]).map(([r,l])=>W(r,l)),paint,PAINT);
    if(hi)grid(g,[[.224,.042],[.214,.052],[.204,.042]].map(([r,l])=>W(r,l)),...chrome);}
   // ---- cabin: covered roof, painted pillars of the screen, a bright moulding round the side glass ----
   grid(g,range(close?10:4,t=>[-.014,.012,.050].map((q,k)=>{const p=screen(0,t,Math.min(1,.965+q*.7));return [p[0]+(k===0?.000:k===1?.006:.004),p[1]+.006,p[2]+(k===2?.02:0)];})),paint,PAINT);
   {const P=(d,y,l)=>{const q=pane(d,Math.min(y,rail(d)[1]-.004));return [q[0]+l,q[1],q[2]];},T=d=>rail(d)[1]-.040,B=.892;
    line(P,[[2.080,B],[2.180,1.010],[2.280,T(2.280)-.012],[2.350,T(2.350)],...range(close?8:3,t=>{const d=mix(2.42,3.340,t);return [d,T(d)];}),[3.420,T(3.42)-.040],[3.470,1.080],[3.490,B],[2.800,B],[2.080,B]],far?.020:.011,...chrome,.009);}
   if(far)return;
   if(hi)line((x,y,l)=>screen(0,y,x).map((v,i)=>v+(i===1?l:0)),[[0,.985],[.5,.985],[.95,.985]],.010,...chrome,.006);
   // Seams of the cover over the roof.
   if(hi&&!original)line((d,x,l)=>{const p=screen(1,unit((d-2.38)/1.22),x);return [p[0],p[1]+l,p[2]];},[[2.40,.70],[3.00,.70],[3.58,.70]],.007,cover,cloth,.005);
   // ---- bonnet: shut line, the long grille of the cowl, wipers ----
   line(bonnet,[[.075,0],[.075,EDGE(.075)+.008],...range(close?12:hi?10:4,t=>{const d=mix(.100,LID-.035,t);return [d,EDGE(d)+.012];}),[LID,.690],[LID+.004,0]],.0075,deep,seal,.003);
   if(hi)for(let j=0;j<(close?13:6);j++){const x=.030+j*(close?.0500:.104);line(bonnet,[[1.600,x],[1.690,x+.003]],.0110,deep,seal,.003);}
   if(close)rod([[.24,.915,1.800],[.32,.938,1.880],[.05,.980,1.960]],.0050,ink,satin,5);
   if(hi)line(bonnet,[[4.160,0],[4.160,.700],[4.200,.760],[L0-.05,.770]],.0050,shut,seal,.003);
   // ---- flank: a bright line along the edge, door, handle, sill, side lamps ----
   line(side,dense([[.110,.806],[1.90,.818],[3.10,.816],[3.60,.828],[4.40,.828],[L0-.06,.786]],close?.16:.4),.0075,...chrome,.004);
   if(hi)line(side,dense(SEAM,close?.14:.18),.0050,shut,seal,.003);
   if(!original)blob(side,[[3.100,.758,.780],[3.125,.754,.784],[3.250,.754,.784],[3.272,.760,.778]],...chrome,.016,{n:10,across:3,r0:.010,r1:.008});
   blob(side,[[1.360,.236,.292],[1.400,.232,.296],[3.460,.232,.296],[3.500,.236,.292]],...chrome,.008,{n:close?20:8,across:3,r0:.006,r1:.006});
   if(hi&&!original)blob(side,[[5.060,.560,.620],[5.080,.556,.624],[5.200,.556,.624],[5.220,.560,.620]],[.72,.03,.02],LENS,.008,{n:8,across:2,r0:.006,r1:.006,rim:[.006,...chrome,.010]});
   if(hi&&!original){rod([[.920,.830,2.190],[1.000,.876,2.180]],.009,...chrome);g.loft([[-.050,.30],[-.034,.78],[.010,1],[.022,.96]].map(([v,k])=>({z:dz(2.170+v),x:1.010,w:.120*k,top:.892+.046*k,bot:.892-.046*k,e:2.1})),{seg:close?16:8,sub:close?2:1,c:steel,m:CHROME});}
   if(hi)drum([.560,.280,5.060],'z',[[.0005,-.30],[.034,-.30],[.034,.14],[.029,.144],[.026,.10],[.0005,.09]],...chrome,close?16:8);
  });
  if(!far){
   box(0,.214,2.62,1.36,.030,1.90,ink,satin);for(const [d,r] of [[A,G.rF],[Z,G.rR]])rod([[-.72,r,d],[.72,r,d]],.034,coal,gloss,close?12:6);
   drum([0,G.rR,Z],'z',[[.0005,-.15],[.100,-.12],[.135,-.02],[.110,.06],[.0005,.12]],steel,METAL,close?20:8);if(hi)for(const x of [-.46,.46])rod([[x,.250,1.70],[x,.230,2.70],[x,.270,3.40]],.030,...chrome,8);
  }
  for(const k of [0,1]){const R=k?G.rR:G.rF;hoop(ctx,k,[[R-.012,.0010],[R-.014,.0060],[R-.034,.0060],[R-.036,.0010]],[.72,.016,.020],enamel);}
  if(hero)tag(ctx,.430,stern(0,.430,.084)[2],1,'III 69',[.012,.012,.013],[.86,.86,.84],.260,.074);
 },
 };
}

export function openers12(kit,api){
 return {
 // The lid turns up at the cowl, behind the grille that stays where it is.
 mark3:coupeBay(kit,api,{LID,EDGE,half:.655,high:.896,lip:9,D:.120,Y:-.045,start:.080}),
 };
}

// What this file adds to the garage (roadload.js fetches it when one of its cars is wanted).
export const pack={shapes:SHAPES12,wheels:WHEELS12,features:features12,openers:openers12};
