// 2018 Design Team employee Rodger Dodger. The photo's actual small-car stance
// (wheelbase about .619 of bumper length, rear tire diameter .183, front .148)
// is reproduced in full-size game metres, not the road car it loosely resembles.
import {clubTools} from './roadclub.js?v=5';
import {parts26} from './road26f.js?v=3';
import {id5WheelRecipe,idHardware} from './roadid-tools.js?v=1';
const key='id-2018-employee-rodger-dodger',u=t=>Math.max(0,Math.min(1,t)),sm=t=>u(t)**2*(3-2*u(t)),mix=(a,b,t)=>a+(b-a)*t,gauss=(x,w)=>Math.exp(-((x/w)**2));
export const shapes={[key]:{
 front:.89,length:4.90,fairing:.075,crisp:.008,clearance:.047,fan:30,columns:12,ownDoors:true,sidewall:[0,0],shoulder:[.075,.052],sill:.235,flare:[.018,.54,.66],
 body:[[0,.612,.63,.728],[.06,.654,.675,.79],[.18,.716,.742,.88],[.38,.768,.805,.938],[.62,.80,.84,.968],[.89,.83,.89,.985],[1.12,.852,.904,.985],[1.46,.876,.912,.971],[1.82,.906,.921,.949],[2.18,.942,.943,.948],[2.56,.961,.951,.95],[2.92,.982,.965,.972],[3.35,1.04,1.014,.995],[3.93,1.065,1.028,1.015],[4.28,1.022,1.01,.981],[4.58,.985,.971,.965],[4.80,.96,.946,.933],[4.90,.928,.921,.903]],
 nose:[[.25,.14],[.34,.045],[.44,.014],[.53,.005],[.64,.025],[.73,.044]],tail:[[.23,.14],[.38,.038],[.56,.014],[.70,.014],[.82,.022],[.91,.047]],sweep:[.18,.08],
 roof:[[1.86,.98],[2.07,1.16],[2.30,1.33],[2.53,1.41],[2.78,1.43],[3.00,1.40],[3.24,1.35],[3.44,1.25],[3.68,1.12],[3.80,1.075]],pull:.07,
 cabin:{a:1.81,b:2.50,c:3.34,d:3.91,base:.78,roof:.62,door:3.02,quarter:3.13,crown:.025,round:.065,margin:[.92,.63],oval:.16,trim:.016,low:.19,blend:.24,taper:.26},seat:2.73,eye:.20,trimming:['#17181b','#17191d'],
 cuts:[[0,.035,.07,.11,.16,.22,.29,.36,.43,.50,.57,.64,.71,.78,.85,.92,1],[0,.09,.18,.31,.46,.61,.75,.88,1]],
 bonnet(d,x,{yc,yh,f}){const mid=1-sm((x-.22)/.44),scoop=.035*gauss(d-1.06,.50)*mid;const rear=.026*gauss(d-4.42,.30)*(1-sm((x-.53)/.20));return yc+(yh-yc)*f*f+scoop+rear;},
 sideWidth(d,y,{w,t,axles}){let arch=0;for(const [a,r] of axles)arch=Math.max(arch,.026*gauss(Math.hypot(d-a,Math.max(0,y-r))-r-.035,.045));return w-.018*t*t-.022*gauss(y-.46,.14)*sm((d-1.4)/.25)*(1-sm((d-3.26)/.30))+arch;},
 hem:(d,o)=>Math.max(o,.235),floor:d=>.235,
}};
export const wheels={[key]:id5WheelRecipe()};
export function features(kit){
 const {C,LIGHT,LENS,CHROME,METAL,steel,range,grid,lin,tint,grille}=kit,{shop}=clubTools(kit),hw=idHardware(kit),{tag}=parts26(kit),black=lin('#131419'),dark=lin('#26292c'),blue=lin('#1c266f'),gold=lin('#a98125'),red=lin('#9b181c'),metal=C(.25,.25,.42),seal=C(.42),chrome=[steel,CHROME];
 return {[key](ctx){
 const {g,G,S,paint,PAINT,hero,close,hi,far,twin,dz,bonnet,side,front,prow,stern,line,blob,screen}=ctx,{box,rod,drum,lamp,tip}=shop(ctx);
 twin(()=>{
 // Blunt, upswept gold nose and narrow dark grille, chrome bumper underneath.
 blob(prow,[[-.01,.46,.65],[.51,.46,.65],[.76,.49,.635]],black,grille,.008,{n:hero?18:8,across:4,r0:.01,r1:.018,rim:[.007,dark,metal,.006]});
 for(const x of [.53,.69])lamp([x,.557,.04],[.02,0,-1],.061,{out:.012});
 grid(g,range(hi?9:3,t=>{const v=.87*t,k=sm((.90-v)/.15);return [[.35,.004],[.337,.038*k],[.29,.050*k],[.265,.027*k]].map(([y,l])=>prow(v,y,l));}),steel,CHROME);
 // Gold wheel-arch pressing sculpted into the flank. Door path and actual
 // side gills just aft of the side glass and narrow round handle.
 line(side,[[1.67,.90],[1.70,.63],[1.77,.35],[2.99,.35],[3.09,.56],[3.14,.97]],.004,tint(paint,.27),seal,.005);
 if(hi){line(side,[[2.85,.89],[3.0,.9]],.012,steel,CHROME,.009);for(let j=0;j<3;j++)line(side,[[3.16+j*.055,1.05],[3.25+j*.052,.97]],.011,tint(paint,.3),seal,.012);}
 // Dark blue lower block and sharply sculpted 4-pipe side exhaust. The
 // prototype actual chrome pipes appear as individual short downturned tubes.
 for(let i=0;i<(far?2:4);i++){const d=1.34+i*(far?.22:.113);rod([[.38,.77,d],[.63,.53,d],[.825,.28,d+.08],[.93,.18,d+.16]],.037,...chrome,hi?10:6);if(hi)drum([.93,.18,d+.16],'x',[[.041,-.014],[.041,.006],[.029,.008],[.001,-.006]],steel,CHROME,12);}
 // Four horizontal red rear louvres and a separately modelled dark base.
 blob(stern,[[.12,.67,.80],[.82,.67,.80]],dark,metal,.011,{n:hi?16:6,across:3,r0:.01,r1:.015,rim:[.005,steel,CHROME,.010]});
 blob(stern,[[.20,.698,.770],[.73,.696,.77]],red,LIGHT,.018,{n:12,across:3,r0:.007,r1:.007});
 if(hi)for(let i=0;i<4;i++)line(stern,[[.20,.707+i*.013],[.73,.707+i*.013]],.002,black,grille,.024);
 // Cast grey rear base has wrapped side ends and a central shallow step.
 grid(g,range(hi?14:5,t=>{const v=.89*t,k=sm((v-.30)/.32);return [[.60,.004],[.552,.034],[.478,.050*k+.012],[.418,.043*k+.004],[.345,.022*k],[.312,-.005]].map(([y,l])=>stern(v,y,l));}),lin('#5b5b5f'),metal);
 if(!far)line(stern,[[.58,.409],[.70,.39],[.84,.41]],.019,dark,seal,.045);
 });
 // Real high chrome-and-blue blower, ribbed walls with polished intake mouth.
 if(!far)tag(ctx,.485,ctx.rear(0,.485,.042)[2],1,'HWHEELS',[.03,.03,.032],[.90,.73,.25],.27,.12);
 const d=1.08;g.loft([[.71,.76],[.79,1],[1.34,1],[1.42,.86]].map(([q,w])=>({z:dz(q),w:w*.41,top:1.035,bot:.858,e:4})),{seg:hero?18:8,sub:1,c:blue,m:C(.17,.07,.75)});
 g.loft([[.83,.82],[.88,1],[1.31,1],[1.35,.84]].map(([q,w])=>({z:dz(q),w:.30*w,top:1.395,bot:1.01,e:4})),{seg:hero?18:8,sub:1,c:steel,m:CHROME});
 for(const s of [-1,1])for(let j=0;j<(hi?9:4);j++){const q=.88+j*(hi?.050:.130);rod([[s*.291,1.06,q],[s*.302,1.37,q]],.012,steel,CHROME,6);}
 g.loft([[.68,.68],[.75,1],[1.20,1],[1.34,.80]].map(([q,w])=>({z:dz(q),w:.275*w,top:1.53,bot:1.35,e:4.6})),{seg:hero?18:8,sub:1,c:steel,m:CHROME});
 for(const x of [-.16,0,.16]){drum([x,1.448,.70],'z',[[.066,0],[.066,-.016],[.050,-.020],[.001,-.012]],black,grille,hi?12:5);}
 // Interior: the base shared cabin provides the physical glass, black seats
 // and floor. Real steering geometry is retained by the shared constructor.
 hw.wheelFaces(ctx,{face:'#373a3c',metal:false,rimColor:'#caa649',print:'#ecebe4',series:'2018 E CAR',sideText:'HOT WHEELS'});
 // No photo of the enclosed base is available; do not invent a private NFC ID.
 }};
}
export const pack={shapes,wheels,features,openers:()=>({})};
