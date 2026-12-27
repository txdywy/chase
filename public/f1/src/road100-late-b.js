// 2006 physical Kalifornia Kustoms models, six independently authored body/cabin
// profiles. Source photos and projected ratios documented alongside data.
import {clubTools} from './roadclub.js?v=5';
const u=x=>Math.min(1,Math.max(0,x)),s=x=>u(x)**2*(3-2*u(x)),m=(a,b,t)=>a+(b-a)*t,bump=(x,r)=>Math.exp(-((x/r)**2));
const fine=[[0,.03,.07,.11,.16,.22,.29,.36,.43,.50,.57,.64,.71,.78,.85,.92,1],[0,.08,.16,.28,.42,.56,.68,.80,.90,1]];
function model(L,front,rows,roof,c,opts={}){
 const [a,b,cc,d,base,top,seat]=c,sill=opts.sill??.17;
 const B=rows.map(([f,y,h,w])=>[f*L,y,h,w]),y0=B[0][1],y1=B.at(-1)[1];
 return {length:L,front,fairing:.065,crisp:.010,clearance:.030,ownDoors:true,shoulder:[.096,.082],sill,flare:[.004,.57,.68],cuts:fine,pull:.075,
 body:B,roof:roof.map(([f,y])=>[f*L,y]),nose:[[sill,.12],[sill+(y0-sill)*.23,.035],[sill+(y0-sill)*.57,.004],[y0,.035]],tail:[[sill,.13],[sill+(y1-sill)*.25,.055],[sill+(y1-sill)*.58,.003],[y1,.025]],sweep:[.12,.10],
 seat:seat*L,hem:(d,o)=>Math.max(o,sill),floor:()=>sill+.01,
 sideWidth(d,y,{w,t}){return w-.039*t*t-.012*bump(d-L*.46,.56)*bump(y-.6,.17)+.015*bump(y-.77,.16);},
 ...opts,cabin:{a:a*L,b:b*L,c:cc*L,d:d*L,base,roof:top,door:(b+(cc-b)*.70)*L,quarter:(cc+(d-cc)*.54)*L,crown:.03,round:.08,margin:[.92,.84],chrome:true,...opts.cabin}
 };
}
export const shapes={
 // Rear engined, short soft vee nostrils and sweeping curvilinear Karmann shell.
 'hundred-h2984':model(4.20,.87,[[0,.54,.57,.57],[.035,.60,.66,.68],[.10,.69,.77,.77],[.21,.75,.82,.845],[.30,.78,.80,.807],[.39,.79,.82,.777],[.49,.80,.82,.766],[.58,.81,.84,.791],[.68,.82,.86,.833],[.79,.81,.85,.838],[.88,.75,.80,.792],[.95,.68,.74,.715],[1,.60,.65,.625]],
 [[.32,.85],[.38,1.07],[.44,1.27],[.49,1.36],[.56,1.39],[.65,1.34],[.70,1.25],[.77,1.06],[.83,.85]],
 [.31,.435,.69,.83,.625,.485,.55],
 {sill:.19,crown:-.055,cabin:{round:.102,crown:.046,header:.145,margin:[.72,.58],pillarless:false,quarter:3.13,oval:.35,solo:true,low:.085},trimming:['#f3e4ca','#d6c8aa',true],shoulder:[.115,.102],sweep:[.20,.19],bonnet(d,x,{yc,yh,f}){return m(yc,yh,f*f)+.025*bump(x,.23)*bump(d-.95,.70);},sideWidth(d,y,{w,t}){return w-.043*t*t+.025*bump(d-3.33,.43)*bump(y-.72,.15)-.026*bump(d-1.92,.60)*bump(y-.62,.15);}}),
 // 1949 lead sled: short side glass, broad rounded tank-like body, completely covered rear arch.
 'hundred-j0409':model(5.23,1.04,[[0,.73,.78,.86],[.04,.82,.84,.94],[.11,.91,.91,.988],[.20,.94,.945,1.00],[.29,.95,.94,.98],[.38,.963,.95,.961],[.46,.97,.957,.95],[.56,.966,.956,.954],[.66,.949,.953,.983],[.76,.915,.951,.997],[.86,.86,.91,.974],[.95,.79,.84,.925],[1,.726,.79,.846]],
 [[.34,.96],[.39,1.14],[.44,1.27],[.49,1.37],[.58,1.39],[.66,1.35],[.72,1.27],[.79,1.15],[.87,.94]],
 [.33,.44,.67,.87,.79,.62,.55],
 {sill:.20,crown:-.05,well:.69,arches:[[.351,0,0,1],[.03,-.22,0,1]],cabin:{cap:'#d7bd8b',paint:'#d7bd8b',round:.125,crown:.043,margin:[.69,.52],quarter:3.96,pillarless:false,header:.168,low:.12},trimming:['#f5e5cb','#e7d0ae',true],shoulder:[.15,.105],sideWidth(d,y,{w,t}){return w-.030*t*t+.015*bump(d-4.0,.72)*bump(y-.50,.23)-.019*bump(d-2.45,.72)*bump(y-.66,.14);}}),
 // 1934 open roadster: narrow central bonnet, free-standing flowing fenders and low running boards.
 'hundred-j2815':model(4.21,.70,[[0,.73,.53,.40],[.05,.93,.69,.63],[.13,1.10,.83,.85],[.20,1.125,.86,.891],[.29,1.125,.79,.86],[.39,1.09,.75,.802],[.49,1.07,.75,.79],[.59,1.065,.79,.81],[.69,1.045,.88,.872],[.78,1.00,.86,.894],[.87,.88,.78,.861],[.95,.70,.68,.755],[1,.57,.60,.60]],
 [[.37,1.13],[.45,1.53],[.52,1.10],[.72,1.04]],
 [.36,.42,.65,.73,.60,.48,.57],
 {sill:.16,crown:-.01,well:.50,cabin:{open:{foot:[1.62,.53],top:[1.90,.49,1.45],bow:.025,plain:true},chrome:true},lid:{open:.47,start:1.67,end:3.04,half:d=>.53,c:'#3d2b24',m:[.8,0,0]},trimming:['#e7cc92','#c0352b',true],shoulder:[.13,.10],sweep:[.12,.10],shoulderAt:d=>[.085+.13*bump(d-.78,.57)+.12*bump(d-3.29,.60),.045+.12*bump(d-.78,.58)+.09*bump(d-3.29,.60)],bonnet(d,x,{yc,yh,t}){return m(yc,yh,s((t-.40)/.60));},sideWidth(d,y,{w,t}){return w-.035*t*t-.088*bump(d-2.14,.75)*bump(y-.53,.19);}}),
 // Hirohata custom: different roof/c-pillar, more elongated wraparound rear quarter glass, peaked hood.
 'hundred-j2816':model(5.22,1.06,[[0,.70,.76,.77],[.04,.79,.84,.91],[.12,.88,.91,.97],[.21,.92,.94,.988],[.30,.93,.945,.965],[.39,.948,.945,.949],[.48,.95,.955,.948],[.57,.946,.955,.958],[.67,.937,.958,.978],[.77,.94,.977,.995],[.86,.90,.958,.98],[.95,.83,.88,.923],[1,.79,.85,.86]],
 [[.33,.96],[.39,1.13],[.45,1.30],[.50,1.39],[.58,1.40],[.66,1.35],[.73,1.27],[.80,1.13],[.84,.99]],
 [.32,.445,.67,.85,.795,.595,.54],
 {sill:.18,crown:-.04,well:.68,fan:32,columns:16,arches:[[.35,0,0,1],[.03,-.22,0,1]],cabin:{round:.105,pillarless:true,quarter:4.01,margin:[.80,.66],header:.118,low:.09,drop:.19,crown:.037},trimming:['#f1dcb1','#d1b992',true],shoulder:[.135,.083],sweep:[.16,.10],bonnet(d,x,{yc,yh,t}){return m(yc,yh,s((t-.17)/.83))+.043*bump(x,.13)*bump(d-1.00,.69);},sideWidth(d,y,{w,t}){return w-.034*t*t+.023*bump(d-3.99,.65)*bump(y-.69,.22)-.019*bump(d-2.28,.57)*bump(y-.56,.14);}}),
 // 1952 Chevy: matte black rounded fenders, red roof panel, separate wrap rear glass.
 'hundred-j2820':model(4.94,.87,[[0,.68,.73,.77],[.04,.78,.82,.90],[.11,.86,.89,.95],[.19,.91,.93,.962],[.29,.943,.94,.949],[.37,.952,.945,.925],[.46,.953,.945,.919],[.55,.947,.943,.933],[.64,.937,.955,.956],[.73,.926,.963,.965],[.83,.88,.944,.952],[.94,.79,.882,.90],[1,.73,.82,.83]],
 [[.31,.96],[.37,1.21],[.43,1.43],[.49,1.55],[.56,1.57],[.63,1.51],[.70,1.36],[.78,1.17],[.84,.95]],
 [.31,.46,.63,.85,.748,.52,.53],
 {sill:.19,cabin:{paint:'#c02327',round:.13,crown:.052,margin:[.81,.67],header:.105,low:.09,quarter:3.78},trimming:['#f1e4c8','#dbcaad',true],shoulder:[.12,.10],sweep:[.17,.12],bonnet(d,x,{yc,yh,f}){return m(yc,yh,f*f)+.022*bump(x,.16)*bump(d-.88,.62);},sideWidth(d,y,{w,t}){return w-.044*t*t-.018*bump(d-2.3,.56)*bump(y-.64,.18);}}),
 // Baldwin race Camaro: stretched fourth-generation pointed nose, sloped glass,
 // larger rear slicks, not a street Camaro mesh; wing and rollover cage below.
 'hundred-g7407':model(4.88,.90,[[0,.44,.50,.84],[.04,.50,.59,.94],[.10,.61,.70,.99],[.20,.69,.81,1.02],[.29,.76,.79,.988],[.38,.81,.813,.965],[.46,.82,.825,.961],[.55,.82,.83,.967],[.65,.84,.88,1.013],[.77,.846,.925,1.026],[.87,.857,.937,1.014],[.96,.85,.912,.967],[1,.80,.86,.929]],
 [[.34,.85],[.39,1.04],[.46,1.24],[.52,1.36],[.59,1.38],[.66,1.32],[.74,1.16],[.82,.95],[.87,.86]],
 [.32,.49,.64,.86,.738,.51,.56],
 {sill:.135,cabin:{pillarless:true,chrome:false,margin:[.93,.85],round:.065,quarter:3.47,frame:true,solo:true,low:.055},trimming:['#2f3031','#19191a',true],shoulder:[.13,.09],sweep:[.27,.13],bonnet(d,x,{yc,yh,f}){return m(yc,yh,f*f)+.014*bump(d-.88,.45)*bump(x,.28);},sideWidth(d,y,{w,t}){return w-.045*t*t+.028*bump(d-3.72,.58)*bump(y-.67,.16)-.019*bump(d-2.29,.62)*bump(y-.60,.17);}})
};
const mag={count:5,width:.027,lip:.021,twist:.014,dish:.021,polished:true,hub:true,cap:'#d7d7d4',taper:[1.18,.88,.88,1.24],caliper:'#4b4b4b'};
const wall={...mag,count:8,holes:[.098,.015],dish:.010,wall:[.006,.077],bright:true};
const redDisc={...mag,count:8,holes:[.08,.014],tone:'#b62228',bright:true,cap:'#b62327',dish:.025};
const race={...mag,count:8,holes:[.115,.022],tone:'#f2efec',polished:false,cap:'#ddd9d6',dish:.033};
export const wheels={
 'hundred-h2984':mag,'hundred-j0409':wall,'hundred-j2815':{...redDisc,front:{...redDisc,dish:.009,holes:[.076,.011]}},'hundred-j2816':wall,'hundred-j2820':mag,
 'hundred-g7407':{...race,front:{...race,tone:'#c12027',cap:'#c12027',dish:.013,holes:[.103,.019]}}
};
export function features(kit,{merc49Pillar=null,physicalMercLimbo=false}={}){
 const {C,CHROME,METAL,LENS,LIGHT,steel,red,black,grey,grille,grid,range,lin,GLASS}=kit,{shop,letters}=clubTools(kit);
 const satin=C(.45,.04,.38),seal=C(.57),dark=[.013,.014,.016],bright=lin('#f2eee1'),gold=lin('#f7d65b'),ivory=lin('#e7cca0'),amber=[.82,.28,.03];
 const plate=(ctx,face,a,b,y0,y1,col,mat,lift=.01)=>ctx.blob(face,[[a,y0,y1],[b,y0,y1]],col,mat,lift,{n:ctx.hero?16:ctx.hi?9:5,across:ctx.hero?4:2,r0:.014,r1:.014});
 const lamp=(c,x,y,r)=>{const end=c.B(0);x=Math.min(x,end.w-r*.90);y=Math.min(y,end.yh-r*.38);const p=c.prow(x,y,0);
  shop(c).lamp([p[0],p[1],p[2]-c.G.z0+.012],[.18,.025,-.983],r,{ring:steel,c:bright,shell:c.paint,bucket:.08,out:.011});};
 const rearLamp=(c,x,y,r)=>{const end=c.B(c.G.L);x=Math.min(x,end.w-r*.90);y=Math.min(y,end.yh-r*.38);const p=c.stern(x,y,0);shop(c).lamp([p[0],p[1],p[2]-c.G.z0-.018],[.13,.018,.991],r,{ring:steel,c:red,m:LIGHT,shell:c.paint,bucket:.065,out:.008});};
 function bumper(c,face,y,w,r=.025){c.twin(()=>c.line(face,[[0,y],[w*.50,y+.004],[w*.85,y+.018],[w,y+.042]],r,steel,CHROME,.025,true));}
 function grilleBars(c,w,y0,y1,n,vertical=false){c.twin(()=>{plate(c,c.prow,.012,w,y0,y1,dark,grille);for(let i=0;i<n;i++){const t=(i+.5)/n; if(vertical){let x=w*t;c.line(c.prow,[[x,y0+.016],[x,y1-.018]],.017,steel,CHROME,.034,true);}else{let y=m(y0,y1,t);c.line(c.prow,[[.03,y],[w-.025,y]],.009,steel,CHROME,.029,true);}}});}
 function door(c,a,b,y0,y1){c.twin(()=>{c.line(c.side,[[a,y1],[a+.045,y0],[b-.04,y0],[b,y1]],.004,dark,satin,.006,true);if(c.hi)c.line(c.side,[[b-.22,y1-.055],[b-.10,y1-.055]],.012,steel,CHROME,.014,true);});}
 // Never draw a sill strip across a wheel opening, including actual rendered width.
 function sill(c,y){const [[f,rf],[r,rr]]=c.axles,cl=(c.S.clearance??.030)+.034;
  const reach=t=>Math.sqrt(Math.max(0,(t+cl)**2-Math.max(0,y-t-.016)**2));
  const a=f+reach(rf),b=r-reach(rr);if(b>a)c.twin(()=>c.line(c.side,[[a,y],[b,y]],.013,steel,CHROME,.009,true));}
 function accent(c,y,a=.13,b=c.G.L-.14,r=.011){c.twin(()=>c.line(c.side,[[a,y],[b,y]],r,steel,CHROME,.012,true));}
 function skirt(c,axle){c.twin(()=>c.line(c.side,[[axle-.36,.255],[axle-.25,.37],[axle+.19,.39],[axle+.34,.29]],.009,c.paint,c.PAINT,.010,true));}
 return {
 'hundred-h2984'(c){const {g,dz}=c,{box,rod}=shop(c);c.twin(()=>{
 // The outer lens is on the curved front fender, not the nose plane.
 // Embed its painted shell backward into the bonnet instead of leaving it
 // suspended in front of the curved panel. Use the exact bonnet sample.
 const d=.222,x=.535,p=c.bonnet(d,x);
 shop(c).lamp([p[0],p[1]-.030,d-.012],[.28,.22,-.934],.071,{ring:steel,c:bright,shell:c.paint,bucket:.095,out:.015});
 plate(c,c.prow,.13,.33,.46,.53,dark,grille);if(c.hi)for(let k=0;k<4;k++)c.line(c.prow,[[.15,.474+k*.014],[.31,.474+k*.014]],.004,steel,METAL,.020);
 plate(c,c.stern,.44,.49,.47,.60,steel,CHROME,.004);plate(c,c.stern,.449,.482,.482,.586,red,LIGHT,.008);const [[f,rf],[r,rr]]=c.axles,a=f+rf+.055,b=r-rr-.055;c.line(c.side,[[a,.59],[a+.35,.585],[(a+b)/2,.58],[b-.25,.59],[b,.60]],.010,steel,CHROME,.012,true);
 // The actual ivory seats are lower rounded classic upholstery, not tall
 // modern racing buckets. Keep the painted roof readable through smaller glass.
 if(c.close){for(const rows of [[[2.03,.34,.72,.85],[2.20,.40,.72,.86],[2.40,.32,.72,.85]],[[2.41,.27,.84,1.035],[2.47,.39,.84,1.13],[2.57,.31,.84,1.14],[2.65,.26,.84,1.08]]]){
 g.loft(rows.map(([z,w,bot,top])=>({z:dz(z),x:.32,w,bot,top,e:2.8})),{seg:c.hero?16:14,sub:2,c:ivory,m:satin});}}
 });bumper(c,c.prow,.36,.56,.023);bumper(c,c.stern,.35,.59,.025);door(c,1.40,2.69,.31,.80);sill(c,.25);
 if(c.close){box(0,.82,1.52,1.12,.12,.18,dark,satin);box(0,.77,2.90,1.02,.16,.30,ivory,satin);box(0,1.02,2.92,1.02,.23,.15,ivory,satin);
 const p=g.n,x=-.29,y=.975,d=1.78;g.tube(range(24,t=>[x+.115*Math.cos(t*Math.PI*2),y+.115*Math.sin(t*Math.PI*2),dz(d+.031*Math.sin(t*Math.PI*2))]),.010,.010,{sides:6,c:ivory,m:satin,up:[0,0,1]});for(let j=p*17;j<g.n*17;j+=17){g.v[j+13]=x;g.v[j+14]=y;g.v[j+15]=dz(d);g.v[j+16]=3;}}
 if(c.hi){for(let i=0;i<8;i++)c.twin(()=>c.line(c.bonnet,[[3.55+i*.035,.105],[3.55+i*.035,.29]],.005,dark,satin,.002));}
 },
  'hundred-j0409'(c){const champ=merc49Pillar?lin(merc49Pillar):lin('#d7bd8b');c.twin(()=>{
 if(c.rail&&c.pane){const z=c.S.cabin.door;grid(c.g,range(c.hi?8:3,t=>{const d=z-.11+t*.22,y0=c.bonnet(d,c.S.cabin.base)[1]-.024,y1=c.rail(d)[1];return range(3,u=>{const p=c.pane(d,m(y0,y1,u));p[0]+=.005;return p;});}),champ,c.PAINT,true);}
 if(!physicalMercLimbo)lamp(c,.76,.72,.094);plate(c,c.stern,.70,.80,.46,.66,red,LIGHT);if(!physicalMercLimbo){c.line(c.side,[[.15,.82],[c.G.L-.18,.82]],.014,steel,CHROME,.016,true);for(let j=0;j<3;j++)c.line(c.side,[[3.58+j*.05,.38+j*.074],[3.77+j*.035,.38+j*.074]],.012,steel,CHROME,.021,true);}});grilleBars(c,.73,.42,.64,c.hi?10:6,true);bumper(c,c.prow,.35,.89,.034);if(!physicalMercLimbo)bumper(c,c.stern,.35,.87,.037);door(c,1.86,3.32,.27,.87);if(!physicalMercLimbo)sill(c,.25);skirt(c,c.axles[1][0]);},
 'hundred-j2815'(c){const {box,rod}=shop(c),{g,dz}=c;c.twin(()=>{shop(c).lamp([.51,.84,.24],[.10,.01,-.995],.083,{ring:steel,c:bright,shell:c.paint,bucket:.07});rod([[.51,.80,.25],[.55,.67,.27],[.60,.62,.31]],.026,steel,CHROME,8);c.line(c.side,[[1.15,.45],[1.42,.31],[2.87,.31],[3.09,.45]],.028,c.paint,c.PAINT,.014,true);
 // Low curved running boards join the actual outer fenders, not a thin chrome stripe.
 g.loft([[1.17,.64,.08,.23,.40],[1.44,.73,.105,.20,.31],[1.85,.78,.12,.18,.28],[2.45,.78,.12,.18,.28],[2.77,.74,.105,.19,.32],[3.04,.65,.065,.25,.42]].map(([d,x,w,bot,top])=>({z:dz(d),x,w,bot,top,e:2.6})),{seg:c.close?14:c.hi?10:c.far?4:6,sub:c.close?2:1,c:c.paint,m:c.PAINT});
 // Each fender is smoothly wrapped around its own actual wheel arch. The painted
 // arch crest stays entirely outside and above the rotating tyre.
 for(const [ax,r] of c.axles){const span=r+.058,xx=ax===c.axles[0][0]?.57:.61;
 g.loft([[-1,.28,r+.055,r+.10],[-.7,.34,r+.17,r+.26],[0,.37,r+r+.045,r+r+.11],[.70,.34,r+.17,r+.255],[1,.28,r+.055,r+.10]].map(([t,w,bot,top])=>({z:dz(ax+span*t),x:xx,w:w*.55,bot,top,e:3.2})),{seg:c.close?16:c.hi?10:c.far?4:6,sub:c.close?2:1,c:c.paint,m:c.PAINT});
 }rearLamp(c,.54,.45,.035);});// Narrow 1934 upright tapered radiator, real freestanding chrome spokes
 // fixed onto a recessed dark backing. Parameterize the radiator on the
 // actual swept face instead of extrapolating the low generic prow.
 const rf=(x,t,l=0)=>{const xx=x*(.115+.215*t),y=.39+.55*t,p=c.prow(xx,Math.min(y,.70),0),d=Math.min(p[2]-c.G.z0-.018,-.026+.025*t+.012*x*x);return [xx,y,dz(d-l)];};
 // A solid painted radiator housing bridges the entire forward-facing grille
 // to the underlying curved hood: its bottom and all lower chrome ribs remain
 // visible even though the sculpted fenders stand behind and around it.
 grid(g,range(c.close?10:c.hi?6:3,t=>[-1,1].map(sign=>{const p=rf(sign,t,-.014);return p;})),c.paint,c.PAINT);
 for(const sign of [-1,1])grid(g,range(c.close?12:c.hi?6:3,t=>{const p=rf(sign,t,-.006),q=[p[0]+sign*.065,p[1],p[2]+.13];return [p,q];}),c.paint,c.PAINT);
 grid(g,range(c.hi?16:8,t=>range(c.hi?12:6,u=>rf(2*u-1,t,.002))),dark,grille);
 for(const sign of[-1,1]){let path=range(c.close?12:c.hi?6:3,t=>rf(sign,t,.016));g.tube(path,.020,.020,{sides:c.close?8:c.hi?6:4,c:steel,m:CHROME,up:[0,0,1]});}
 for(const t of [0,1])g.tube(range(c.close?10:c.hi?6:3,u=>rf(2*u-1,t,.014)),.018,.018,{sides:c.close?8:c.hi?6:4,c:steel,m:CHROME,up:[0,0,1]});
 for(let j=0;j<(c.hi?11:7);j++){const x=-.86+1.72*j/((c.hi?11:7)-1);g.tube(range(c.close?12:c.hi?6:3,t=>rf(x,t,.010)),.009,.009,{sides:c.close?5:4,c:steel,m:CHROME,up:[0,0,1]});}bumper(c,c.prow,.29,.66,.026);bumper(c,c.stern,.32,.65,.027);door(c,1.64,2.88,.45,1.02);sill(c,.25);
 // open cab, seat and fixed screen; no folding roof or doors.
 g.loft([[2.04,.42,.71,.81],[2.19,.49,.71,.86],[2.42,.48,.71,.855],[2.48,.43,.72,.84]].map(([d,w,bot,top])=>({z:dz(d),x:0,w,bot,top,e:3.3})),{seg:c.hero?24:c.close?10:c.hi?8:c.far?4:6,sub:c.close?2:1,c:ivory,m:satin});
 g.loft([[2.44,.45,.78,1.04],[2.53,.48,.80,1.08],[2.63,.44,.80,1.04]].map(([d,w,bot,top])=>({z:dz(d),x:0,w,bot,top,e:3.3})),{seg:c.hero?24:c.close?10:c.hi?8:c.far?4:6,sub:c.close?2:1,c:ivory,m:satin});
 box(0,1.03,1.78,1.0,.11,.18,c.paint,c.PAINT);
 if(c.hi){for(let i=0;i<5;i++)box((i-2)*.15,.97,2.46,.012,.22,.015,lin('#c6a477'),seal);const p=g.n,x=-.30,y=1.18,d=1.95;g.tube(range(26,t=>[x+.11*Math.cos(t*Math.PI*2),y+.11*Math.sin(t*Math.PI*2),dz(d+.035*Math.sin(t*Math.PI*2))]),.012,.012,{sides:6,c:ivory,m:satin,up:[0,0,1]});for(let i=p*17;i<g.n*17;i+=17){g.v[i+13]=x;g.v[i+14]=y;g.v[i+15]=dz(d);g.v[i+16]=3;}}},
 'hundred-j2816'(c){c.twin(()=>{lamp(c,.77,.72,.086);rearLamp(c,.76,.61,.039);c.line(c.side,[[.17,.85],[1.18,.862],[2.53,.855],[3.54,.87],[4.78,.86]],.014,steel,CHROME,.019,true);const [[f,rf],[r,rr]]=c.axles,a=f+rf+.055,b=r-rr-.052;
 const pts=[[a,.37],[a+.19,.47],[a+.50,.56],[a+1.12,.58],[b-.36,.56],[b-.12,.47],[b,.37]];
 c.line(c.side,pts,.012,steel,CHROME,.012,true);});grilleBars(c,.77,.47,.62,c.hi?5:3);bumper(c,c.prow,.33,.88,.04);bumper(c,c.stern,.33,.86,.04);c.twin(()=>{for(const x of[.25,.64]){c.line(c.prow,[[x,.28],[x,.52]],.026,steel,CHROME,.042,true);c.line(c.stern,[[x,.28],[x,.48]],.023,steel,CHROME,.041,true);}});door(c,1.83,3.20,.28,.88);sill(c,.245);skirt(c,c.axles[1][0]);},
 'hundred-j2820'(c){c.twin(()=>{const p=c.prow(.74,.66,0);shop(c).lamp([p[0],p[1],p[2]-c.G.z0+.021],[.16,.02,-.987],.077,{ring:dark,ringM:satin,c:lin('#25262a'),shell:c.paint,bucket:.077,out:.004});plate(c,c.stern,.68,.77,.48,.63,red,LIGHT);c.line(c.side,[[.15,.81],[1.0,.83],[2.3,.84],[3.20,.86],[4.50,.85]],.011,steel,CHROME,.017,true);});grilleBars(c,.79,.39,.60,c.hi?6:4);c.twin(()=>c.line(c.prow,[[0,.37],[.56,.37],[.79,.41],[.80,.58],[.56,.61],[0,.61]],.023,steel,CHROME,.016,true));if(c.hi)c.twin(()=>{for(let i=0;i<8;i++){let x=.08+.088*i;c.line(c.prow,[[x,.40],[x,.59]],.010,steel,CHROME,.04,true);}});bumper(c,c.prow,.32,.81,.036);bumper(c,c.stern,.34,.84,.036);door(c,1.68,3.14,.28,.86);sill(c,.25);},
 'hundred-g7407'(c){const {box,rod}=shop(c),{g,G,dz}=c;c.twin(()=>{plate(c,c.prow,.14,.39,.34,.48,dark,grille);plate(c,c.prow,.58,.87,.47,.59,dark,grille);plate(c,c.stern,.50,.89,.67,.75,red,LIGHT);});// The real toy's low white apron follows the nose curve, unlike a flat
 // rectangular projecting plank. Red pinstripe sits on the body curvature.
 c.twin(()=>{plate(c,c.prow,.00,.82,.177,.235,bright,satin,.015);c.line(c.prow,[[0,.238],[.48,.239],[.82,.25]],.012,lin('#d43132'),satin,.026,true);plate(c,c.stern,.02,.84,.28,.34,bright,satin,.014);});
 const y=c.bonnet(4.57,0)[1];c.twin(()=>box(.66,y+.105,4.60,.07,.21,.18,dark,satin));g.loft([[4.42,.78,y+.205,y+.25],[4.48,.91,y+.19,y+.28],[4.65,.91,y+.19,y+.275],[4.75,.78,y+.21,y+.25]].map(([d,w,bot,top])=>({z:dz(d),x:0,w,bot,top,e:3.3})),{seg:c.hi?20:10,sub:2,c:c.paint,m:c.PAINT});
 // Race-only cockpit: cage, driver seat, steering column, red woven left window net.
 // Genuine single left-hand racing bucket and steering wheel, visible in
 // the exact physical G7407 front image. No invented passenger seat.
 const fabric=lin('#242529'),seatMat=C(.59,.04,.16),x=-.31;
 if(c.close){
  for(const rows of [[[2.40,.155,.59,.71],[2.59,.22,.58,.76],[2.78,.20,.58,.74]],[[2.75,.17,.69,1.09],[2.82,.22,.67,1.18],[2.90,.19,.69,1.15],[2.97,.13,.72,1.09]]]){
   g.loft(rows.map(([d,w,bot,top])=>({z:dz(d),x,w,bot,top,e:3.0})),{seg:c.hero?20:14,sub:2,c:fabric,m:seatMat});
  }
  const p=g.n,y=.94,d=2.13;
  g.tube(range(c.hero?36:26,t=>[x+.115*Math.cos(t*Math.PI*2),y+.115*Math.sin(t*Math.PI*2),dz(d+.038*Math.sin(t*Math.PI*2))]),.011,.011,{sides:6,c:dark,m:satin,up:[0,0,1]});
  for(const a of [0,Math.PI,Math.PI*1.5])rod([[x,y,d],[x+.103*Math.cos(a),y+.103*Math.sin(a),d+.034*Math.sin(a)]],.009,steel,METAL,6);
  box(x,y,d,.065,.058,.035,dark,satin);
  for(let j=p*17;j<g.n*17;j+=17){g.v[j+13]=x;g.v[j+14]=y;g.v[j+15]=dz(d);g.v[j+16]=3;}
 }else box(x,.76,2.84,.37,.38,.17,fabric,seatMat);
 box(0,.77,1.91,1.12,.16,.26,dark,satin);
 c.twin(()=>{rod([[.48,.56,2.06],[.48,1.15,2.23],[.47,1.25,2.78],[.44,.69,3.31]],.025,steel,METAL,7);rod([[.48,.62,2.35],[.46,1.18,2.87],[.45,.65,3.23]],.023,steel,METAL,6);});
 for(let i=0;i<(c.hi?8:4);i++){let d=2.26+i*.075;rod([[-.67,.87,d],[-.58,1.12,d+.04]],.014,lin('#c52124'),satin,5);}for(let i=0;i<(c.hi?5:3);i++){let yy=.88+i*.055;rod([[-.67+(yy-.88)*.34,yy,2.26],[-.67+(yy-.88)*.34,yy,2.80]],.014,lin('#d52628'),satin,5);}
 // The lettering is fixed to rotating wheel geometry, including correct axle/sided flag.
 if(c.hi)for(const sign of [-1,1])for(const [xx,r,z,w,f] of [[G.trackF/2,G.rF,G.zf,G.wF,2],[G.trackR/2,G.rR,G.zr,G.wR,1]]){const x=sign*xx,p=g.n,at=(a,y,l)=>[x+sign*(w/2+.005+l),r+(r-.050+y)*Math.cos(a),z-sign*(r-.050+y)*Math.sin(a)],bottom=(a,y,l)=>[x+sign*(w/2+.005+l),r+(r-.050-y)*Math.cos(Math.PI-a),z-sign*(r-.050-y)*Math.sin(Math.PI-a)];letters(g,at,'GOODYEAR',0,0,1.71,.037,bright,seal,{pen:.13,flip:sign>0});letters(g,bottom,'EAGLE',0,0,1.15,.035,bright,seal,{pen:.13,flip:sign>0});for(let j=p*17;j<g.n*17;j+=17){g.v[j+13]=x;g.v[j+14]=r;g.v[j+15]=z;g.v[j+16]=f+.1;}}
 if(c.hi)c.twin(()=>letters(g,(x,v,l)=>[x,v,dz(4.59)+l],'GOODYEAR',0,y+.25,.66,.046,gold,satin));
 }
 };
}
export function openers(kit,{lid,tools}){
 const {C,CHROME,METAL,steel,black,grey,grille,pair}=kit;
 const mk=(c,parts,a,b,w,rear)=>{
  const {bonnet,paint,PAINT,g}=c,{box,drum,rod}=tools(c),hinge=[7,0,bonnet(rear?a:b,0)[1],rear?a:b];
  lid(c,parts,{outline:[[0,a],[w*.66,a],[w,a+.19],[w*.89,b-.13],[w*.57,b],[0,b]],hinge,floor:rear?.24:.28,narrow:w*.74,from:a+.05,lining:[paint.map(v=>v*.47),PAINT]});
  const z=(a+b)*.5,y=Math.min(.47,bonnet(z,0)[1]-.29),iron=C(.4,.22,.18);
  box(0,y,z,rear?.46:.46,.23,rear?.45:.68,grey,iron);
  pair(g,()=>{box(.25,y+.095,z,.19,.115,rear?.43:.63,steel,CHROME);for(let i=0;i<(rear?3:4);i++)rod([[.21,y+.09,z-.21+i*.14],[.35,y+.03,z-.20+i*.14],[.40,.31,z-.14+i*.14]],.023,grey,METAL,7);});
  if(rear){box(0,y+.23,z-.05,.49,.18,.18,steel,CHROME);drum([0,y+.13,z+.20],'z',[[.002,0],[.10,0],[.11,.04],[.001,.04]],steel,CHROME,20);}
  else {drum([0,y+.20,z],'y',[[.001,0],[.16,0],[.17,.045],[.001,.045]],steel,CHROME,24);box(0,.47,a+.17,.67,.23,.07,black,grille);}
  pair(g,()=>{box(w*.77,.46,z,.095,.22,b-a-.13,paint,PAINT);for(let i=0;i<4;i++)box(.255,y+.16,z-.20+i*.11,.13,.01,.016,steel,METAL);});
 };
 return {'hundred-h2984':(c,p)=>mk(c,p,3.40,4.05,.47,true),'hundred-j2820':(c,p)=>mk(c,p,.16,1.52,.65,false)};
}
export const pack={shapes,wheels,features,openers};
