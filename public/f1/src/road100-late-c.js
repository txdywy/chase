// 2008 physical 40th Anniversary collector models, six independently authored body/cabin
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
 // T1 single cab pickup with the characteristic upright short split windshield, low
 // flat bed cover and individually modelled static boards; not a VW drag bus.
 'hundred-m1677':model(4.30,.72,[[0,.78,.79,.73],[.025,.86,.87,.81],[.065,.94,.93,.865],[.13,.965,.948,.889],[.22,.967,.951,.891],[.30,.963,.951,.886],[.39,.947,.945,.891],[.50,.936,.94,.89],[.62,.936,.94,.889],[.76,.936,.94,.889],[.90,.937,.94,.885],[1,.918,.928,.849]],
 [[.025,.96],[.06,1.34],[.105,1.60],[.16,1.68],[.26,1.68],[.33,1.62],[.37,1.01]],
 [.026,.105,.31,.37,.736,.67,.24],
 {sill:.18,cabin:{paint:'#16171a',cap:'#16171a',round:.045,crown:.032,flat:true,margin:[.95,.86],quarter:1.47,header:.045},trimming:['#1d2022','#202122',true],shoulder:[.069,.055],well:.65,arches:[[.34,0,0,1],[.17,-.12,0,1]],sweep:[.105,.065],bonnet(d,x,{yc,yh,f}){return m(yc,yh,f*f);},sideWidth(d,y,{w,t}){return w-.016*t*t+.012*bump(y-.53,.21);}}),
 // 1969 Chevelle fastback from near orthogonal loose photo (WB/L .58, H/L .33).
 'hundred-m1678':model(4.92,.85,[[0,.64,.68,.76],[.04,.73,.78,.89],[.12,.83,.855,.955],[.20,.885,.91,.974],[.29,.905,.909,.946],[.37,.907,.909,.927],[.46,.907,.914,.923],[.55,.905,.915,.933],[.64,.91,.939,.970],[.74,.927,.96,.987],[.86,.913,.939,.968],[.95,.851,.881,.928],[1,.803,.841,.87]],
 [[.34,.95],[.40,1.21],[.45,1.45],[.51,1.58],[.58,1.6],[.65,1.54],[.74,1.36],[.82,1.14],[.89,.94]],
 [.33,.47,.61,.89,.775,.54,.54],
 {sill:.205,cabin:{round:.086,pillarless:true,margin:[.81,.65],quarter:3.28,taper:.37,header:.106,low:.10},trimming:['#ede1c7','#d1b690',true],shoulder:[.100,.081],bonnet(d,x,{yc,yh,f}){return m(yc,yh,f*f)+.025*bump(d-1.00,.58)*bump(x,.26);},sideWidth(d,y,{w,t}){return w-.041*t*t+.025*bump(d-3.67,.58)*bump(y-.72,.17)-.024*bump(d-2.24,.65)*bump(y-.64,.17);}}),
 // 1970 Nova: smaller, squarer, narrow flat front trim and conventional coupe roof.
 'hundred-m1679':model(4.83,.78,[[0,.73,.735,.81],[.04,.79,.80,.90],[.12,.835,.85,.930],[.21,.85,.87,.946],[.31,.865,.875,.924],[.40,.871,.875,.911],[.49,.87,.878,.909],[.58,.866,.88,.920],[.67,.877,.905,.940],[.77,.879,.92,.949],[.87,.873,.907,.936],[.95,.845,.872,.904],[1,.816,.848,.868]],
 [[.33,.91],[.40,1.16],[.46,1.39],[.50,1.47],[.56,1.48],[.62,1.45],[.68,1.35],[.75,1.14],[.81,.91]],
 [.32,.46,.64,.82,.745,.56,.54],
 {sill:.19,cabin:{round:.05,pillarless:false,margin:[.82,.70],quarter:3.52,header:.105,low:.07,flat:true},trimming:['#242426','#333235',true],shoulder:[.084,.053],sweep:[.078,.057],sideWidth(d,y,{w,t}){return w-.032*t*t-.016*bump(d-2.34,.55)*bump(y-.58,.17)+.012*bump(y-.74,.07);}}),
 // 1953 ice-blue Cadillac, open white two-bench cabin, rear semi-skirt and
 // permanently installed spare continental kit. Hood movement is evidenced.
 'hundred-m1680':model(5.60,1.03,[[0,.72,.78,.86],[.04,.81,.87,.94],[.13,.89,.96,.983],[.23,.93,.968,1.00],[.32,.956,.968,.984],[.42,.954,.958,.960],[.51,.952,.958,.955],[.59,.957,.966,.968],[.69,.976,1.012,.984],[.79,1.006,1.06,.992],[.89,1.01,1.13,.978],[.95,.966,1.12,.937],[1,.89,1.04,.892]],
 [[.345,.97],[.40,1.43],[.44,1.40],[.70,1.02]],
 [.34,.40,.57,.68,.73,.55,.51],
 {sill:.18,well:.69,arches:[[.351,0,0,1],[.118,-.16,0,1]],cabin:{open:{foot:[1.95,.65],top:[2.20,.59,1.43],bow:.055,plain:true},chrome:true},lid:{open:.47,start:2.02,end:3.81,half:d=>.64,c:'#2c2b2b',m:[.8,0,0]},trimming:['#f5efdc','#dbd1c3',true],shoulder:[.135,.09],sweep:[.13,.10],bonnet(d,x,{yc,yh,f}){return m(yc,yh,f*f)+.026*bump(d-1.10,.64)*bump(x,.24);},sideWidth(d,y,{w,t}){return w-.027*t*t+.018*bump(d-4.4,.74)*bump(y-.64,.23);}}),
 // Superbird: long extended nose taper plan, long roof flying buttress and huge
 // actual purple high wing (no artificial front hood/body movement).
 'hundred-m1681':model(5.52,1.28,[[0,.39,.43,.56],[.045,.49,.56,.73],[.10,.58,.67,.87],[.16,.66,.77,.950],[.24,.75,.81,.982],[.31,.79,.83,.961],[.39,.82,.85,.936],[.47,.83,.85,.936],[.55,.83,.855,.950],[.65,.84,.885,.974],[.75,.855,.915,.988],[.85,.856,.919,.972],[.95,.83,.89,.93],[1,.795,.85,.882]],
 [[.34,.87],[.40,1.08],[.46,1.25],[.51,1.33],[.58,1.34],[.64,1.28],[.71,1.13],[.79,.98],[.87,.87]],
 [.33,.47,.61,.88,.745,.546,.55],
 {sill:.17,crown:-.40,cabin:{round:.07,pillarless:true,margin:[.81,.67],quarter:3.78,header:.095,low:.07},trimming:['#35343b','#55545c',true],shoulder:[.114,.089],sweep:[.29,.075],bonnet(d,x,{yc,yh,f}){return m(yc,yh,f*f)+.025*bump(x,.21)*bump(d-1.3,.67);},sideWidth(d,y,{w,t}){return w-.047*t*t+.016*bump(d-4.19,.62)*bump(y-.72,.20);}}),
 // T/A 340 is the 70mm Pony Wars casting, not the unrelated 78mm R/T tooling.
 'hundred-m1683':model(4.82,.92,[[0,.66,.68,.82],[.04,.74,.77,.91],[.12,.80,.83,.966],[.20,.84,.865,.974],[.29,.85,.875,.956],[.37,.87,.883,.927],[.47,.87,.879,.92],[.56,.865,.89,.94],[.65,.88,.921,.971],[.76,.89,.93,.986],[.87,.89,.935,.964],[.95,.855,.891,.913],[1,.83,.866,.869]],
 [[.34,.90],[.40,1.13],[.46,1.34],[.51,1.44],[.58,1.45],[.64,1.39],[.70,1.27],[.78,1.08],[.86,.91]],
 [.33,.47,.64,.87,.75,.548,.55],
 {sill:.175,cabin:{round:.06,pillarless:true,margin:[.80,.68],quarter:3.45,header:.090,low:.06},trimming:['#242424','#37383a',true],shoulder:[.087,.067],sweep:[.14,.075],bonnet(d,x,{yc,yh,f}){return m(yc,yh,f*f)+.012*bump(d-.95,.50)*bump(x,.29);},sideWidth(d,y,{w,t}){return w-.038*t*t-.019*bump(d-2.18,.60)*bump(y-.60,.20)+.020*bump(d-3.77,.57)*bump(y-.72,.18);}})
};
const mag={count:5,width:.028,lip:.022,twist:.014,dish:.021,polished:true,hub:true,cap:'#d7d7d4',taper:[1.18,.88,.88,1.24],caliper:'#4b4b4b'};
const turbine={...mag,count:12,width:.012,lip:.023,twist:.03,dish:.012,cap:'#e0dfdc'};
const wall={...mag,count:8,holes:[.091,.009],dish:.012,wall:[.005,.075],bright:true};
export const wheels={'hundred-m1677':mag,'hundred-m1678':mag,'hundred-m1679':mag,'hundred-m1680':wall,'hundred-m1681':turbine,'hundred-m1683':{...mag,count:8,width:.019,twist:.015}};
export function features(kit){
 const {C,CHROME,METAL,LENS,LIGHT,steel,red,black,grey,grille,grid,range,lin,GLASS}=kit,{shop,letters}=clubTools(kit);
 const satin=C(.45,.04,.38),seal=C(.57),dark=[.013,.014,.016],bright=lin('#f2eee1'),ivory=lin('#ede4d6'),amber=[.82,.28,.03];
 const plate=(ctx,face,a,b,y0,y1,col,mat,lift=.010)=>ctx.blob(face,[[a,y0,y1],[b,y0,y1]],col,mat,lift,{n:ctx.hero?16:ctx.hi?9:5,across:ctx.hero?4:2,r0:.012,r1:.014});
 const lamp=(c,x,y,r)=>{const end=c.B(0);x=Math.min(x,end.w-r*.90);y=Math.min(y,end.yh-r*.38);const p=c.prow(x,y,0);shop(c).lamp([p[0],p[1],p[2]-c.G.z0+.012],[.18,.025,-.983],r,{ring:steel,c:bright,shell:c.paint,bucket:.08,out:.011});};
 const rearLamp=(c,x,y,r)=>{const end=c.B(c.G.L);x=Math.min(x,end.w-r*.90);y=Math.min(y,end.yh-r*.38);const p=c.stern(x,y,0);shop(c).lamp([p[0],p[1],p[2]-c.G.z0-.018],[.13,.018,.991],r,{ring:steel,c:red,m:LIGHT,shell:c.paint,bucket:.065,out:.008});};
 function bumper(c,face,y,w,r=.025){c.twin(()=>c.line(face,[[0,y],[w*.50,y+.004],[w*.85,y+.018],[w,y+.042]],r,steel,CHROME,.025,true));}
 function grilleBars(c,w,y0,y1,n){c.twin(()=>{plate(c,c.prow,.012,w,y0,y1,dark,grille);for(let i=0;i<n;i++){const y=m(y0,y1,(i+.5)/n);c.line(c.prow,[[.03,y],[w-.025,y]],.009,steel,CHROME,.029,true);}});}
 function door(c,a,b,y0,y1){c.twin(()=>{c.line(c.side,[[a,y1],[a+.045,y0],[b-.04,y0],[b,y1]],.004,dark,satin,.006,true);if(c.hi)c.line(c.side,[[b-.22,y1-.055],[b-.10,y1-.055]],.012,steel,CHROME,.014,true);});}
 function sill(c,y){const [[f,rf],[r,rr]]=c.axles,cl=(c.S.clearance??.030)+.034;
 const reach=t=>Math.sqrt(Math.max(0,(t+cl)**2-Math.max(0,y-t-.016)**2)),a=f+reach(rf),b=r-reach(rr);
 if(b>a)c.twin(()=>c.line(c.side,[[a,y],[b,y]],.012,steel,CHROME,.009,true));}
 function script(c,text,d,y,w){if(c.hi)c.twin(()=>letters(c.g,(x,v,l)=>c.side(d+x,v,l),text,0,y,w,.041,steel,METAL));}
 const scoopDark=lin('#171719');
 return {
 'hundred-m1677'(c){const {g,G,dz}=c,{box,rod}=shop(c),col=lin('#ab1c2c');c.twin(()=>{lamp(c,.66,.70,.086,.033);plate(c,c.prow,.55,.71,.52,.57,amber,LENS);rearLamp(c,.72,.49,.041);c.line(c.side,[[.38,.89],[1.41,.89],[2.0,.91],[4.10,.91]],.012,steel,CHROME,.014,true);});
 bumper(c,c.prow,.39,.80,.026);bumper(c,c.stern,.35,.84,.026);door(c,.35,1.52,.32,.92);sill(c,.25);
 // Split front windshield center mullion; embossed badge plus two cab face seams.
 c.twin(()=>c.line(c.prow,[[.03,.77],[.31,.82],[.64,.90]],.011,steel,CHROME,.023,true));
 if(c.screen){const div=range(c.hi?12:6,t=>{const p=c.screen(0,t,0);p[1]+=.006;p[2]-=.004;return p;});g.tube(div,.012,.012,{sides:6,c:steel,m:CHROME,up:[0,0,1]});}
 g.lathe([0,.78,dz(.012)],[[.065,0],[.063,-.014],[.003,-.016]],{axis:'z',segs:c.hi?20:10,c:steel,m:CHROME});
 if(c.hi){rod([[-.041,.815,.005],[0,.767,.005],[.041,.815,.005]],.007,dark,seal,6);rod([[-.042,.768,.003],[-.018,.734,.003],[0,.759,.003],[.018,.734,.003],[.042,.768,.003]],.006,dark,seal,6);}
 // Closed black cover matches exact physical toy; top plate and raised perimeter,
 // no perforated bed or engine cavity. Static surfboards taper and curve at tails.
 box(0,.967,2.89,1.60,.064,2.37,dark,satin);c.twin(()=>box(.77,.997,2.87,.055,.055,2.40,dark,satin));
 c.twin(()=>{const x=.36;g.loft([[1.83,.015,1.027,1.063],[1.95,.13,1.026,1.081],[2.20,.22,1.029,1.084],[2.83,.27,1.027,1.077],[3.41,.242,1.026,1.083],[3.78,.14,1.037,1.088],[3.90,.035,1.060,1.106]].map(([d,w,bot,top])=>({z:dz(d),x,w,bot,top,e:2.8})),{seg:c.hi?20:10,sub:2,c:col,m:satin});box(x,1.14,3.66,.038,.15,.25,col,satin);});
 },
 'hundred-m1678'(c){c.twin(()=>{lamp(c,.70,.665,.075);lamp(c,.53,.66,.069);plate(c,c.prow,.76,.85,.43,.48,amber,LENS);plate(c,c.stern,.60,.88,.57,.70,red,LIGHT);c.line(c.side,[[.25,.865],[1.30,.876],[2.38,.875],[3.35,.892],[4.55,.886]],.006,steel,METAL,.010,true);});grilleBars(c,.55,.47,.72,c.hi?7:4);bumper(c,c.prow,.38,.85,.036);bumper(c,c.stern,.39,.87,.035);door(c,1.71,3.13,.32,.86);sill(c,.26);script(c,'SS 396',1.35,.59,.27);},
 'hundred-m1679'(c){c.twin(()=>{lamp(c,.76,.68,.087);plate(c,c.prow,.73,.83,.41,.47,amber,LENS);plate(c,c.stern,.58,.83,.59,.69,red,LIGHT);c.line(c.side,[[.20,.834],[4.60,.834]],.008,steel,CHROME,.014,true);});grilleBars(c,.67,.47,.72,c.hi?6:4);bumper(c,c.prow,.38,.86,.031);bumper(c,c.stern,.37,.84,.029);door(c,1.66,3.13,.31,.845);sill(c,.25);script(c,'NOVA',3.43,.72,.22);},
 'hundred-m1680'(c){const {box,rod}=shop(c),{g,G,dz}=c;c.twin(()=>{lamp(c,.84,.79,.089);plate(c,c.stern,.75,.83,.86,1.02,red,LIGHT);const [[f,rf],[r,rr]]=c.axles,a=f+rf+.065,b=r-rr-.06;c.line(c.side,[[a,.65],[a+.36,.65],[2.65,.65],[b-.34,.64],[b,.64]],.018,steel,CHROME,.014,true);
 // Half skirt trim only on solid body above rear-wheel opening.
 c.line(c.side,[[3.82,.37],[3.99,.46],[4.32,.47],[4.60,.42]],.010,c.paint,c.PAINT,.011,true);});
 grilleBars(c,.77,.50,.70,c.hi?9:5);bumper(c,c.prow,.35,.89,.042);bumper(c,c.prow,.41,.91,.035);bumper(c,c.stern,.39,.90,.041);door(c,2.00,3.36,.30,.88);sill(c,.25);
 // actual raised continental spare cover on the body-coloured rear, retained as static detail
 g.lathe([0,.83,dz(G.L-.045)],[[.205,-.145],[.23,-.04],[.25,.035],[.24,.085],[.02,.11]],{axis:'z',segs:c.hi?28:12,c:c.paint,m:c.PAINT});
 g.lathe([0,.83,dz(G.L+.071)],[[.202,.009],[.195,.015],[.02,.017]],{axis:'z',segs:c.hi?26:12,c:c.paint,m:c.PAINT});
 // Two separate full-width sculpted ivory bench cushions and rounded backs,
 // exactly as the loose M1680 picture; a fixed convertible, no fictitious roof.
 for(const rows of [
 [[2.20,.49,.64,.79],[2.38,.55,.64,.86],[2.54,.55,.64,.86],[2.61,.49,.65,.82]],
 [[2.56,.51,.77,1.04],[2.62,.55,.78,1.09],[2.71,.55,.80,1.08],[2.77,.48,.80,1.03]],
 [[2.91,.50,.64,.79],[3.08,.56,.64,.86],[3.25,.56,.64,.86],[3.32,.50,.65,.81]],
 [[3.29,.52,.76,1.04],[3.35,.56,.77,1.10],[3.43,.55,.79,1.09],[3.50,.48,.80,1.03]]
 ])g.loft(rows.map(([d,w,bot,top])=>({z:dz(d),x:0,w:w*2,bot,top,e:3.1})),{seg:c.hero?24:c.close?14:c.hi?9:5,sub:c.close?2:1,c:ivory,m:satin});
 box(0,.96,2.12,1.24,.12,.17,c.paint,c.PAINT);
 if(c.hi){for(let i=0;i<6;i++){box((i-2.5)*.16,.97,2.56,.011,.24,.023,lin('#d4cdbf'),seal);box((i-2.5)*.16,.98,3.29,.011,.25,.023,lin('#d4cdbf'),seal);}const p=g.n,x=-.36,y=1.125,d=2.25;g.tube(range(28,t=>[x+.126*Math.cos(t*Math.PI*2),y+.126*Math.sin(t*Math.PI*2),dz(d+.039*Math.sin(t*Math.PI*2))]),.012,.012,{sides:6,c:ivory,m:satin,up:[0,0,1]});for(let i=p*17;i<g.n*17;i+=17){g.v[i+13]=x;g.v[i+14]=y;g.v[i+15]=dz(d);g.v[i+16]=3;}}
 },
 'hundred-m1681'(c){const {g,G,dz}=c,{box,rod}=shop(c);c.twin(()=>{
 plate(c,c.prow,.16,.48,.31,.405,dark,grille);
 // Black rectangular recessed nose lamps, surface-aligned to the sloping nose.
 c.blob(c.bonnet,[[.20,.48,.62],[.31,.45,.65]],dark,grille,.012,{n:c.hi?11:5,across:2,r0:.006,r1:.006});
 plate(c,c.stern,.56,.89,.63,.72,red,LIGHT);plate(c,c.prow,.66,.75,.41,.46,amber,LENS);
 // Wing supports lean distinctly forwards; no thin unrealistic floating top slab.
 g.loft([[4.52,.87,.06,.87,1.70],[4.72,.87,.075,.88,1.72],[4.96,.88,.073,.87,1.57],[5.06,.87,.055,.87,1.02]].map(([d,x,w,bot,top])=>({z:dz(d),x,w,bot,top,e:3.1})),{seg:c.hi?16:8,sub:1,c:c.paint,m:c.PAINT});
 });
 box(0,1.702,4.64,1.80,.075,.26,c.paint,c.PAINT);bumper(c,c.stern,.39,.88,.035);door(c,1.97,3.55,.29,.84);sill(c,.25);script(c,'Plymouth',4.71,.64,.48);
 // grille behind the side window matches the open-race interior; fixed visual mesh net.
 if(c.hi){for(let i=0;i<5;i++)rod([[-.59,.90,2.70+i*.10],[-.53,1.16,2.73+i*.10]],.012,steel,METAL,6);for(let i=0;i<4;i++){let y=.91+i*.067;rod([[-.59+(y-.90)*.23,y,2.71],[-.59+(y-.90)*.23,y,3.10]],.011,steel,METAL,6);}}
 },
 'hundred-m1683'(c){const {g,G,dz}=c,{box}=shop(c);c.twin(()=>{lamp(c,.73,.65,.078);lamp(c,.53,.65,.070);plate(c,c.prow,.73,.83,.41,.46,amber,LENS);plate(c,c.stern,.57,.86,.62,.71,red,LIGHT);});grilleBars(c,.53,.46,.71,c.hi?6:4);bumper(c,c.prow,.38,.86,.035);bumper(c,c.stern,.39,.86,.035);door(c,1.65,3.14,.30,.85);sill(c,.25);
 // actual black hood scoop moves with hood. Stock black finish is vector decal,
 // scoop itself remains satin black on its physically distinct shell.
 const y=c.bonnet(1.02,0)[1];
 g.loft([[.67,.15,y+.005,y+.035],[.79,.26,y+.005,y+.12],[1.19,.25,y+.005,y+.10],[1.33,.17,y+.005,y+.025]].map(([d,w,bot,top])=>({z:dz(d),x:0,w,bot,top,e:3.1})),{seg:c.hi?18:9,sub:1,c:scoopDark,m:satin});
 box(0,y+.060,.79,.33,.052,.022,dark,grille);
 const rear=c.bonnet(4.52,0)[1];c.twin(()=>box(.56,rear+.065,4.49,.068,.12,.16,c.paint,c.PAINT));box(0,rear+.13,4.52,1.60,.047,.21,c.paint,c.PAINT);
 }
 };
}
export function openers(kit,{lid,tools}){
 const {C,CHROME,METAL,steel,black,grey,grille,pair}=kit;
 const mounts={'hundred-m1678':[.16,1.60,.64],'hundred-m1679':[.15,1.47,.63],'hundred-m1680':[.16,1.86,.69],'hundred-m1683':[.14,1.53,.66]};
 return Object.fromEntries(Object.entries(mounts).map(([key,[a,b,w]])=>[key,(c,p)=>{
 const {bonnet,paint,PAINT,g}=c,{box,drum,rod}=tools(c),hinge=[7,0,bonnet(b,0)[1],b];
 lid(c,p,{outline:[[0,a],[w*.82,a],[w,a+.17],[w*.96,b-.08],[w*.81,b],[0,b]],hinge,floor:.28,narrow:w*.83,from:a+.03,carry:([x,y,d])=>key==='hundred-m1683'&&Math.abs(x)<.27&&d>.61&&d<1.35&&y>bonnet(d,x)[1]-.024,lining:[paint.map(v=>v*.43),PAINT]});
 const z=(a+b)*.55,y=Math.min(.48,bonnet(z,0)[1]-.31),iron=C(.41,.15,.26),cad=key==='hundred-m1680';
 box(0,y,z,.47,.27,.66,grey,iron);pair(g,()=>{box(.26,y+.095,z,.19,.13,.66,steel,CHROME);for(let i=0;i<4;i++)rod([[.20,y+.105,z-.24+i*.16],[.40,y+.03,z-.23+i*.16],[.43,.32,z-.18+i*.16]],.026,grey,METAL,7);
 box(w*.78,.47,z,.095,.26,b-a-.14,paint,PAINT);for(let i=0;i<5;i++)box(.26,y+.166,z-.25+i*.12,.154,.012,.017,steel,METAL);});
 drum([0,y+.22,z],'y',[[.001,0],[cad?.19:.16,0],[cad?.20:.175,.044],[.001,.044]],steel,CHROME,22);
 box(0,.45,a+.18,.68,.23,.055,black,grille);
 }]));
}
export const pack={shapes,wheels,features,openers};
