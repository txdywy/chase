// 2025 JGK64 Arsham 1973 911 RSA. Independent original yellow die-cast
// with narrower Carrera arches, integrated rear ducktail, turquoise wheels
// and pinstriping, two-tone tan corduroy cockpit, correct 1973 RSA plate.
// The 930 structure is a related period Porsche base; the rear aero/body
// details and lamps are not the 1986 whale-tail donor.
import{pack as porsche}from'./road100-preferred-g.js?v=5';import{parts26}from'./road26f.js?v=3';import{axleEnds,tidy}from'./road100-fine.js?v=1';import{clubTools}from'./roadclub.js?v=5';import{lin}from'./mesh.js?v=5';import{mix,smooth,bump}from'./road100-trim.js?v=1';
const key='designer-jgk64',stock='100-56575-silver',teal=lin('#69b7b2'),black=lin('#141719'),chrome=lin('#c9d1d1'),rib=lin('#7f5b40'),amber=lin('#d58d35'),red=lin('#b43b38'),ivory=lin('#e8e3ce');
const base=porsche.shapes[stock],shape={...base,
 eliteCompactLOD:true,elitePrecisionLOD:true,thin:true,fan:26,columns:18,
 body:[[0,.438,.473,.764],[.08,.472,.567,.792],[.17,.508,.691,.817],[.26,.542,.753,.831],[.41,.579,.788,.837],[.66,.636,.815,.841],[.935,.697,.829,.837],[1.16,.754,.833,.812],[1.38,.791,.822,.796],[1.65,.804,.827,.795],[2.07,.818,.836,.798],[2.46,.83,.85,.818],[2.77,.847,.883,.842],[3.05,.851,.898,.869],[3.207,.839,.894,.882],[3.44,.799,.838,.873],[3.68,.733,.775,.854],[3.94,.666,.716,.839],[4.15,.603,.659,.804],[4.25,.559,.609,.76]],
 nose:[[.16,.053],[.22,.021],[.295,.011],[.355,.005],[.407,.03],[.449,.051],[.49,.074]],
 tail:[[.16,.089],[.23,.039],[.296,.013],[.35,.008],[.407,.024],[.472,.033],[.528,.034],[.58,.052]],sweep:[.121,.111],
 roof:[[1.34,.805],[1.51,1.001],[1.71,1.207],[1.84,1.268],[2.01,1.294],[2.25,1.302],[2.43,1.281],[2.65,1.223],[2.88,1.117],[3.11,.984],[3.39,.832]],
 cabin:{...base.cabin,a:1.335,b:1.89,c:2.50,d:3.39,roof:.555,base:.69,quarter:3.12,round:.063,blend:.18,periodSeat:true,trim:.016,chrome:true,low:.03,glassTint:'#a6b0a9'},
 shoulderAt(d){return [.084+.058*bump(d-.59,.58)+.052*bump(d-3.23,.56),.056+.048*bump(d-.67,.49)+.041*bump(d-3.18,.57)];},
 bonnet(d,x,{yc,yh,f}){
  const rise=smooth((Math.abs(x)-.42)/.232)*(1-smooth((d-1.06)/.35));
  return mix(yc,yh,mix(f*f,1,rise))+.031*bump(d-.33,.29)*bump(Math.abs(x)-.623,.112);
 },
 sideWidth(d,y,{w,t}){
  return w-.034*t*t-.037*smooth((.41-y)/.23)+.017*bump(d-.92,.41)*bump(y-.57,.20)
   +.014*bump(d-3.22,.43)*bump(y-.596,.22)-.014*bump(d-1.97,.72)*bump(y-.46,.174);
 },trimming:['#b18a61','#855f44',true]};
