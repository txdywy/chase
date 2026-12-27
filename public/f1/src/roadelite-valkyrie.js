// HWR91 physical Elite 64 Aston Martin Valkyrie. Black carbon centre tub,
// sculpted teal front/rear wing sections, separate splitter and winglets,
// original two hinged gull-wing doors over actual seats and footwell.
import {tailor,shell,lipOver} from './road100-tailor.js?v=1';
import {mix,unit,smooth,bump,five} from './road100-trim.js?v=1';
import {fit} from './road100-sport.js?v=1';
import {clubTools} from './roadclub.js?v=5';
const key='elite-hwr91',L=4.501,F=.845,WB=2.77,Z=F+WB;
const shape=fit({...shell,thin:false,front:F,length:L,fairing:.07,crisp:.008,clearance:.022,ownDoors:true,valley:true,eye:.31,shoulder:[.10,.08],sill:.12,flare:[0,.5,.6],arches:[[.350,.011,0,1],[.373,.012,0,1]],
body:[[0,.274,.373,.845],[.07,.31,.42,.900],[.18,.345,.47,.937],[.38,.386,.569,.973],[.60,.418,.685,.993],[.845,.435,.767,1.002],[1.03,.449,.765,.995],[1.22,.465,.713,.966],[1.42,.526,.623,.916],[1.67,.586,.635,.853],[1.94,.611,.649,.814],[2.20,.625,.648,.815],[2.47,.638,.664,.855],[2.74,.65,.727,.921],[3.00,.651,.789,.973],[3.27,.645,.836,.998],[3.615,.632,.85,1.013],[3.83,.609,.832,1.001],[4.06,.578,.774,.974],[4.27,.543,.689,.944],[4.501,.482,.57,.885]],
nose:[[.107,.036],[.135,.012],[.207,.009],[.294,.029],[.346,.04]],tail:[[.09,.06],[.14,.014],[.20,.019],[.29,.013],[.40,.018],[.49,.033],[.54,.051]],sweep:[.106,.108],
roof:[[1.38,.533],[1.51,.713],[1.72,.877],[1.93,.989],[2.14,1.032],[2.34,1.037],[2.55,1.02],[2.76,.954],[2.97,.842],[3.16,.722],[3.43,.646]],pull:.08,cabin:{a:1.355,b:1.96,c:2.63,d:3.43,base:.54,roof:.363,door:2.53,quarter:2.75,closed:true,pillarless:true,cover:.43,cap:'#111619',paint:'#111619',margin:[.95,.72],trim:.009,header:.023,crown:.035,round:.09,taper:.20,blend:.22,frit:.86},
seat:2.20,trimming:['#161819','#32383b'],columns:22,
shoulderAt(d){const f=smooth((d+.03)/.13)*smooth((1.41-d)/.29),r=smooth((d-2.78)/.42)*smooth((L-d)/.38);return [.065+.109*f+.094*r,.052+.105*f+.09*r];},
bonnet(d,x,{yc,yh}){const mid=mix(yc,yh,smooth((x-.21)/.32));return mid+.004*bump(x-.72,.17);},
sideWidth(d,y,{w,t,top,axles}){const vent=smooth((d-1.21)/.32)*smooth((3.28-d)/.50),cut=vent*.31*smooth((.55-y)/.32);return w-.034*t*t-cut+.018*bump(y-.62,.09)+lipOver(axles,d,y,top,.016);},
hem:(d,o)=>Math.max(o,.115+.125*smooth((d-1.2)/.32)*smooth((3.18-d)/.45)),floor:d=>.105+.13*smooth((d-1.25)/.40)*smooth((3.19-d)/.48)
},[.338,.354])(WB);
const wheel={...five,count:12,width:.0125,tone:'#181b1d',cap:'#272a2b',lip:.020,dish:.025,bright:false,polished:false,unpolished:true,caliper:'#464b4b',hub:true};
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
  blob(bonnet,[[.15,.70,.74],[.22,.65,.82],[.32,.665,.866],[.42,.713,.85],[.48,.773,.823]],ink,seal,.004,{n:hi?20:8,across:4,r0:.028,r1:.032});
  blob(bonnet,[[.18,.714,.75],[.235,.675,.805],[.33,.69,.844],[.41,.735,.825],[.455,.777,.810]],clear,LENS,.009,{n:hi?16:7,across:3,r0:.022,r1:.025});
  if(hi){line(bonnet,[[.23,.70],[.21,.77],[.31,.84],[.40,.81]],.009,white,LENS,.015);blob(bonnet,[[.27,.716,.755],[.32,.708,.771],[.36,.742,.775]],[.29,.33,.34],LENS,.017,{n:10,across:3,r0:.018,r1:.012});line(bonnet,[[.47,0],[.50,.24],[.70,.40],[.98,.54],[1.23,.56]],.0045,char,seal,.006);}
  // Deep carbon Venturi tunnel side wall, following the asymmetric pod roll.
  blob(side,[[1.36,.235,.31],[1.57,.25,.49],[1.89,.27,.53],[2.36,.27,.54],[2.73,.28,.57],[3.03,.32,.55],[3.18,.37,.48]],carbon,grille,.004,{n:pick(30,18,10,5),across:5,r0:.08,r1:.08});
  if(hi){line(side,[[1.44,.54],[1.61,.47],[1.77,.44],[2.42,.48],[2.77,.56],[2.97,.65]],.010,char,satin,.005);line(side,[[1.54,.633],[1.62,.48],[1.77,.39],[2.51,.41],[2.64,.62]],.0045,char,seal,.005);}
  if(close){rod([[.44,.36,1.55],[.49,.245,2.18],[.56,.26,2.82]],.019,carbon,satin,8);rod([[.45,.54,1.61],[.57,.58,1.62]],.011,carbon,satin,8);}
  box(.625,.64,1.63,.130,.048,.085,paint,PAINT);rod([[.44,.64,1.68],[.62,.64,1.63]],.013,carbon,satin,8);
  // Rear light is a narrow hooked red LED in the carbon transom.
  blob(stern,[[.46,.484,.505],[.64,.487,.509],[.80,.497,.541],[.88,.525,.547]],ruby,LIGHT,.008,{n:hi?18:7,across:3,r0:.012,r1:.012});
  if(hi)line(stern,[[.47,.497],[.72,.500],[.845,.535]],.005,[.85,.025,.018],LIGHT,.013);
  blob(stern,[[.49,.18,.41],[.68,.175,.448],[.85,.23,.43]],carbon,grille,.009,{n:hi?16:7,across:3,r0:.028,r1:.027});
 });
 // Black engine cover and a low width-long rear wing, separately moulded.
 for(const s of [-1,1]){if(hi)for(let i=0;i<6;i++)line(bonnet,[[3.13+i*.13,s*.13],[3.19+i*.13,s*.37]],.008,carbon,grille,.006);g.plateX(s*.74,[[dz(4.00),.59],[dz(4.06),.721],[dz(4.24),.783],[dz(4.41),.758],[dz(4.39),.59]],.028,carbon,satin);}
 if(hi){const {letters}=clubTools(kit);letters(g,(x,y,l)=>stern(x,y,l),'VALKYRIE',0,.335,.38,.044,white,satin,{lift:.018,pen:.20});}g.wing({x0:-.94,x1:.94,z:dz(4.24),y:.745,chord:.30,aoa:.105,th:.10,camber:.011,te:.06,steps:pick(12,7,4,2),c:carbon,m:satin});
 // Large twin underbody channels and shaped diffuser fins instead of a
 // uniform slab. Central exhaust is a proper circular perforated bore.
 if(!far){box(0,.13,2.3,.89,.045,2.80,carbon,satin);for(const x of [-.77,-.57,-.35,.35,.57,.77])g.plateX(x,[[dz(3.73),.14],[dz(4.50),.115],[dz(4.50),.408],[dz(4.19),.285]],.023,carbon,satin);beam(stern,.89,[[.104,-.015],[.127,.05],[.19,.07],[.231,.03],[.245,-.013]],()=>[0,0,1],[carbon,satin]);}
 for(const x of [-.065,.065])drum([x,.5,L+.012],'z',[[.054,-.08],[.054,.022],[.047,.026],[.041,.023],[.04,-.045]],...chrome,pick(20,14,9,6));
}});
export const pack={...body,openers:(kit,api)=>({[key]:(ctx,parts)=>{api.doors(ctx,parts,{seam:[[1.61,.61],[1.72,.43],[2.40,.41],[2.62,.54],[2.72,.65]],post:1.66,hinge:[9,.15,.997,2.18],roof:[1.94,2.56,.15],tub:{w:.45,y0:.27,d0:1.43,d1:2.78,tunnel:.09,ty:.10,rug:[.021,.025,.027]},mirror:[.48,.62,1.56,1.73],rear:2.72,shelf:.48,wide:[.42,.60]});const {g,G,bonnet,side,pane,B,twin,paint,PAINT}=ctx;const {range,grid,C,pair}=kit;
 // The miniature's window frame and blue door panel are a single moulding.
 // Bridge the outer deck edge to the base of the glass using the original
 // evaluated body and cabin surfaces; no disconnected floating panels.
 pair(g,()=>api.moving(ctx,[9,.15,.997,2.18],()=>{const rows=range(18,u=>{const d=mix(1.75,2.63,u),belt=B(d).yh-.009,inside=pane(d,Math.max(B(d).yc-.013,belt-.026)),outside=side(d,belt,.003),w=mix(.72,1,smooth(Math.min(u,1-u)/.17));return range(6,v=>{const p=bonnet(d,mix(inside[0],outside[0],v*w),.004);return [p[0],mix(inside[1],p[1],smooth(v)),p[2]];});});grid(g,rows,paint,PAINT,false);grid(g,rows.map(r=>r.map(([x,y,z])=>[x,y-.019,z])),[.025,.031,.034],C(.45,.1,.1),true);for(const i of [0,rows.length-1])grid(g,[rows[i],rows[i].map(([x,y,z])=>[x,y-.019,z])],paint,PAINT,i===0); }));}})};
