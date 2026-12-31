// HGW11 physical Elite 64 RS 7 Sportback. Distinct C8 fastback,
 // not a generic Audi hatch. Six official toy views calibrate wheel-to-panel ratios.
import {tailor,shell,lipOver} from './road100-tailor.js?v=1';
import {fit,wipers} from './road100-sport.js?v=1';
import {five,mix,unit,smooth,bump} from './road100-trim.js?v=1';
const key='elite-hgw11',L=5.0,F=.94,WB=2.929,R=F+WB;
const shape=fit({...shell,elitePrecisionLOD:true,front:F,length:L,sill:.153,arches:[[.370,.008,0,1],[.369,.010,0,1]],ownDoors:true,shoulder:[.115,.094],fairing:.078,crisp:.012,
 body:[[0,.71,.752,.68],[.08,.815,.842,.76],[.24,.875,.900,.819],[.52,.935,.945,.865],[.75,.963,.976,.901],[.94,.977,.983,.918],[1.24,.965,.980,.920],[1.55,.950,.971,.932],[1.95,.951,.972,.942],[2.47,.954,.976,.942],[2.92,.970,.986,.942],[3.36,.995,1.00,.945],[3.869,1.01,1.015,.954],[4.19,1.003,1.012,.938],[4.53,.975,.990,.910],[4.76,.934,.959,.877],[4.92,.875,.920,.853],[5,.807,.884,.814]],
 nose:[[.16,.034],[.26,.013],[.40,.007],[.52,0],[.62,.012],[.71,.016],[.76,.029]],tail:[[.16,.044],[.29,.02],[.45,.008],[.61,.003],[.73,.014],[.82,.028]],sweep:[.108,.096],
 roof:[[1.50,.923],[1.63,1.012],[1.82,1.152],[2.10,1.325],[2.28,1.377],[2.56,1.389],[2.86,1.385],[3.15,1.352],[3.47,1.288],[3.74,1.205],[4.00,1.102],[4.27,.983],[4.53,.909]],
 cabin:{a:1.49,b:2.20,c:3.0,d:4.55,base:.78,roof:.672,door:2.746,quarter:3.917,drop:.095,crown:.040,round:.105,blend:.14,margin:[.93,.91],trim:.012,header:.023,frit:1.02,separateGlazing:{inset:.016,lip:.006},
 sideProfile:[[1.64,.963,.963],[1.81,.970,1.044],[2.05,.978,1.197],[2.31,.981,1.290],[2.56,.984,1.323],[2.78,.986,1.325],[3.10,.992,1.297],[3.39,1.002,1.232],[3.68,1.019,1.142],[3.86,1.042,1.08],[3.917,1.059,1.059]]},
 seat:2.32,trimming:['#232426','#151719'],columns:12,fan:30,
 bonnet(d,x,{yc,yh,f}){return yc+(yh-yc)*smooth(f)+.018*bump(x-.60,.13)*smooth((d-.2)/.4)*(1-smooth((d-1.25)/.25));},
 sideWidth(d,y,{w,t,top,axles}){return w-.032*unit((y-.68)/.30)**1.6-.043*smooth((.39-y)/.23)+.011*bump(d-F,.55)+.016*bump(d-R,.55)+.024*smooth((d-1.28)/.21)*(1-smooth((d-3.52)/.20))*smooth((.30-y)/.10)-.004*t
  +.017*bump(y-.777,.043)*smooth((d-1.34)/.21)*(1-smooth((d-3.23)/.28))
  -.026*bump(y-(.79-.84*(d-4.18)),.060)*smooth((d-4.16)/.12)*(1-smooth((d-4.54)/.12))
  +lipOver(axles,d,y,top,.014);},
 hem:(d,o)=>Math.max(o,.155),floor:()=>.160,eye:.08},[.359,.359])(WB);
