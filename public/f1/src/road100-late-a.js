// 2006 Kalifornia Kustoms collector castings. Individually sculpted from
// physical reference proportions; no imported meshes. Front-first stations in metres.
import {clubTools} from './roadclub.js?v=5';
const u=x=>Math.min(1,Math.max(0,x)),s=x=>u(x)**2*(3-2*u(x)),m=(a,b,t)=>a+(b-a)*t,bump=(v,r)=>Math.exp(-((v/r)**2));
const fine=[[0,.03,.07,.11,.16,.22,.29,.36,.43,.50,.57,.64,.71,.78,.85,.92,1],[0,.08,.16,.28,.42,.56,.68,.80,.90,1]];
function sculpt(L,front,body,roof,c,opts={}){
 const [a,b,cc,d,base,top,seat]=c,sill=opts.sill??.18;
 const B=body.map(([f,y,h,w])=>[f*L,y,h,w]),y0=B[0][1],y1=B.at(-1)[1];
 return {length:L,front,fairing:.09,crisp:.008,clearance:.028,ownDoors:true,shoulder:[.085,.063],sill,flare:[.008,.57,.69],cuts:fine,pull:.07,
 body:B,roof:roof.map(([f,y])=>[f*L,y]),nose:[[sill,.10],[sill+(y0-sill)*.22,.039],[sill+(y0-sill)*.51,.003],[y0,.018]],tail:[[sill,.12],[sill+(y1-sill)*.24,.048],[sill+(y1-sill)*.53,.002],[y1,.023]],sweep:[.09,.07],
 cabin:{a:a*L,b:b*L,c:cc*L,d:d*L,base,roof:top,door:(b+(cc-b)*.72)*L,quarter:(cc+(d-cc)*.43)*L,crown:.024,round:.07,margin:[.94,.86],chrome:true,flat:false,...opts.cabin},seat:seat*L,
 sideWidth(d,y,{w,t,axles}){let arch=0;for(const [z,r] of axles)arch=Math.max(arch,.017*bump(Math.hypot(d-z,Math.max(0,y-r))-r-.035,.055));return w-.041*t*t+.016*bump(y-.59,.12)-.017*bump(d-L*.48,.65)*bump(y-.73,.19)+arch;},
 hem:(d,o)=>Math.max(o,sill),floor:d=>sill+.015*s((d-L*.83)/.45),
 ...opts,cabin:{a:a*L,b:b*L,c:cc*L,d:d*L,base,roof:top,door:(b+(cc-b)*.72)*L,quarter:(cc+(d-cc)*.43)*L,crown:.024,round:.07,margin:[.94,.86],chrome:true,...opts.cabin}};
}
export const shapes={
// H2988: steel olive Mach 1 roof falls almost to trunk, black inset bonnet and raised rear blade.
'hundred-h2988':sculpt(4.72,.89,[[0,.65,.665,.84],[.03,.71,.71,.91],[.10,.76,.78,.943],[.19,.794,.825,.96],[.27,.829,.83,.952],[.35,.85,.835,.929],[.44,.85,.84,.915],[.52,.845,.845,.92],[.62,.85,.87,.951],[.72,.855,.899,.962],[.84,.858,.90,.958],[.94,.845,.87,.932],[1,.818,.835,.895]],[[.34,.87],[.40,1.08],[.45,1.25],[.50,1.33],[.57,1.34],[.63,1.28],[.72,1.16],[.81,1.00],[.88,.885]],[.32,.48,.61,.89,.755,.57,.55],{sill:.19,trimming:['#252529','#4a4848',true],cabin:{round:.065,pillarless:true,margin:[.88,.72],quarter:3.20},bonnet(d,x,{yc,yh,f}){return yc+(yh-yc)*f*f+.023*bump(d-.95,.43)*bump(x,.30);},sideWidth(d,y,{w,t,axles}){return w-.045*t*t-.024*bump(d-2.35,.57)*bump(y-.70,.15)+.015*bump(y-.58,.07)+.018*bump(d-3.8,.70)*bump(y-.76,.15);}}),
// J2807: long El Camino truck bed, upright compact cab; actual open depressed bed with ridged floor.
'hundred-j2807':sculpt(5.26,1.01,[[0,.69,.71,.85],[.04,.76,.78,.91],[.11,.81,.83,.958],[.20,.85,.87,.984],[.29,.87,.875,.97],[.36,.88,.883,.956],[.44,.88,.89,.951],[.52,.88,.895,.956],[.60,.884,.90,.981],[.71,.89,.928,.997],[.82,.895,.924,.99],[.93,.878,.902,.962],[1,.842,.87,.928]],[[.345,.91],[.39,1.13],[.43,1.30],[.47,1.39],[.52,1.40],[.56,1.37],[.59,1.14],[.60,.92]],[.32,.45,.55,.62,.80,.65,.51],{sill:.20,trimming:['#f2f0e7','#d7d5cb',true],cabin:{flat:true,round:.045},
 // Keep the fixed dark arch liner below the closed inner tub. The generic
 // .53m liner edge reaches onto the lowered tray floor and appears as a
 // perforated black crescent, even when the tyre itself is fully occluded.
 well:d=>.53+.135*s((d-3.20)/.36)*s((4.72-d)/.38),
 bonnet(d,x,{yc,yh,f,w}){const bed=s((d-3.28)/.11)*s((5.12-d)/.13),rail=yc+(yh-yc)*f*f;
 // A recessed pressed tray, not a swollen exterior fender. The 255/50 R18 rear
 // tyre has .3561m radius and is centred at d=3.97; its inner edge is x=.6875.
 // The closed tub rises inboard of that edge to cover the tyre's full envelope.
 const floor=rail-.235*bed*s((w-.10-x)/.13)+.008*bed*Math.cos(x*42)*s((.57-x)/.06);
 const arch=.3561+Math.sqrt(Math.max(0,.4011**2-(d-3.97)**2))+.012;
 return Math.min(rail,floor+bed*Math.max(0,arch-floor)*s((x-.48)/.11));},sideWidth(d,y,{w,t}){return w-.042*t*t-.02*bump(d-2.25,.75)*bump(y-.65,.17)+.018*bump(y-.76,.05);}}),
// J2811: the heavier 1966 GTO, vertical stacked lights, coke-bottle crease and boxed rear window.
'hundred-j2811':sculpt(5.12,1.08,[[0,.715,.72,.85],[.03,.746,.756,.915],[.10,.785,.804,.959],[.21,.825,.855,.967],[.29,.839,.86,.946],[.36,.84,.853,.922],[.45,.84,.852,.914],[.55,.83,.846,.936],[.64,.85,.883,.976],[.75,.86,.91,.991],[.85,.87,.91,.97],[.95,.846,.885,.929],[1,.81,.847,.903]],[[.35,.87],[.40,1.09],[.46,1.27],[.51,1.37],[.56,1.38],[.62,1.34],[.68,1.22],[.73,1.07],[.79,.89]],[.33,.49,.65,.80,.77,.61,.55],{sill:.19,cabin:{pillarless:true,flat:true,round:.045,margin:[.87,.76],quarter:3.64},trimming:['#efeee0','#c8c2a9',true],sideWidth(d,y,{w,t}){return w-.045*t*t+.027*bump(y-.70,.08)-.022*bump(d-2.45,.65)*bump(y-.57,.12)+.022*bump(d-3.84,.70)*bump(y-.80,.15);}}),
// J2814: '67 Shelby has broad grille, longer sculpted hood, air scoops, upturned lip.
'hundred-j2814':sculpt(4.67,.79,[[0,.65,.67,.79],[.035,.704,.716,.88],[.12,.76,.795,.925],[.20,.81,.835,.947],[.28,.84,.85,.939],[.35,.85,.86,.922],[.44,.844,.852,.908],[.55,.849,.858,.918],[.65,.86,.88,.951],[.75,.868,.90,.964],[.85,.877,.905,.963],[.94,.886,.908,.931],[1,.852,.875,.895]],[[.33,.88],[.39,1.08],[.44,1.23],[.50,1.34],[.56,1.35],[.63,1.285],[.71,1.14],[.78,1.02],[.84,.91]],[.31,.47,.61,.85,.75,.575,.54],{sill:.19,cabin:{round:.06,flat:false,margin:[.87,.63],quarter:3.13},trimming:['#171819','#373839',true],bonnet(d,x,{yc,yh,f}){return yc+(yh-yc)*f*f+.027*bump(d-.91,.60)*bump(x,.28);},sideWidth(d,y,{w,t}){return w-.048*t*t-.016*bump(d-2.21,.53)*bump(y-.68,.14)+.019*bump(d-3.55,.58)*bump(y-.80,.19);}}),
// J2818: Corvette C2, low pointed front and pronounced wheel humps, narrow waist, fastback separate glass.
'hundred-j2818':sculpt(4.42,.86,[[0,.50,.54,.65],[.035,.563,.60,.77],[.10,.613,.75,.867],[.19,.66,.81,.944],[.27,.685,.81,.936],[.35,.70,.753,.888],[.43,.718,.742,.84],[.52,.73,.747,.857],[.61,.735,.80,.904],[.71,.75,.855,.956],[.81,.75,.855,.946],[.91,.726,.80,.886],[1,.68,.747,.818]],[[.34,.78],[.39,1.00],[.43,1.17],[.48,1.22],[.56,1.24],[.62,1.22],[.67,1.13],[.73,.98],[.80,.85]],[.33,.46,.62,.81,.67,.54,.55],{sill:.14,shoulder:[.132,.105],sweep:[.20,.15],trimming:['#bfc1be','#969995',true],cabin:{round:.090,chrome:true,margin:[.86,.68],oval:.14,quarter:2.96},sideWidth(d,y,{w,t}){return w-.056*t*t-.055*bump(d-2.06,.45)*bump(y-.58,.16)+.025*bump(d-.86,.41)*bump(y-.71,.14)+.027*bump(d-3.35,.48)*bump(y-.76,.15);},bonnet(d,x,{yc,yh,f}){return yc+(yh-yc)*f*f+.065*bump(d-.87,.55)*bump(x,.28);}}),
// J2819: 1970 Trans Am, pronounced beak, paired grilles and round lamps, broad hood shaker and low roof.
'hundred-j2819':sculpt(4.83,.92,[[0,.61,.64,.76],[.035,.666,.692,.855],[.12,.73,.77,.933],[.21,.78,.826,.956],[.28,.811,.83,.946],[.35,.83,.838,.923],[.45,.836,.838,.906],[.55,.836,.849,.923],[.65,.845,.873,.953],[.75,.85,.899,.967],[.86,.855,.887,.951],[.95,.825,.851,.908],[1,.802,.818,.868]],[[.33,.87],[.39,1.06],[.45,1.25],[.50,1.32],[.57,1.335],[.63,1.29],[.71,1.16],[.79,1.01],[.85,.89]],[.32,.48,.62,.85,.752,.575,.55],{sill:.18,cabin:{round:.079,pillarless:true,margin:[.88,.73],quarter:3.43},sweep:[.16,.08],trimming:['#f0eee7','#d1cfc5',true],bonnet(d,x,{yc,yh,f}){return yc+(yh-yc)*f*f+.024*bump(d-1.04,.44)*bump(x,.30);},sideWidth(d,y,{w,t}){return w-.04*t*t+.023*bump(d-3.78,.62)*bump(y-.72,.15)-.021*bump(d-2.29,.50)*bump(y-.70,.16);}})
};
const chrome5={count:5,width:.025,lip:.024,twist:0,dish:.025,polished:true,hub:true,cap:'#d5d8da',taper:[1.25,.91,.88,1.25],caliper:'#353637'};
export const wheels=Object.fromEntries(Object.keys(shapes).map(k=>[k,k==='hundred-j2814'?{...chrome5,count:12,width:.011,twist:.023,dish:.025,taper:[.85,.80,1,1.3]}:{...chrome5}]));
export function features(kit,{physicalBlueC2=false,physicalC2Badge=true}={}){
 const {C,CHROME,METAL,LENS,LIGHT,steel,red,black,grey,grille,grid,range}=kit,{shop,letters}=clubTools(kit);
 const satin=C(.45,.01,.28),dark=[.012,.014,.018],bright=[.85,.87,.88],amber=[.82,.28,.03],silver=steel;
 const plate=(ctx,face,a,b,y0,y1,col,mat,lift=.005)=>ctx.blob(face,[[a,y0,y1],[b,y0,y1]],col,mat,lift,{n:ctx.hero?16:ctx.hi?10:5,across:ctx.hero?4:2,r0:.015,r1:.015});
 const lamp=(ctx,x,y,r)=>shop(ctx).lamp([x,y,.022],[0,0,-1],r,{ring:silver,c:bright});
 function bumper(ctx,face,y,h,w){const d=face===ctx.prow?0:ctx.G.L;const sign=d===0?-1:1;ctx.twin(()=>{const {bar}=shop(ctx),pts=range(ctx.far?4:10,t=>{const x=t*w*.97,p=face(x,y,0);return [p[0],p[2]-ctx.G.z0];});if(sign<0)pts.reverse();bar(pts,[[y-h*.40,-.005],[y-h*.30,.016],[y,.024],[y+h*.30,.018],[y+h*.40,-.003]],silver,CHROME);});}
 function seam(ctx,from,to,y){ctx.twin(()=>{ctx.line(ctx.side,[[from,y+.40],[from+.04,y],[to-.05,y],[to,y+.41]],.0035,dark,satin,.004,true);if(ctx.hi){ctx.line(ctx.side,[[to-.21,y+.405],[to-.10,y+.405]],.013,silver,CHROME,.017,true);}});}
 function sill(ctx,from,to,y){
  // The physical rocker mouldings on this set sit on the sheet between
  // the wheel openings, never across an empty arch or a rotating wheel.
  // Retain arch clearance plus ribbon width at every detail level.
  const [[zf,rf],[zr,rr]]=ctx.axles,clear=(ctx.S.clearance??.032)+.024;
  const reach=r=>Math.sqrt(Math.max(0,(r+clear)**2-Math.max(0,y-r-.014)**2));
  from=Math.max(from,zf+reach(rf));to=Math.min(to,zr-reach(rr));
  if(to>from)ctx.twin(()=>ctx.line(ctx.side,[[from,y],[to,y]],.012,silver,CHROME,.008,true));
 }
 function tail(ctx,w,y,segments){for(let i=0;i<segments;i++){let a=w*.48+i*w*.42/segments;plate(ctx,ctx.stern,a,a+w*.35/segments,y,y+.085,red,LIGHT,.018);}}
 function grate(ctx,x0,x1,y0,y1){plate(ctx,ctx.prow,x0,x1,y0,y1,dark,grille,.004);if(ctx.hi)for(let j=1;j<5;j++)ctx.line(ctx.prow,[[x0+.014,m(y0,y1,j/5)],[x1-.015,m(y0,y1,j/5)]],.003,grey,satin,.009);}
 function scoop(ctx,d,w,h,l,col=dark){const {g,bonnet,dz}=ctx,ys=bonnet(d,0)[1],paint=col===ctx.paint?ctx.PAINT:satin;g.loft([[-.50,.87,0,.15],[-.38,1,.02,.75],[.28,1,.02,.80],[.50,.79,0,.08]].map(([u,v,b,t])=>({z:dz(d+u*l),x:0,w:w*v,bot:ys+h*b-.013,top:ys+h*t,e:4})),{seg:ctx.hero?18:ctx.hi?10:6,sub:ctx.hi?2:1,c:col,m:paint});if(ctx.hi){const {box}=shop(ctx);box(0,ys+h*.38,d-l*.36,w*.68,h*.27,.025,dark,grille);}}
 function wing(ctx,d,w){const {box}=shop(ctx),y=ctx.bonnet(d,0)[1];ctx.twin(()=>box(w*.34,y+.056,d,.065,.13,.14,dark,satin));box(0,y+.13,d,w,.075,.24,dark,satin);}
 function script(ctx,text,d,y,w){if(ctx.hi)ctx.twin(()=>letters(ctx.g,(u,v,l)=>ctx.side(d+u,v,l),text,0,y,w,.041,silver,CHROME));}
 return {
 'hundred-h2988'(c){c.twin(()=>{grate(c,.025,.79,.45,.615);lamp(c,.66,.55,.079);plate(c,c.prow,.73,.82,.36,.402,amber,LENS);tail(c,.88,.65,3);});bumper(c,c.prow,.405,.077,.87);bumper(c,c.stern,.435,.077,.88);seam(c,1.67,3.06,.32);sill(c,.48,4.25,.35);scoop(c,.94,.28,.074,.40);wing(c,4.48,1.47);script(c,'MACH 1',3.03,.43,.36);},
 'hundred-j2807'(c){c.twin(()=>{grate(c,.06,.82,.45,.68);lamp(c,.72,.59,.084);lamp(c,.54,.59,.073);plate(c,c.prow,.74,.83,.37,.42,amber,LENS);plate(c,c.stern,.73,.91,.45,.59,red,LIGHT,.018);plate(c,c.stern,.80,.90,.61,.66,bright,LENS);});bumper(c,c.prow,.37,.082,.89);bumper(c,c.stern,.37,.09,.91);seam(c,1.79,3.04,.35);sill(c,.54,4.83,.37);script(c,'SS 454',1.47,.68,.24);},
 'hundred-j2811'(c){c.twin(()=>{grate(c,.07,.67,.44,.70);lamp(c,.76,.64,.074);lamp(c,.76,.475,.073);plate(c,c.stern,.39,.89,.61,.75,dark,grille,.013);for(let k=0;k<6;k++)c.line(c.stern,[[.42+k*.068,.632],[.42+k*.068,.727]],.014,red,LIGHT,.018,true);});bumper(c,c.prow,.37,.085,.86);bumper(c,c.stern,.39,.09,.91);seam(c,1.79,3.17,.34);sill(c,.57,4.64,.35);script(c,'GTO',1.50,.59,.18);scoop(c,1.03,.25,.029,.43,c.paint);},
 'hundred-j2814'(c){c.twin(()=>{grate(c,.02,.80,.456,.64);lamp(c,.71,.56,.071);lamp(c,.29,.56,.063);tail(c,.87,.65,3);c.line(c.side,[[3.04,.79],[3.26,.67],[3.29,.82]],.013,dark,grille,.011,true);});bumper(c,c.prow,.41,.075,.86);bumper(c,c.stern,.42,.082,.87);seam(c,1.55,2.91,.32);sill(c,.46,4.35,.35);scoop(c,.92,.25,.062,.40,c.paint);script(c,'G.T.500',2.62,.43,.34);},
 'hundred-j2818'(c){const {box}=shop(c);c.twin(()=>{plate(c,c.prow,.11,.55,.32,.425,dark,grille,.008);c.line(c.bonnet,[[.12,.43],[.30,.42],[.38,.22],[.12,.21],[.12,.43]],.006,dark,satin,.008,true);for(const x of [.57,.75]){if(physicalBlueC2){const p=c.stern(x,.64,.014);c.g.lathe(p,[[.055,0],[.055,.009],[.048,.012],[.001,.012]],{axis:'z',segs:c.hi?18:8,c:silver,m:CHROME});c.g.lathe(c.stern(x,.64,.029),[[.043,0],[.043,.008],[.001,.009]],{axis:'z',segs:c.hi?18:8,c:red,m:LIGHT});}else shop(c).lamp([x,.64,c.G.L-.015],[0,0,1],.068,{ring:silver,c:red,m:LIGHT,out:.012});}for(let j=0;j<3;j++)c.line(c.side,[[1.45+j*.09,.49],[1.47+j*.09,.66]],.017,dark,grille,.012,true);});bumper(c,c.prow,.37,.065,.67);bumper(c,c.stern,.39,.07,.81);seam(c,1.51,2.71,.30);sill(c,.55,3.98,.26);scoop(c,1.02,.28,.042,.56,c.paint);if(physicalC2Badge)script(c,'427',1.37,.68,.17);},
 'hundred-j2819'(c){c.twin(()=>{grate(c,.04,.58,.45,.63);lamp(c,.68,.56,.087);plate(c,c.prow,.72,.80,.39,.44,amber,LENS);plate(c,c.stern,.17,.87,.65,.74,red,LIGHT,.016);if(c.hi)c.line(c.stern,[[.17,.695],[.87,.695]],.008,dark,satin,.019,true);});bumper(c,c.prow,.386,.066,.80);bumper(c,c.stern,.402,.075,.87);seam(c,1.63,3.04,.33);sill(c,.55,4.44,.31);scoop(c,1.03,.30,.082,.37);script(c,'TRANS AM',1.45,.68,.32);},
 };
}
export function openers(kit,{lid,tools}){
 const {C,CHROME,METAL,steel,black,grey,grille,pair}=kit;
 // Actual mold-family opening bonnets. Cut sheet metal at authentic hood shut line.
 const mounts={'hundred-h2988':[.16,1.46,.67],'hundred-j2807':[.16,1.65,.72],'hundred-j2811':[.14,1.64,.69],'hundred-j2814':[.14,1.43,.65],'hundred-j2818':[.24,1.49,.54],'hundred-j2819':[.18,1.47,.65]};
 return Object.fromEntries(Object.entries(mounts).map(([k,[a,b,w]])=>[k,(ctx,parts)=>{
  const {bonnet,paint,PAINT,g}=ctx,{box,drum,rod}=tools(ctx),hinge=k==='hundred-j2818'?[7,0,.40,a]:[7,0,bonnet(b,0)[1],b];
  lid(ctx,parts,{carry:([x,y,d])=>k!=='hundred-j2807'&&Math.abs(x)<.31&&d>.60&&d<1.38&&y>bonnet(d,x)[1]-.018,outline:[[0,a],[w*.86,a],[w,a+.18],[w,b-.035],[0,b]],hinge,floor:.28,narrow:w*.86,from:a+.04,lining:[paint.map(x=>x*.48),PAINT]});
  const z=(a+b)*.55,y=Math.min(.48,bonnet(z,0)[1]-.347),alloy=[.45,.46,.48],iron=C(.42,.6,.13);
  box(0,y,z,.43,.25,.69,alloy,iron);
  pair(g,()=>{box(.25,y+.13,z,.19,.13,.68,steel,CHROME);for(let i=0;i<4;i++)rod([[.26,y+.10,z-.25+i*.16],[.43,y,z-.25+i*.16],[.45,.32,z-.19+i*.16]],.025,grey,METAL);});
  drum([0,y+.22,z],'y',[[.001,0],[.16,0],[.185,.025],[.18,.055],[.001,.055]],steel,CHROME,22);
  box(0,.43,a+.16,.70,.25,.055,black,grille);box(.42,.46,b-.15,.19,.14,.22,black,iron);
  pair(g,()=>{const xf=w*.87;box(xf,.55,(a+b)*.50,.10,.24,(b-a)*.83,paint,PAINT);box(xf*.82,.64,(a+b)*.50,.14,.026,(b-a)*.78,paint,PAINT);
   for(let i=0;i<5;i++)box(.25,y+.207,z-.26+i*.13,.143,.011,.018,alloy,METAL);
   for(let i=0;i<4;i++)rod([[.16,y+.22,z-.25+i*.16],[.20,y+.26,z-.23+i*.16],[.32,y+.16,z-.19+i*.16]],.012,black,iron,5);});
  drum([0,y+.29,z],'y',[[.001,0],[.13,0],[.14,.008],[.13,.019],[.001,.019]],steel,CHROME,24);
  rod([[.31,.53,a+.19],[.22,.62,a+.29],[.18,.64,z-.28]],.027,black,iron,7);
 }]));
}
export const pack={shapes,wheels,features,openers};
