// 2025 JGK64 Arsham 1973 911 RSA. Independent original yellow die-cast
// with narrower Carrera arches, integrated rear ducktail, turquoise wheels
// and pinstriping, two-tone tan corduroy cockpit, correct 1973 RSA plate.
// The 930 structure is a related period Porsche base; the rear aero/body
// details and lamps are not the 1986 whale-tail donor.
import{pack as porsche}from'./road100-preferred-g.js?v=1';import{donorPack}from'./road100-donor.js?v=2';import{clubTools}from'./roadclub.js?v=5';import{lin,STRIDE}from'./mesh.js?v=5';import{mix,smooth,bump}from'./road100-trim.js?v=1';
const key='designer-jgk64',stock='100-56575-silver',blue=lin('#1889af'),teal=lin('#69b7b2'),black=lin('#141719'),chrome=lin('#c9d1d1'),brown=lin('#a97e56'),rib=lin('#7f5b40'),yellow=lin('#e7cf24'),amber=lin('#d58d35'),red=lin('#b43b38'),ivory=lin('#e8e3ce'),smoke=lin('#4a4c4e');
const base=porsche.shapes[stock],shape={eliteCompactLOD:true,thin:true,fan:20,columns:15,
 body:base.body.map(([d,c,h,w])=>[d,c-.018*bump(d-3.3,.60),h-.028*bump(d-3.3,.59),w-.025-.028*bump(d-3.2,.55)]),
 cabin:{...base.cabin,periodSeat:true,trim:.017,chrome:true,low:.03,glassTint:'#a6b0a9'},trimming:['#b18a61','#855f44',true]};
