// HRG98 physical 2023 DeLorean collector set. The DMC-12 is the distinct
// zinc-plated closed-door revised casting, silver eight-spoke VUM hubs,
// clear glazing and gray interior. Alpha5 is reconstructed from the
// delivered casting's actual front / side / rear views, with the slender
// LEDs, black roof, molded diffuser and ten grey spokes. No fake hinges,
// no real-world production claims for the electric concept car.
import {pack as dmc} from './road12m.js?v=2';
import {donorPack} from './road100-donor.js?v=3';
import {alike} from './road100-fine.js?v=1';
import {tailor,shell,lipOver} from './road100-tailor.js?v=2';
import {fit} from './road100-sport.js?v=2';
import {five,mix,smooth,bump} from './road100-trim.js?v=1';
import {lin,STRIDE} from './mesh.js?v=5';
import {K} from './car.js?v=7';
import {clubTools} from './roadclub.js?v=5';
import {rearText,hoodText} from './roaddesigner-rally-trim.js?v=1';
const old='designer-hrg98-dmc12',neo='designer-hrg98-alpha5';
const black=lin('#101214'),ink=lin('#202225'),chrome=lin('#c5c8cb'),gray=lin('#95989a'),red=lin('#ae1b26'),led=lin('#e6e9e7'),silver=lin('#bcbdb9');
const historic=donorPack([{pack:dmc,car:'dmc',shape:{
 elitePrecisionLOD:true,columns:14,fan:26,
 trimming:['#aaa9a3','#767772',true],
 roof:[[1.36,.875],[1.56,.961],[1.76,1.044],[1.966,1.113],[2.115,1.134],
  [2.362,1.142],[2.617,1.138],[2.762,1.121],[3.065,1.066],[3.417,1.004],[3.714,.948],[3.96,.908]],
 marks:null,pull:.080,nose:[[.200,.110],[.270,.040],[.330,.008],[.420,0],[.520,.004],[.536,.034],[.610,.050]],tail:[[.250,.100],[.330,.024],[.350,.004],[.520,0],[.545,.022],[.700,.026],[.860,.030]],
 cabin:{a:1.260,b:1.960,c:2.640,d:4.040,crown:.018,blend:.20,margin:[.940,.760],header:.050,pillarless:undefined,outline:undefined,glassTint:null,low:.056,quarter:3.816,taper:1.068,door:2.561,roof:.599,round:.043,trim:.009},
 body:[[0,.635,.630,.838],[.046,.660,.652,.865],[.24,.694,.684,.907],
  [.546,.737,.722,.934],[.92,.784,.764,.946],[1.25,.825,.807,.948],
  [1.67,.823,.806,.949],[2.36,.825,.809,.949],[2.79,.831,.815,.949],
  [3.328,.844,.831,.947],[3.72,.865,.851,.939],[4.06,.884,.871,.919],[4.24,.881,.869,.886]],
 bonnet(d,x,{yc,yh,f}){
  const fade=smooth((d-.048)/.116)*(1-smooth((d-1.15)/.137));
  return mix(yc,yh,f*f)-.008*smooth((x-.554)/.024)*fade+.005*bump(x-.531,.033)*fade;
 }
},wheel:{count:8,width:.024,lip:.016,dish:.014,bright:true,polished:true,hub:true,twist:0,tone:'#d5d5d4',cap:'#dce0e0',taper:[1.11,.78,.87,1.27]},cars:{[old]:{open:false,
 // Remove the RLC-only red sidewall stripes, raised mirrors and plate tag.
 drop:(p,c)=>alike(c.slice(0,3),[.72,.016,.020])||
  // Replace the slats, window trim and lamps of the opening 2012 casting.
  p.every(([x,y,d])=>d>2.63&&d<4.04&&x<.632&&y>.886)||
  p.every(([x,y,d])=>d>1.36&&d<2.65&&x>.50&&y>.81)||
  p.every(([x,y,d])=>d>4.125&&x>.275&&y>.587&&y<.814)||
  p.every(([x,y,d])=>x>.785&&y>.81&&d>1.40&&d<1.70)||p.every(([x,y,d])=>x<.19&&y>.647&&y<.757&&d>4.20),
 after:(ctx,kit)=>{
  const {g,G,hero,hi,close,prow,stern,side,screen,twin,blob,line,paint,PAINT}=ctx,{C,METAL,LIGHT,LENS,grid,range}=kit,{letters}=clubTools(kit),mat=C(.50,.04,.32);
  // Six folded zinc blades occupy the full rear aperture. Keep their
  // trailing edges silver and the short return walls in shadow.
  const zinc=C(.31,.68,.28),seal=C(.52,.02,.19),n=close?6:hi?4:3;
  for(let j=0;j<n;j++){
   const a=.108+j*.84/n,b=a+.787/n;
   grid(g,range(close?18:8,u=>{
    const x=mix(-.795,.795,u);
    return [[a,.006],[a+.012,.013],[b,.020],[b+.006,.014]].map(([d,h])=>{
     const q=screen(2,d,x);return [q[0],q[1]+h,q[2]];
    });
   }),silver,zinc);
   if(hi)grid(g,range(12,u=>[.004,.019].map(h=>{
    const q=screen(2,b,mix(-.795,.795,u));return [q[0],q[1]+h,q[2]];
   })),ink,seal);
  }
  twin(()=>{
   const post=(d,y,l)=>{const p=ctx.pane(d,Math.min(y,ctx.rail(d)[1]-.004));return [p[0]+l,p[1],p[2]];};
   grid(g,range(hi?9:3,u=>{
    const y=mix(.811,1.103,u),d=2.558-.057*u;
    return [post(d-.078,y,.014),post(d+.090,y,.014)];
   }),paint,PAINT,true);
   if(hi){
    line(side,[[2.48,.793],[2.481,.814]],.005,ink,seal,.006);
    line(side,[[1.44,.790],[1.417,.812]],.005,ink,seal,.006);
    for(const d of [2.534,2.576,2.618])line(post,[[d,.847],[d-.046,1.070]],.006,gray,zinc,.021);
    line(post,[[1.403,.838],[1.662,.972],[1.927,1.069],[2.092,1.098],[2.419,1.095],[2.481,.823],[1.970,.831],[1.403,.838]],.009,ink,seal,.013);
    line(post,[[1.755,.837],[1.829,.942],[2.306,.942],[2.337,.839]],.006,ink,seal,.015);
    line(post,[[2.65,.846],[2.607,1.075],[2.96,1.027],[3.283,.971],[3.66,.896],[3.722,.867],[3.17,.854],[2.65,.846]],.008,ink,seal,.012);
   }
   grid(g,range(hi?14:5,u=>{
    const x=u*.80;
    return [[.193,.037],[.214,.064],[.238,.062],[.25,.031],[.291,.029]].map(([y,l])=>prow(x,y,l));
   }),black,seal);
  });
  // Exact delivered DMC has black bumpers and sill, not a fully silver
  // lower face. Rounded black end panels follow the wedge's actual surface.
  twin(()=>{
   blob(prow,[[0,.325,.526],[.50,.323,.527],[.82,.335,.516]],black,C(.40,.015,.30),.011,{n:hi?20:8,r0:.014,r1:.027,across:3});
   blob(stern,[[0,.295,.535],[.50,.294,.535],[.84,.317,.526]],black,C(.40,.015,.30),.018,{n:hi?20:8,r0:.012,r1:.027,across:3});
   line(side,[[.10,.207],[.53,.199]],.030,black,C(.38,.015,.32),.008);
   line(side,[[1.27,.185],[2.90,.185]],.035,black,C(.38,.015,.32),.009);
   line(side,[[3.75,.215],[4.18,.235]],.032,black,C(.38,.015,.32),.010);
   // VUM-era exact tail panel: the little amber/red molded lattice.
   if(hi){blob(stern,[[.298,.590,.806],[.77,.591,.802]],ink,C(.45,.03,.27),.025,{n:12,r0:.004,r1:.007,across:4});for(let x=0;x<5;x++)for(let y=0;y<3;y++){
     const a=.309+x*.092,b=.383+x*.092,lo=.608+y*.061,up=lo+.042;
     blob(stern,[[a,lo,up],[b,lo,up]],y===2&&x>1?lin('#d87e16'):y===1&&x===0?led:lin('#ac2524'),y===1&&x===0?LENS:LIGHT,.033,{n:5,r0:.003,r1:.003});
    }
   }
   if(close){
    // Shallow inlet ribs under the rubber bumper, plus the zinc headlamp lip.
    for(const y of [.266,.286])line(prow,range(8,u=>[u*.584,y]),.004,ink,seal,.038);
    line(prow,range(6,u=>[mix(.480,.781,u),.622]),.005,chrome,zinc,.021);
   }
   // Orange lower lamp printed to stand on the black bumper.
   blob(prow,[[.56,.423,.467],[.67,.423,.467]],lin('#e07925'),LENS,.021,{n:7,r0:.004,r1:.004});
  });
  if(hi){
   letters(g,(x,y,l)=>prow(-x,y,l),'DMC',0,.583,.224,.043,led,mat,{lift:.027,pen:.19,gap:1.1,flip:true});
   grid(g,[[stern(-.16,.611,.022),stern(.16,.611,.022)],[stern(-.16,.748,.022),stern(.16,.748,.022)]],chrome,METAL,true);
   letters(g,(x,y,l)=>stern(x,y,l),'DMC',0,.680,.144,.035,black,mat,{lift:.028,pen:.17,gap:1.15,flip:true});
   letters(g,(x,y,l)=>stern(x,y,l),'DELOREAN',-.47,.459,.385,.031,silver,mat,{lift:.018,pen:.16,gap:1.24,flip:true});
  }
 }
}}}]);
const L=4.97,F=.93,WB=2.97,R=F+WB;
const shape=fit({...shell,eliteCompactLOD:true,elitePrecisionLOD:true,fan:28,columns:15,front:F,length:L,ownDoors:true,sill:.125,clearance:.024,fairing:.095,crisp:.009,shoulder:[.112,.082],sidewall:[.018,.017],arches:[[.394,.012,0,1],[.397,.014,0,1]],
 body:[[0,.638,.658,.780],[.075,.660,.683,.828],[.20,.691,.737,.890],[.37,.728,.788,.934],[.62,.768,.836,.974],[.93,.825,.882,.993],[1.20,.846,.884,.988],[1.48,.868,.887,.962],[1.73,.899,.914,.948],[2.01,.935,.940,.936],[2.42,.940,.943,.942],[2.77,.929,.937,.957],[3.14,.916,.930,.978],[3.51,.948,.970,1.000],[3.90,.965,.994,1.014],[4.18,.951,.993,1.008],[4.48,.906,.931,.985],[4.74,.875,.899,.953],[4.97,.844,.861,.901]],
 nose:[[.11,.13],[.18,.045],[.326,.027],[.382,.008],[.462,.022],[.539,.033],[.602,.012],[.644,.017]],
 sweep:[.125,.083],tail:[[.12,.105],[.19,.053],[.30,.039],[.48,.047],[.62,.060],[.716,.033],[.783,.004],[.82,.010]],
 roof:[[1.48,.887],[1.64,.969],[1.84,1.079],[2.05,1.196],[2.25,1.282],[2.49,1.336],[2.77,1.358],[3.05,1.363],[3.33,1.342],[3.58,1.305],[3.81,1.249],[4.03,1.175],[4.25,1.092],[4.43,.997],[4.56,.925]],pull:.088,
 cabin:{a:1.48,b:2.475,c:3.23,d:4.56,base:.886,roof:.702,door:3.57,quarter:4.105,crown:.033,round:.080,blend:.28,margin:[.98,.92],trim:.012,drop:.175,glassTint:'#625a4f',low:.23},seat:2.48,trimming:['#242220','#49433b',true],
 bonnet(d,x,{yc,yh,f}){const crest=.49+.17*smooth((d-.18)/1.16);
  return mix(yc,yh,smooth(f))+.010*bump(x-crest,.134)*bump(d-.86,.70)
   -.012*bump(x-(crest-.119),.166)*bump(d-.90,.67);},
 sideWidth(d,y,{w,t,top,axles}){const door=smooth((d-1.26)/.31)*(1-smooth((d-3.29)/.24));
  return w-.026*t*t-.083*bump(d-2.35,1.10)*smooth((.44-y)/.34)
   +door*(.016*bump(y-.797,.056)-.022*bump(y-.465,.172)+.022*bump(y-.318,.046))
   +.014*bump(y-.824,.067)*bump(d-R,.52)+lipOver(axles,d,y,top,.016);},
 hem:(d,o)=>Math.max(.125+.063*bump(d-2.44,1.0)+.025*bump(d,.25)+.053*bump(d-L,.34),o),floor:()=>.137,eye:.12},[.386,.382])(WB);
