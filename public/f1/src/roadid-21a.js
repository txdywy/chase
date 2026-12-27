// Edition-oriented 2021 Hot Wheels id pack (GTD61–GTD68, HBF92–96).
// Same-mold donors are reused only where physically verified; 4 other castings
// have their own silhouette/cabin/bumper geometry. No third-party models/scans.
import {CARS} from './roadid-21a-data.js?v=1';
import {pack as b19} from './roadid-19b.js?v=2';
import {pack as c19} from './roadid-19c.js?v=2';
import {pack as d19} from './roadid-19d.js?v=1';
import {pack as c20} from './roadid-20b.js?v=4';
import {pack as nf1} from './roadnft-s1.js?v=2';
import {idHuayra2021Shape,idHuayra2021Features} from './roadnft-s4.js?v=2';
import {clubTools} from './roadclub.js?v=5';
import {id5WheelRecipe,idHardware} from './roadid-tools.js?v=1';
import {STRIDE} from './mesh.js?v=5';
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
 // Taycan: distinctly four-door low EV fastback, flared rear hips, shallow
 // arched nose with vertical black air curtains and full-width rear light bar.
 'id-gtd65':form(1404,{f:.196,sill:.115,rows:[[0,.39,.47,.80],[.045,.47,.53,.91],[.11,.54,.58,.956],[.19,.60,.64,.97],[.28,.64,.66,.96],[.39,.66,.67,.94],[.51,.67,.68,.936],[.63,.67,.69,.95],[.72,.68,.73,.98],[.83,.67,.71,.98],[.92,.61,.65,.961],[1,.57,.60,.88]],roof:[[.31,.76],[.40,.90],[.49,.974],[.58,.98],[.67,.95],[.75,.86],[.83,.74],[.89,.65]],cab:[.29,.44,.64,.89,.80,.64,.60,.78],nose:[[.10,.12],[.20,.045],[.31,0],[.40,.018]],tail:[[.12,.085],[.28,.030],[.48,0],[.58,.035]],extra:{eye:.22,sweep:[.19,.125],seat:2.67,sideWidth(d,y,{w,t}){return w-.031*t*t-.043*span(d,1.58,3.33,.56)*bump(y-.42,.22);},bonnet(d,x,{yc,yh,f}){return yc+(yh-yc)*s(f)-.026*span(d,.32,1.41,.26)*bump(x-.33,.23);}}}),
 'id-gtd66':donor(d19,'id-fxb32'),
 'id-gtd67':donor(b19,'id-fxb12',{trimming:['#acabad','#3e4145']}),
 'id-gtd68':donor(c20,'id-gml22'),
 'id-hbf92':donor(c19,'id-fxb24'),
 'id-hbf93':donor(c19,'id-fxb25'),
 // Mercedes-AMG GT3 long double-domed bonnet, short cabin and heavy rear
 // haunches, deeply cut rocker intake, high broad rectangular track wing.
 'id-hbf94':form(1410,{f:.193,sill:.10,rows:[[0,.37,.44,.85],[.045,.43,.51,.95],[.12,.53,.58,.978],[.21,.57,.63,.986],[.31,.62,.64,.955],[.40,.64,.66,.91],[.51,.64,.66,.90],[.62,.65,.70,.94],[.72,.70,.74,.98],[.82,.70,.75,.98],[.92,.65,.71,.94],[1,.61,.64,.87]],roof:[[.39,.67],[.48,.82],[.57,.914],[.65,.91],[.73,.85],[.82,.71]],cab:[.38,.53,.67,.84,.72,.54,.64,.76],nose:[[.08,.11],[.17,.045],[.31,0],[.38,.018]],tail:[[.11,.08],[.24,.03],[.48,0],[.61,.026]],extra:{eye:.31,sweep:[.19,.10],seat:2.87,sideWidth(d,y,{w,t}){return w-.032*t*t-.101*span(d,1.46,3.45,.38)*bump(y-.51,.23);},bonnet(d,x,{yc,yh,f}){return yc+(yh-yc)*s(f)-.023*span(d,.45,1.54,.23)*bump(x-.33,.14);}}}),
 // FK8 Civic Type R: pronounced black wheel-arch cutouts, hatch tail, fixed
 // rear broad wing, 3 centrally gathered outlets and front fog grille.
 'id-hbf95':form(1411,{f:.177,sill:.12,rows:[[0,.48,.52,.80],[.05,.52,.56,.93],[.14,.60,.63,.97],[.21,.64,.66,.98],[.31,.65,.67,.95],[.43,.65,.67,.94],[.55,.65,.68,.94],[.66,.67,.70,.96],[.75,.68,.72,.98],[.88,.64,.69,.98],[.96,.61,.65,.92],[1,.55,.60,.88]],roof:[[.28,.68],[.38,.89],[.47,.976],[.59,.98],[.70,.96],[.79,.87],[.87,.69]],cab:[.26,.43,.69,.87,.78,.63,.59,.79],nose:[[.10,.08],[.21,.02],[.35,0],[.48,.03]],tail:[[.10,.10],[.28,.03],[.50,0],[.56,.033]],extra:{eye:.24,sweep:[.14,.10],seat:2.65,sideWidth(d,y,{w,t}){return w-.031*t*t-.052*span(d,1.42,3.25,.4)*bump(y-.51,.21);}}}),
 // Driftsta: actual compact high-tail asymmetrically exaggerated drift
 // hatch with low long wedge nose, short upright rear window and tall tail duck.
 'id-hbf96':form(1412,{f:.19,sill:.12,rows:[[0,.34,.37,.83],[.05,.40,.42,.92],[.13,.49,.54,.97],[.21,.57,.60,.98],[.30,.60,.62,.96],[.40,.63,.64,.95],[.52,.65,.66,.95],[.64,.67,.69,.98],[.74,.69,.73,.98],[.84,.68,.73,.98],[.95,.65,.67,.94],[1,.63,.64,.88]],roof:[[.29,.69],[.39,.88],[.49,.963],[.60,.976],[.69,.94],[.76,.83],[.81,.71]],cab:[.26,.40,.65,.84,.77,.64,.57,.77],nose:[[.09,.11],[.19,.035],[.31,0],[.36,.023]],tail:[[.12,.09],[.24,.025],[.47,0],[.62,.019]],extra:{eye:.23,seat:2.55,sideWidth(d,y,{w,t}){return w-.025*t*t-.041*span(d,1.16,3.11,.30)*bump(y-.39,.18);}}})
};
shapes['id-gtd66'].cabin.paint='#d7a51e';shapes['id-gtd66'].trimming=['#141518','#323438'];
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
  'id-gtd65'(ctx){
   const {g,hi,far,paint,PAINT,prow,stern,bonnet,side,twin,line}=ctx,{box,rod}=shop(ctx),deck=(x,d,l)=>bonnet(d,x,l);
   slit(ctx,prow,[[-.77,.15,.32],[0,.14,.32],[.77,.16,.32]],black,C(.4,.07,.3));
   slit(ctx,stern,[[-.875,.649,.733],[-.664,.618,.726],[0,.62,.702],[.664,.618,.726],[.875,.649,.733]],dark,gloss,.014);
   line(stern,[[-.866,.697],[-.651,.667],[0,.665],[.651,.667],[.866,.697]],.022,red,LIGHT,.024);
   line(stern,[[-.79,.674],[.79,.674]],.006,ice,LENS,.028);
   twin(()=>{
    // Quad-LED Taycan front-view housing wraps over the sculpted fender,
    // instead of a tiny decal that disappears down the bonnet slope.
    ctx.blob(ctx.nose,[[.51,.53,.61],[.64,.55,.68],[.79,.57,.70],[.87,.56,.65]],black,gloss,.018,{n:hi?18:8,across:4,r0:.025,r1:.022});
    for(const [x,y] of [[.61,.60],[.71,.63],[.68,.575],[.79,.60]])line(ctx.nose,[[x-.028,y],[x+.027,y+.014]],.015,ice,LENS,.031);
    slit(ctx,prow,[[.79,.21,.43],[.85,.29,.54],[.90,.39,.54]],black,gloss);
    line(prow,[[.88,.29],[.86,.49]],.010,ice,LENS,.021);
    if(!far){
     for(const d of [1.69,2.86,3.82])line(side,[[d,.87],[d-.025,.33]],.006,tint(paint,.30),mat,.009);
     for(const d of [2.63,3.58])line(side,[[d,.86],[d+.12,.86]],.015,tint(paint,.65),gloss,.012);
     rod([[.804,.855,1.81],[.944,.916,1.766],[.986,.964,1.75]],.023,dark,mat,7);
     g.loft([[1.655,.99,.033,.962,1.009],[1.699,1.013,.099,.928,1.057],[1.773,1.025,.116,.918,1.052],[1.823,1.027,.095,.928,1.035]].map(([d,x,w,bot,top])=>({z:ctx.dz(d),x,w,bot,top,e:2.55})),{seg:hi?14:8,c:paint,m:PAINT});
     box(1.028,.982,1.824,.144,.068,.008,silver,CHROME);
     line(stern,[[.579,.646],[.718,.648],[.836,.679]],.016,red,LIGHT,.027);
     for(const x of [.418,.60,.715])line(stern,[[x,.185],[x,.289]],.021,grey,METAL,.024);
     line(side,[[1.338,.783],[1.355,.612],[1.55,.613],[1.556,.789],[1.338,.783]],.006,tint(paint,.36),mat,.014);
     for(const y of [.198,.248,.298])line(prow,[[.115,y],[.486,y],[.735,y+.003]],.009,grey,METAL,.022);
     line(bonnet,[[.25,.372],[.648,.399],[1.18,.462],[1.471,.636]],.007,tint(paint,.37),mat,.013);
    }
    g.loft([[1.332,.896,.041,.156,.211],[1.496,.914,.059,.112,.25],[2.182,.901,.053,.108,.192],[3.268,.922,.063,.108,.216],[3.524,.924,.056,.122,.271],[3.612,.908,.035,.159,.289]].map(([d,x,w,bot,top])=>({z:ctx.dz(d),x,w,bot,top,e:3.6})),{seg:hi?12:6,c:dark,m:CARBON});
    if(hi){
     line(side,[[1.494,.244],[2.187,.209],[3.233,.234],[3.54,.285]],.011,grey,METAL,.017);
     line(prow,[[0,.159],[.667,.163],[.829,.19]],.022,black,CARBON,.018);
    }
   });
   slit(ctx,stern,[[-.78,.16,.30],[0,.16,.33],[.78,.16,.30]],black,mat);
   rim(ctx,'#dadbdb');
  },
  'id-gtd66'(ctx){let n=ctx.g.n;same(ctx,D,'id-fxb32');repl(ctx,n,'#275dc1','#a91d2f');tinted(ctx,'#ad2631');rim(ctx,'#ce2532');
   const {g,twin,hi,dz,line,side,stern,prow}=ctx,{box,rod}=shop(ctx);
   twin(()=>{
    line(stern,[[.407,.764],[.689,.767]],.034,dark,CARBON,.024);
    line(stern,[[.531,.766],[.684,.769]],.019,ice,LENS,.029);
    if(hi){
     rod([[.821,.93,1.768],[.952,.96,1.769],[1.005,1.018,1.806]],.026,black,mat,7);
     g.loft([[1.694,1.007,.037,.993,1.044],[1.749,1.028,.106,.958,1.098],[1.859,1.04,.116,.959,1.096],[1.88,1.04,.101,.966,1.087]].map(([d,x,w,bot,top])=>({z:dz(d),x,w,bot,top,e:3.5})),{seg:14,c:black,m:gloss});
     box(1.04,1.028,1.884,.157,.082,.01,silver,CHROME);
     for(const d of [2.557,2.843])for(let j=0;j<4;j++){
      box(.132+j*.117,1.545,d,.094,.049,.014,j===1?ice:red,j===1?LENS:LIGHT);
     }
     for(const y of [.242,.294,.346])line(prow,[[.148,y],[.535,y],[.702,y+.009]],.01,grey,METAL,.021);
     line(prow,[[0,.413],[.436,.413]],.031,dark,CARBON,.029);
     line(prow,[[.238,.368],[.396,.368]],.022,red,LIGHT,.031);
     line(side,[[1.56,.272],[1.808,.238],[3.243,.239],[3.497,.272]],.014,silver,METAL,.022);
     for(const x of [.193,.324,.439])line(stern,[[x,.206],[x,.341]],.02,grey,METAL,.015);
    }
   });
  },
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
  'id-hbf94'(ctx){
   const {g,hi,far,paint,PAINT,prow,stern,bonnet,side,twin,line,dz}=ctx,{box,rod,tip}=shop(ctx),deck=(x,d,l)=>bonnet(d,x,l);
   // Physical diecast AMG GT3: upright rounded/tapered Panamericana grille.
   ctx.blob(prow,[[-.70,.32,.57],[-.48,.28,.65],[0,.26,.68],[.48,.28,.65],[.70,.32,.57]],black,gloss,.006,{n:hi?22:10,across:5,r0:.04,r1:.04});
   for(let j=0;j<(hi?13:7);j++){let x=-.62+1.24*j/(hi?12:6);const f=1-(x/.75)**2;line(prow,[[x,.31-.04*f],[x,.55+.09*f]],.014,silver,METAL,.011);}
   const badge=(a,b,c,m,l)=>grid(g,range(hi?28:12,t=>[a,b].map(r=>prow(r*Math.cos(t*6.283),.476+r*Math.sin(t*6.283),l))),c,m,true);
   badge(.001,.117,black,gloss,.014);
   badge(.102,.118,silver,CHROME,.017);
   for(const a of [0,2.094,4.189])line(prow,[[0,.476],[.107*Math.sin(a),.476+.107*Math.cos(a)]],.018,ice,CHROME,.018);
   slit(ctx,stern,[[-.86,.216,.48],[-.50,.181,.565],[0,.184,.561],[.50,.181,.565],[.86,.216,.48]],dark,CARBON,.008);
   // Sculpted low carbon splitter curled up at the corners, no floating slab.
   g.loft([[.015,.69,.105,.146],[.07,.93,.105,.163],[.23,.97,.112,.17],[.37,.90,.12,.17]].map(([d,w,bot,top])=>({z:dz(d),w,bot,top,e:5})),{seg:hi?16:8,c:black,m:CARBON});
   twin(()=>{
    ctx.blob(ctx.nose,[[.53,.57,.68],[.67,.60,.76],[.82,.62,.80],[.94,.58,.71]],black,gloss,.014,{n:hi?16:8,across:4,r0:.022,r1:.028});
    line(ctx.nose,[[.56,.65],[.72,.70],[.89,.67]],.025,ice,LENS,.027);
    ctx.blob(prow,[[.77,.24,.49],[.89,.29,.55],[.97,.27,.46]],black,CARBON,.018,{n:12,across:3,r0:.025,r1:.03});
    for(let j=0;j<4;j++)line(deck,[[.27,.75+j*.10],[.51,.77+j*.10]],.024,black,CARBON,.016);
    // Knife-edge scoop behind front wheel, curved side-floor and outlet.
    ctx.blob(side,[[1.38,.33,.43],[1.63,.30,.72],[2.14,.28,.71],[2.72,.28,.62],[3.22,.33,.46]],black,gloss,.016,{n:hi?21:9,across:4,r0:.05,r1:.06});
    line(side,[[1.47,.31],[1.66,.30],[2.70,.29],[3.26,.41]],.028,paint,PAINT,.029);
    rod([[.78,.28,1.40],[.95,.26,1.63],[.95,.28,3.08]],.032,paint,PAINT);
    line(stern,[[.45,.78],[.72,.80],[.87,.79]],.025,red,LIGHT,.010);
    if(hi){
     rod([[.748,.89,2.138],[.936,.978,2.177],[1.024,1.032,2.176]],.019,black,CARBON,7);
     g.loft([[2.057,1.037,.028,1.026,1.076],[2.137,1.052,.11,.999,1.114],[2.228,1.066,.109,1.002,1.104],[2.25,1.063,.085,1.019,1.096]].map(([d,x,w,bot,top])=>({z:dz(d),x,w,bot,top,e:3})),{seg:14,c:paint,m:PAINT});
     box(1.064,1.057,2.253,.135,.05,.009,silver,CHROME);
     for(const x of [.13,.307,.467,.724])line(stern,[[x,.194],[x,.374]],.022,grey,METAL,.022);
     for(const y of [.399,.458,.516])line(stern,[[0,y],[.511,y],[.695,y-.053]],.01,grey,METAL,.014);
     for(let i=0;i<3;i++)line(side,[[1.56+i*.107,.391],[1.706+i*.105,.648]],.02,grey,METAL,.023);
     line(side,[[2.768,.74],[2.928,.74]],.015,black,gloss,.015);
     line(stern,[[.493,.746],[.748,.767],[.846,.743]],.015,red,LIGHT,.021);
    }
    // Two independently tapered backstay pylons physically connect the
    // rear body to the broad high wing. Neither uses the cabin roof.
    g.loft([[4.03,.70,.94,1.11,3],[4.15,.710,.97,1.29,3],[4.27,.710,1.08,1.41,3],[4.38,.71,1.17,1.42,3]].map(([d,x,w0,t,e])=>({z:dz(d),x,w:.070,bot:w0,top:t,e})),{seg:hi?12:6,c:paint,m:PAINT});
    box(.99,1.39,4.48,.043,.13,.38,black,CARBON);
   });
   wing(ctx,4.30,1.421,1.0,.39,paint,PAINT);
   if(hi)for(const sign of [-1,1])letters(g,(u,v,l)=>[sign*(1.014+l),v,dz(4.48+(sign===1?-u:u))],'AMG',0,1.39,.25,.070,ice,gloss,{lift:.006,pen:.22,flip:sign<0});
   for(const x of [-.58,.58])tip(x,.29,4.73,.052,silver,CHROME);
   idface(ctx,{face:'#333539',series:'FACTORY FRESH',print:'#575a5b'});
  },
  'id-hbf95'(ctx){
   const {g,hi,far,paint,PAINT,prow,stern,bonnet,side,twin,line,dz}=ctx,{box,rod,tip}=shop(ctx),deck=(x,d,l)=>bonnet(d,x,l);
   // FK8's actual angular black upper grille/headlamp panel and separate
   // trapezoid lower mesh intake, red fog recess surrounds, carbon splitter.
   ctx.blob(prow,[[-.70,.48,.73],[-.45,.47,.75],[0,.46,.724],[.45,.47,.75],[.70,.48,.73]],black,gloss,.016,{n:hi?20:9,across:4,r0:.03,r1:.03});
   line(prow,[[-.63,.704],[0,.683],[.63,.704]],.018,silver,CHROME,.027);
   ctx.blob(prow,[[-.66,.20,.43],[-.42,.18,.46],[0,.17,.45],[.42,.18,.46],[.66,.20,.43]],black,mat,.018,{n:hi?16:8,across:4,r0:.04,r1:.04});
   g.loft([[.015,.64,.121,.153],[.06,.86,.116,.176],[.18,.93,.12,.182],[.34,.86,.135,.193]].map(([d,w,bot,top])=>({z:dz(d),w,bot,top,e:5})),{seg:hi?16:8,c:black,m:CARBON});
   twin(()=>{
    ctx.blob(ctx.nose,[[.53,.61,.73],[.66,.63,.785],[.83,.65,.83],[.93,.61,.76]],black,gloss,.021,{n:hi?18:8,across:4,r0:.028,r1:.02});
    line(ctx.nose,[[.55,.699],[.68,.73],[.84,.764],[.91,.72]],.023,ice,LENS,.031);
    if(hi)for(let j=0;j<5;j++)line(ctx.nose,[[.60+j*.049,.677],[.61+j*.049,.718]],.009,ice,LENS,.035);
    ctx.blob(prow,[[.73,.22,.47],[.85,.25,.53],[.94,.28,.50]],black,mat,.017,{n:12,across:3,r0:.025,r1:.025});
    ctx.blob(prow,[[.80,.30,.36],[.86,.29,.40],[.91,.31,.37]],ice,LENS,.026,{n:hi?12:7,across:3,r0:.02,r1:.02});
    // Deep sculpted hood scoop seen in 3/4 physical reference, not two long stripes.
    ctx.blob(deck,[[.08,.62,.72],[.22,.59,.92],[.37,.68,.98],[.44,.73,.88]],black,mat,.013,{n:hi?14:8,across:3,r0:.028,r1:.028});
    line(deck,[[.13,.66],[.38,.75]],.018,paint,PAINT,.023);
    // Actual C-shaped tail clusters wrap into the rear wing side.
    line(stern,[[.60,1.07],[.84,1.02],[.86,.83],[.72,.79]],.038,red,LIGHT,.024);
    line(side,[[3.83,1.02],[4.07,.94],[4.38,.83]],.03,red,LIGHT,.021);
    if(!far){for(const d of [1.40,2.65,3.77])line(side,[[d,1.01],[d+.02,.36]],.006,tint(paint,.20),mat,.012);for(const d of [2.34,3.36])line(side,[[d,.99],[d+.15,.99]],.014,tint(paint,.46),gloss,.015);}
    // Swept triangular hatch wing stays, each foot planted on the rear quarter.
    g.loft([[3.88,.67,.95,1.16,3],[4.01,.74,1.01,1.37,3],[4.12,.78,1.10,1.51,3],[4.24,.81,1.18,1.52,3]].map(([d,x,b,t,e])=>({z:dz(d),x,w:.066,bot:b,top:t,e})),{seg:hi?12:6,c:paint,m:PAINT});
    slit(ctx,stern,[[.493,.326,.526],[.604,.297,.655],[.788,.326,.693],[.863,.418,.62]],black,CARBON,.014);
    slit(ctx,stern,[[0,.137,.338],[.32,.165,.341],[.553,.175,.289],[.834,.248,.317]],dark,CARBON,.012);
    line(stern,[[.233,.183],[.487,.209],[.826,.277]],.014,red,gloss,.019);
    line(side,[[1.226,.195],[1.538,.169],[3.084,.171],[3.45,.222]],.016,red,gloss,.022);
    if(hi){
     rod([[.79,.967,1.494],[.931,1.031,1.527],[.997,1.059,1.532]],.022,dark,mat,7);
     g.loft([[1.419,.983,.04,1.063,1.119],[1.487,1.009,.104,1.022,1.165],[1.574,1.02,.115,1.018,1.152],[1.61,1.02,.092,1.025,1.142]].map(([d,x,w,bot,top])=>({z:dz(d),x,w,bot,top,e:2.8})),{seg:12,c:paint,m:PAINT});
     box(1.02,1.081,1.611,.138,.075,.008,silver,CHROME);
     for(let j=0;j<4;j++){
      const y=.376+j*.068;
      line(stern,[[.579,y],[.781,y+.017]],.01,grey,METAL,.021);
      line(prow,[[.07,.256+.05*j],[.48,.256+.05*j]],.008,grey,METAL,.019);
     }
     for(const x of [.294,.432])line(stern,[[x,.18],[x,.32]],.019,grey,METAL,.021);
     line(side,[[1.159,.407],[1.288,.536],[1.322,.707]],.034,black,CARBON,.018);
     line(stern,[[.439,.864],[.602,.907],[.767,.876]],.024,ice,LENS,.023);
    }
    rod([[.89,.23,1.17],[.91,.23,3.51]],.035,black,CARBON);
   });
   g.wing({x0:-.90,x1:.90,z:dz(4.15),y:1.525,chord:.32,aoa:.05,th:.073,camber:.014,te:.02,steps:hi?7:3,yf:x=>.022*(Math.abs(x)/.9)**2,c:paint,m:PAINT});
   for(const [x,r] of [[-.14,.057],[0,.046],[.14,.057]])tip(x,.23,4.55,r,silver,CHROME);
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