const wheel={...five,count:5,width:.019,split:.141,taper:[1.2,.90,.84,1.15],lip:.017,dish:.025,tone:'#191a1c',cap:'#333538',capRadius:.05,bright:false,polished:false,unpolished:true,hub:true,caliper:'#282b2d'};
export const pack=tailor(key,{shape,wheel,parts:t=>{
 const {g,dz,hi,close,hero,prow,stern,side,bonnet,twin,grid,range,line,lights,mouth,crate,beam,joint,trim,handle,under,rod,drum,blob,disc,paint,PAINT,ink,clear,LENS,LIGHT,chrome,gloss,satin,ruby}=t,
 black=[ink,satin],body=[paint,PAINT],grey=[.40,.43,.45],white=[.84,.85,.83],tint=t.tint(paint,.68);
 // Singleframe octagonal grille with raised frame and staggered black honeycomb.
 mouth(prow,[[-.002,.255,.710],[.28,.255,.710],[.385,.268,.698],[.443,.33,.646],[.475,.43,.57]],.012,black,.012);
 if(hi){const n=close?9:7;for(let j=0;j<n;j++){const y=.30+j*.042;const xMax=.416-.10*smooth((y-.59)/.1);for(let x=-xMax+.02+(j%2)*.018;x<xMax;x+=.055){
 if(Math.abs(x)<.25&&y>.43&&y<.525)continue;const r=.027,pts=Array.from({length:7},(_,i)=>[x+r*Math.cos(i*Math.PI/3),y+r*.65*Math.sin(i*Math.PI/3)]);line(prow,pts,.0019,[.15,.16,.17],satin,.021);}}
 line(prow,[[-.35,.697],[-.475,.52],[-.40,.28],[-.28,.25],[.28,.25],[.40,.28],[.475,.52],[.35,.697]],.007,[.23,.25,.26],gloss,.021);}
 twin(()=>{
 // Sharp narrow Matrix LED housings: white zig-zag cluster, amber outer marker.
 blob(prow,[[.457,.675,.751],[.50,.642,.756],[.65,.656,.760],[.792,.684,.742],[.847,.708,.725]],[.20,.22,.24],LENS,.010,{n:hi?18:8,across:hi?4:2,r0:.014,r1:.015,rim:hi?[.004,...black,.008]:null});
 if(hi){line(prow,[[.49,.66],[.55,.657],[.68,.663],[.755,.688]],.010,white,LENS,.026);for(let i=0;i<9;i++){const x=.50+i*.031,y=.687+i*.004;line(prow,[[x-.009,y-.017],[x+.010,y+.017]],.008,[.85,.86,.83],LENS,.027);}blob(prow,[[.80,.670,.73],[.835,.686,.736]],t.kit.amber,LENS,.025,{r0:.01,r1:.01,n:6});}
 blob(prow,[[.53,.286,.566],[.58,.265,.605],[.70,.265,.60],[.83,.29,.575],[.875,.316,.55]],ink,satin,.01,{n:hi?15:6,across:3,r0:.02,r1:.02,rim:hi?[.004,...body,.007]:null});
 if(hi){for(let j=0;j<5;j++)for(let i=0;i<5;i++){const x=.575+i*.047+(j%2)*.021,y=.311+j*.05;line(prow,Array.from({length:7},(_,k)=>[x+.022*Math.cos(k*Math.PI/3),y+.025*Math.sin(k*Math.PI/3)]),.0027,[.21,.22,.23],satin,.023);}}
 // black sill insert, front fender cutout and rear bumper vertical blade.
 if(hi){blob((d,y,l)=>side(d,y,l),[[4.48,.31,.59],[4.54,.30,.60],[4.60,.34,.56]],ink,satin,.009,{n:8,r0:.008,r1:.01});}
 });
 beam(prow,.918,[[.145,.004],[.156,.025],[.18,.039],[.208,.024],[.22,.006]],u=>[.021*smooth((u-.70)/.2),0,1],black);
 if(!close)lights({front:[1.58,2.18],back:[3.28,4.10],belt:.945,post:[[2.75,2.746,.014],[3.41,3.54,.01]],w:.014,drop:.022,c:black,pillar:.012});
 for(const [a,b] of [[1.59,2.746],[2.746,3.51]]){joint(side,[[a,.925],[a-.035,.74],[a-.045,.35],[a,.235],[b-.14,.235],[b-.015,.39],[b,.922]],.0038,tint);if(hi)handle(b-.19,.817,body);}
 if(close)twin(()=>{
  const post=(d,y,l)=>{const p=t.pane(d,y);return [p[0]+l,y,p[2]];};
  line(post,[[3.417,1.007],[3.53,1.188]],.009,ink,satin,.002);
 });
 if(hi){twin(()=>{rod([[.82,.94,1.75],[.89,1.012,1.78]],.024,...black,8);g.loft([[1.67,.09,.995,1.053],[1.73,.22,.987,1.092],[1.81,.25,.99,1.092],[1.89,.15,1.001,1.05]].map(([d,w,bot,top])=>({x:.891,z:dz(d),w,bot,top,e:3.5})),{seg:hi?14:8,sub:close?2:1,c:ink,m:gloss});});
 trim([[1.36,.237],[1.67,.202],[3.17,.202],[3.44,.237]],.025,black,.007);joint(side,[[1.40,.80],[2.1,.79],[3.01,.79],[3.48,.815]],.002,tint);}
 // Full-width red lightbar & wider tapered lamp clusters.
 blob(stern,[[-.79,.736,.789],[-.71,.730,.792],[-.32,.741,.784],[0,.748,.782],[.32,.741,.784],[.71,.730,.792],[.79,.736,.789]],ruby,LIGHT,.013,{n:hi?24:10,across:hi?4:2,r0:.011,r1:.011});
 twin(()=>{blob(stern,[[.40,.707,.794],[.48,.665,.806],[.68,.665,.819],[.795,.666,.802],[.855,.688,.777]],ruby,LIGHT,.016,{n:hi?14:7,across:3,r0:.01,r1:.014});if(hi)for(let i=0;i<11;i++){const x=.42+i*.033;line(stern,[[x,.742],[x+.005,.775+.025*smooth(i/8)]],.005,[.87,.17,.09],LENS,.026);}
 // Oval chrome tailpipes in dark diffuser, true hollow cylinders.
 blob(stern,[[.50,.213,.357],[.56,.202,.365],[.73,.202,.365],[.80,.22,.344]],ink,satin,.01,{n:12,r0:.014,r1:.014});
 if(hi){const a=.655;
 blob(stern,[[a-.114,.239,.268],[a-.084,.197,.31],[a,.18,.327],[a+.084,.197,.31],[a+.114,.239,.268]],ink,satin,.048,{n:16,across:4,r0:.005,r1:.005});for(let j=0;j<2;j++)line(stern,Array.from({length:25},(_,i)=>[a+.115*Math.cos(i*Math.PI/12),.254+.073*Math.sin(i*Math.PI/12)]),j?.009:.014,j?[.11,.11,.12]:[.72,.74,.75],j?satin:gloss,.056+j*.007);}
 });
 beam(stern,.865,[[.19,.006],[.20,.025],[.24,.044],[.30,.04],[.34,.008]],u=>[.013*smooth((u-.70)/.20),0,1],black);
 // EU plates and four ring emblem, physical edition has no opening panels.
 const chars={R:[[[0,0],[0,1],[.78,1],[1,.77],[.8,.52],[0,.52]],[[.48,.52],[1,0]]],S:[[[1,1],[.18,1],[0,.8],[.18,.54],[.81,.46],[1,.23],[.8,0],[0,0]]],7:[[[0,1],[1,1],[.25,0]]],0:[[[.2,0],[.8,0],[1,.2],[1,.8],[.8,1],[.2,1],[0,.8],[0,.2],[.2,0]]]};
 const plate=(surface,y)=>{blob(surface,[[-.276,y-.055,y+.055],[.276,y-.055,y+.055]],white,satin,.023,{n:8,across:2,r0:.004,r1:.004});line(surface,[[surface===prow?.244:-.244,y-.049],[surface===prow?.244:-.244,y+.049]],.009,[.05,.19,.59],satin,.035);let x=-.187;for(const a of 'RS7 0000'){if(a===' '){x+=.009;continue;}for(const points of chars[a])line(surface,points.map(([u,v])=>[(surface===prow?-1:1)*(x+u*.037),y-.037+v*.074]),.0036,[.045,.05,.055],satin,.037);x+=.054;}};
 if(hi){plate(prow,.478);plate(stern,.584);line(stern,[[-.49,.641],[-.452,.54],[-.374,.493],[.374,.493],[.452,.54],[.49,.641]],.006,tint,gloss,.013);for(const [surf,y] of [[prow,.655],[stern,.834]])for(let i=0;i<4;i++){line(surf,Array.from({length:21},(_,j)=>[(i-1.5)*.053+.030*Math.cos(j*Math.PI/10),y+.027*Math.sin(j*Math.PI/10)]),.0052,surf===stern?ink:[.76,.77,.77],gloss,.025);}if(close)wipers(t,...black);}
 if(close){
  g.plateX(0,[[dz(2.80),1.372],[dz(2.91),1.438],[dz(2.934),1.435],[dz(2.98),1.362]],.034,paint,PAINT);
  line(stern,[[-.73,.82],[-.38,.854],[0,.86],[.38,.854],[.73,.82]],.009,tint,gloss,.012);
  line(prow,[[-.407,.746],[0,.749],[.407,.746]],.013,ink,satin,.018);
  twin(()=>line(stern,[[.47,.705],[.594,.705]],.011,white,LENS,.031));
  for(let j=-3;j<=3;j++)line(stern,range(6,u=>[j*.114+.055*Math.cos(u*6.283),.303+.034*Math.sin(u*6.283)]),.007,grey,gloss,.059);
  blob(stern,[[-.478,.548,.592],[-.428,.548,.592]],ruby,LENS,.023,{n:4,r0:.002,r1:.002});
  for(const [k,x] of [['R',-.421],['S',-.376],['7',-.326]])for(const path of chars[k])line(stern,path.map(([u,v])=>[x+u*.034+v*.012,.551+v*.038]),.004,ink,satin,.029);
 }
 if(hi)under([],4.6);
}});
