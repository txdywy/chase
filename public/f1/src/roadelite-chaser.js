// Elite 64 HGW10 Toyota Chaser, independent photo-calibrated pilot. Original parametric geometry.
// Official reference: https://creations.mattel.com/products/hwc-elite-64-series-1996-toyota-chaser-jzx100-hgw10
// Toy-to-world dimensions estimated from side views 03/04, with OEM wheelbase 2.730 m.
import {tailor,shell,lipOver} from './road100-tailor.js?v=1';
import {mix,unit,smooth,bump,five} from './road100-trim.js?v=1';
import {clubTools} from './roadclub.js?v=5';
import {fit,hemOf,wipers} from './road100-sport.js?v=1';
const L=4.650,F=.850,WB=2.730,REAR=F+WB,blue='#264c98';
const shape=fit({...shell,front:F,length:L,studioCamber:.0349,rhd:true,fairing:.095,crisp:.010,sill:.145,shoulder:[.100,.076],arches:[[.345,.013,0,1],[.350,.014,0,1]],
 body:[[0,.670,.686,.845],[.055,.745,.752,.873],[.16,.783,.793,.900],[.36,.810,.825,.918],[.60,.825,.840,.932],[.85,.852,.870,.936],[1.10,.886,.895,.926],[1.34,.929,.926,.913],[1.65,.943,.945,.908],[2.18,.948,.949,.907],[2.78,.952,.950,.909],[3.20,.950,.954,.915],[3.58,.941,.954,.934],[3.89,.943,.946,.934],[4.20,.927,.927,.918],[4.46,.902,.909,.891],[4.65,.860,.884,.854]],
 nose:[[.125,.005],[.190,0],[.255,.016],[.328,.035],[.380,.044],[.450,.051],[.560,.035],[.640,.030],[.706,.070]],tail:[[.160,.052],[.250,.016],[.340,.010],[.440,.016],[.550,.014],[.670,.022],[.770,.018],[.875,.030]],sweep:[.074,.073],
 roof:[[1.33,.930],[1.46,.997],[1.70,1.170],[1.94,1.315],[2.10,1.348],[2.32,1.365],[2.80,1.365],[3.04,1.345],[3.19,1.298],[3.42,1.180],[3.68,1.041],[3.91,.949]],
 cabin:{a:1.32,b:2.00,c:3.08,d:3.91,base:.745,roof:.625,door:2.59,quarter:3.16,drop:.090,crown:.035,round:.115,blend:.19,margin:[.920,.880],trim:.012,header:.030,frit:1.01},
 seat:2.24,trimming:['#204a98','#15191f'],columns:14,
 bonnet(d,x,{yc,yh,f}){return yc+(yh-yc)*smooth(f)+.017*bump(x-.61,.13)*smooth((d-.16)/.35)*(1-smooth((d-1.09)/.25));},
 sideWidth(d,y,{w,t,top,axles}){const waist=.54+.09*smooth((d-F)/1.2),flare=.015*bump(d-F,.55)+.020*bump(d-REAR,.55),skirt=.032*smooth((d-1.19)/.12)*(1-smooth((d-3.24)/.14))*smooth((.29-y)/.095);return w-.024*unit((y-waist)/.31)**1.7-.038*smooth((.39-y)/.24)+flare*smooth((top-y)/.10)+skirt-.004*t+lipOver(axles,d,y,top,.016)},
 hem:(d,open)=>Math.max(open,d<.40?mix(.102,.155,smooth(d/.42)):d>L-.5?mix(.148,.170,smooth((d-L+.50)/.5)):.140),floor:d=>d<.48?.145:d>L-.65?.164:.150,eye:.07
},[.3266,.3266])(WB);
// Dark blue five-spoke deep dish, blue centers and a tiny exposed silver axle.
const wheel={...five,width:.044,taper:[1.17,.99,.86,1.22],lip:.026,dish:.032,tone:blue,cap:'#31568d',polished:false,bright:false,unpolished:true,caliper:'#353f50',hub:true};
export const pack=tailor('elite-hgw10',{shape,wheel,parts:t=>{
 const {ctx,hi,close,hero,far,prow,stern,side,line,blob,twin,mouth,crate,beam,lights,joint,trim,under,handle,mirror,pick,chrome,silver,bright,clear,LENS,bonnet,range,shut,disc,rod,drum,ink,satin,screen,grid,g,paint,PAINT,dz,GLASS,glass,ruby,LIGHT,gloss}=t;
 const black=[[.012,.014,.018],satin],white=[paint,PAINT];
 // Front separate grille and intercooler rather than painting the whole bumper black.
 mouth(prow,[[-.01,.535,.711],[.16,.534,.710],[.31,.543,.701],[.374,.562,.679]],.009,[ink,satin]);
 crate(prow,.334,.548,.696,5,13,{l:.009,w:.0038,c:[[.125,.135,.145],satin]});
 mouth(prow,[[-.02,.231,.448],[.25,.231,.449],[.375,.238,.443],[.410,.254,.421]],.007,[ink,satin]);
 if(hi){
 for(let j=0;j<(close?9:6);j++)line(prow,[[-.365,.254+j*(close?.020:.031)],[0,.254+j*(close?.020:.031)],[.365,.254+j*(close?.020:.031)]],.0058,...silver,.017);
 const {letters}=clubTools(t.kit);letters(g,(x,y,l=0)=>prow(x+.20*(y-.34),y,l),'GREDDY',0,.342,.50,.077,[.012,.014,.018],satin,{lift:.025,pen:.23,gap:1.02});
 // Small authentic red Chaser grille emblem, set within the grille.
 disc(prow,0,.624,.018,[[.021,.016,.001,...silver],[.016,.001,.006,[.68,.025,.03],LENS]]);
 }
 twin(()=>{
  // One broad clear rectangular headlamp housing with silver backing,
  // molded amber outer corner and a dark inner projector, as on the toy.
  blob(prow,[[.386,.560,.693],[.411,.550,.705],[.552,.550,.705],[.694,.558,.694],[.770,.576,.677]],t.kit.steel||silver[0],LENS,.012,{n:hi?20:11,across:hi?5:3,r0:.010,r1:.014});
  blob(prow,[[.396,.574,.687],[.424,.559,.695],[.553,.559,.698],[.686,.567,.688],[.737,.579,.678]],[.72,.76,.79],LENS,.016,{n:hi?18:9,across:hi?5:3,r0:.012,r1:.012});
  blob(prow,[[.724,.574,.680],[.755,.567,.691],[.792,.579,.680],[.807,.595,.660]],t.kit.amber,LENS,.020,{n:11,r0:.012,r1:.012});
  if(hi){disc(prow,.642,.627,.023,[[.041,.032,.001,...silver],[.032,.027,.002,[.10,.12,.14],LENS],[.027,.001,.005,[.18,.21,.24],LENS]]);disc(prow,.490,.628,.022,[[.031,.024,.002,...silver],[.024,.001,.010,[.62,.66,.69],LENS]]);}
  for(const [lo,hiX] of [[.47,.56],[.63,.746]])blob(prow,[[lo,.248,.390],[lo+.025,.242,.397],[hiX-.01,.254,.387],[hiX,.275,.365]],ink,satin,.005,{n:hi?12:7,across:hi?3:2,r0:.015,r1:.016});
  if(hi){rod([[.779,.258,.082],[.852,.282,.166],[.914,.348,.312],[.923,.435,.378]],.026,...black,pick(9,6,5,4));rod([[.786,.288,.095],[.865,.318,.190],[.925,.410,.327]],.018,...black,pick(9,6,5,4));}
  // recessed bonnet vents, two small front vents and the larger transverse pair at the cowl.
  if(hi)for(const d of [.50,1.11,1.19])blob((x,d,l)=>bonnet(d,x,l),[[.10,d-.022,d+.022],[.13,d-.038,d+.038],[.36,d-.030,d+.029],[.40,d-.014,d+.015]],ink,satin,.003,{n:12,across:3,r0:.020,r1:.030});
 });
 beam(prow,.905,[[.102,-.001],[.112,.051],[.145,.076],[.182,.063],[.215,.015]],u=>[.018*smooth((u-.64)/.20),0,1],white);
 // Four door seams, body-coloured handles, heavily smoked glazing and black surrounds.
 lights({front:[1.43,1.99],back:[3.06,3.52],belt:.952,post:[[2.59,2.56,.008]],w:.012,drop:.032,c:black,pillar:.012});
 joint(side,[[1.53,.920],[1.48,.805],[1.47,.29],[1.54,.220],[2.57,.224],[2.61,.910]],.0025,t.tint(paint,.74));joint(side,[[2.61,.915],[2.62,.225],[3.22,.230],[3.34,.315],[3.46,.880]],.0025,t.tint(paint,.74));
 handle(2.31,.812,white);handle(3.16,.813,white);if(hi)twin(()=>{rod([[.77,.962,1.64],[.88,.993,1.59]],.017,paint,PAINT,6);g.loft([[-.08,.30],[-.044,.90],[.015,1],[.045,.84]].map(([d,k])=>({z:dz(1.59+d),x:.908,w:.145*k,top:1.030+.050*k,bot:1.030-.050*k,e:2.8})),{seg:close?16:8,sub:close?2:1,c:paint,m:PAINT});});
 if(hi)joint(side,[[1.20,.510],[1.70,.491],[2.55,.491],[3.16,.502]],.0022,t.tint(paint,.79));
 // Doorstep extension and white ducktail on a stock-like trunk.
 twin(()=>grid(g,range(close?16:6,u=>{const d=mix(1.18,3.25,u);return [[.860,.270],[.904,.249],[.932,.215],[.943,.175],[.937,.125],[.872,.125]].map(([x,y])=>[x,y,dz(d)])}),paint,PAINT,false));
 // The die-cast wears a low integrated ducktail with curved end caps, not a separate suspended wing.
 g.loft([[4.24,1.37,.872,.924],[4.38,1.43,.881,.982],[4.48,1.50,.881,1.036],[4.565,1.54,.889,1.100],[4.60,1.52,.913,1.106]].map(([d,w,bot,top])=>({x:0,z:dz(d),w,bot,top,e:4.5})),{seg:hero?30:hi?18:10,sub:close?3:1,c:paint,m:PAINT});
 twin(()=>{if(hi)g.loft([[4.28,.080,.878,.928],[4.40,.10,.889,.990],[4.53,.15,.907,1.115],[4.60,.14,.918,1.115]].map(([d,w,bot,top])=>({x:.722,z:dz(d),w,bot,top,e:3.2})),{seg:close?16:8,sub:close?2:1,c:paint,m:PAINT});
  blob(stern,[[.51,.570,.729],[.53,.550,.751],[.72,.553,.755],[.791,.588,.727]],ruby,LIGHT,.009,{n:hi?18:10,across:hi?5:3,r0:.024,r1:.028,rim:hi?[.004,...black,.009]:null});
  if(hi)line(stern,[[.55,.650],[.75,.648]],.003,[.76,.10,.08],LENS,.018);
 });
 if(hi){
 blob(stern,[[-.165,.654,.778],[-.152,.642,.790],[.152,.642,.790],[.165,.654,.778]],clear,LENS,.008,{n:12,r0:.024,r1:.024});
 const {letters}=clubTools(t.kit),plate=(x,y,l=0)=>stern(x,y,l+.021),green=[.019,.20,.085];
 line(plate,[[-.140,.658],[-.140,.776],[.140,.776],[.140,.658],[-.140,.658]],.007,green,satin,.006);
 letters(g,plate,'55',.068,.753,.072,.030,green,satin,{lift:.011,pen:.19,gap:1.05});
 letters(g,plate,'19-96',.012,.693,.215,.047,green,satin,{lift:.011,pen:.18,gap:1.05});
 // Legible miniaturized green marks for original registration location, not guessed ASCII.
 line(plate,[[-.096,.744],[-.096,.771],[-.073,.771],[-.073,.744],[-.096,.744],[-.073,.758],[-.096,.758]],.0028,green,satin,.009);
 line(plate,[[-.046,.772],[-.046,.746],[-.022,.746],[-.022,.772],[-.046,.772],[-.022,.759]],.0028,green,satin,.009);
 for(const x of [.38,.48])drum([x,.215,4.61],'z',[[.045,-.14],[.045,.039],[.037,.042],[.035,.006],[.0005,.006]],...chrome,close?20:10);}
 if(!far){under([],4.1);if(close)twin(()=>{rod([[.56,.51,1.98],[.57,1.19,2.42],[.57,1.25,2.64],[.57,1.17,3.06],[.56,.55,3.38]],.024,[.025,.085,.31],gloss,8);rod([[.555,.68,2.2],[.555,1.21,3.00]],.019,[.025,.085,.31],gloss,7);});wipers(t,...black);}
 }});
