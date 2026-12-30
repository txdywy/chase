// HNY48 Cey Adams 70's Van: independent physical tooling with a closed cargo
// shell, forward sloping windshield, rear ladder of paint panels, gray chassis,
// roof ridges, and actual pink-ringed silver five-slot wheels. No fake opens.
import {tailor,shell,lipOver} from './road100-tailor.js?v=1';
import {fit} from './road100-sport.js?v=1';
import {five,mix,smooth,unit,bump} from './road100-trim.js?v=1';
import {parts26} from './road26f.js?v=3';
import {lin} from './mesh.js?v=5';
const key='designer-hny48',L=5.17,F=.88,WB=3.36,Z=F+WB;
const shape=fit({...shell,elitePrecisionLOD:true,fan:26,front:F,length:L,sill:.185,ownDoors:true,clearance:.030,arches:[[.410,.020,0,1],[.477,.018,0,1]],shoulder:[.090,.105],fairing:.092,crisp:.012,
 body:[[0,1.020,1.060,.960],[.045,1.075,1.092,.985],[.16,1.135,1.163,1.012],[.42,1.232,1.270,1.028],[.70,1.390,1.408,1.036],[.88,1.441,1.457,1.037],[1.10,1.463,1.476,1.034],[1.45,1.478,1.485,1.032],[2.10,1.483,1.495,1.031],[2.75,1.490,1.495,1.031],[3.40,1.490,1.495,1.035],[4.24,1.490,1.492,1.042],[4.58,1.475,1.480,1.031],[4.88,1.442,1.462,1.00],[5.07,1.410,1.429,.974],[5.17,1.395,1.423,.956]],
 nose:[[.22,.016],[.32,0],[.45,.006],[.67,.018],[.90,.020],[1.02,.060]],tail:[[.22,.038],[.33,.012],[.50,.007],[.85,.011],[1.05,.018],[1.40,.023]],sweep:[.044,.055],
 roof:[[.79,1.505],[1.03,1.795],[1.23,2.02],[1.40,2.145],[1.64,2.175],[2.40,2.18],[3.42,2.183],[4.37,2.17],[4.72,2.158],[4.85,2.11],[4.97,1.87],[5.08,1.59]],
 cabin:{a:.63,b:1.42,c:4.72,d:5.14,base:.996,roof:.91,door:1.826,quarter:1.897,drop:.055,flat:true,closed:true,crown:.03,round:.04,blend:.09,margin:[.852,.92],trim:.011,header:.074,frit:.94,pull:[.06,.044,-.01,-.041],
  singlePane:true,sidePaintBelow:true,glassTint:'#160d21',separateGlazing:{inset:.023,lip:.005},screenInset:[[.127,.843]],
  sideProfile:[[.876,1.51,1.51],[.919,1.505,1.557],[1.12,1.504,1.778],[1.325,1.504,1.984],[1.378,1.504,2.003],[1.79,1.505,2.002],[1.835,1.505,1.98],[1.876,1.508,1.683],[1.897,1.536,1.536]]},
 seat:1.78,trimming:['#302c2b','#211c1c'],columns:12,
 bonnet(d,x,{yc,yh,f}){return yc+(yh-yc)*smooth(f)+.008*bump(x-.73,.14);},
 sideWidth(d,y,{w,t,top,axles}){return w-.025*unit((y-1.20)/.30)**2-.045*smooth((.46-y)/.22)+.019*bump(d-Z,.52)+.016*bump(d-F,.40)+lipOver(axles,d,y,top,.017)-.007*t;},hem:(d,o)=>Math.max(o,.198),floor:()=>.205,eye:.05},[.385,.444])(WB);
