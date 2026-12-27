// JGP26 original factory Futura 3000GT. Low pop-up nose, fixed checker
// spoiler, sculpted side intakes, blackout glass with a red orbital mark,
// matching polished lattice wheels and asymmetric paint.
import{tailor,shell,lipOver}from'./road100-tailor.js?v=1';
import{fit,wipers}from'./road100-sport.js?v=1';
import{five,mix,smooth,bump}from'./road100-trim.js?v=1';
import{lin}from'./mesh.js?v=5';
import{clubTools}from'./roadclub.js?v=5';
const key='designer-jgp26',L=4.55,F=.84,WB=2.67,Z=F+WB;
const shape=fit({...shell,eliteCompactLOD:true,ownDoors:true,front:F,length:L,sill:.18,well:.52,shoulder:[.11,.075],fairing:.070,crisp:.012,arches:[[.344,.014,0,1],[.35,.016,0,1]],sidewall:[.002,.002],
 body:[[0,.496,.49,.715],[.065,.568,.547,.80],[.18,.65,.642,.88],[.39,.70,.699,.934],[.64,.745,.755,.954],[.84,.770,.779,.953],[1.07,.785,.788,.946],[1.29,.801,.796,.925],[1.51,.812,.797,.905],[1.82,.819,.805,.900],[2.15,.820,.808,.897],[2.44,.825,.814,.897],[2.75,.836,.822,.916],[3.02,.850,.834,.937],[3.26,.858,.84,.955],[3.51,.859,.84,.954],[3.79,.846,.832,.934],[4.02,.830,.814,.913],[4.28,.808,.791,.889],[4.49,.763,.754,.858],[4.55,.718,.713,.826]],
 nose:[[.18,.085],[.25,.044],[.40,.015],[.54,.006],[.62,.02]],tail:[[.20,.047],[.28,.020],[.56,.008],[.73,.013]],sweep:[.120,.055],
 roof:[[1.42,.811],[1.64,.938],[1.86,1.117],[2.08,1.233],[2.29,1.288],[2.52,1.284],[2.71,1.260],[2.89,1.179],[3.12,1.053],[3.37,.935],[3.66,.853],[3.89,.818]],
 cabin:{a:1.42,b:2.08,c:2.72,d:3.88,base:.735,roof:.604,door:2.79,quarter:3.37,crown:.039,round:.091,margin:[.91,.86],screenInset:[[.04,.94],[.06,.91]],glassTint:'#35313b',header:.061,trim:.017,taper:.40,pull:[.08,.055,-.056,-.09],blend:.20,low:.07},seat:2.21,trimming:['#26282c','#2d3034',true],columns:14,
 bonnet(d,x,{yc,yh,f}){return mix(yc,yh,f*f)+.032*bump(x-.62,.23)*bump(d-.74,.53)-.016*bump(x,.40)*bump(d-.67,.52);},
 sideWidth(d,y,{w,t,top,axles}){return w-.04*t*t+.016*bump(d-F,.47)+.021*bump(d-Z,.46)-.026*bump(d-2.20,.75)*bump(y-.39,.17)+lipOver(axles,d,y,top,.013);},hem:(d,o)=>Math.max(.18,o),floor:()=>.18,eye:.12},[.329,.329])(WB);
