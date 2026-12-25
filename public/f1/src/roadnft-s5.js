// Five Series 5 physical castings. Profile stations in full-scale metres, the
// curves are our original reconstruction from casting photos, not a laser scan.
import {clubTools} from './roadclub.js?v=5';
import {porscheParts} from './roadnft-porsche.js?v=1';
import {SHAPES24,features24} from './road24.js?v=1';
const lerp=(a,b,t)=>a+(b-a)*t,clamp=t=>Math.max(0,Math.min(1,t)),smooth=t=>clamp(t)**2*(3-2*clamp(t));
const shape=(s)=>({fairing:.10,crisp:.012,clearance:.040,ownDoors:true,fan:28,well:.57,shoulder:[.12,.085],sill:.135,flare:[.016,.56,.72],cuts:[[0,.05,.12,.20,.29,.38,.47,.56,.65,.75,.84,.93,1],[0,.10,.25,.45,.66,.84,1]],...s});
export const shapes={
 // HRX26. Keep the dipped centre of the 997 nose between the lamp pods;
 // the shoulders tighten over the wheel openings and soften over the doors.
 'nft-hrx26':shape({front:1.013,length:4.46,shoulder:[.14,.09],sill:.145,clearance:.024,
 sidewall:[.036,.038],fairing:.077,crisp:.009,fan:34,eye:.161,
 body:[[0,.477,.478,.695],[.058,.501,.529,.759],[.127,.526,.59,.802],[.235,.551,.665,.841],
  [.36,.571,.736,.864],[.57,.605,.803,.882],[.79,.644,.847,.892],[1.01,.686,.86,.895],
  [1.23,.727,.843,.878],[1.44,.765,.815,.856],[1.75,.787,.796,.838],[2.15,.792,.798,.842],
  [2.56,.794,.813,.855],[2.88,.808,.865,.89],[3.18,.826,.918,.932],[3.38,.839,.923,.94],
  [3.64,.851,.902,.93],[3.89,.845,.859,.905],[4.12,.808,.813,.884],[4.32,.77,.777,.839],[4.46,.719,.732,.764]],
 nose:[[.145,.068],[.19,.047],[.29,.028],[.395,.003],[.458,.012],[.49,.05]],
 tail:[[.221,.119],[.27,.074],[.392,.006],[.50,0],[.575,.030],[.687,.014],[.733,.044]],sweep:[.164,.153],
 roof:[[1.31,.803],[1.49,.929],[1.71,1.086],[1.92,1.176],[2.12,1.217],[2.37,1.231],[2.57,1.224],
  [2.79,1.197],[3.04,1.137],[3.33,1.048],[3.57,.968],[3.83,.877]],
 cabin:{a:1.245,b:1.959,c:2.68,d:3.98,base:.742,roof:.566,door:2.662,quarter:3.477,crown:.052,round:.139,blend:.24,
  margin:[.935,.83],cover:.683,inset:.153,trim:.012,taper:.49,oval:.125,lean:-.051},seat:2.15,
 shoulderAt(d){
  const arches=smooth((d-.17)/.44)*smooth((1.66-d)/.45)+smooth((d-2.62)/.52)*smooth((4.29-d)/.69);
  return [.106+.05*arches-.041*smooth(d/.18)*smooth((.66-d)/.28),.102-.037*arches];
 },
 bonnet(d,x,{w,yc,yh}){
  const pod=smooth(d/.154)*smooth((1.42-d)/.86);
  const a=.31+.058*smooth(d/1.32)-.044*pod,u=smooth((x-a)/(w-this.shoulderAt(d)[0]-a-.097*pod));
  const hood=lerp(yc,yh,u)+.006*Math.cos(x*4.4)**2*smooth(d/.24)*smooth((1.45-d)/.31);
  const rho=Math.hypot(x-.596,(d-.296)/.8);
  const socket=(1-smooth((rho-.143)/.105))*smooth((w-this.shoulderAt(d)[0]-x)/.056);
  return lerp(hood,.682+.791*(d-.296)-.076*(x-.596),socket);
 },
 sideWidth(d,y,{w,t}){
  const door=smooth((d-1.32)/.53)*smooth((2.99-d)/.46);
  return w+.012*Math.sin(t*Math.PI)-(.032+.036*smooth((d-3.69)/.55))*t**3
   +door*(.014*smooth((.29-y)/.067)-.024*Math.exp(-(((y-.405)/.158)**2)));
 },
 hem:(d,o)=>Math.max(o,.145+.076*smooth((d-3.84)/.49)),floor:d=>.139+.083*smooth((d-3.78)/.59)
 }),
 // HRX24 side-on measured length and wheel centres. Long dark fastback and low nose.
 'nft-hrx24':shape({front:.96,length:4.36,eye:.20,sill:.085,clearance:.023,fairing:.08,crisp:.009,
 shoulder:[.10,.07],flare:[0,.47,.54],sidewall:[.009,.009],columns:16,
 shoulderAt(d){const f=smooth((d-.14)/.4)*(1-smooth((d-1.26)/.39)),r=smooth((d-3.08)/.38)*(1-smooth((d-4.18)/.4));return [.074+.050*f+.071*r,.045+.043*f+.052*r];},
 body:[[0,.38,.39,.78],[.035,.399,.42,.845],[.10,.432,.46,.89],[.23,.515,.55,.934],[.37,.58,.63,.968],[.54,.620,.680,.996],[.73,.672,.744,1.023],[.96,.714,.790,1.034],[1.16,.758,.788,1.017],[1.36,.797,.800,.979],[1.60,.820,.805,.951],[1.88,.832,.807,.933],[2.15,.834,.809,.928],[2.44,.833,.814,.934],[2.72,.834,.838,.955],[2.97,.851,.869,.987],[3.20,.865,.916,1.013],[3.46,.876,.946,1.037],[3.75,.870,.942,1.04],[3.91,.850,.918,1.027],[4.04,.824,.878,.997],[4.18,.796,.830,.957],[4.27,.763,.785,.921],[4.36,.739,.752,.888]].map(([d,y,h,w])=>{const f=.044*Math.exp(-(((d-.16)/.38)**2))+.030*Math.exp(-(((d-.87)/.55)**2));return[d,y+f,h+f+.024*Math.exp(-(((d-.94)/.49)**2))+.018*Math.exp(-(((d-3.64)/.43)**2)),w];}),
 nose:[[.085,.14],[.14,.055],[.22,.010],[.30,0],[.38,0]],tail:[[.14,.09],[.26,.035],[.46,.008],[.65,0],[.75,.022]],sweep:[.155,.085],
 roof:[[1.66,.805],[1.82,.89],[1.99,1.00],[2.18,1.105],[2.40,1.162],[2.62,1.193],[2.83,1.199],[3.04,1.187],[3.28,1.15],[3.54,1.098],[3.80,1.015],[4.05,.925],[4.23,.855]],pull:.08,
 cabin:{a:1.63,b:2.39,c:3.12,d:4.25,base:.755,roof:.505,door:2.96,quarter:3.63,crown:.025,round:.09,trim:.006,blend:.30,pillars:true,pillarless:true,paint:'#15161a',cap:'#17181b',margin:[.97,.96],frit:.92,pull:[.22,.095,-.012,-.055],plan(d){return .065*Math.exp(-(((d-2.85)/.70)**2));}},seat:2.76,trimming:['#15151a','#24252a',true],
 crease:{half:d=>.36+.085*smooth((d-.3)/1.2),share:.51},
 bonnet(d,x,{yc,yh,t}){const u=Math.abs(x),f=smooth((u-.32)/.46),hood=smooth((d-.13)/.3)*(1-smooth((d-1.54)/.22));const vent=smooth((d-.34)/.19)*(1-smooth((d-1.04)/.26));return lerp(yc+.021*hood,yh,f)-.073*vent*Math.exp(-(((u-.48)/.135)**2))-.012*hood*Math.exp(-(((u-.48)/.13)**2))+.013*hood*Math.exp(-(((u-.34)/.060)**2));},
 sideWidth(d,y,{w,t,axles}){const mid=smooth((d-1.28)/.25)*(1-smooth((d-3.00)/.38)),crease=.014*Math.exp(-(((y-.69)/.044)**2));let arch=0;for(const [a,r] of axles)arch=Math.max(arch,.010*Math.exp(-(((Math.hypot(d-a,Math.max(0,y-r))-(r+.040))/.036)**2)));const cove=.046*Math.exp(-(((d-1.42)/.31)**2))*Math.exp(-(((y-.45)/.21)**2));return w-.052*t**2-cove-.053*Math.exp(-(((d-.29)/.25)**2+((y-.315)/.127)**2))-mid*(.115*Math.exp(-(((y-.43)/.20)**2))+.022*Math.exp(-(((y-.72)/.10)**2)))+crease*(1-.6*mid)+arch;},
 hem:(d,o)=>Math.max(o,.12+.19*smooth((d-4.05)/.25)),floor:d=>.13+.17*smooth((d-3.92)/.44)
 }),
 // The actual F1 road model shares the overall body form; independent
 // geometry entry and wheels/paint, no opening features on this NFT casting.
 'nft-hrx22':{...SHAPES24.mcf1,
  body:SHAPES24.mcf1.body.map(([d,y,h,w])=>{
   const nose=Math.exp(-(((d-.67)/.46)**2)),hip=Math.exp(-(((d-3.59)/.51)**2));
   return [d,y-.015*nose,h+.025*nose+.022*hip,w+.008*hip];
  }),
  bonnet(d,x,v){
   const channel=Math.exp(-(((Math.abs(x)-.286)/.066)**2+((d-.533)/.305)**2));
   return SHAPES24.mcf1.bonnet(d,x,v)-.014*channel;
  },
  trimming:['#c38c3b','#e7af54',true],cabin:{...SHAPES24.mcf1.cabin,closed:true,trim:.011,margin:[.94,.43]},sideWidth(d,y,v){
   const waist=Math.exp(-(((y-.435-.095*(d-2.4))/.115)**2+((d-2.52)/.64)**2));
   return SHAPES24.mcf1.sideWidth(d,y,v)-.032*waist-.017*Math.exp(-(((y-.38)/.13)**2))*smooth((d-1.35)/.3)*(1-smooth((d-2.72)/.35));}},
 'nft-hrx23':shape({front:.98,length:4.605,sill:.10,shoulder:[.12,.095],flare:[.015,.59,.70],
 body:[[0,.43,.44,.69],[.12,.49,.535,.80],[.36,.56,.692,.93],[.64,.655,.773,1.0],[.88,.728,.828,1.018],[1.18,.769,.822,1.006],[1.51,.785,.795,.959],[1.91,.789,.789,.925],[2.26,.80,.81,.941],[2.65,.826,.867,.982],[2.91,.858,.899,1.005],[3.18,.871,.926,1.016],[3.46,.855,.933,1.018],[3.73,.843,.929,1.018],[3.96,.813,.893,1.006],[4.22,.756,.836,.966],[4.41,.724,.793,.923],[4.53,.714,.786,.908],[4.605,.702,.764,.89]],
 nose:[[.13,.12],[.25,.032],[.4,0],[.44,.015]],tail:[[.19,.23],[.32,.035],[.49,.01],[.62,0],[.71,.01]],sweep:[.16,.095],
 cabin:{open:{foot:[1.40,.61],top:[1.90,.48,1.156],bow:.15},a:1.40,b:1.90,c:2.66,d:2.67,base:.63,roof:.50,door:2.53,quarter:2.66,frit:.56},
 lid:{open:.205,start:1.72,end:2.71,half:()=>.535,c:'#111215',m:[.8,0,0]},seat:2.30,trimming:['#bc7e42','#6d3d1e',true],
 bonnet(d,x,{yc,yh}){const u=Math.abs(x),ridge=Math.exp(-(((u-.47)/.084)**2+((d-.82)/.53)**2));
  return lerp(yc,yh,smooth((u-.24)/.57))+.027*ridge-.023*Math.exp(-(((u-.315)/.105)**2+((d-.79)/.46)**2));},
 sideWidth(d,y,{w,t}){return w-.040*t*t-.112*Math.exp(-(((y-.439-.065*(d-2))/.167)**2))*smooth((d-1.31)/.35)*(1-smooth((d-2.86)/.36))+.019*Math.exp(-(((y-.74)/.10)**2))*smooth((d-2.9)/.4);}
 }),
 'nft-hrx25':shape({front:.56,length:4.76,fairing:.1,sill:.25,shoulder:[.07,.05],flare:[.018,.58,.64],clearance:.035,
 body:[[0,.93,.96,.76],[.06,1.04,1.09,.85],[.17,1.10,1.17,.925],[.38,1.15,1.21,.949],[.56,1.18,1.22,.955],[.80,1.19,1.23,.952],[1.01,1.18,1.21,.948],[1.37,1.19,1.19,.942],[1.64,1.19,1.13,.915],[1.93,1.14,1.12,.906],[2.30,1.12,1.12,.91],[2.90,1.12,1.12,.92],[3.44,1.12,1.14,.949],[3.91,1.12,1.14,.951],[4.45,1.12,1.13,.927],[4.76,1.10,1.10,.87]],
 nose:[[.25,.09],[.38,.01],[.52,0],[.91,.04],[1.08,.10]],tail:[[.25,.09],[.47,.018],[.9,0],[1.1,.02]],sweep:[.095,.05],
 roof:[[1.45,1.19],[1.52,1.39],[1.60,1.58],[1.72,1.70],[1.90,1.75],[2.17,1.76],[2.51,1.76],[3.1,1.76],[3.7,1.75],[4.29,1.73],[4.49,1.712],[4.586,1.68],[4.66,1.611],[4.705,1.484],[4.735,1.268],[4.75,1.13]],
 cabin:{a:1.44,b:1.90,c:4.34,d:4.75,base:.84,roof:.767,door:2.55,quarter:2.62,closed:true,flat:true,chrome:true,round:.084,crown:.036,trim:.019},seat:2.14,trimming:['#9d252c','#c52d36',true],
 bonnet(d,x,{yc,yh}){const v=Math.abs(x),f=smooth((v-.49)/.39),a=smooth(d/.20)*(1-smooth((d-.95)/.40));return lerp(yc,yh,f)+.049*a*(1-smooth((v-.34)/.19))-.043*Math.exp(-(((v-.50)/.105)**2))*a+.018*Math.exp(-(((v-.74)/.10)**2))*a;},sideWidth(d,y,{w,t}){return w-.040*t*t+.014*Math.exp(-(((y-.97)/.05)**2))*smooth(d/.28)*(1-smooth((d-4.48)/.25));},
 hem:(d,o)=>Math.max(o,.25),floor:()=>.25
 })
};
const wheel=(count,cap='#88898b',color='#26272b')=>({count,width:count===10?.016:.037,lip:.022,twist:0,dish:.040,matt:true,cap,caliper:color});
export const wheels={'nft-hrx26':{...wheel(10,'#35363a','#8e2916'),tone:'#333439',unpolished:true,dish:.017,lip:.014,taper:[.98,.75,.92,1.4]},'nft-hrx24':{...wheel(10,'#17181b'),lip:.010,dish:.032,twist:.046,cap:'#cbd0d4',taper:[1.08,.87,1,1.27]},'nft-hrx22':{...wheel(10,'#e5e6e3'),lip:.014,dish:.024,width:.015,twist:.038,cap:'#56595f',taper:[1.2,.76,.89,1.23]},'nft-hrx23':{...wheel(5,'#151518'),lip:.017,dish:.034,width:.042,taper:[1.31,.86,.95,1.2]},'nft-hrx25':{...wheel(5,'#161719'),lip:.019,dish:.028,tone:'#101114',holes:[.138,.012,.82],cap:'#dee1e3'}};
function features(kit){
 const {C,CARBON,CHROME,METAL,LIGHT,LENS,GLASS,lin,grid,range,tint}=kit,{shop,spin,letters}=clubTools(kit),mat=C(.35,.03,.35),gloss=C(.14,.05,.9),black=lin('#111217'),grey=lin('#4c4f51'),ice=lin('#eceef2'),red=lin('#9d1522'),silver=lin('#bfc4c8');
 const deck=ctx=>(x,d,l=0)=>ctx.bonnet(d,x,l);
 const disc=(ctx,surf,x,y,r,c,m,l=.012)=>grid(ctx.g,range(ctx.close?24:ctx.hi?12:6,t=>[surf(x,y,l),surf(x+r*Math.cos(t*Math.PI*2),y+r*Math.sin(t*Math.PI*2),l)]),c,m);
 return {
 'nft-hrx26'(ctx){
  const {g,hero,close,hi,far,paint,PAINT,bonnet,side,prow,stern,dz,twin,blob,line}=ctx;
  const {duct,form,mirror}=porscheParts(kit,ctx),{bar,tip}=shop(ctx);
  const seam=tint(paint,.17),shade=lin('#242732'),ruby=lin('#cf1623');
  duct(prow,[[-.333,.215,.337],[-.284,.19,.344],[0,.183,.342],[.284,.19,.344],[.333,.215,.337]],{r:.033,c:shade,m:gloss});
  twin(()=>{
   // Map the optics into the curved fender coordinates. A rigid circular
   // bezel in a tangent plane cuts through the shoulder at its outboard edge.
   const n=hero?48:close?28:hi?16:10;
   const lens=(r,h,a)=>bonnet(.296+.787*r*Math.sin(a),.596+r*Math.cos(a),h);
   spin(g,lens,[[.159,-.005],[.152,.012],[.144,.019],[.135,.019]],n,paint,PAINT);
   spin(g,lens,[[.14,.013],[.135,.024],[.121,.024],[.099,.021],[.001,.021]],n,shade,gloss);
   if(hi)spin(g,lens,[[.123,.024],[.117,.029],[.107,.028],[.099,.022]],n,silver,CHROME);
   spin(g,lens,[[.097,.022],[.079,.031],[.046,.038],[.001,.039]],n,silver,METAL);
   if(close){
    const optic=(r,h,a)=>bonnet(.305+.787*r*Math.sin(a),.596+r*Math.cos(a),h+.039);
    spin(g,optic,[[.066,-.008],[.058,.004],[.042,.005],[.021,.013],[.001,.014]],n,shade,gloss);
    spin(g,optic,[[.056,.002],[.053,.008],[.046,.009],[.040,.005]],n,silver,METAL);
    spin(g,optic,[[.036,.01],[.024,.016],[.001,.018]],n,lin('#6c86a5'),LENS);
   }
   duct(prow,[[.392,.219,.347],[.48,.21,.358],[.643,.216,.353],[.742,.241,.326]],{n:18,r:.037});
   blob(prow,[[.401,.38,.41],[.594,.377,.433],[.73,.373,.421]],shade,gloss,.015,{n:17,across:3,r0:.03,r1:.023});
   line(prow,[[.431,.398],[.61,.408],[.714,.401]],.009,ice,LENS,.024,true);
   bar([[0,.009],[.36,.02],[.61,.066],[.758,.142],[.824,.244],[.856,.45],[.845,.577]],
    [[.166,.052],[.16,-.009],[.145,-.033],[.113,-.034],[.111,.083]],black,CARBON);
   // Tapering outer corners of the 997 lamps turn onto the rear quarters.
   const tail=[[.414,.601,.637],[.48,.578,.662],[.668,.567,.685],[.79,.593,.697],[.964,.659,.69]];
   blob(stern,tail,red,gloss,.014,{n:26,across:5,r0:.022,r1:.024,rim:[.009,shade,gloss]});
   line(stern,[[.45,.623],[.56,.637],[.676,.65],[.768,.663],[.906,.675]],.018,ruby,LIGHT,.022,true);
   if(hi)line(stern,[[.54,.602],[.687,.61],[.788,.637]],.009,ice,LENS,.025,true);
   tip(.068,.252,4.455,.055);
   // Two swept pedestals with a broad foot on the engine cover.
   form(.535,[[3.93,.065,.826,.874],[4.02,.073,.791,.956],[4.097,.072,.776,1.093],
    [4.224,.066,.763,1.114],[4.297,.061,.774,1.114],[4.333,.05,.925,1.10]]);
   form(.803,[[4.003,.027,1.037,1.092],[4.069,.03,1.022,1.119],[4.307,.032,1.02,1.139],[4.349,.022,1.039,1.122]],black,CARBON);
   if(far)return;
   grid(g,range(close?27:6,t=>{
    const d=1.428+t*1.501;
    return [side(d,.204),side(d,.173,.019),side(d,.123,.026),side(d,.12,-.051)];
   }),shade,CARBON);
   mirror(.899,.835,1.623,[.71,.792,dz(1.56)]);
   if(!hi)return;
   for(const y of [.242,.286,.323]){
    line(prow,[[0,y],[.147,y],[.29,y]],.005,grey,mat,.016,true);
    line(prow,[[.421,y],[.574,y],[.694,y]],.005,grey,mat,.017,true);
   }
   line(side,[[1.525,.714],[1.494,.585],[1.501,.342],[1.535,.231],[1.602,.218],[2.404,.218],[2.473,.26],[2.625,.495],[2.659,.591],[2.638,.728]],.004,seam,mat,.005,true);
   blob(side,[[2.332,.602,.642],[2.436,.586,.648],[2.558,.61,.652]],seam,mat,.009,{n:12,r0:.041,r1:.033,across:2});
   line(side,[[2.356,.63],[2.445,.631],[2.533,.638]],.012,paint,PAINT,.019);
   line(bonnet,[[.094,0],[.106,.211],[.137,.333],[.25,.357],[.53,.39],[.85,.41],[1.215,.439],[1.29,.508]],.004,seam,mat,.008,true);
   line(side,[[.399,.506],[.512,.528]],.012,ice,LENS,.014,true);
   if(close){
    for(let j=0;j<6;j++)line(bonnet,[[3.97+j*.034,0],[3.97+j*.034,.26],[3.97+j*.034,.411]],.009,black,mat,.013,true);
    for(let j=0;j<4;j++)line(prow,[[.447+.063*j,.388],[.447+.063*j,.412]],.003,silver,METAL,.028,true);
   }
  });
  // Carbon apron under the licence recess, with room for the centre exits.
  blob(stern,[[-.68,.309,.367],[-.357,.244,.384],[0,.23,.388],[.357,.244,.384],[.68,.309,.367]],black,CARBON,.012,{n:26,across:4});
  blob(stern,[[-.237,.426,.529],[0,.421,.526],[.237,.426,.529]],shade,gloss,.012,{n:15,across:3,r0:.016,r1:.016});
  blob(prow,[[-.298,.452,.492],[0,.448,.486],[.298,.452,.492]],black,mat,.009,{n:18,across:2});
  g.wing({x0:-.807,x1:.807,z:dz(4.024),y:1.075,chord:.305,aoa:.113,th:.144,camber:-.006,te:.042,steps:close?9:3,c:paint,m:PAINT});
  if(close){
   letters(g,stern,'NFTH',0,.479,.257,.05,silver,METAL,{lift:.022});
   // The filler is on the right wing only.
   line(side,range(hero?32:16,t=>[1.327+.065*Math.cos(t*2*Math.PI),.659+.064*Math.sin(t*2*Math.PI)]),.004,seam,mat,.005,true);
  }
 },
 'nft-hrx24'(ctx){
 const {g,hero,close,hi,far,paint,PAINT,side,prow,stern,dz,twin,blob,line}=ctx,d=deck(ctx);
 const {rod}=shop(ctx),ruby=lin('#f72e3c');
 const nr=hero?24:close?16:hi?9:4;const blackGloss=C(.19,.02,.78);
 for(let j=0;j<g.v.length;j+=17)if(g.v[j+9]===5){const c=lin('#37342d');g.v[j+6]=c[0];g.v[j+7]=c[1];g.v[j+8]=c[2];g.v[j+11]=.86;}
 // Sculpted splitter lip, wide trapezoid radiator mouth and thin lights.
 const edge=[[0,-.040],[.23,-.04],[.48,-.035],[.69,-.025],[.83,.055],[.91,.20],[.95,.41]];
 twin(()=>{
  grid(g,edge.map(([x,z])=>[[x,.095,dz(z+.16)],[x,.092,dz(z+.02)],[x,.075,dz(z)],[x,.050,dz(z+.018)],[x,.046,dz(z+.16)]]),black,CARBON,true);
  blob(prow,[[-.010,.115,.337],[.37,.115,.342],[.61,.130,.320],[.75,.164,.285],[.80,.197,.248]],black,blackGloss,.020,{n:nr,across:5,r0:0,r1:.012,rim:[.008,grey,gloss,.018]});
  if(hi){for(let row=0;row<8;row++){const y=.146+row*.021;line(prow,[[.018,y],[.40,y+.010],[.68,y+.018]],.0025,lin('#303136'),mat,.023);}for(let col=0;col<18;col++){const x=.02+col*.037;line(prow,[[x,.150+.012*x],[x,.295+.018*x]],.002,lin('#27282b'),mat,.024);}}
  blob(prow,[[.46,.344,.376],[.58,.340,.391],[.72,.351,.407],[.83,.368,.407]],black,gloss,.018,{n:nr,across:4,r0:.005,r1:.004});
  line(prow,[[.49,.359],[.58,.366],[.72,.374],[.815,.389]],.013,ice,LENS,.028);
  if(close)for(let k=0;k<4;k++){const x=.53+k*.065;line(prow,[[x,.350+k*.007],[x+.032,.357+k*.007]],.008,ice,LENS,.031);}
  // The red bridge over the brake duct tapers into the wheel lip.
  blob(side,[[.139,.226,.311],[.24,.215,.387],[.39,.255,.42],[.498,.33,.405]],black,CARBON,.009,{n:nr,across:3,r0:.018,r1:.022});
  line(side,[[.127,.239],[.22,.213],[.316,.227],[.415,.265],[.521,.363]],.024,paint,PAINT,.018);
  if(hi)for(const y of [.283,.326])line(side,[[.218,y],[.29,y+.012],[.388,y+.046]],.009,grey,METAL,.015);
  // Twin bonnet NACA intakes, pressed scallop roof and inset front fender outlet.
  blob(d,[[.39,.42,.63],[.45,.44,.81],[.53,.50,.98],[.60,.80,1.07]],black,blackGloss,.004,{n:nr,across:5,r0:.015,r1:.014});
  if(hi)for(const z of [.696,.775,.854,.933])line(d,[[.454+(z-.69)*.31,z],[.529+(z-.69)*.21,z+.026]],.012,grey,CARBON,.013);
  line(d,[[.327,.39],[.326,.69],[.347,1.03],[.403,1.377],[.509,1.58]],.006,tint(paint,.32),mat,.005,true);
  blob(side,[[1.22,.22,.34],[1.38,.25,.39],[1.58,.28,.42],[1.74,.32,.39]],black,mat,.017,{n:nr,across:4,r0:.022,r1:.012});
  line(side,[[1.25,.691],[1.45,.705],[1.64,.728]],.022,silver,METAL,.016);
  line(side,[[1.83,.79],[1.84,.32],[2.76,.32],[2.91,.80]],.009,tint(paint,.16),mat,.009,true);
  if(hi)line(side,[[2.43,.80],[2.66,.805]],.011,black,gloss,.019);
  grid(g,range(nr,t=>{let z=lerp(1.30,3.16,t),x=.87+.10*Math.sin(Math.PI*t),h=.027*Math.sin(Math.PI*t);return [[x-.14,.205+h,dz(z)],[x-.025,.20+h,dz(z)],[x,.18,dz(z)],[x+.023,.108,dz(z)],[x-.015,.092,dz(z)],[x-.17,.096,dz(z)]];}),black,CARBON);
  // Individual light blades wrap around the ends of the recessed rear panel.
  const rail=t=>[.415+.425*t,.698+.015*t+.024*t*t,4.349-.078*t*t];
  rod(range(hi?12:5,rail),.023,black,blackGloss,hi?8:5);
  if(hi)for(let k=0;k<(close?17:9);k++){
   const t=k/(close?16:8),[x,y,z]=rail(t);
   rod([[x,y+.007,z+.014],[x+.009,y+.024,z+.047-.016*t]],close?.009:.012,ruby,LIGHT,close?7:5);
  }
  else rod(range(5,t=>{const [x,y,z]=rail(t);return [x,y+.012,z+.021];}),.011,ruby,LIGHT,5);
  line(side,[[4.02,.827],[4.15,.809],[4.29,.759]],.016,ruby,LIGHT,.012,true);
  blob(stern,[[-.01,.42,.66],[.45,.415,.65],[.72,.42,.63],[.84,.44,.57]],black,blackGloss,.020,{n:nr,across:4,r0:0,r1:.015});
  grid(g,range(nr,t=>{const x=.85*t,e=.080*t*t,z=4.40-.025*t*t,drop=.08*Math.pow(t,5);return [[x,.65-drop,dz(z-.032-e)],[x,.61-drop,dz(z+.040-e)],[x,.56-drop,dz(z+.055-e)],[x,.485-drop*.6,dz(z+.025-e)],[x,.40-drop*.3,dz(z+.060-e)],[x,.34,dz(z+.065-e)],[x,.29,dz(z+.045-e)]];}),black,blackGloss,true);
  // Sculpt one continuous lower diffuser apron, curved up at both outer ends
  // and underneath the center. The real diecast has compact rounded lobes,
  // not a long full-width flat tray with protruding teeth.
  grid(g,range(nr,t=>{const x=.90*t,e=.075*Math.pow(t,4),h=.050*Math.pow(t,5);return [
   [x,.31+h,dz(4.25-e)],[x,.30+h,dz(4.43-e)],[x,.25+h,dz(4.49-e)],
   [x,.20+h,dz(4.51-e)],[x,.136+h,dz(4.46-e)],[x,.117+h,dz(4.39-e)],[x,.12+h,dz(4.28-e)]
  ];}),black,blackGloss,true);
  for(const x of [.31,.66])grid(g,[[[x,.116,dz(4.32)],[x,.19,dz(4.47)]],[[x,.101,dz(4.48)],[x,.18,dz(4.53)]]],black,CARBON,true);
  // Standalone rear wing and solid swept endplates.
  const pylon=[[[.47,.825,dz(4.19)],[.64,.825,dz(4.19)],[.65,.835,dz(4.44)],[.46,.835,dz(4.44)]],[[.48,.965,dz(4.28)],[.63,.965,dz(4.28)],[.64,.975,dz(4.46)],[.47,.975,dz(4.46)]],[[.46,1.155,dz(4.38)],[.65,1.155,dz(4.38)],[.65,1.155,dz(4.62)],[.46,1.155,dz(4.62)]]];for(let i=0;i<4;i++){const j=(i+1)%4;grid(g,pylon.map(row=>[row[i],row[j]]),black,blackGloss,true);}grid(g,[[pylon[2][0],pylon[2][1]],[pylon[2][3],pylon[2][2]]],black,CARBON,true);
  const plate=[[4.37,1.125],[4.38,1.21],[4.47,1.226],[4.69,1.215],[4.75,1.17],[4.74,1.105],[4.63,1.088],[4.44,1.100]];
  const loop=plate.concat([plate[0]]);
  for(const x of [.966,.988])grid(g,loop.map(([z,y])=>[[x,1.15,dz(4.59)],[x,y,dz(z)]]),black,CARBON,x>.98);
  grid(g,loop.map(([z,y])=>[[.966,y,dz(z)],[.988,y,dz(z)]]),grey,CARBON);
  if(close)for(const z of [4.457,4.595])g.lathe([.988,1.167,dz(z)],[[.008,0],[.008,.003],[0,.003]],{axis:'x',segs:8,c:silver,m:METAL});
  if(hi){
   const x=side(1.57,.287,.024)[0];
   g.lathe([x,.287,dz(1.57)],[[.056,-.041],[.056,0],[.05,.006],[.041,.006],[.041,-.028]],{axis:'x',segs:close?20:10,c:silver,m:METAL});
   g.lathe([x,.287,dz(1.57)],[[.041,.002],[0,.002]],{axis:'x',segs:close?20:10,c:black,m:mat});
  }
 });
 g.wing({x0:-.974,x1:.974,z:dz(4.50),y:1.174,chord:.27,aoa:.10,th:.080,camber:.016,te:.03,steps:close?9:hi?4:2,c:black,m:CARBON});
 },
 'nft-hrx22'(ctx){
  features24(kit).mcf1(ctx);
  const {g,side,bonnet,prow,stern,line,blob,hi,close,far,twin,paint,PAINT,dz}=ctx;
  const glass=lin('#263544'),alloy=lin('#d2d7d1'),shade=tint(paint,.26);
  const {rod}=shop(ctx);
  // Round-ended brake scoops and a shallow central chin below the bumper.
  twin(()=>{
   blob(prow,[[.251,.177,.264],[.331,.161,.289],[.589,.17,.302],[.733,.19,.284]],black,mat,.014,
     {n:close?16:7,across:3,r0:.038,r1:.043,rim:[.012,paint,PAINT,.019]});
   if(hi)for(const x of [.391,.545,.653])line(prow,[[x,.187],[x+.006,.275]],.007,grey,METAL,.02);
   grid(g,range(close?12:5,t=>{
    const x=.32*t,z=.034+.065*t*t;
    return [[x,.16,dz(z+.089)],[x,.147,dz(z)],[x,.129,dz(z+.013)],[x,.132,dz(z+.123)]];
   }),black,CARBON);
   if(far)return;
   for(const [x,e] of [[.56,.285],[.72,.345]]){
    disc(ctx,bonnet,e,x,.043,glass,gloss,.019);
    disc(ctx,bonnet,e,x,.029,grey,LENS,.024);
    if(close)disc(ctx,bonnet,e-.013,x-.009,.011,ice,LENS,.028);
   }
   line(side,[[1.374,.21],[1.61,.193],[2.16,.187],[2.74,.198],[3.057,.256],[3.19,.334]],.021,paint,PAINT,.008);
   line(side,[[2.749,.681],[2.928,.699],[3.076,.696],[3.214,.656],[3.284,.566]],.014,shade,mat,.009);
   if(hi){
    for(let j=0;j<6;j++){
     const e=3.704+j*.031;
     line(bonnet,[[e,.313],[e,.351],[e+.004,.392]],.021,black,CARBON,.008);
     line(bonnet,[[e+.009,.313],[e+.009,.351],[e+.013,.392]],.005,grey,METAL,.013);
    }
    for(const x of [.548,.708]){
     line(stern,range(close?24:12,t=>[x+.055*Math.cos(6.283*t),.671+.055*Math.sin(6.283*t)]),.005,alloy,CHROME,.02);
     disc(ctx,stern,x,.671,.019,x<.6?red:lin('#ef8827'),LIGHT,.026);
    }
    for(const x of [.347,.485])rod([[x,.212,4.056],[x,.224,4.215],[x,.256,4.238]],.012,black,CARBON,6);
   }
  });
 },
 'nft-hrx23'(ctx){const {g,hi,far,paint,PAINT,side,prow,stern,dz,twin,blob,line}=ctx,d=deck(ctx),{box,rod}=shop(ctx);
 const {G,close,hero}=ctx,n=hero?28:close?18:hi?9:5;
 const bronze=lin('#e8742a'),hide=lin('#923d1f'),ruby=lin('#f52824'),seal=tint(paint,.16);
 blob(stern,[[-.207,.365,.637],[0,.346,.683],[.207,.365,.637]],black,CARBON,.016,{n,across:4,r0:.064,r1:.064});
 twin(()=>{
  // Split intakes wrap under the outer light pods.
  blob(prow,[[.047,.153,.372],[.33,.142,.397],[.592,.17,.369],[.714,.209,.331]],black,mat,.016,{n,across:4,r0:.022,r1:.047,rim:[.012,seal,PAINT,.019]});
  if(hi)for(let k=0;k<10;k++){
   const x=.114+.052*k;
   line(prow,[[x,.182],[x,.334]],.006,grey,METAL,.025);
  }
  grid(g,range(n,t=>{const x=.865*t,z=.008+.24*t**3;return [[x,.141,dz(z+.117)],[x,.131,dz(z)],[x,.111,dz(z+.013)],[x,.105,dz(z+.166)]];}),black,CARBON);
  blob(d,[[.573,.281,.375],[.659,.333,.528],[.787,.443,.704],[.84,.567,.735]],black,gloss,.01,{n,across:4,r0:.018,r1:.032,rim:[.009,seal,PAINT,.014]});
  for(const [x,e,r] of [[.655,.412,.042],[.728,.503,.053],[.788,.597,.054]]){
   disc(ctx,d,x,e,r,silver,CHROME,.019);
   disc(ctx,d,x,e,r*.78,grey,gloss,.025);
   if(hi)disc(ctx,d,x,e,r*.51,ice,LENS,.029);
  }
  line(d,[[.474,.268],[.501,.51],[.524,.86],[.551,1.151],[.618,1.36]],.006,seal,mat,.006,true);
  if(!far){
   line(side,[[1.428,.721],[1.467,.49],[1.546,.282],[1.865,.249],[2.296,.261],[2.532,.331],[2.701,.573],[2.797,.788]],.007,seal,mat,.012,true);
   blob(side,[[2.891,.319,.343],[3.059,.329,.391],[3.236,.403,.514],[3.359,.542,.679]],black,mat,.012,{n,across:3,r0:.014,r1:.018});
   line(side,[[2.899,.325],[3.058,.339],[3.23,.42],[3.354,.565]],.014,paint,PAINT,.02);
   line(side,[[1.43,.128],[1.89,.121],[2.51,.125],[2.938,.138],[3.386,.185]],.041,black,CARBON,.004);
   line(side,[[2.441,.724],[2.552,.743]],.014,silver,CHROME,.013);
  }
  // Raised nacelles behind the two seat backs blend down into the engine cover.
  g.loft([[2.672,.24,.796,.961],[2.756,.388,.796,1.058],[2.934,.405,.824,1.036],[3.164,.38,.837,.991],[3.436,.319,.815,.927],[3.715,.206,.807,.854]].map(([e,w,b,t])=>({x:.304,z:dz(e),w,bot:b,top:t,e:2.3})),{seg:close?20:10,sub:close?3:1,c:paint,m:PAINT});
  if(hi){
   for(let k=0;k<7;k++){
    const e=3.058+.093*k;
    line(d,[[.532,e],[.604,e+.024],[.679,e+.055]],.029,black,CARBON,.008);
   }
   line(d,[[.442,4.431],[.451,4.181],[.799,4.181],[.829,4.399]],.007,seal,mat,.009,true);
  }
  blob(stern,[[.231,.377,.552],[.455,.342,.568],[.764,.366,.545]],black,mat,.014,{n,across:3,r0:.035,r1:.041});
  for(const [x,y] of [[.533,.632],[.659,.651],[.785,.658]]){
   disc(ctx,stern,x,y,.061,black,gloss,.016);
   disc(ctx,stern,x,y,.051,ruby,LIGHT,.022);
   if(hi){disc(ctx,stern,x,y,.036,red,gloss,.026);disc(ctx,stern,x,y,.017,ice,LENS,.03);}
  }
  grid(g,range(n,t=>{const x=.782*t,z=4.599-.103*t*t;return [[x,.35,dz(z-.075)],[x,.302,dz(z)],[x,.241,dz(z-.027)],[x,.138,dz(z-.211)]];}),black,CARBON,true);
  if(hi)for(const x of [.178,.359,.541])grid(g,[[[x,.15,dz(4.346)],[x,.112,dz(4.346)]],[[x,.29,dz(4.551)],[x,.148,dz(4.551)]]],black,CARBON);
 // Raised tan seats and restrained roll hoops inside the open cast body.
 if(!far){const form=(rows,c)=>g.loft(rows.map(([e,w,b,t])=>({x:.285,z:dz(e),w,bot:b,top:t,e:3.3})),{seg:hi?12:6,sub:hi?2:1,c,m:C(.63,.08)});
 form([[1.99,.23,.30,.47],[2.08,.34,.28,.52],[2.37,.36,.27,.49],[2.44,.29,.27,.48]],hide);
 form([[2.37,.29,.38,.84],[2.42,.39,.36,.95],[2.53,.37,.36,.96],[2.60,.29,.41,.91]],hide);
 form([[2.46,.14,.86,1.03],[2.52,.21,.86,1.08],[2.58,.16,.89,1.05]],lin('#af5630'));}
 if(close)for(const x of [.184,.386])rod([[x,.582,2.347],[x,.757,2.356],[x,.905,2.402],[x,.936,2.459]],.009,bronze,mat,6);
 if(hi)rod([[.13,.74,2.72],[.16,.99,2.72],[.39,1.02,2.72],[.46,.74,2.72]],.025,black,mat,8);
 });
 if(hi){const v=g.n,wheel=range(28,t=>[-.285+.125*Math.cos(t*2*Math.PI),.765+.125*Math.sin(t*2*Math.PI),dz(1.94+.045*Math.sin(t*2*Math.PI))]);g.tube(wheel,.012,.012,{sides:6,c:black,m:mat,up:[0,0,1]});for(let j=v*17;j<g.n*17;j+=17){g.v[j+13]=-.285;g.v[j+14]=.765;g.v[j+15]=dz(1.94);g.v[j+16]=3;}}
 for(const x of [-.072,.072])for(const y of [.452,.592]){
  g.lathe([x,y,dz(4.627)],[[.064,-.079],[.064,-.008],[.061,.003],[.049,.003],[.049,-.029]],{axis:'z',segs:n,c:silver,m:CHROME});
  g.lathe([x,y,dz(4.627)],[[.049,-.007],[.001,-.007]],{axis:'z',segs:n,c:black,m:mat});
 }
 if(hi)for(const rear of [false,true]){
  const x=(rear?G.trackR:G.trackF)/2,y=rear?G.rR:G.rF,z=rear?G.zr:G.zf,h=(rear?G.wR:G.wF)/2,r=(rear?21:20)*.0127;
  twin(()=>g.lathe([x,y,z],[[r+.009,h+.002],[r+.004,h+.008],[r-.009,h+.008],[r-.012,h+.002]],{segs:hero?56:close?36:18,c:bronze,m:METAL,e:[x,y,z,rear?1:2]}));
 }
 },
 'nft-hrx25'(ctx){
  const {g,G,hi,close,hero,far,paint,PAINT,side,pane,prow,stern,bonnet,dz,twin,blob,line}=ctx;
  const {lamp,rod}=shop(ctx),seal=tint(paint,.15),trim=lin('#dfe5e9'),n=hero?22:close?14:hi?8:4;
  // Continuous grille surround and a crown over the centre of the hood.
  blob(prow,[[-.62,.49,.736],[-.495,.435,.825],[0,.427,.841],[.495,.435,.825],[.62,.49,.736]],black,mat,.012,{n:n*2,across:4,r0:.054,r1:.054,rim:[.026,silver,CHROME,.016]});
  line(bonnet,[[.115,0],[.275,0],[.65,0],[1.25,0]],.011,silver,CHROME,.01);
  twin(()=>{
   const p=prow(.719,.913,.013);
   lamp([p[0],p[1],p[2]-dz(0)],[.07,0,-1],.123,{c:ice,m:LENS,out:.020,bucket:.038});
   for(let i=0;i<(hi?6:3);i++){
    const y=.478+i*(hi?.06:.123);
    line(prow,[[0,y],[.28,y],[.483,y],[.564,Math.min(.754,y+.014)]],.023,trim,CHROME,.014);
   }
   if(hi)for(const x of [.102,.298,.49])line(prow,[[x,.464],[x,.641],[x,.8]],.016,silver,CHROME,.023);
   disc(ctx,prow,.743,.552,.065,silver,CHROME,.019);
   disc(ctx,prow,.743,.552,.046,lin('#ffa538'),LENS,.027);
   for(const f of [prow,stern]){
    blob(f,[[0,.288,.412],[.62,.293,.41],[.817,.32,.395]],silver,CHROME,.015,{n,across:4,r0:0,r1:.023});
    line(f,[[0,.388],[.325,.389],[.605,.389],[.804,.377]],.012,trim,METAL,.023);
   }
   if(!far){
    line(bonnet,[[.146,.414],[.328,.474],[.668,.513],[1.055,.529],[1.364,.544]],.008,seal,mat,.005,true);
    line(side,[[.224,.936],[.55,.951],[1.24,.955],[1.65,.948],[2.58,.928],[3.54,.925],[4.573,.932]],.014,silver,CHROME,.012);
    line(side,[[1.539,1.098],[1.534,.63],[1.566,.364],[1.639,.315],[2.47,.315],[2.526,.399],[2.53,1.087]],.008,seal,mat,.01,true);
    blob(side,[[2.258,1.012,1.041],[2.417,1.013,1.043]],silver,CHROME,.019,{n:6,across:2,r0:.009,r1:.009});
    line(side,[[1.026,.287],[1.4,.286],[2.63,.284],[2.999,.298]],.023,silver,CHROME,.011);
    const frame=(e,y,l)=>{const v=pane(e,y);return [v[0]+l,y,v[2]];};
    line(frame,[[2.645,1.225],[2.72,1.558],[2.814,1.595],[3.64,1.584],[4.323,1.569],[4.477,1.525],[4.537,1.279],[4.485,1.219],[3.575,1.211],[2.645,1.225]],.011,seal,mat,.016,true);
   }
   // Keep the cargo panel solid at every distance.
   grid(g,range(n,t=>{const z=lerp(2.555,4.647,t);return range(hi?8:3,u=>{const q=ctx.rail(z),y=lerp(1.108,q[1]-.012,u),p=pane(z,y);return [p[0]+.009,y,p[2]];});}),paint,PAINT);
   blob(stern,[[.719,.532,.805],[.824,.538,.797]],silver,CHROME,.012,{n,across:3,r0:.034,r1:.034});
   blob(stern,[[.732,.555,.778],[.81,.555,.772]],red,LIGHT,.019,{n,across:3,r0:.027,r1:.027});
   line(stern,[[.646,1.078],[.646,.58],[.601,.474],[.501,.452],[0,.452]],.009,seal,mat,.01);
   if(hi){
    for(const y of [.544,.967])line(stern,[[.613,y],[.69,y]],.023,trim,CHROME,.014);
    rod([[.19,.782,4.748],[.09,.78,4.755]],.012,silver,CHROME,8);
   }
  });
  line(stern,[[0,.455],[0,1.091]],.009,seal,mat,.007);
  if(hi)for(const rear of [false,true]){
   const x=(rear?G.trackR:G.trackF)/2,y=rear?G.rR:G.rF,z=rear?G.zr:G.zf,h=(rear?G.wR:G.wF)/2;
   twin(()=>g.lathe([x,y,z],[[.246,h+.005],[.24,h+.012],[.222,h+.011],[.218,h+.004]],{segs:hero?52:close?36:18,c:ice,m:METAL,e:[x,y,z,rear?1:2]}));
  }
 }
 };
}
export const pack={shapes,wheels,features,openers:()=>({})};