const wheel={twist:0,count:5,width:.041,lip:.017,dish:.017,cap:'#168ab7',tone:'#168ab7',polished:true,bright:true,hub:true,holes:undefined,taper:[1.21,.86,.96,1.32]};
const after=(ctx,kit,tools)=>{
 const{g,G,dz,hi,hero,close,paint,PAINT,twin,bonnet,side,prow,stern,line}=ctx,{range,grid,C,CHROME,METAL,LENS,LIGHT}=kit,satin=C(.42,.04,.32);
 const {rod,tip}=clubTools(kit).shop(ctx);
 // Each longitudinal section climbs away from the descending engine lid.
 // Fold the top edge back down into the vertical rear wall and side cheeks.
 const tail=(u,v)=>{
  const x=v*mix(.52,.566,u),d=mix(3.383,4.003,u)-.039*v*v;
  const y=mix(bonnet(d,x)[1]-.004,.935-.026*v*v,smooth(u));
  return [x,y,dz(d)];
 };
 const cap=hi?22:10,steps=hi?15:7;
 grid(g,range(steps,u=>range(cap,v=>tail(u,2*v-1))),paint,PAINT,false);
 const wall=(u,v)=>{
  const [x,y,z]=tail(u,v),h=bonnet(z-G.z0,x)[1];
  return [[x,y,z],[x+.012*v*u,y-.012*u,z+.009*u],[x+.048*v*u,h-.022,z+.026*u]];
 };
 grid(g,range(cap,v=>wall(1,2*v-1)),paint,PAINT,true);
 for(const s of [-1,1])grid(g,range(steps,u=>wall(u,s)),paint,PAINT,s>0);
 const vent=(u,v,l)=>{const [x,y,z]=tail(u,v);return [x,y+l,z];};
 grid(g,range(hi?10:4,u=>range(hi?16:6,v=>vent(mix(.09,.61,u),mix(-.935,.935,v),.008))),black,satin,false);
 if(hi)for(let i=0;i<8;i++)line(vent,[[.117+i*.065,-.916],[.117+i*.065,0],[.117+i*.065,.916]],.008,lin('#333538'),satin,.015);
 const band=(face,a,b,y,h,l,c,m)=>grid(g,range(close?16:hi?9:4,t=>[face(mix(a,b,t),y,l),face(mix(a,b,t),h,l)]),c,m,face===prow);
 twin(()=>{
  band(prow,0,.815,.316,.359,.017,black,satin);
  band(prow,.397,.798,.363,.452,.016,black,satin);
  band(prow,.573,.682,.378,.433,.026,ivory,LENS);
  band(prow,.682,.785,.378,.433,.026,amber,LENS);
  band(stern,0,.82,.532,.58,.018,black,satin);
  band(stern,.442,.819,.400,.537,.021,black,satin);
  band(stern,.442,.82,.30,.347,.015,black,satin);
  for(const [a,b,c,m]of[[.483,.551,amber,LENS],[.558,.694,red,LIGHT],[.702,.792,ivory,LENS]])band(stern,a,b,.417,.518,.031,c,m);
  line(stern,[[.401,.223],[.393,.276],[.39,.411],[.396,.485]],.035,chrome,CHROME,.027);
  if(hi){
   line(stern,[[.4,.259],[.395,.36],[.397,.46]],.022,black,satin,.047);
   line(side,[[.071,.338],[.207,.338],[.433,.337],[.574,.337]],.018,black,satin,.009);
   line(side,[[3.607,.325],[4.088,.325],[4.184,.328]],.018,black,satin,.008);
   line(side,[[1.333,.222],[1.691,.219],[2.36,.222],[2.819,.226]],.015,black,satin,.009);
   line(side,[[1.399,.793],[1.38,.61],[1.394,.303],[1.47,.271],[2.344,.275],[2.423,.329],[2.462,.811]],.004,kit.tint(paint,.32),satin,.007);
   line(side,[[2.246,.742],[2.343,.744],[2.38,.733]],.013,chrome,CHROME,.015);
   line(bonnet,[[.123,.368],[.285,.39],[.556,.426],[.936,.458],[1.286,.485]],.004,kit.tint(paint,.43),satin,.007);
   rod([[.682,.842,1.626],[.739,.884,1.605],[.797,.90,1.591]],.013,chrome,METAL,6);
   g.loft([[1.558,.077,.879,.94],[1.593,.136,.869,.951],[1.627,.123,.874,.946]].map(([d,w,bot,top])=>({x:.808,z:dz(d),w,bot,top,e:3})),{seg:close?12:6,sub:1,c:chrome,m:METAL});
  }
  // Tilted headlamp bowl with a rolled body lip, silver ring and domed optic.
  const n=hero?36:close?24:hi?14:8;
  const ring=(rows,c,m)=>grid(g,range(n,u=>{
   const a=2*Math.PI*u;
   return rows.map(([r,l])=>[.622+r*Math.cos(a),.639+.904*r*Math.sin(a)+.427*l,dz(.171+.427*r*Math.sin(a)-.904*l)]);
  }),c,m,true);
  ring([[.126,-.124],[.117,-.054],[.11,-.012],[.104,.003],[.097,.011]],paint,PAINT);
  ring([[.097,.011],[.089,.016],[.082,.012]],chrome,CHROME);
  ring([[.082,.012],[.076,.017],[.069,.018]],lin('#766e58'),METAL);
  ring([[.069,.018],[.057,.024],[.031,.029],[.001,.031]],lin('#d9d3b8'),LENS);
 });
 if(hi){
  // Stamped front plate plinth and the central crest on the descending bonnet.
  band(prow,-.278,.278,.191,.297,.012,paint,PAINT);
  line(prow,[[-.264,.20],[-.264,.284],[.264,.284],[.264,.20],[-.264,.20]],.009,kit.tint(paint,.70),satin,.017);
  grid(g,[[.21,.004],[.223,.026],[.255,.037],[.295,.037]].map(([d,w])=>[-w,0,w].map(x=>bonnet(d,x,.009))),lin('#6c3c1f'),METAL,false);
  if(close)line(bonnet,[[.235,0],[.28,0]],.008,lin('#e6af38'),METAL,.014);
 }
 if(hi)tip(-.542,.202,4.262,.043,chrome,METAL);
 const {letters}=clubTools(kit);
 const plate=(x,y,l)=>stern(x,y,l);
 grid(g,range(hi?12:5,u=>range(hi?6:3,v=>plate(mix(-.168,.168,u),mix(.302,.391,v),.026))),lin('#bd7929'),satin,false);
 grid(g,range(hi?12:5,u=>range(hi?6:3,v=>plate(mix(-.158,.158,u),mix(.309,.384,v),.029))),lin('#15506d'),satin,false);
 if(close)letters(g,plate,'1973 RSA',0,.347,.29,.051,lin('#e9a43c'),satin,{lift:.032,pen:.16});
 if(hi){
  const ledge=(x,d,l)=>bonnet(d,x,l);
  letters(g,ledge,'PORSCHE',0,4.126,.731,.058,teal,satin,{lift:.014,pen:.13});
  if(close){
   for(const sign of [-1,1])for(let i=0;i<3;i++){
    const d=4.102+i*.026;
    line(bonnet,[[d,.383*sign],[d,.538*sign]],.006,teal,satin,.013);
   }
   const badge=(x,y,l)=>{
    const v=x/.591,[,h,z]=tail(1,v);
    return [x,y,z+.009+.017*(h-y)/(h-.62)+l];
   };
   letters(g,badge,'CARRERA RS',.285,.763,.374,.038,teal,satin,{lift:.008,pen:.14});
  }
 }
 // Narrow polished lip surrounds actual cyan five-spoke Fuchs wheels.
 if(hi)for(let k=0;k<2;k++){const R=(k?ctx.spec.tyres.rimR:ctx.spec.tyres.rimF)*.0127;tools.hoop(ctx,k,[[R-.012,.001],[R-.014,.006],[R-.023,.006],[R-.025,.001]],chrome,CHROME);}
 // Molded RSA period brown cloth panel and subtle wide-wale ribs (real 3D).
 if(close)twin(()=>{for(let j=-4;j<=4;j++){const x=.36+j*.026;g.tube([[x,.58,dz(G.S.seat-.067)],[x,.70,dz(G.S.seat-.055)],[x,.84,dz(G.S.seat-.035)],[x,.97,dz(G.S.seat-.020)]],.0045,.0045,{sides:4,c:rib,m:C(.76,.02,.12)});}letters(g,(x,y,l)=>[.36+x,y,dz(G.S.seat-.067-l)],'RSA',0,.925,.125,.034,lin('#ded1b7'),satin,{pen:.11,lift:.003});});
};
export const pack={
 shapes:{[key]:shape},wheels:{[key]:wheel},
 features:kit=>{
  const tools=parts26(kit);
  return {[key]:ctx=>{
   const start=ctx.g.n;
   after(ctx,kit,tools);
   axleEnds(ctx,kit,tools.hoop);
   tidy(ctx,start);
  }};
 },openers:()=>({})
};