const rim={...five,count:5,width:.047,lip:.03,dish:.021,holes:[.132,.028,2.1],tone:'#c3c5c2',cap:'#b4b6b4',polished:true,bright:true};
export const pack=tailor(key,{shape,wheel:{...rim,front:{...rim,holes:[.115,.024,2.1]}},parts:t=>{
 const {ctx,g,G,dz,hero,close,hi,far,prow,stern,side,screen,rail,pane,twin,grid,range,line,rod,box,drum,disc,blob,mouth,crate,beam,lights,joint,trim,paint,PAINT,ink,clear,LENS,LIGHT,chrome,gloss,satin}=t;
 const black=[lin('#232326'),t.C(.52,.22,.25)],bumper=[lin('#38343b'),t.C(.43,.49,.30)];
 // Large dark square grille and rectangular headlamp borders, shallow front
 // amber bumper reflectors and gray lower chassis. All shape and colour built.
 mouth(prow,[[-.02,.448,.978],[.58,.448,.978],[.84,.465,.962],[.88,.49,.94]],.008,black,.008);
 if(hi){
  for(const y of [.504,.59,.756,.91])line(prow,range(12,u=>[mix(-.528,.528,u),y]),.017,[.072,.063,.078],gloss,.023);
  blob(prow,[[-.34,.622,.707],[.34,.622,.707]],[.055,.047,.06],gloss,.016,{n:10,r0:.013,r1:.013});
 }
 twin(()=>{
  blob(prow,[[.518,.562,.887],[.545,.541,.909],[.807,.549,.905],[.836,.574,.883]],ink,satin,.009,{n:hi?10:4,across:3,r0:.016,r1:.017,rim:hi?[.010,...bumper,.018]:null});
  disc(prow,.676,.72,.028,[[.115,.101,.001,...bumper],[.101,.085,.007,...chrome],[.085,.04,.012,[.28,.36,.46],LENS],[.04,.0005,.016,clear,LENS]]);
  blob(prow,[[.553,.258,.36],[.767,.259,.36]],t.kit.amber,LENS,.069,{n:hi?7:3,r0:.014,r1:.014});
  if(hi)blob(side,[[.10,1.03,1.10],[.245,1.023,1.10]],t.kit.amber,LENS,.012,{n:7,r0:.015,r1:.015});
  if(hi)blob(side,[[4.75,.94,1.013],[4.91,.94,1.013]],[.75,.028,.035],LIGHT,.012,{n:7,r0:.018,r1:.018});
 });
 beam(prow,.94,[[.20,.010],[.228,.055],[.33,.054],[.40,.016]],u=>[.023*smooth((u-.70)/.24),0,1],bumper);
 beam(stern,.95,[[.20,.014],[.245,.052],[.37,.051],[.415,.008]],u=>[.023*smooth((u-.70)/.25),0,1],bumper);
 // Close the narrow waist seam between the generic shoulder and the
 // continuous cargo panel with paint, so the mural crosses it unbroken.
 twin(()=>{const rows=range(hero?52:hi?28:12,u=>{
  const d=mix(1.897,5.104,u),y=t.bonnet(d,.996)[1]-.023;
  const low=side(d,y-.105,.002),high=pane(d,y+.044),mid=pane(d,y+.008);
  for(const p of [mid,high])p[0]+=.005;
  const x=Math.max(low[0],mid[0])+.008;
  return [low,[x,y-.056,low[2]],[x,y-.013,mid[2]],mid,high];
 });
  // Use the continuous cargo-wall normal through the shoulder transition.
  const normals=rows.map((row,i)=>row.map((p,k)=>{
   const ny=.046+.084*k/4,nz=.12*smooth((i/(rows.length-1)-.85)/.15),l=Math.hypot(1,ny,nz);
   return [1/l,ny/l,nz/l];
  }));
  grid(g,rows,paint,PAINT,true,normals);
 });
 // Front door seam and low metal running board; no fictional rear side glass.
 joint(side,[[.77,1.32],[.82,.73],[1.29,.52],[1.95,.52],[2.04,1.43]],.004,t.tint(paint,.70));
 trim([[1.26,.22],[1.66,.195],[3.52,.195],[3.69,.235]],.045,bumper,.020);
 // Recessed closed rear doors, black handle and the two tiny rear light blocks.
 if(hi){line(stern,[[0,.44],[0,1.37]],.005,t.tint(paint,.63),t.seal,.006);line(stern,[[-.82,.57],[.82,.57]],.004,t.tint(paint,.62),t.seal,.005);}
 twin(()=>{blob(stern,[[.73,.51,.65],[.84,.51,.647]],[.75,.025,.035],LIGHT,.015,{n:6,r0:.014,r1:.015});if(hi)blob(stern,[[.18,.62,.658],[.32,.62,.658]],ink,satin,.012,{n:6,r0:.007,r1:.007});});
 // Raised original molded roof ribs and small white vent atop the cargo roof.
 if(hi){
  const roof=(d,u,h)=>{const p=screen(1,(d-1.42)/3.30,u);return [p[0],p[1]+h,p[2]];};
  for(const u of [-.68,-.34,0,.34,.68]){
   grid(g,range(close?18:7,v=>{
    const d=mix(1.66,4.594,v),rise=.028*smooth(v/.046)*smooth((1-v)/.046);
    return [[-.047,-.004],[-.028,rise],[.028,rise],[.047,-.004]].map(([x,h])=>roof(d,u+x,h));
   }),paint,PAINT);
  }
  for(const [d,w,l,h] of [[1.704,1.32,.198,.041],[2.945,.757,.568,.082]]){
   const y=roof(d,0,0)[1];
   g.loft([[-.5,.88,.5],[-.46,1,.87],[-.38,1,1],[.38,1,1],[.46,1,.87],[.5,.88,.5]].map(([q,k,r])=>({z:dz(d+q*l),w:w*k,bot:y-.028,top:y+h*r,e:5})),{seg:close?16:8,sub:close?2:1,c:paint,m:PAINT});
  }
  const {hoop}=parts26(t.kit);for(const [k,r] of [[0,G.rF],[1,G.rR]]){const rr=r-.041;hoop(ctx,k,[[rr,.004],[rr-.008,.007],[rr-.024,.007],[rr-.030,.004]],lin('#ff4b99'),t.C(.43,.03,.22));}}
 if(!far) t.under([],5.00);
 }});
