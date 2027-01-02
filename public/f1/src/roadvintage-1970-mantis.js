// Original US green 1970 Mantis 6423. Low split zinc/paint nose,
// two raised front fender pods, original clear split-opening bubble canopy,
// two molded ivory seats, exposed twin silver rear heads/long pipes,
// central fixed spine and large rear cap redline wheels. Independent mesh.
import{tailor,shell,lipOver}from'./road100-tailor.js?v=2';import{fit}from'./road100-sport.js?v=2';import{five,mix,unit,smooth,bump}from'./road100-trim.js?v=1';import{parts26}from'./road26f.js?v=4';import{lin,STRIDE}from'./mesh.js?v=5';import{K}from'./car.js?v=7';import{facing}from'./road21forms.js?v=1';
const key='vintage-6423-us-green',L=3.99,F=.83,WB=2.47,Z=F+WB,C0=1.98,CR=.74,CW=.655;
const width=d=>CW*Math.sqrt(Math.max(0,1-((d-C0)/CR)**2));
const shape=fit({...shell,eliteCompactLOD:true,ownDoors:true,front:F,length:L,sill:.233,clearance:.027,fairing:.067,crisp:.014,shoulder:[.089,.059],sidewall:[.007,.008],columns:18,eye:.22,well:d=>.48+.16*bump(d-F,.52)+.15*bump(d-Z,.48),arches:[[.304,.011,0,1],[.343,.015,0,1]],
 body:[[0,.339,.359,.535],[.08,.375,.409,.656],[.22,.422,.505,.785],[.45,.463,.602,.886],[.65,.514,.728,.950],[.83,.548,.774,.967],[1.05,.568,.744,.949],[1.22,.594,.665,.891],[1.40,.619,.632,.853],[1.63,.624,.634,.845],[1.88,.629,.642,.859],[2.10,.632,.653,.882],[2.36,.666,.687,.912],[2.61,.710,.740,.938],[2.80,.755,.795,.963],[3.04,.797,.832,.984],[3.30,.810,.856,.990],[3.57,.793,.841,.977],[3.79,.748,.795,.938],[3.99,.704,.764,.899]],
 nose:[[.233,.114],[.29,.057],[.34,.017],[.41,.006]],tail:[[.25,.102],[.38,.044],[.56,.021],[.72,.007]],sweep:[.145,.070],
 cabin:{a:C0-CR,b:1.67,c:2.34,d:C0+CR,base:.66,roof:.55,door:2.16,quarter:2.45,open:{opaqueCowl:true},solo:true,low:.12},seat:2.02,trimming:['#e5dcbd','#cbbf9d',true],
 lid:{start:C0-CR,end:C0+CR,half:d=>Math.max(.028,width(d)),open:.275,c:'#1a1d1c',m:[.55,.04,.24]},
 bonnet(d,x,{yc,yh,f,t}){const front=.123*bump(d-.77,.39)*bump(x-.63,.20),rear=.054*bump(d-3.29,.51)*bump(x-.73,.17),valley=.049*bump(d-2.94,.42)*bump(x-.39,.17);return mix(yc,yh,f*f)+front+rear-valley+.022*bump(d-.37,.25)*bump(x,.20);},
 sideWidth(d,y,{w,t,top,axles}){return w-.016-.047*t*t-.092*bump(d-1.96,.72)*bump(y-.47,.16)+lipOver(axles,d,y,top,.015);},hem:(d,o)=>Math.max(.233,o),floor:()=>.235},[.300,.337])(WB);