const wheel={...five,count:10,lace:1,width:.012,lip:.014,dish:.018,bright:true,polished:true,hub:true,tone:"#e0e1dc",cap:"#98999a",eliteRoadCount:6};
const black=lin('#181a1b'),silver=lin('#d4d6d3'),red=lin('#b83238'),ivory=lin('#ecece4'),amber=lin('#c76d37');
export const pack=tailor(key,{shape,wheel,parts:t=>{
 const{ctx,g,G,dz,hi,close,hero,prow,stern,side,bonnet,screen,twin,grid,range,line,rod,drum,box,disc,mouth,beam,blob,joint,paint,PAINT,clear,LENS,LIGHT,satin,gloss,ruby,C}=t,metal=t.kit.METAL,dark=[black,satin];
 // Integrated front bumper, narrow lamp band and actual closed pop-up seams.
 blob(prow,[[-.84,.457,.538],[0,.447,.537],[.84,.457,.538]],black,satin,.017,{n:hi?18:7,r0:.015,r1:.015});
 mouth(prow,[[0,.225,.397],[.57,.225,.397],[.70,.246,.374]],.006,dark,.015);
 twin(()=>{blob(prow,[[.65,.466,.527],[.79,.465,.521],[.818,.471,.516]],amber,LIGHT,.025,{n:10,r0:.008,r1:.008});
  blob(prow,[[.69,.244,.36],[.80,.252,.363],[.84,.271,.347]],black,satin,.019,{n:8,r0:.008,r1:.009});if(hi){disc(prow,.735,.309,.028,[[.041,.031,.004,silver,metal],[.031,.001,.009,clear,LENS]]);
  joint(bonnet,[[.185,.42],[.22,.76],[.52,.77],[.58,.43],[.185,.42]],.004,t.tint(paint,.42));
  for(let j=0;j<4;j++)line(side,[[2.85,.42+j*.054],[3.06,.42+j*.054]],.012,black,satin,.012);
  const p=side(2.64,.765,.016);box(p[0],.765,2.64,.034,.028,.120,paint,PAINT);
  const m=side(1.59,.795,.018);rod([[m[0],.79,1.59],[.92,.88,1.58]],.015,black,satin,6);g.loft([[1.48,.052,.83,.897],[1.54,.102,.814,.925],[1.62,.104,.812,.919],[1.70,.044,.823,.89]].map(([d,w,bot,top])=>({z:dz(d),x:.91,w,bot,top,e:3})),{seg:hi?12:6,sub:1,c:paint,m:PAINT});}
 });
 joint(side,[[1.54,.807],[1.60,.48],[1.65,.22],[2.87,.22],[2.93,.46],[2.96,.82]],.004,t.tint(paint,.40));
 // One continuous red rear lamp fascia, reverse windows and dark lower bumper.
 blob(stern,[[-.85,.574,.706],[0,.574,.706],[.85,.574,.706]],black,satin,.016,{n:hi?20:8,r0:.014,r1:.014});
 twin(()=>{blob(stern,[[.035,.603,.682],[.77,.600,.679],[.81,.610,.669]],red,LIGHT,.020,{n:14,r0:.009,r1:.009});blob(stern,[[.61,.618,.665],[.71,.618,.665]],ivory,LENS,.035,{n:7,r0:.004,r1:.004});
  if(hi){const d=4.28;drum([.63,.23,d],'z',[[.045,-.07],[.049,.19],[.035,.203],[.013,.203]],silver,metal,10);drum([.75,.23,d],'z',[[.045,-.07],[.049,.19],[.035,.203],[.013,.203]],silver,metal,10);}
 });
 // Plate and lettering are painted once into the rear body atlas.
 // White fixed aero wing, continuous two sculpted mounting feet; checker tiles
 // are separate on-surface paint faces at studio/race LOD.
 const wing=(u,v,l=0)=>{const x=mix(-.84,.84,u),d=mix(4.07,4.43,v);return[x,.895+.036*Math.sin(Math.PI*v)-.017*(x/.84)**2+l,dz(d+.055*(x/.84)**2)];};
 for(let i=0;i<16;i++)for(let j=0;j<3;j++)grid(g,range(close?3:1,u=>range(close?3:1,v=>wing((i+u)/16,(j+v)/3))),((i+j)%2===0?red:ivory),gloss,true);
 grid(g,range(close?28:10,u=>range(hi?8:4,v=>wing(u,v,-.050))),ivory,gloss,false);
 for(const v of [0,1])grid(g,range(hi?20:10,u=>[wing(u,v),wing(u,v,-.050)]),ivory,gloss,v>0);
 for(const u of [0,1])grid(g,range(hi?8:4,v=>[wing(u,v),wing(u,v,-.05)]),ivory,gloss,u>0);
 twin(()=>g.loft([[4.10,.072,.80,.866],[4.22,.085,.785,.891],[4.34,.07,.765,.875]].map(([d,w,bot,top])=>({z:dz(d),x:.65,w,bot,top,e:3.2})),{seg:hi?12:6,sub:1,c:paint,m:PAINT}));

 // Rear-screen orbital symbol is a vector mesh tracing the actual curved screen.
 if(close){const{letters}=clubTools(t.kit);letters(g,(x,y,l)=>{const p=screen(0,.89+y*1.3,-x/.61);return[p[0],p[1]+.007+l,p[2]-.004];},'FUTURA LABORATORIES',0,0,1.04,.047,ivory,gloss,{pen:.18,gap:1.25});for(const ang of [0,Math.PI/3,Math.PI*2/3]){const p=range(40,j=>{let a=j*Math.PI*2,x=.32*Math.cos(a),y=.14*Math.sin(a),u=x*Math.cos(ang)-y*Math.sin(ang),v=x*Math.sin(ang)+y*Math.cos(ang),q=screen(2,.52+v*.95,u);return[q[0],q[1]+.005,q[2]-.002]});g.tube(p,.013,.013,{sides:6,c:red,m:gloss})}wipers(t,...dark);}
}});
