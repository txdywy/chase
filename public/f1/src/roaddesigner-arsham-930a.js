// 2024 HPJ30 Daniel Arsham 930A: stock 1986 930 silhouette, adapted to the
// photographed physical racing casting, not the RLC widebody/slant-nose or
// the separate Silkstone eroded Porsche. No invented opening parts.
import{pack as porsche}from'./road100-preferred-g.js?v=4';import{donorPack}from'./road100-donor.js?v=2';import{clubTools}from'./roadclub.js?v=5';import{lin,STRIDE}from'./mesh.js?v=5';import{mix}from'./road100-trim.js?v=1';
const key='designer-hpj30',stock='100-56575-silver',mint=lin('#55bda9'),black=lin('#171a1d'),paper=lin('#f3f1e8'),silver=lin('#d4d6d5'),glass=lin('#63a5bb'),smoke=lin('#4a4c4e');
const wheel={count:5,visualRatio:.755,width:.043,lip:.025,dish:.019,cap:'#d1d5d5',tone:'#d5d7d7',holes:undefined,polished:true,hub:true,taper:[1.10,.82,.94,1.25]};
const after=(ctx,kit,tools,first)=>{
 const{g,G,hi,close,dz,prow,stern,bonnet,screen,twin,line,paint,PAINT}=ctx,{range,grid,CHROME,METAL,C,GLASS}=kit,satin=C(.46,.05,.28);
 // The stock physical 930's grey windows are replaced by the clear cyan
 // tinted glazing of the exact photographed Arsham car.
 for(let i=0;i<g.v.length;i+=STRIDE)if(g.v[i+9]===GLASS[0]&&smoke.every((q,j)=>Math.abs(q-g.v[i+6+j])<1e-5)){for(let j=0;j<3;j++)g.v[i+6+j]=glass[j];g.v[i+11]=.84;}
 // Physical HPJ30's round teal-tinted headlamps stand out distinctly
 // against the white upper fender, and the iconic whale-tail is a solid
 // molded body-color base with rubber edge, never a floating wing.
 const {spin}=clubTools(kit);
 twin(()=>{
 const face=(r,h,a)=>[.626+r*Math.cos(a),.621+r*Math.sin(a),dz(.18+.55*r*Math.sin(a)-h)];
 const n=close?28:hi?11:8,optic=lin('#8fbcbd'),gloss=C(.17,.21,.76);
 spin(g,face,[[.108,.002],[.121,-.022],[.131,-.081],[.139,-.18],[.147,-.31]],n,paint,PAINT);
 spin(g,face,[[.11,.003],[.099,.011]],n,black,satin);
 spin(g,face,[[.099,.011],[.091,.014],[.085,.012]],n,silver,CHROME);
 spin(g,face,[[.085,.012],[.067,.023],[.034,.031],[.001,.034]],n,optic,gloss);
 if(close)for(let j=-3;j<=3;j++){
  const x=j*.019,y=Math.sqrt(.077**2-x*x);
  g.tube(range(7,u=>{const v=(2*u-1)*y;return face(Math.hypot(x,v),.035-.021*(x*x+v*v)/.0072,Math.atan2(v,x));}),.0018,.0018,{sides:4,c:paper,m:gloss});
 }
 if(hi){
  line(ctx.side,[[1.31,.21],[1.62,.206],[2.12,.206],[2.62,.21],[2.783,.237]],.018,black,satin,.014);
  line(prow,[[0,.433],[.42,.433],[.646,.433],[.759,.431]],.021,black,satin,.025);
 }
 });
 // Sloping painted pedestal terminates under the rubber lip.
 g.loft([[3.31,.39,.787,.804],[3.49,.44,.747,.80],[3.66,.48,.69,.832],[3.82,.51,.73,.852],[4.02,.49,.82,.876]].map(([d,w,bot,top])=>({z:dz(d),w,bot,top,e:3.5})),{seg:close?18:7,sub:1,c:paint,m:PAINT});
 // Actual mint front lower spoiler and black bumper line, separate bright
 // silver classical five-spokes, front/rear 930:A plates.
 grid(g,range(hi?24:9,u=>range(5,v=>prow(mix(-.65,.65,u),mix(.195,.273,v),.023))),mint,satin,false);
 if(hi)line(prow,[[-.66,.28],[0,.28],[.66,.28]],.008,black,satin,.025);
 const{letters}=clubTools(kit);
 for(const [f,y,l]of [[prow,.23,.026],[stern,.350,.022]]){
  grid(g,range(hi?14:6,u=>range(5,v=>f(mix(-.153,.153,u),mix(y-.046,y+.046,v),l))),f===prow?mint:paper,satin,true);
  if(close)letters(g,(x,y,o)=>f(f===prow?-x:x,y,o),'930:A',0,y,.24,.062,black,satin,{lift:l+.005,pen:.16});
 }
 // Exact traditional 930 reflector with amber corners and black Porsche
 // letters actually laid on the rear lens, not hidden under a paint atlas.
 twin(()=>grid(g,range(close?12:5,u=>range(close?4:2,v=>stern(mix(.58,.745,u),mix(.479,.526,v),.025))),lin('#d78f3a'),kit.LENS,false));
 if(close)letters(g,stern,'PORSCHE',0,.503,.87,.045,black,satin,{lift:.031,pen:.16});
  // Rotating original tire tampo lettering, each word in the correct mint.
 if(close)for(let k=0;k<2;k++)for(const sign of[-1,1]){const r=k?G.rR:G.rF,z=k?G.zr:G.zf,X=(k?G.trackR:G.trackF)/2+(k?G.wR:G.wF)/2;
  tools.turning(ctx,k,sign,()=>{for(const [text,at,w]of[['ARSHAM',.12,.25],['STUDIO',Math.PI+.12,.24]])letters(g,(u,y,l)=>{const a=at+u/(r-.034);return[sign*(X+.006+l),r+(r-.034+y)*Math.cos(a),z-sign*(r-.034+y)*Math.sin(a)];},text,0,0,w,.035,mint,satin,{lift:.002,pen:.16,gap:1.2});});
 }
 // Windshield banner follows the actual curved windshield sheet. Native
 // paint art below covers roof, wave stripes, blank racing numbers and logos.
 if(hi&&screen){grid(g,range(hi?18:9,u=>range(4,v=>{let x=mix(-.89,.89,u),p=screen(0,mix(.84,.956,v),x);return[p[0],p[1]+.004,p[2]-.003];})),mint,satin,false);if(close)letters(g,(x,y,l)=>{let p=screen(0,mix(.855,.948,(y+.045)/.09),-x/.54);return[p[0],p[1]+.01+l,p[2]-.005];},'ARSHAM STUDIO',0,0,.91,.064,paper,satin,{pen:.12});}
};
const shape={eliteCompactLOD:true,elitePrecisionLOD:true,fan:23,columns:15,trimming:['#86a8a7','#96aead',true],
 roof:[[1.334,.748],[1.50,.944],[1.725,1.111],[1.91,1.213],[2.049,1.243],[2.247,1.253],[2.46,1.244],[2.61,1.209],[2.82,1.121],[3.04,1.004],[3.35,.853]],
 cabin:{b:1.968,c:2.576,door:2.418,quarter:3.077,roof:.571,round:.067,lean:-.058,sidePaintBelow:true,separateGlazing:{inset:.012,lip:.004},
 sideProfile:[[1.453,.84,.841],[1.56,.841,.925],[1.791,.843,1.084],[1.923,.846,1.148],[2.073,.848,1.168],[2.328,.852,1.167],[2.507,.859,1.144],[2.721,.876,1.069],[2.95,.889,.967],[3.077,.904,.908]]}};
export const pack=donorPack([{pack:porsche,car:stock,shape,wheel,after,cars:{[key]:{}}}]);