const basePack={...porsche,features:kit=>({[stock]:ctx=>{porsche.features(kit)[stock](ctx);const tail=ctx.tail;if(tail){ctx.g.i=ctx.g.i.slice(0,tail[0]).concat(ctx.g.i.slice(tail[1]));delete ctx.tail;}}})};
const wheel={count:5,width:.037,lip:.028,dish:.020,cap:'#bed1d7',tone:'#168ab7',polished:true,bright:true,hub:true,holes:undefined,taper:[1.10,.86,.96,1.25]};
const drop=(pts,c,kit)=>c[3]===kit.LIGHT[0]&&pts.every(([x,y,d])=>d>4.15);
const after=(ctx,kit,tools,first)=>{
 const{g,G,dz,hi,close,paint,PAINT,twin,bonnet,side,prow,stern,line,screen}=ctx,{range,grid,C,CHROME,METAL,GLASS,LENS,LIGHT}=kit,satin=C(.42,.04,.32);
 for(let i=0;i<g.v.length;i+=STRIDE)if(g.v[i+9]===GLASS[0]&&smoke.every((q,j)=>Math.abs(q-g.v[i+6+j])<1e-5)){for(let j=0;j<3;j++)g.v[i+6+j]=lin('#a6b0a9')[j];g.v[i+11]=.10;}
 // The RS ducktail is a short, broad, integrated body-colour lid. Its
 // upward lip sweeps across a wide section; no detached racing wing.
 const tail=(u,v,l=0)=>{const x=v*mix(.51,.56,u),d=mix(3.47,3.98,u)-.055*v*v*smooth(u),y=bonnet(d,x)[1]+.011+(.013+.075*u)*smooth(u)+l;return[x,y,dz(d)];};
 grid(g,range(hi?18:7,u=>range(hi?20:9,v=>tail(u,2*v-1))),paint,PAINT,false);
 grid(g,range(hi?18:7,u=>range(hi?20:9,v=>{let p=tail(u,2*v-1);return[p[0],mix(bonnet(p[2]-G.z0,p[0])[1],p[1],.13),p[2]];})),paint,PAINT,true);
 for(const sign of[-1,1])grid(g,range(hi?18:7,u=>{let p=tail(u,sign);return[p,[p[0],bonnet(p[2]-G.z0,p[0])[1]+.002,p[2]]]}),paint,PAINT,sign>0);
 grid(g,range(hi?20:9,v=>{let p=tail(1,2*v-1);return[p,[p[0],bonnet(p[2]-G.z0,p[0])[1]+.005,p[2]]]}),paint,PAINT,true);
 // Horizontal black engine-cooling grille immediately below rear window.
 grid(g,range(hi?12:5,u=>range(hi?16:7,v=>bonnet(mix(3.31,3.47,u),mix(-.45,.45,v),.012))),black,satin,false);
 if(hi)for(let j=0;j<5;j++)line(bonnet,[[3.32+j*.03,-.44],[3.32+j*.03,.44]],.010,lin('#303339'),satin,.020);
 // Rear panel is divided like the actual 1973 RSA original: amber, ivory,
 // red outer lamps; central yellow panel, twin chrome bumper guards.
 grid(g,range(hi?14:6,u=>range(5,v=>stern(mix(-.54,.54,u),mix(.456,.548,v),.017))),paint,PAINT,false);
 twin(()=>{for(const [a,b,c,m]of[[.54,.63,amber,LENS],[.63,.69,ivory,LENS],[.69,.78,red,LIGHT]])grid(g,range(close?8:4,u=>range(3,v=>stern(mix(a,b,u),mix(.472,.536,v),.027))),c,m,false);line(stern,[[.35,.27],[.35,.433]],.024,chrome,CHROME,.033);});
 const {letters}=clubTools(kit);
 const plate=(x,y,l)=>stern(x,y,l);
 grid(g,range(hi?12:5,u=>range(hi?6:3,v=>plate(mix(-.168,.168,u),mix(.302,.391,v),.026))),lin('#bd7929'),satin,false);
 grid(g,range(hi?12:5,u=>range(hi?6:3,v=>plate(mix(-.158,.158,u),mix(.309,.384,v),.029))),lin('#15506d'),satin,false);
 if(close)letters(g,plate,'1973 RSA',0,.347,.29,.051,lin('#e9a43c'),satin,{lift:.032,pen:.16});
 if(hi){letters(g,(x,y,l)=>bonnet(y,x,l),'PORSCHE',0,4.095,.75,.058,teal,satin,{lift:.013,pen:.13});}
 // Actual clear round lenses with chrome bowl and black-edged lower bumper.
 twin(()=>{const at=(r,h,a)=>{const p=bonnet(.235+.095*r*Math.sin(a)/.096,.59+r*Math.cos(a));return[p[0],p[1]+h,p[2]];};let n=close?24:11;
 grid(g,range(n,u=>[at(.10,.021,u*Math.PI*2),at(.083,.026,u*Math.PI*2)]),chrome,CHROME,false);
 grid(g,range(n,u=>[at(.083,.028,u*Math.PI*2),at(.040,.033,u*Math.PI*2),at(.001,.031,u*Math.PI*2)]),ivory,LENS,false);});
 // Narrow polished lip surrounds actual cyan five-spoke Fuchs wheels.
 if(hi)for(let k=0;k<2;k++){let r=k?G.rR:G.rF,R=(k?ctx.spec.tyres.rimR:ctx.spec.tyres.rimF)*.0127;tools.hoop(ctx,k,[[R-.012,.001],[R-.014,.006],[R-.023,.006],[R-.025,.001]],chrome,CHROME);}
 // Molded RSA period brown cloth panel and subtle wide-wale ribs (real 3D).
 if(close)twin(()=>{for(let j=-4;j<=4;j++){const x=.36+j*.026;g.tube([[x,.58,dz(G.S.seat-.067)],[x,.70,dz(G.S.seat-.055)],[x,.84,dz(G.S.seat-.035)],[x,.97,dz(G.S.seat-.020)]],.0045,.0045,{sides:4,c:rib,m:C(.76,.02,.12)});}letters(g,(x,y,l)=>[.36+x,y,dz(G.S.seat-.067-l)],'RSA',0,.925,.125,.034,lin('#ded1b7'),satin,{pen:.11,lift:.003});});
};
export const pack=donorPack([{pack:basePack,car:stock,shape,wheel,drop,after,cars:{[key]:{}}}]);