const modern=tailor(neo,{shape,wheel:{...five,count:10,width:.018,lip:.011,dish:.016,twist:0,bright:false,polished:false,unpolished:true,hub:true,taper:[1.12,.92,.89,1.26],tone:'#92969a',cap:'#898c90',caliper:'#3d3e40'},parts:t=>{
 const {g,G,hi,close,hero,far,prow,stern,twin,side,bonnet,line,blob,beam,box,rod,grid,range,paint,PAINT}=t,M=t.kit.METAL;
 // Black fixed glazing/roof on the actual molded canopy, not a slab.
 // Shape-local body recoloring leaves the red sculpted quarter panels.
 for(let i=0;i<g.v.length;i+=STRIDE){const v=g.v,d=v[i+2]-G.z0;if(d>1.51&&d<4.56&&v[i+1]>t.ctx.B(d).yh+.015&&v[i+9]===K.COLOR&&v[i+12]>.80&&alike(v.slice(i+6,i+9),paint)){for(let j=0;j<3;j++)v[i+6+j]=black[j];v[i+10]=.18;v[i+11]=.1;v[i+12]=.78;}}
 // A continuous recessed graphite fascia, separate narrow white optical
 // stripes which blend into the leading edges of the fenders.
 const slit=(c,l,lo,up,mat)=>twin(()=>grid(g,range(t.pick(28,18,10,6),s=>{const x=mix(0,.86,s),k=smooth((x-.425)/.48),y=.546+.054*k;return [prow(x,y+lo,l),prow(x,y+up,l)];}),c,mat,true));
 slit(black,.018,-.022,.046,t.satin);
 twin(()=>grid(g,range(t.pick(24,16,9,4),u=>{const x=mix(.268,.858,u),k=smooth((x-.425)/.48),y=.546+.054*k;return [prow(x,y+.005,.030),prow(x,y+.016+.015*k,.030)];}),led,t.LENS,true));
 // Light continues along the outer molded quarter panel rather than
 // suddenly stopping at the nose; the fine silver strip stays on the cast shell.
 twin(()=>{line(side,[[.032,.607],[.118,.622],[.247,.638],[.324,.650]],.019,black,t.satin,.009);line(side,[[.032,.614],[.118,.628],[.247,.642],[.315,.653]],.009,led,t.LENS,.014);});
 // Lower central chin has the physical black two-pod mouth with a
 // compact central V. No inappropriate combustion-engine exhaust.
 twin(()=>{
  // Fold the intake wall around the outer shoulder and the centre V.
  const edge=[[.027,.142,.197],[.097,.142,.336],[.162,.142,.366],[.558,.146,.364],[.654,.151,.319],[.802,.168,.188]];
  blob(prow,edge,black,t.satin,.038,{n:t.pick(24,16,10,6),across:4,r0:.012,r1:.011});
  const rim=lin('#656971');
  if(hi)for(const y of [.185,.22,.255,.29])line(prow,t.dense([[.145,y],[.434,y],[.605,y-.008]],.065),.006,ink,t.satin,.048,true);
  line(prow,t.dense([[.034,.163],[.112,.331],[.151,.345],[.546,.346],[.653,.293],[.773,.173]],.065),.013,rim,t.satin,.057,true);
  line(prow,t.dense([[0,.146],[.36,.148],[.726,.157],[.813,.178]],.056),.017,black,t.gloss,.056,true);
 });
 if(hi){const {letters}=clubTools(t.kit);letters(g,(x,y,l)=>prow(-x,y,l),'DELOREAN',0,.556,.466,.032,led,t.satin,{lift:.032,pen:.18,gap:1.2,flip:true});}
 // Rear black molded fascia, signature thin three-level red optics
 // in the sides and continuous upper red bar, deep V diffuser.
 blob(stern,[[-.866,.43,.690],[-.64,.405,.731],[0,.383,.746],[.64,.405,.731],[.866,.43,.690]],black,t.gloss,.013,{n:t.pick(28,20,12,7),r0:.027,r1:.025,across:4});
 line(stern,t.dense([[-.852,.742],[-.55,.775],[0,.779],[.55,.775],[.852,.742]],.062),.012,red,t.LIGHT,.028,true);
 twin(()=>{for(let i=0;i<3;i++)line(stern,t.dense([[.24,.71-i*.034],[.60,.704-i*.032],[.87,.683-i*.031]],.06),.009,red,t.LIGHT,.029,true);});
 beam(stern,.875,[[.11,.012],[.145,.052],[.237,.055],[.30,.047],[.405,.008]],u=>[.02*bump(u-.65,.3),.006*bump(u-.62,.3),1],[black,t.gloss]);
 if(hi){
  for(const x of [-.69,-.39,0,.39,.69]){g.loft([[4.70,.035,.135,.228],[4.83,.044,.129,.248],[4.96,.052,.119,.277]].map(([z,w,bot,top])=>({z:t.dz(z),x,w,bot,top,e:4})),{seg:8,sub:1,c:ink,m:t.gloss});}
  // Two sharp moulded diffuser channels and central V relief, not a flat black slab.
  twin(()=>{
   // Each pod is a shallow, curved three-dimensional cast profile;
   // the central pointed notch and separate channels remain black.
   const graphite=lin('#4a4b4e'),highlight=lin('#76777b');
   const rim=[[.068,.155],[.126,.191],[.178,.306],[.228,.353],[.506,.357],[.627,.334],[.759,.231],[.845,.213]];
   grid(g,t.dense(rim,.054).map(([x,y])=>[
    stern(x,y-.057,.058),stern(x,y-.033,.077),
    stern(x,y-.008,.076),stern(x,y,.060),stern(x,y+.008,.044)
   ]),graphite,t.satin,true);
   line(stern,t.dense(rim,.052),.008,highlight,t.satin,.071,true);
   line(stern,[[.104,.149],[.139,.222],[.164,.281]],.009,red,t.satin,.074,true);
   if(close)for(let j=0;j<6;j++){
    const x=.244+.056*j;
    line(stern,[[x,.153],[x+.014,.225],[x+.018,.256]],.008,ink,t.satin,.070,true);
   }
  });
  rearText(t,'DELOREAN',0,.705,.40,.038,gray,.029,.14);
 }
 // Fixed rear window louvers, painted black in physical references.
 const {screen}=t;for(let j=0;j<t.pick(6,5,3,2);j++){const u=mix(.24,.86,j/(t.pick(6,5,3,2)-1));grid(g,[0,1].map(v=>range(t.pick(16,12,8,4),s=>{const p=screen(2,u+(v-.5)*.055,mix(-.86,.86,s));return [p[0],p[1]+(v?.010:.023),p[2]];})),black,t.satin,false);}
 if(hi)twin(()=>{
  // Painted blade on the rear haunch interrupts the smoked canopy.
  grid(g,[[3.60,.949,.957],[3.75,.956,1.009],[3.94,.963,1.071],[4.014,.956,1.068],[4.14,.946,1.014],[4.29,.932,.958]].map(([d,lo,up])=>range(5,u=>{
   const p=t.pane(d,mix(lo,up,u));return [p[0]+.012,p[1],p[2]];
  })),paint,PAINT,true);
  line(bonnet,t.dense([[.318,0],[.324,.296],[.354,.421],[.519,.518],[.881,.612],[1.382,.677]],.051),.0033,t.tint(paint,.32),t.seal,.007,true);
  const d0=1.56,d1=3.52;
  line(side,t.dense([[d0,.902],[d0-.035,.713],[d0+.04,.253],[d1-.04,.237],[d1,.416],[d1+.05,.910]],.06),.004,t.tint(paint,.31),t.seal,.009,true);
  line(side,[[1.32,.704],[1.50,.703]],.018,black,t.gloss,.018,true);
  line(side,[[3.30,.855],[3.50,.855]],.007,paint,PAINT,.012,true);
  grid(g,range(t.pick(32,20,10,4),u=>{
   const d=mix(1.36,3.49,u),h=.070*bump(d-2.454,.925);
   return [[.136,.013],[.152,.054],[.186+h,.048],[.203+h,.010]].map(([y,x])=>side(d,y,x));
  }),ink,t.satin,true);
  blob(side,[[1.43,.145,.199],[1.76,.153,.211],[2.42,.170,.253],[3.23,.15,.213],[3.48,.136,.18]],black,t.gloss,.008,{n:18,r0:.009,r1:.010,across:3});
  // Rounded integrated mirror on each of the massive gullwing doors.
  rod([[.76,.916,1.66],[.895,.949,1.64]],.018,black,t.gloss,6);
  g.loft([[1.54,.060,.934,1.012],[1.59,.085,.927,1.041],[1.68,.088,.930,1.035],[1.74,.045,.948,1.015]].map(([d,w,bot,top])=>({z:t.dz(d),x:.895,w,bot,top,e:3.8})),{seg:t.pick(16,12,8,4),sub:1,c:black,m:t.gloss});
 });
 if(!far){box(0,.145,2.44,1.43,.038,2.28,black,t.satin);for(const [d,r] of [[F,G.rF],[R,G.rR]])rod([[-.76,r,d],[.76,r,d]],.032,gray,M,close?12:6);}
 if(hi)hoodText({...t,bonnet:(d,x,h)=>bonnet(d,-x,h)},'ALPHA5',1.08,0,.205,.048,silver,.010,.14);
}});
export const pack={shapes:{...historic.shapes,...modern.shapes},wheels:{...historic.wheels,...modern.wheels},features:kit=>({...historic.features(kit),...modern.features(kit)}),openers:()=>({})};
