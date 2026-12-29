// HWR91 physical Elite 64 Aston Martin Valkyrie. Black carbon centre tub,
// sculpted teal front/rear wing sections, separate splitter and winglets,
// original two hinged gull-wing doors over actual seats and footwell.
import {tailor,shell,lipOver} from './road100-tailor.js?v=1';
import {mix,unit,smooth,bump,five} from './road100-trim.js?v=1';
import {fit} from './road100-sport.js?v=1';
import {clubTools} from './roadclub.js?v=5';
const key='elite-hwr91',L=4.501,F=.845,WB=2.77,Z=F+WB;
const shape=fit({...shell,elitePrecisionLOD:true,thin:false,front:F,length:L,fairing:.07,crisp:.008,clearance:.022,ownDoors:true,valley:true,eye:.31,shoulder:[.10,.08],sill:.12,flare:[0,.5,.6],arches:[[.350,.011,0,1],[.373,.012,0,1]],
body:[[0,.274,.373,.845],[.07,.31,.42,.900],[.18,.345,.47,.937],[.38,.386,.569,.973],[.60,.418,.685,.993],[.845,.435,.767,1.002],[1.03,.449,.765,.995],[1.22,.465,.713,.966],[1.42,.526,.623,.916],[1.67,.586,.635,.853],[1.94,.611,.649,.814],[2.20,.625,.648,.815],[2.47,.638,.664,.855],[2.74,.65,.727,.921],[3.00,.651,.789,.973],[3.27,.645,.836,.998],[3.615,.632,.85,1.013],[3.83,.609,.832,1.001],[4.06,.578,.774,.974],[4.27,.581,.72,.944],[4.501,.555,.675,.885]],
nose:[[.107,.036],[.135,.012],[.207,.009],[.294,.029],[.346,.04]],tail:[[.09,.06],[.14,.014],[.20,.019],[.29,.013],[.345,.014],[.40,.018],[.49,.033],[.54,.051]],sweep:[.106,.108],
// Deform the actual end panel and its trim together, keeping the corner
// tangent at the outer fender and a solid central rib between the tunnels.
relief(x,y,dir){
 if(dir<0)return -.038*smooth((x-.21)/.18)*smooth((.94-x)/.20)*bump(y-.235,.071);
 const h=.365-.105*((x-.36)/.38)**4;
 return -.167*smooth((h-y)/.136)*smooth((x-.017)/.125)*smooth((.76-x)/.13);
},
roof:[[1.38,.533],[1.51,.713],[1.72,.877],[1.93,.989],[2.14,1.032],[2.34,1.037],[2.55,1.02],[2.76,.954],[2.97,.842],[3.16,.722],[3.43,.646]],pull:.08,cabin:{a:1.355,b:1.96,c:2.63,d:3.43,base:.54,roof:.363,door:2.53,quarter:2.56,closed:true,pillarless:true,cover:.43,cap:'#111619',paint:'#111619',margin:[.95,.72],trim:.015,header:.034,crown:.035,round:.09,taper:.09,blend:.22,frit:.86,
 glassTint:'#524c42',separateGlazing:{inset:.015,lip:.007},
 sideProfile:[[1.62,.715,.715],[1.72,.729,.78],[1.86,.751,.863],[2.02,.768,.927],[2.24,.781,.943],[2.46,.792,.933],[2.53,.80,.916],[2.56,.84,.84]]},
seat:2.20,trimming:['#161819','#32383b'],columns:22,
shoulderAt(d){const f=smooth((d+.03)/.13)*smooth((1.41-d)/.29),r=smooth((d-2.78)/.42)*smooth((L-d)/.38);return [.065+.109*f+.094*r,.052+.105*f+.09*r];},
bonnet(d,x,{yc,yh}){const mid=mix(yc,yh,smooth((x-.21)/.32));return mid+.004*bump(x-.72,.17);},
sideWidth(d,y,{w,t,top,axles}){const vent=smooth((d-1.21)/.32)*smooth((3.28-d)/.50),cut=vent*.31*smooth((.55-y)/.32);return w-.034*t*t-cut+.018*bump(y-.62,.09)+lipOver(axles,d,y,top,.016);},
hem:(d,o)=>Math.max(o,.115+.125*smooth((d-1.2)/.32)*smooth((3.18-d)/.45)),floor:d=>.105+.13*smooth((d-1.25)/.40)*smooth((3.19-d)/.48)
},[.338,.354])(WB);
const wheel={...five,count:12,width:.0125,tone:'#181b1d',cap:'#c4c8ca',lip:.020,dish:.025,bright:false,polished:false,unpolished:true,caliper:'#464b4b',hub:true};
const body=tailor(key,{shape,wheel,parts:t=>{
 const {g,kit,hi,close,far,dz,paint,PAINT,prow,stern,bonnet,side,twin,line,blob,beam,rod,drum,box,grid,range,pick,mouth,ink,satin,seal,grille,chrome,LIGHT,LENS,ruby,C}=t;
 const carbon=[.010,.015,.018],char=[.036,.044,.048],clear=[.71,.80,.83],white=[.89,.92,.90];
 // The front splitter is a real thick plate, two large radiused tunnel vents
 // framed by a carbon centre divider. The metal body curls onto the splitter.
 beam(prow,.88,[[.106,-.014],[.119,.057],[.156,.076],[.184,.042],[.193,-.008]],()=>[0,0,1],[carbon,satin]);
 mouth(prow,[[-.02,.154,.337],[.30,.152,.343],[.54,.154,.356],[.76,.167,.373],[.875,.188,.346],[.915,.22,.295]],0,[carbon,satin],.009);
 if(hi){const {letters}=clubTools(kit);letters(g,(x,y,l)=>prow(-x,y,l),'VALKYRIE',0,.238,.39,.048,white,satin,{lift:.016,pen:.22,flip:true});}
 twin(()=>{
  if(hi){line(prow,[[.63,.176],[.68,.205],[.76,.226],[.86,.231]],.012,char,satin,.012);}
  // Clear teardrop pods with a dark gasket and two separate reflectors.
  blob(bonnet,[[.149,.654,.702],[.221,.632,.808],[.323,.683,.863],[.439,.794,.846]],ink,seal,.006,{n:hi?18:7,across:4,r0:.02,r1:.02});
  blob(bonnet,[[.176,.665,.712],[.234,.661,.795],[.32,.705,.84],[.42,.798,.831]],[.31,.37,.41],LENS,.012,{n:hi?14:6,across:4,r0:.012,r1:.01});
  if(hi){
   for(const [d,x,r] of [[.237,.714,.043],[.32,.777,.039]])
    t.disc(bonnet,d,x,.018,[[r,r*.74,.001,...chrome],[r*.74,.001,.006,clear,LENS]]);
   line(bonnet,[[.195,.674],[.267,.717],[.383,.816]],.009,white,LENS,.026);
   line(bonnet,[[.31,0],[.335,.222],[.64,.372],[1.09,.462],[1.29,.475]],.006,char,seal,.01);
   blob(bonnet,[[.82,.435,.461],[.98,.394,.544],[1.19,.365,.536],[1.31,.359,.399]],carbon,grille,.012,{n:13,across:5,r0:.012,r1:.012});
   for(const d of [.987,1.119])line(bonnet,[[d,.406],[d+.033,.521]],.012,paint,PAINT,.022);
  }
  // Deep carbon Venturi tunnel side wall, following the asymmetric pod roll.
  blob(side,[[1.324,.184,.242],[1.595,.231,.601],[1.92,.24,.618],[2.35,.24,.643],[2.68,.246,.651],[2.98,.20,.388],[3.24,.159,.222]],carbon,grille,.004,{n:pick(30,18,10,5),across:5,r0:.08,r1:.08});
  if(hi){line(side,[[1.44,.54],[1.61,.47],[1.77,.44],[2.42,.48],[2.77,.56],[2.97,.65]],.010,char,satin,.005);line(side,[[1.54,.633],[1.62,.48],[1.77,.39],[2.51,.41],[2.64,.62]],.0045,char,seal,.005);}
  if(close){rod([[.44,.36,1.55],[.49,.245,2.18],[.56,.26,2.82]],.019,carbon,satin,8);rod([[.45,.54,1.61],[.57,.58,1.62]],.011,carbon,satin,8);}
  if(hi){
   line(side,[[1.17,.609],[1.38,.623],[1.60,.664]],.022,carbon,satin,.015);
   rod([[.827,.138,1.74],[.839,.124,2.48],[.874,.141,3.06]],.026,carbon,satin,8);
  }
  // Rear light is a narrow hooked red LED in the carbon transom.
  grid(g,range(pick(32,20,12,8),u=>range(pick(14,10,6,4),v=>{
   const x=.87*u,y=mix(.101+.085*smooth((u-.72)/.28),.556+.034*u,v);
   return stern(x,y,.022);
  })),carbon,satin,true);
  blob(stern,[[.673,.483,.531],[.766,.484,.546],[.862,.504,.548]],ruby,LIGHT,.028,{n:hi?14:6,across:3,r0:.013,r1:.012});
  if(hi){
   for(let k=0;k<3;k++)line(stern,[[.674,.351+k*.042],[.826,.376+k*.042]],.014,char,satin,.033);
   const arch=[[.013,.123],[.041,.253],[.101,.341],[.209,.375],[.396,.374],[.525,.343],[.605,.267],[.656,.112]];
   const edge=arch.map(([x,y])=>stern(x,y,.046));
   g.tube(edge,.023,.021,{sides:close?9:5,c:char,m:satin});
   grid(g,edge.map(([x,y,z])=>[[x,y,z],[x,y-.01,z-.054],[x*.94,y-.029,z-.14]]),carbon,grille,true);
  }
 });
 // Black engine cover and a low width-long rear wing, separately moulded.
 twin(()=>{
  blob(bonnet,[[3.23,0,.319],[3.49,0,.317],[3.93,0,.254],[4.33,0,.387]],carbon,satin,.014,{n:hi?19:7,across:6,r0:0,r1:.014});
  if(hi){
   line(bonnet,[[3.41,.11],[3.75,.145],[4.15,.225]],.016,char,satin,.028);
   g.plateX(.672,[[dz(4.18),.622],[dz(4.26),.728],[dz(4.465),.745],[dz(4.46),.536]],.035,carbon,satin);
  }
 });
 g.loft([[2.735,.082,.995,1.041],[2.80,.147,.919,1.051],[3.01,.158,.795,.949],[3.32,.128,.647,.802],[3.77,.094,.622,.691]].map(([d,w,bot,top])=>({x:0,z:dz(d),w,bot,top,e:2.4})),{seg:pick(18,12,8,6),c:carbon,m:satin});
 if(hi){const {letters}=clubTools(kit);letters(g,(x,y,l)=>stern(x,y,l),'VALKYRIE',0,.463,.402,.045,white,satin,{lift:.036,pen:.20});}
 g.wing({x0:-.708,x1:.708,z:dz(4.354),y:.731,chord:.238,aoa:.105,th:.15,camber:.02,te:.06,steps:pick(14,8,4,2),c:carbon,m:satin});
 if(!far){
  box(0,.13,2.3,.89,.045,2.80,carbon,satin);
  for(const x of [-.64,0,.64])g.plateX(x,[[dz(3.73),.14],[dz(4.54),.105],[dz(4.54),.319],[dz(4.19),.285]],.029,carbon,satin);
 }
}});
export const pack={...body,openers:(kit,api)=>({[key]:(ctx,parts)=>{api.doors(ctx,parts,{seam:[[1.61,.61],[1.72,.43],[2.40,.41],[2.62,.54],[2.72,.65]],post:1.66,hinge:[9,.15,.997,2.18],roof:[1.94,2.56,.15],tub:{w:.45,y0:.27,d0:1.43,d1:2.78,tunnel:.09,ty:.10,rug:[.021,.025,.027]},mirror:[.48,.62,1.56,1.73],rear:2.72,shelf:.48,wide:[.42,.60]});const {g,G,bonnet,side,pane,B,twin,paint,PAINT}=ctx;const {range,grid,C,pair}=kit;
 // The miniature's window frame and blue door panel are a single moulding.
 // Bridge the outer deck edge to the base of the glass using the original
 // evaluated body and cabin surfaces; no disconnected floating panels.
 pair(g,()=>api.moving(ctx,[9,.15,.997,2.18],()=>{const rows=range(18,u=>{const d=mix(1.75,2.63,u),belt=B(d).yh-.009,inside=pane(d,Math.max(B(d).yc-.013,belt-.026)),outside=side(d,belt,.003),w=mix(.72,1,smooth(Math.min(u,1-u)/.17));return range(6,v=>{const p=bonnet(d,mix(inside[0],outside[0],v*w),.004);return [p[0],mix(inside[1],p[1],smooth(v)),p[2]];});});grid(g,rows,paint,PAINT,false);grid(g,rows.map(r=>r.map(([x,y,z])=>[x,y-.019,z])),[.025,.031,.034],C(.45,.1,.1),true);for(const i of [0,rows.length-1])grid(g,[rows[i],rows[i].map(([x,y,z])=>[x,y-.019,z])],paint,PAINT,i===0); }));}})};
