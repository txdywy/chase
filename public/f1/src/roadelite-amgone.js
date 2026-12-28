// JJY48 Elite 64 metallic silver AMG ONE: independently measured silhouette
// from Mattel's side, top and front/rear photos. Fixed carbon fin, central
// triple exhaust, deep fascia, turquoise sill and brake calipers.
import {tailor,shell,lipOver} from './road100-tailor.js?v=1';
import {mix,unit,smooth,bump,five} from './road100-trim.js?v=1';
import {fit} from './road100-sport.js?v=1';
const L=4.76,F=.99,WB=2.72,Z=F+WB,key='elite-jjy48';
const shape=fit({...shell,thin:false,front:F,length:L,fairing:.087,crisp:.009,clearance:.024,ownDoors:true,valley:true,eye:.15,shoulder:[.12,.09],sill:.132,flare:[0,.5,.6],arches:[[.366,.012,0,1],[.378,.014,0,1]],
 body:[[0,.354,.390,.78],[.055,.38,.427,.865],[.15,.423,.494,.932],[.26,.465,.563,.976],[.44,.495,.635,.989],[.68,.523,.713,.996],[.90,.553,.775,.997],[.99,.568,.792,1.001],[1.18,.598,.791,.988],[1.43,.653,.750,.936],[1.60,.727,.755,.885],[1.82,.751,.761,.877],[2.09,.76,.765,.888],[2.36,.76,.758,.900],[2.62,.747,.790,.946],[2.87,.752,.849,.976],[3.12,.757,.867,.990],[3.39,.759,.873,1.018],[3.71,.755,.858,1.019],[4.00,.71,.812,1.009],[4.24,.663,.742,.984],[4.52,.592,.673,.967],[4.68,.548,.625,.935],[4.76,.513,.591,.905]],
 nose:[[.127,.04],[.17,.008],[.22,.008],[.30,.013],[.38,.034],[.43,.049]],tail:[[.155,.041],[.22,.012],[.30,.018],[.38,.027],[.45,.018],[.53,.023],[.60,.049]],sweep:[.13,.075],
 roof:[[1.46,.73],[1.59,.823],[1.76,.984],[1.96,1.126],[2.15,1.159],[2.38,1.184],[2.65,1.181],[2.88,1.136],[3.09,1.040],[3.32,.892],[3.55,.805]],
 pull:.09,cabin:{a:1.46,b:2.06,c:2.75,d:3.57,base:.699,roof:.495,door:2.69,quarter:3.21,drop:.11,crown:.038,round:.105,blend:.27,margin:[.93,.78],trim:.014,header:.034,frit:.88},seat:2.31,trimming:['#191c20','#30333a'],columns:18,
 shoulderAt(d){const f=smooth((d+.02)/.18)*smooth((1.5-d)/.4),r=smooth((d-2.53)/.5)*smooth((L-d)/.36);return [.076+.091*f+.082*r,.064+.073*f+.074*r];},
 bonnet(d,x,{yc,yh}){const f=smooth((d-.02)/.35)*smooth((1.54-d)/.40),r=smooth((d-2.8)/.35)*smooth((L-d)/.45);const h=mix(yc,yh,smooth((Math.abs(x)-.30)/.45))+.018*bump(x-.70,.145)*f+.009*bump(x-.70,.19)*r;const cover=Math.max(...[F,Z].map(a=>smooth((d-a+.55)/.17)*smooth((a+.55-d)/.17))),archTop=mix(yc,yh,smooth((x-.21)/.315));return mix(h,Math.max(h,archTop),cover);},
 sideWidth(d,y,{w,t,top,axles}){return w-.040*t*t+.016*bump(y-.42,.095)-.083*smooth((d-1.4)/.32)*smooth((2.85-d)/.38)*bump(y-.57,.21)+lipOver(axles,d,y,top,.015);},hem:(d,open)=>Math.max(open,.015*(1-smooth(d/.25)),.045*smooth((d-4.40)/.25)),floor:d=>mix(.13,.17,smooth((d-4.22)/.44))
},[.3390,.3615])(WB);
const wheel={...five,count:14,width:.0135,tone:'#35383c',cap:'#35383c',lip:.018,dish:.020,taper:[1.17,.92,1.12,1.48],bright:false,polished:false,caliper:'#00b6aa',hub:true};
export const pack=tailor(key,{shape,wheel,parts:t=>{
 const {g,ctx,hi,close,far,dz,paint,PAINT,prow,stern,bonnet,side,twin,line,blob,beam,rod,drum,box,grid,range,pick,mouth,crate,mirror,handle,shut,ink,satin,seal,grille,chrome,LIGHT,LENS,ruby,C}=t,black=[.018,.019,.025],carbon=[.009,.011,.014],metal=[.51,.53,.54];
 // AMG's front uses a low central black mouth and two very large sculpted
 // side intake pods. Curved silver surround and black louvers are separate.
 beam(prow,.90,[[.13,-.015],[.145,.047],[.185,.059],[.213,.028],[.218,-.01]],x=>[.008*smooth(x/.9),.018*smooth(x/.8),1],[black,satin]);
 mouth(prow,[[-.01,.239,.388],[.30,.239,.39],[.40,.257,.375],[.46,.301,.336]],.004,[ink,grille],.015);
 twin(()=>{
  blob(prow,[[.365,.292,.367],[.496,.203,.441],[.65,.191,.493],[.79,.202,.498],[.898,.23,.443],[.93,.278,.35]],black,grille,.012,{n:pick(22,16,9,4),across:5,r0:.021,r1:.038,rim:[.009,paint,PAINT,.008]});
  if(hi)for(let k=0;k<4;k++)line(prow,[[.49,.245+k*.052],[.63,.263+k*.048],[.844,.265+k*.050]],.014,[.061,.065,.071],satin,.025);
  // Slim sweep LED optical housings follow the bonnet curvature; separate
  // black inner recess, silver clear lens and three individual emitters.
  const pts=[[.24,.49,.536],[.29,.475,.655],[.39,.541,.765],[.50,.686,.834],[.563,.784,.823]];
  blob(bonnet,pts,black,seal,.008,{n:hi?21:8,across:hi?6:3,r0:.022,r1:.022,rim:hi?[.007,metal,LENS,.014]:null});
  if(hi){
   line(bonnet,[[.276,.514],[.313,.624],[.385,.724],[.472,.796]],.013,[.80,.84,.88],LENS,.021);
   for(const [d,x] of [[.305,.54],[.36,.619],[.418,.702],[.474,.764]])
    line(bonnet,[[d,x],[d+.042,x+.026],[d+.039,x+.045]],.014,[.79,.84,.89],LENS,.024);
  }
  // Carbon extractor, diagonal vanes and long mirror supports.
  blob(bonnet,[[.632,0,.049],[.69,0,.252],[.862,0,.414],[1.18,0,.471],[1.32,0,.414]],carbon,satin,.012,{n:hi?22:9,across:hi?9:4,r0:0,r1:.01});
  if(hi){
   for(let j=0;j<4;j++){
    line(bonnet,[[.74+j*.115,.032],[.861+j*.109,.211],[.918+j*.105,.325]],.014,[.064,.069,.075],satin,.027);
    line(bonnet,[[.83+j*.104,.66],[.88+j*.104,.815]],.012,black,grille,.009);
   }
   rod([[.837,.731,1.52],[.94,.811,1.61],[1.035,.88,1.68]],.031,carbon,satin,8);
   g.loft([[-.108,.15],[-.06,.78],[.016,1],[.048,.93],[.06,.7]].map(([d,k])=>({z:dz(1.68+d),x:1.042,w:.155*k,top:.922+.072*k,bot:.922-.072*k,e:2.6})),{seg:close?16:9,c:paint,m:PAINT});
  }
  blob(side,[[2.81,.194,.215],[3.08,.186,.422],[3.29,.19,.466]],carbon,satin,.017,{n:hi?13:5,across:3,r0:.009,r1:.022});
  blob(side,[[1.37,.154,.542],[1.51,.144,.486],[1.82,.152,.178]],carbon,satin,.026,{n:hi?15:6,across:4,r0:.017,r1:.008});
  if(hi){
   line(side,[[1.54,.737],[1.53,.54],[1.72,.235],[2.67,.221],[2.717,.496],[2.69,.799]],.005,shut,seal,.009);
   for(let j=0;j<5;j++)line(side,[[1.388+j*.039,.448-j*.042],[1.56+j*.042,.17]],.008,[.061,.064,.069],satin,.039);
  }
  blob(stern,[[.43,.545,.583],[.63,.55,.586],[.79,.545,.583],[.85,.55,.567]],ruby,LIGHT,.006,{n:hi?18:7,across:3,r0:.009,r1:.012});
  if(hi)line(stern,[[.47,.563],[.71,.566],[.83,.550]],.006,[.80,.045,.025],LIGHT,.010);
  blob(stern,[[.45,.275,.535],[.65,.282,.528],[.82,.31,.51],[.90,.35,.47]],ink,grille,.007,{n:hi?14:5,across:3,r0:.028,r1:.047});
 });
 // Roof-mounted ram intake and full carbon longitudinal dorsal fin.
 g.loft([[2.19,.224,1.199,1.259],[2.24,.25,1.175,1.29],[2.42,.222,1.175,1.303],[2.68,.14,1.15,1.29],[2.92,.09,1.04,1.25],[3.15,.065,.93,1.22]].map(([d,w,bot,top])=>({x:0,z:dz(d),w,bot,top,e:2.8})),{seg:pick(24,16,10,6),sub:1,c:carbon,m:satin});
 g.plateX(0,[[dz(2.63),1.20],[dz(2.93),1.26],[dz(3.20),1.204],[dz(3.69),1.139],[dz(4.28),1.104],[dz(4.39),1.098],[dz(4.17),.89],[dz(4.16),.703],[dz(3.29),.779]],.040,carbon,satin);
 // Carbon rear engine cover follows the actual deck/roof slope closely.
 // It is one continuous thin skin with a light central dorsal split, not two
 // protruding tubes. Inset louvers are aligned to the sampled shell.
 for(const sign of [-1,1]){const at=(d,x,l)=>{const p=bonnet(d,Math.abs(x),l);return [sign*Math.abs(p[0]),p[1],p[2]];};const n=pick(24,17,10,5);grid(g,range(n,u=>{const d=mix(3.18,4.44,u),w=mix(.42,.59,smooth(u/.40))*(1-.20*smooth((u-.72)/.28));return range(pick(12,8,5,3),v=>at(d,mix(0,w,v),.014));}),carbon,satin,sign>0);if(hi)for(let i=0;i<8;i++){const d=3.21+i*.132;line((u,v,l)=>at(u,v,l),[[d,.08],[d+.012,.31],[d+.019,.45]],.014,[.05,.052,.06],grille,.026);}}
 // Folded return around the diffuser and the two inset rear grilles.
 if(hi)twin(()=>{
  const edge=[.048,.053,.062];
  line(stern,[[0,.536],[.34,.524],[.51,.399],[.79,.419],[.86,.497]],.017,edge,satin,.028);
  line(stern,[[.085,.372],[.234,.391],[.59,.361],[.68,.252],[.81,.241],[.899,.32]],.021,edge,satin,.035);
  line(prow,[[0,.222],[.36,.218],[.502,.154],[.811,.175],[.892,.211]],.018,metal,PAINT,.054);
  if(close)for(let j=0;j<6;j++){
   const x=.49+j*.049;
   for(const sign of [-1,1])line(stern,[[x,.377-sign*.043],[x+.078,.377+sign*.043]],.006,edge,satin,.019);
  }
 });
 // A single central exhaust and its two smaller bypass pipes.
 drum([0,.31,L+.015],'z',[[.082,-.17],[.081,.018],[.071,.037],[.06,.037],[.059,-.055]],...chrome,pick(32,22,13,8));
 if(hi)for(const s of [-1,1])drum([s*.071,.224,L+.002],'z',[[.032,-.112],[.032,.023],[.026,.026],[.022,-.033]],...chrome,pick(20,14,8,5));
 if(hi){beam(stern,.85,[[.15,-.018],[.17,.045],[.21,.062],[.229,.03],[.238,-.014]],()=>[0,0,1],[carbon,satin]);for(const x of [-.7,-.48,-.24,.24,.48,.7])g.plateX(x,[[dz(4.02),.139],[dz(4.75),.151],[dz(4.76),.266],[dz(4.28),.193]],.024,black,satin);box(0,.135,2.40,1.49,.027,2.58,black,satin);}
}});
