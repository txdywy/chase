// Edition-oriented 2021 Hot Wheels id pack (GTD61–GTD68, HBF92–96).
// Same-mold donors are reused only where physically verified; 4 other castings
// have their own silhouette/cabin/bumper geometry. No third-party models/scans.
import {CARS} from './roadid-21a-data.js?v=1';
import {pack as b19} from './roadid-19b.js?v=3';
import {pack as c19} from './roadid-19c.js?v=2';
import {pack as d19} from './roadid-19d.js?v=1';
import {pack as c20} from './roadid-20b.js?v=5';
import {pack as nf1} from './roadnft-s1.js?v=3';
import {idHuayra2021Shape,idHuayra2021Features} from './roadnft-s4.js?v=2';
import {clubTools} from './roadclub.js?v=5';
import {id5WheelRecipe,idHardware} from './roadid-tools.js?v=1';
import {STRIDE} from './mesh.js?v=5';
import {amggt} from './roadgts.js?v=1';
import {taycan,charger15} from './roadsaloons.js?v=1';
import {civicR} from './roadhatches.js?v=1';
const FK8=civicR('civicR',id5WheelRecipe());
const TAY=taycan('taycan',id5WheelRecipe(),{word:'PORSCHE'});
const CHAR=charger15('charger15',id5WheelRecipe(),{bar:{lens:['#d2203a','#d2203a']},trim:['#141518','#323438'],mirror:true});
const GT3R=amggt('amggt',id5WheelRecipe(),{race:true,word:'AMG'});
const u=t=>Math.max(0,Math.min(1,t)),s=t=>u(t)**2*(3-2*u(t)),mix=(a,b,t)=>a+(b-a)*t,bump=(v,w)=>Math.exp(-((v/w)**2)),span=(d,a,b,r)=>s((d-a)/r)*s((b-d)/r);
const cuts=[[0,.035,.075,.13,.20,.29,.39,.50,.61,.72,.82,.90,.96,1],[0,.07,.15,.26,.38,.51,.64,.77,.89,1]];
function form(id,{f,rows,roof,cab,tail,nose,sill=.15,shoulder=[.058,.042],extra={}}){
 const c=CARS.find(c=>c.id===id),{length:L,height:H,width:W}=c.dims,half=W/2;
 const [a,b,c0,d,base,r,door,quarter]=cab;
 return {front:f*L,length:L,ownDoors:true,fairing:.070,crisp:.009,clearance:.028,shoulder,sill,cuts,flare:[0,.54,.68],
  body:rows.map(([x,y,yh,w])=>[x*L,y*H,yh*H,w*half]),
  roof:roof.map(([x,y])=>[x*L,y*H]),nose:nose.map(([y,l])=>[y*H,l]),tail:tail.map(([y,l])=>[y*H,l]),sweep:[.07,.07],
  cabin:{a:a*L,b:b*L,c:c0*L,d:d*L,base:base*half,roof:r*half,door:door*L,quarter:quarter*L,round:.045,crown:.029,blend:.19,margin:[.91,.76],trim:.014},
  seat:(b+.085)*L,trimming:['#17191c','#35383c'],eye:.25,...extra};
}
const donor=(p,k,over={})=>({...p.shapes[k],cabin:{...p.shapes[k].cabin},...over});
export const shapes={
 'id-gtd61':donor(c19,'id-fxb27'),
 'id-gtd62':donor(d19,'id-fxb36',{trimming:['#666a6d','#31373c']}),
 'id-gtd63':donor(nf1,'nft-hlp61',{trimming:['#9c9fa3','#55575c']}),
 'id-gtd64':{...idHuayra2021Shape,cabin:{...idHuayra2021Shape.cabin}},
 // (the Taycan: a body of its own, roadsaloons.js)
 'id-gtd65':TAY.shapes.taycan,
 'id-gtd66':CHAR.shapes.charger15,
 'id-gtd67':donor(b19,'id-fxb12',{trimming:['#acabad','#3e4145']}),
 'id-gtd68':donor(c20,'id-gml22'),
 'id-hbf92':donor(c19,'id-fxb24'),
 'id-hbf93':donor(c19,'id-fxb25'),
 // Mercedes-AMG GT3 long double-domed bonnet, short cabin and heavy rear
 // haunches, deeply cut rocker intake, high broad rectangular track wing.
'id-hbf94':GT3R.shapes.amggt,
 // (the Civic: a body of its own, roadhatches.js)
 'id-hbf95':FK8.shapes.civicR,
 // Driftsta: actual compact high-tail asymmetrically exaggerated drift
 // hatch with low long wedge nose, short upright rear window and tall tail duck.
 'id-hbf96':form(1412,{f:.19,sill:.12,rows:[[0,.34,.37,.83],[.05,.40,.42,.92],[.13,.49,.54,.97],[.21,.57,.60,.98],[.30,.60,.62,.96],[.40,.63,.64,.95],[.52,.65,.66,.95],[.64,.67,.69,.98],[.74,.69,.73,.98],[.84,.68,.73,.98],[.95,.65,.67,.94],[1,.63,.64,.88]],roof:[[.29,.69],[.39,.88],[.49,.963],[.60,.976],[.69,.94],[.76,.83],[.81,.71]],cab:[.26,.40,.65,.84,.77,.64,.57,.77],nose:[[.09,.11],[.19,.035],[.31,0],[.36,.023]],tail:[[.12,.09],[.24,.025],[.47,0],[.62,.019]],extra:{eye:.23,seat:2.55,sideWidth(d,y,{w,t}){return w-.025*t*t-.041*span(d,1.16,3.11,.30)*bump(y-.39,.18);}}})
};
shapes['id-gtd62'].cabin.cap='#203c83'; // physical GT Hunter has blue roof, not donor's red.
const regular=(count,tone,ex={})=>({count,width:.035,lip:.018,twist:0,dish:.016,tone,cap:tone,...ex});
export const wheels={
 'id-gtd61':id5WheelRecipe(),
 'id-gtd62':regular(5,'#f4f3ee',{width:.036,matt:true,unpolished:true,cap:'#f4f3ee'}),
 'id-gtd63':regular(6,'#222429',{twist:.39,width:.047,bright:true,polished:true}),
 'id-gtd64':regular(10,'#cba64a',{width:.019,bright:false,unpolished:true,cap:'#2c2c2b'}),
 'id-gtd65':regular(5,'#161819',{width:.058,bright:true,polished:true}),
 'id-gtd66':regular(5,'#202126',{width:.043,cap:'#333538'}),
 'id-gtd67':regular(5,'#9f458e',{width:.029,split:.032,cap:'#a74f9b'}),
 'id-gtd68':regular(5,'#6c7176',{width:.039,bright:true,polished:true}),
 'id-hbf92':id5WheelRecipe(),'id-hbf93':id5WheelRecipe(),'id-hbf94':id5WheelRecipe(),'id-hbf95':id5WheelRecipe(),'id-hbf96':id5WheelRecipe()
};
function features(kit){
 const {C,GLASS,LIGHT,LENS,CHROME,METAL,CARBON,RUBBER,lin,grid,range,tint}=kit,{shop,letters}=clubTools(kit),HW=idHardware(kit);
 const A=b19.features(kit),B=c19.features(kit),D=d19.features(kit),Q=c20.features(kit),N=nf1.features(kit),P=idHuayra2021Features(kit);
 const dark=lin('#202226'),black=lin('#0b0d10'),grey=lin('#62696f'),silver=lin('#c4c9cd'),red=lin('#bf1a2b'),ice=lin('#edf1f1'),gold=lin('#ae7d27'),mat=C(.46,.08,.26),gloss=C(.21,.08,.84);
 const slit=(ctx,surf,pts,c=black,m=mat,l=.018)=>ctx.blob(surf,pts,c,m,l,{n:ctx.hi?14:7,across:3,r0:.012,r1:.016});
 const band=(ctx,surf,p,w,y,h,c,m,l=.013)=>grid(ctx.g,[[surf(p-w/2,y-h/2,l),surf(p+w/2,y-h/2,l)],[surf(p-w/2,y+h/2,l),surf(p+w/2,y+h/2,l)]],c,m,true);
 const wing=(ctx,d,y,w,ch,c=ctx.paint,m=ctx.PAINT)=>ctx.g.wing({x0:-w,x1:w,z:ctx.dz(d),y,chord:ch,aoa:.08,th:.057,camber:.015,te:.026,steps:ctx.hi?6:3,c,m});
 const same=(ctx,fn,key)=>fn[key]({...ctx,skipIdHardware:true});
 const idface=(ctx,cfg)=>HW.wheelFaces(ctx,cfg);
 // Actual mainline wheels do not share boxed ID5's swept star. Preserve their
 // own counts and add thin plated rim as a physically visible annulus.
 const rim=(ctx,color)=>{if(ctx.skipIdHardware)return;const {g,G,spec,hi,far}=ctx;const c=lin(color);
  for(const [x,z,r,w,inch,flag] of [[G.trackF/2,G.zf,G.rF,G.wF,spec.tyres.rimF,2],[G.trackR/2,G.zr,G.rR,G.wR,spec.tyres.rimR,1]])for(const sign of [-1,1]){
   const rr=inch*.0127,center=[x*sign,r,z],e=[...center,flag],q=w*.5;
   g.lathe(center,[[rr+.007,sign*(q+.003)],[rr-.003,sign*(q+.007)],[rr-.011,sign*(q+.003)]],{segs:hi?44:far?8:12,c,m:CHROME,e});
  }
 };
 const tinted=(ctx,h)=>{const c=lin(h);for(let k=0;k<ctx.g.n*STRIDE;k+=STRIDE)if(ctx.g.v[k+9]===5){for(let j=0;j<3;j++)ctx.g.v[k+6+j]=c[j];ctx.g.v[k+11]=.86;}};
 const repl=(ctx,start,oldc,newc,{light=false}={})=>{const a=lin(oldc),b=lin(newc);for(let k=start*STRIDE;k<ctx.g.n*STRIDE;k+=STRIDE){const v=ctx.g.v;if(!light&&v[k+9]===6)continue;if([0,1,2].every(i=>Math.abs(v[k+6+i]-a[i])<.0004))for(let i=0;i<3;i++)v[k+6+i]=b[i];}};
 return {
  'id-gtd61'(ctx){let n=ctx.g.n;same(ctx,B,'id-fxb27');repl(ctx,n,'#c51d2c','#17181b');
   const {G,g,hi,twin,dz,line,stern,bonnet}=ctx,{rod,drum}=shop(ctx);
   const jet=[0,.78,G.L-.036];
   drum(jet,'z',[[.183,-.18],[.178,.006],[.154,.032],[.131,.033],[.116,.013]],grey,METAL,hi?24:12);
   drum(jet,'z',[[.12,.012],[.001,.012]],black,CARBON,hi?20:10);
   twin(()=>{
    g.loft([[1.48,.879,.047,.217,.254],[1.82,.94,.072,.176,.305],[2.58,.974,.077,.171,.313],[3.19,.98,.063,.206,.383],[3.31,.939,.024,.26,.375]].map(([d,x,w,bot,top])=>({z:dz(d),x,w,bot,top,e:5})),{seg:hi?10:5,c:dark,m:CARBON});
    rod([[.237,.257,.082],[.46,.242,.159],[.669,.326,.369],[.714,.383,.612]],.019,grey,METAL,6);
    if(hi){
     for(let j=0;j<4;j++)line(bonnet,[[.77+j*.121,.115],[.89+j*.121,.286]],.028,black,CARBON,.022);
     rod([[.672,1.138,3.282],[.757,1.324,3.665],[.795,1.375,3.956],[.79,1.342,4.311],[.737,1.255,4.66]],.012,dark,mat,6);
     line(stern,[[.552,.836],[.73,.867],[.777,.823]],.021,red,LIGHT,.022);
    }
   });
   if(hi)drum(jet,'z',[[.103,.014],[.092,.016]],red,LIGHT,24);
   idface(ctx,{face:'#292b2e',metal:false,band:'#b32830',series:null,sideText:null});},
  'id-gtd62'(ctx){same(ctx,D,'id-fxb36');tinted(ctx,'#266cae');rim(ctx,'#3e91cb');
   const {g,hi,twin,dz,side,line,stern,prow,paint,PAINT}=ctx,{rod,box}=shop(ctx);
   twin(()=>{
    g.loft([[1.263,.902,.045,.127,.165],[1.427,.93,.073,.082,.204],[2.458,.914,.078,.073,.193],[2.871,.935,.087,.091,.27],[3.069,.943,.046,.122,.341]].map(([d,x,w,bot,top])=>({z:dz(d),x,w,bot,top,e:3.8})),{seg:hi?12:6,c:dark,m:CARBON});
    slit(ctx,stern,[[0,.291,.471],[.468,.282,.46],[.776,.329,.47]],black,CARBON,.015);
    line(side,[[1.381,.196],[2.458,.18],[2.856,.235],[3.019,.33]],.016,silver,METAL,.022);
    if(hi){
     for(let j=0;j<3;j++){
      line(stern,[[0,.326+j*.05],[.52,.328+j*.05],[.715,.36+j*.039]],.01,grey,METAL,.023);
      line(side,[[2.508+j*.089,.313],[2.574+j*.089,.385+j*.048]],.015,silver,METAL,.024);
     }
     rod([[.798,.693,1.542],[.973,.754,1.487],[1.017,.778,1.471]],.018,dark,CARBON,6);
     g.loft([[1.356,1.013,.033,.763,.804],[1.428,1.031,.108,.728,.833],[1.505,1.042,.086,.743,.826]].map(([d,x,w,bot,top])=>({z:dz(d),x,w,bot,top,e:3})),{seg:12,c:paint,m:PAINT});
     box(1.042,.784,1.506,.127,.054,.008,silver,CHROME);
     line(prow,[[.12,.184],[.354,.186],[.538,.216]],.012,silver,METAL,.02);
    }
   });
  },
  'id-gtd63'(ctx){same(ctx,N,'nft-hlp61');rim(ctx,'#dce0e1');
   const {twin,hi,close,line,stern,prow}=ctx,{rod,drum,box}=shop(ctx);
   twin(()=>{
    slit(ctx,stern,[[0,.228,.386],[.387,.245,.39],[.651,.286,.374]],dark,CARBON,.012);
    line(stern,[[0,.408],[.48,.415],[.692,.436]],.014,silver,CHROME,.016);
    line(prow,[[0,.172],[.352,.18],[.663,.209]],.019,grey,METAL,.013);
    if(hi){
     for(const [x,y,d,r] of [[.908,.414,2.255,.072],[.969,.431,3.248,.061]])drum([x,y,d],'z',[[r,-.031],[r+.005,-.021],[r+.005,.021],[r,.031]],grey,METAL,close?14:8);
     rod([[.429,.835,1.53],[.373,.883,1.611],[.365,.883,1.877],[.415,.828,2.036]],.016,gold,METAL,6);
     for(const y of [.29,.343])line(stern,[[0,y],[.474,y+.012],[.58,y+.022]],.009,grey,METAL,.017);
    }
    if(close){
     for(let j=0;j<4;j++){
      const d=1.566+j*.131;
      rod([[.668,.887,d],[.702,.902,d+.026],[.751,.864,d+.04],[.766,.809,d+.055]],.009,black,mat,5);
      box(.668,.892,d,.026,.026,.026,gold,METAL);
     }
    }
   });
  },
  'id-gtd64'(ctx){P({...ctx,skipIdHardware:true});},
  'id-gtd65'(ctx){TAY.features(kit).taycan(ctx);rim(ctx,'#dadbdb');},
  'id-gtd66'(ctx){CHAR.features(kit).charger15(ctx);tinted(ctx,'#ad2631');rim(ctx,'#ce2532');},
  'id-gtd67'(ctx){let n=ctx.g.n;same(ctx,A,'id-fxb12');repl(ctx,n,'#c51c28','#e1c32e');repl(ctx,n,'#a8081c','#e1c32e');repl(ctx,n,'#b30a20','#d7b832');tinted(ctx,'#d7b832');rim(ctx,'#c24a9b');
   const {g,hi,twin,dz,stern,line}=ctx,{rod,drum,box}=shop(ctx),violet=lin('#ba3995');
   twin(()=>{
    g.loft([[1.246,.726,.052,.196,.254],[1.569,.754,.095,.123,.287],[2.13,.76,.105,.125,.23],[2.742,.784,.09,.152,.313],[3.012,.791,.056,.22,.374]].map(([d,x,w,bot,top])=>({z:dz(d),x,w,bot,top,e:3.3})),{seg:hi?12:6,c:ctx.paint,m:ctx.PAINT});
    rod([[.343,.683,2.18],[.544,.761,2.388],[.644,.773,2.621],[.599,.695,2.827],[.406,.566,3.019]],.036,silver,CHROME,hi?9:5);
    if(hi){
     drum([.15,.813,2.02],'y',[[.06,0],[.001,0]],black,CARBON,14);
     for(const x of [.21,.46,.67]){
      box(x,.275,4.541,.107,.057,.005,black,CARBON);
      box(x,.274,4.545,.072,.012,.004,grey,METAL);
     }
     for(let j=0;j<4;j++){
      const d=1.722+j*.17;
      rod([[.303,.767,d],[.337,.788,d+.02],[.541,.787,d+.016],[.59,.74,d]],.011,violet,gloss,6);
     }
     for(let j=0;j<3;j++)line(stern,[[.087,.406+j*.06],[.29,.42+j*.063],[.412,.452+j*.059]],.016,grey,METAL,.015);
    }
   });
  },
  'id-gtd68'(ctx){same(ctx,Q,'id-gml22');rim(ctx,'#c9cdcf');
   const {g,hi,twin,dz,stern,prow,side,line,paint,PAINT}=ctx,{box,rod,drum}=shop(ctx);
   const sculpt=(rows,c,m)=>g.loft(rows.map(([d,w,bot,top])=>({z:dz(d),w,bot,top,e:4})),{seg:hi?20:10,sub:hi?2:1,c,m});
   sculpt([[.368,.112,.761,.836],[.618,.219,.789,.89],[1.294,.256,.821,.961],[1.599,.258,.814,.983],[1.702,.239,.809,.969]],paint,PAINT);
   sculpt([[4.423,.734,.913,.957],[4.53,.802,.915,.998],[4.641,.831,.921,1.056],[4.675,.815,.932,1.054]],lin('#214580'),gloss);
   twin(()=>{
    line(prow,[[0,.221],[.531,.227],[.804,.281]],.035,black,CARBON,.013);
    line(stern,[[0,.482],[.337,.482],[.392,.503]],.009,grey,METAL,.014);
    if(hi){
     rod([[.86,.855,1.991],[.961,.939,1.968],[.991,.96,1.952]],.017,silver,CHROME,7);
     drum([1.006,.988,1.949],'z',[[.034,-.059],[.078,-.031],[.082,.013],[.071,.02]],silver,CHROME,18);
     drum([1.006,.988,1.949],'z',[[.069,.019],[.001,.019]],lin('#65839a'),gloss,18);
     for(let i=0;i<3;i++)line(side,[[3.126+.056*i,.435],[3.157+.056*i,.57]],.012,dark,mat,.015);
     line(side,[[.198,.506],[.338,.517]],.024,lin('#ffa22d'),LENS,.017);
     line(side,[[4.322,.587],[4.471,.584]],.023,red,LIGHT,.018);
     line(prow,[[.386,.294],[.508,.294]],.038,ice,LENS,.018);
     box(.111,.94,1.705,.211,.026,.009,black,CARBON);
    }
   });
  },
  'id-hbf92'(ctx){
   const {g,G,dz}=ctx,n=g.n,first=g.i.length;same(ctx,B,'id-fxb24');
   // Joker edition's armour is dark-tinted, unlike the 2019 silver casting.
   // Project yellow graffiti directly onto the added cast panels (body-wrap
   // decals alone are hidden underneath these separate lofts).
   const src=lin('#c0c2c5'),dst=lin('#59434a');
   for(let p=n*STRIDE;p<g.n*STRIDE;p+=STRIDE)if(g.v[p+9]===7&&[0,1,2].every(j=>Math.abs(g.v[p+6+j]-src[j])<.001))for(let j=0;j<3;j++)g.v[p+6+j]=dst[j];
   if(ctx.hi){
    const triangles=[];
    for(let i=first;i<g.i.length;i+=3){
     const v=g.i.slice(i,i+3).map(k=>[g.v[k*STRIDE],g.v[k*STRIDE+1],g.v[k*STRIDE+2]-G.z0,g.v[k*STRIDE+16]]);
     if(v.every(q=>q[0]>.5&&q[3]<.5)&&v.some(q=>q[2]>1.45&&q[2]<3.4&&q[1]>.30&&q[1]<.82))triangles.push(v);
    }
    const shell=(d,y)=>{let x=-Infinity;for(const [a,b,c] of triangles){
     const u=b[2]-a[2],v=b[1]-a[1],p=c[2]-a[2],q=c[1]-a[1],det=u*q-v*p;
     if(Math.abs(det)<1e-8)continue;
     const w=((d-a[2])*q-(y-a[1])*p)/det,t=(u*(y-a[1])-v*(d-a[2]))/det;
     if(w>=-.002&&t>=-.002&&w+t<=1.002)x=Math.max(x,a[0]+w*(b[0]-a[0])+t*(c[0]-a[0]));
    }return Number.isFinite(x)?x:ctx.side(d,y)[0];};
    for(const sign of [-1,1]){
     const at=(u,y,l)=>{const d=2.42+(sign===1?-u:u);return [sign*(Math.max(shell(d,y),1.147-.159*(d-2.37)**2)+l),y,dz(d)];};
     grid(g,range(12,t=>[.37,.485,.6].map(y=>at(sign*(t-.5)*.94,y,-.001))),dark,CARBON,true);
     letters(g,at,'HA HA HA',0,.539,.83,.106,lin('#d9b942'),gloss,{lift:.009,pen:.21,flip:sign<0});
     letters(g,at,'JOKES ON YOU',.015,.42,.83,.065,lin('#d9b942'),gloss,{lift:.009,pen:.20,flip:sign<0});
    }
   }
   if(ctx.close){
    const {rod,drum}=shop(ctx);
    ctx.twin(()=>{
     rod([[.894,.917,3.553],[1.025,1.008,3.797],[1.076,1.117,4.188],[1.075,1.175,4.532],[1.022,1.22,4.954],[.924,1.197,5.163]],.014,grey,METAL,7);
     rod([[.489,.295,.105],[.704,.27,.254],[.925,.339,.458],[.958,.386,.638]],.016,grey,METAL,6);
     for(let j=0;j<4;j++){
      const d=3.82+j*.163;
      rod([[.752,1.102+.068*j,d],[.891,1.134+.059*j,d+.081],[1.014,1.071+.061*j,d+.121]],.019,dark,CARBON,6);
     }
     for(const y of [.679,.792])ctx.line(ctx.stern,[[.172,y],[.467,y+.011],[.656,y+.082]],.018,grey,METAL,.019);
    });
    const p=[0,.655,G.L-.044];
    drum(p,'z',[[.131,-.092],[.129,.015],[.113,.031],[.093,.021]],grey,METAL,22);
    drum(p,'z',[[.095,.019],[.001,.019]],black,CARBON,22);
    drum(p,'z',[[.079,.02],[.065,.021]],red,LIGHT,22);
   }
   idface(ctx,{face:'#303135',band:'#ded6ce',series:'BATMAN',print:'#e6d9c8'});
  },
  'id-hbf93'(ctx){let n=ctx.g.n;same(ctx,B,'id-fxb25');repl(ctx,n,'#c51d2c','#d5bd52');
   const {twin,close,line,side,front,G}=ctx,{rod,drum}=shop(ctx),lemon=lin('#eaca3d');
   twin(()=>{
    line(side,[[1.664,.28],[2.052,.241],[3.292,.255],[3.89,.312]],.021,silver,CHROME,.019);
    if(!close)return;
    for(const [z,x,w] of [[2.33,.39,.29],[3.18,.38,.28]]){
     rod(range(15,t=>[x+w*Math.sin(t*Math.PI),.907,z-.48*Math.cos(t*Math.PI)]),.012,silver,CHROME,6);
    }
    rod([[.113,.914,2.464],[.119,1.05,2.624],[.09,1.159,2.762],[.103,1.06,2.868],[.119,.914,3.062]],.024,dark,gloss,8);
    line(front,[[.117,.287],[.519,.239],[.822,.304]],.016,silver,CHROME,.023);
    for(let i=0;i<3;i++)line(side,[[3.672+i*.097,.769],[3.73+i*.097,.904]],.015,grey,METAL,.019);
    rod([[.928,.836,3.62],[1.025,.939,4.108],[1.064,1.037,4.621],[1.026,1.139,5.026],[.965,1.189,5.372]],.009,lemon,gloss,5);
   });
   if(close){
    for(const x of [-.29,0,.29])drum([x,1.01,3.72],'z',[[.051,.127],[.001,.127]],black,CARBON,16);
    drum([0,.603,G.L-.025],'z',[[.117,.014],[.109,.018],[.102,.018]],grey,METAL,24);
    for(let i=0;i<10;i++){
     const a=i*Math.PI/5;
     rod([[.04*Math.cos(a),.603+.04*Math.sin(a),G.L-.006],[.105*Math.cos(a+.32),.603+.105*Math.sin(a+.32),G.L-.007]],.007,grey,METAL,5);
    }
   }
   idface(ctx,{face:'#303135',metal:false,rimColor:'#bec1c1',band:'#d9c955',series:'BATMAN',print:'#e6dbaf'});},
  'id-hbf94'(ctx){GT3R.features(kit).amggt(ctx);idface(ctx,{face:'#333539',series:'FACTORY FRESH',print:'#575a5b'});},
  'id-hbf95'(ctx){FK8.features(kit).civicR(ctx);
   idface(ctx,{face:'#333539',band:'#c33135',rimColor:'#303235',series:'FACTORY FRESH',print:'#dadbdb',bandSegments:8});
  },
  'id-hbf96'(ctx){
   const {g,hi,far,paint,PAINT,prow,stern,bonnet,side,twin,line}=ctx,{box,rod,tip}=shop(ctx),green=lin('#63b833'),deck=(x,d,l)=>bonnet(d,x,l);
   slit(ctx,prow,[[-.75,.16,.30],[0,.17,.30],[.75,.16,.30]],black,mat,.016);
   twin(()=>{
    slit(ctx,deck,[[.54,.11,.23],[.71,.23,.39],[.79,.35,.42]],black,mat);
    line(deck,[[.57,.18],[.74,.32]],.025,ice,LENS,.026);
    line(stern,[[.50,.64],[.82,.65]],.026,red,LIGHT,.022);
    g.loft([[1.234,.851,.041,.176,.247],[1.39,.888,.068,.115,.244],[2.71,.892,.078,.116,.23],[3.042,.91,.076,.116,.316],[3.12,.886,.04,.159,.325]].map(([d,x,w,bot,top])=>({z:ctx.dz(d),x,w,bot,top,e:4})),{seg:hi?12:6,c:green,m:gloss});
    slit(ctx,stern,[[0,.154,.358],[.406,.153,.353],[.779,.209,.392]],black,CARBON,.012);
    line(stern,[[.412,.594],[.756,.608],[.844,.634]],.021,red,LIGHT,.019);
    line(prow,[[0,.154],[.653,.152],[.832,.194]],.026,green,gloss,.022);
    if(hi){
     for(const y of [.207,.256])line(prow,[[0,y],[.44,y],[.695,y+.01]],.011,grey,METAL,.021);
     for(const x of [.145,.324,.45])line(stern,[[x,.161],[x,.316]],.021,grey,METAL,.02);
     line(side,[[2.595,.741],[2.735,.752]],.015,silver,CHROME,.018);
     for(const [d,r] of ctx.axles)line(side,range(20,t=>[d-(r+.054)*Math.cos(t*3.14),r+(r+.054)*Math.sin(t*3.14)]),.018,dark,gloss,.014);
    }
    if(!far){line(side,[[1.24,.75],[1.37,.35],[2.84,.33],[2.97,.78]],.007,tint(paint,.23),mat,.012);}
    if(hi){
     rod([[.762,.743,1.349],[.939,.825,1.374],[.979,.873,1.395]],.017,dark,mat);
     g.loft([[1.317,.986,.03,.855,.892],[1.392,1.011,.099,.825,.948],[1.47,1.019,.088,.838,.939]].map(([d,x,w,bot,top])=>({z:ctx.dz(d),x,w,bot,top,e:3})),{seg:12,c:paint,m:PAINT});
     box(1.019,.888,1.473,.13,.062,.008,silver,CHROME);
    }
    tip(.58,.21,4.22,.060,silver,CHROME);
   });
   // Low integrated duck-tail, not a raised GT race wing.
   g.loft([[3.799,.724,.782,.817],[3.935,.817,.781,.859],[4.083,.888,.768,.937],[4.15,.875,.769,.923]].map(([d,w,bot,top])=>({z:ctx.dz(d),w,bot,top,e:5})),{seg:hi?24:10,c:paint,m:PAINT});
   box(0,.14,4.10,1.65,.09,.18,green,gloss);
   tinted(ctx,'#78a744');idface(ctx,{face:'#313634',rimColor:'#6cb735',metal:false,band:'#8cc742',series:'HW DAREDEVILS',print:'#e0e3d9'});
  }
 };
}
export const pack={shapes,wheels,features,openers:()=>({})};