const W={...five,count:5,width:.039,lip:.026,dish:.028,bright:true,polished:true,hub:true,taper:[.63,.95,1.44,2.0],cap:'#d5d7cf',tone:'#c5c7bf',caliper:'#323329'};
const cast=lin('#c5c6be'),black=lin('#20211c'),ivory=lin('#e5dcbd'),glass=lin('#c4bda9');
const b=tailor(key,{shape,wheel:W,parts:t=>{
 const{ctx,g,G,dz,hi,close,hero,grid,range,pick,twin,bonnet,side,stern,prow,box,rod,drum,paint,PAINT,C}=t,M=t.kit.METAL,mat=C(.52,.03,.21),glz=[K.GLASS,.065,.62,.80],face=facing(g,grid);
 // US split zinc nose: split the actual existing body triangles along
 // the casting's two material boundaries. This gives an exact continuous
 // green/zinc seam through the curved nose, with no offset-layer fighting.
 const split=(poly,f,inside)=>{const out=[];for(let i=0;i<poly.length;i++){const a=poly[i],b=poly[(i+1)%poly.length],fa=f(a),fb=f(b),ia=inside?fa<=0:fa>=0,ib=inside?fb<=0:fb>=0;if(ia)out.push(a);if(ia!==ib){const t=fa/(fa-fb);out.push(a.map((x,k)=>mix(x,b[k],t)));}}return out;};
 const indices=g.i.slice(),keep=[],emit=(poly,metal=false)=>{if(poly.length<3)return;const start=g.n;for(const r of poly){const v=r.slice(),l=Math.hypot(v[3],v[4],v[5])||1;for(let j=3;j<6;j++)v[j]/=l;if(metal){for(let j=0;j<3;j++)v[6+j]=cast[j];for(let j=0;j<4;j++)v[9+j]=M[j];}g.v.push(...v);g.n++;}for(let j=1;j<poly.length-1;j++){const a=poly[0],b=poly[j],c=poly[j+1],u=b.slice(0,3).map((v,k)=>v-a[k]),w=c.slice(0,3).map((v,k)=>v-a[k]);if(Math.hypot(u[1]*w[2]-u[2]*w[1],u[2]*w[0]-u[0]*w[2],u[0]*w[1]-u[1]*w[0])>1e-10)keep.push(start,start+j,start+j+1);}};
 for(let i=0;i<indices.length;i+=3){const q=indices.slice(i,i+3),poly=q.map(j=>g.v.slice(j*STRIDE,(j+1)*STRIDE));if(!poly.every(r=>r[16]===0&&r[9]===K.COLOR&&paint.every((c,h)=>Math.abs(c-r[6+h])<1e-6))||!poly.some(r=>r[2]-G.z0<.54&&r[1]<.344)){keep.push(...q);continue;}const D=r=>r[2]-G.z0-.54,Y=r=>r[1]-.344;emit(split(poly,D,false));const front=split(poly,D,true);emit(split(front,Y,false));emit(split(front,Y,true),true);}g.i=keep;
 twin(()=>{grid(g,range(pick(42,24,12,6),u=>{let d=mix(1.10,2.99,u),fade=smooth((d-1.10)/.16)*smooth((2.99-d)/.21);return[side(d,.235,.035),side(d,.235+.17*fade,.032)];}),cast,M,true);});
 g.loft([[.14,.78,.212,.252],[.35,1.17,.212,.252],[.75,1.40,.210,.254],[1.40,1.42,.210,.254],[2.8,1.42,.210,.254],[3.68,1.37,.212,.253],[3.86,1.21,.214,.252]].map(([d,w,bot,top])=>({z:dz(d),w,bot,top,e:5.3})),{seg:pick(18,12,8,5),sub:1,c:cast,m:M});for(const [a,r]of[[F,G.rF],[Z,G.rR]])rod([[-.67,r,a],[.67,r,a]],.030,cast,M,pick(11,8,6,4));
 // True open cockpit beneath two separately hinged canopy halves.
 box(0,.300,C0,1.14,.05,1.28,black,mat);
 for(const x of[-.245,.245]){
  g.loft([[1.67,.23,.32,.48],[1.83,.39,.32,.53],[2.11,.42,.32,.57],[2.37,.33,.33,.64]].map(([d,w,bot,top])=>({x,z:dz(d),w,bot,top,e:3.7})),{seg:pick(18,12,8,5),sub:1,c:ivory,m:mat});
  g.loft([[2.19,.34,.50,.84],[2.26,.34,.50,.87],[2.34,.285,.51,.81]].map(([d,w,bot,top])=>({x,z:dz(d),w,bot,top,e:3.3})),{seg:pick(16,10,7,5),sub:1,c:ivory,m:mat});
 }
 box(0,.593,1.48,1.05,.10,.16,ivory,mat);
 if(hi){const x=-.245,y=.733,d=1.59;rod([[x,.535,1.48],[x,y,d]],.015,ivory,mat,7);const first=g.n;g.tube(range(24,u=>[x+.102*Math.cos(u*Math.PI*2),y+.082*Math.sin(u*Math.PI*2),dz(d-.042*Math.sin(u*Math.PI*2))]),.009,.009,{sides:6,c:ivory,m:mat});for(let i=first;i<g.n;i++){const k=i*STRIDE;g.v[k+13]=x;g.v[k+14]=y;g.v[k+15]=dz(d);g.v[k+16]=3;}}
 // Central original painted ridge is fixed, the glass halves are independently
 // hinged about the longitudinal centerline (not rotating the whole car).
 const roofY=d=>bonnet(d,0)[1]+.39*Math.sqrt(Math.max(0,1-((d-C0)/CR)**2));
 face(range(pick(42,25,14,7),u=>range(pick(6,4,3,2),v=>{const d=mix(C0-CR,C0+CR,u),x=mix(-.035,.035,v);return[x,roofY(d)+.008-.014*(x/.035)**2,dz(d)];})),paint,PAINT,[0,1,0]);
 if(hi)rod(range(pick(40,24,13,7),u=>{const d=mix(C0-CR,C0+CR,u);return[0,roofY(d)+.009,d];}),.016,paint,PAINT,pick(9,6,4,3));
 // A short common pin sits under the crown. Its sleeves turn with the glass.
 const hingeY=roofY(C0)-.016;
 if(hi){
  drum([0,hingeY,C0],'z',[[.001,-.135],[.014,-.135],[.014,.135],[.001,.135]],cast,M,pick(16,12,8,5));
  for(const d of [C0-.124,C0+.124])box(0,(hingeY+roofY(d))*.5,d,.038,Math.abs(roofY(d)-hingeY)+.012,.020,paint,PAINT);
 }
 for(const s of[-1,1]){
  const a=g.n,at=(u,v,off=0)=>{const d=mix(C0-CR,C0+CR,u),w=width(d),k=Math.cos(v*Math.PI/2),x=s*Math.max(.012,.034+(w-.034)*Math.sin(v*Math.PI/2));return[x,bonnet(d,Math.abs(x))[1]+.012+.37*Math.sqrt(Math.max(0,1-((d-C0)/CR)**2))*k+off,dz(d)];};
  face(range(pick(36,24,14,7),u=>range(pick(24,15,8,4),v=>at(u,v))),glass,glz,[s,.6,0]);
  for(const v of[0,1])g.tube(range(pick(34,22,12,7),u=>at(u,v,.003)),.0065,.0065,{sides:hi?6:4,c:black,m:mat});
  if(hi){
   const d=C0+s*.058;
   drum([s*.001,hingeY,d],'z',[[.015,-.049],[.021,-.045],[.021,.045],[.015,.049]],black,mat,pick(16,12,8,5));
   rod([[s*.012,hingeY,d],[s*.042,hingeY,d],[s*.060,hingeY-.004,d]],.009,black,mat,8);
  }
  if(hero)for(let i=a;i<g.n;i++){let k=i*STRIDE;g.v[k+13]=s*.001;g.v[k+14]=hingeY;g.v[k+15]=G.z0+C0;g.v[k+16]=9.75;}
 }
 // Aft fixed sculpted spine and two exposed zinc engine heads.
 // Taper the cross-section into the deck instead of leaving the ridge suspended.
 const spine=(u,v)=>{
  const d=mix(2.68,3.97,u),t=2*v-1,x=.085*t*(1-u*.32);
  const height=(.085+.11*smooth(u))*smooth(u/.12);
  return [x,bonnet(d,Math.abs(x))[1]+height*(1-t*t)**2-.006*t*t,dz(d)];
 };
 const span=pick(16,10,6,4);
 face(range(pick(36,22,12,7),u=>range(span,v=>spine(u,v))),paint,PAINT,[0,1,0]);
 face(range(span,v=>{const p=spine(1,v);return [p,[p[0],bonnet(3.97,Math.abs(p[0]))[1]-.01,p[2]]];}),paint,PAINT,[0,0,1]);
 twin(()=>{
  const x=.36,d=3.12;g.loft([[2.79,.25,.685,.836],[2.86,.32,.668,.858],[3.39,.32,.668,.858],[3.47,.25,.685,.826]].map(([d,w,bot,top])=>({x,z:dz(d),w,bot,top,e:4.6})),{seg:pick(20,14,8,5),sub:1,c:cast,m:M});
  for(let j=0;j<5;j++)drum([x,.895,2.86+j*.115],'x',[[.082,-.14],[.10,-.123],[.102,.123],[.082,.14],[.001,.14]],cast,M,pick(18,12,8,5));
  // Huge two original bright pipes protrude over the cast rear ends.
  rod([[.325,.837,3.17],[.348,.850,3.52],[.355,.855,3.96],[.355,.855,hi?4.14:4.27]],.077,cast,M,pick(20,14,9,5));
  if(hi){
   const pipe=(profile,c,m)=>drum([.355,.855,4.27],'z',profile,c,m,pick(28,18,10,5));
   pipe([[.077,-.130],[.077,-.009],[.075,.003],[.071,.008],[.064,.009],[.058,.005],[.056,-.002]],cast,M);
   pipe([[.056,-.002],[.054,-.082],[.0005,-.082]],black,mat);
  }
  // Cast, unpainted rear two metal circles and lower zinc base.
  drum([.26,.449,3.98],'z',[[.076,-.018],[.091,.003],[.074,.017],[.001,.017]],cast,M,pick(18,12,8,5));
  grid(g,range(pick(22,14,7,4),u=>{const x=mix(0,.81,u);return[stern(x,.269,.008),stern(x,.445,.021),stern(x,.480,.013)];}),cast,M,false);
 });
 const{hoop:ring}=parts26(t.kit);for(let k=0;k<2;k++){let r=k?G.rR:G.rF;ring(hi?ctx:{...ctx,hi:true},k,hi?[[r-.018,.001],[r-.02,.004],[r-.033,.004],[r-.035,.001]]:[[r-.02,.003],[r-.033,.003]],[.72,.016,.020],t.kit.enamel,hi?undefined:10);}
}});
export const pack={...b,openers:()=>({[key]:()=>{}})};
