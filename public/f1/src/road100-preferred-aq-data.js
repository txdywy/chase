// 1972 Dodge Charger funny car, physical 2001 Chi-Town Hustler issue. No opening claimed without direct evidence.
import {CARS as ME} from './road100-mid-e-data.js?v=1';import {idCoat} from './roadid-tools.js?v=1';
const d=ME.find(c=>c.key==='100-54533'),{open,...base}=d,k='100-29703-chi-town';
export const CARS=[{...base,id:2467,key:k,sku:'29703',physicalSku:'29703',physicalEdition:'2001-29703-chi-town-hustler',hundredReleaseYear:2001,series:'100% 限定',name:'1972 Dodge Charger Chi-Town Hustler Funny Car · 100%',short:'1972 Dodge Charger Chi-Town Hustler',make:'Dodge · Hot Wheels 100%',year:1972,code:'AQ1',collection:'HOT WHEELS 100% / 2001 / 29703',estimated:true,paint:'#a8abad',trim:'#202123',wheel:'#d8d8d1',castingLengthMm:75,dims:{length:4.96,width:1.985,height:1.35,wheelbase:3.15,trackF:1.49,trackR:1.55},tyres:{front:'165/65 R15',rear:'345/60 R15',rimF:15,rimR:15},sources:[['独立实体与四面照片','https://www.hwcgarage.com/en/vehicle/72-dodge-charger-funny-car-2001-argent-29703'],['原实物侧面','https://hwcollectorsnews.com/wp-content/uploads/2021/11/IMG_8760.jpg'],['同一75mm独立吊模','https://hwcollectorsnews.com/1972-dodge-funny-car-75mm-2001/'],['盒装款号','https://southtexasdiecast.com/hwguide/images/hwbox/29703.jpg']]}];
const c=CARS[0];
export const PAINT={[k]:{id:c.id,number:'HW100-'+c.id,atlas:{half:c.dims.length*.57,y:Math.min(1.12,1.55/c.dims.height),side:c.dims.width*.34},finishes:[{name:c.short+' · 实体原版',ink:c.paint,paint:c.paint,coat:idCoat('metalflake'),art:1},{name:c.short+' · 原色净漆（模拟）',ink:c.paint,paint:c.paint,coat:idCoat('enamel')},{name:c.short+' · 石墨（模拟）',ink:'#292d34',paint:'#292d34',coat:idCoat('metalflake')}]}};
const Y='#e5d84a',R='#ba223b',B='#4991dd',BL='#22242b',W='#f4efda',S='#c3c4c6';
export const ART={[k]:[a=>{const z=d=>d-.65-c.dims.wheelbase/2;
 a.both(()=>{
  const pts=[[.07,.22],[.12,.78],[.58,.86],[1.27,.90],[1.80,.89],[2.48,.90],[3.16,.96],[3.94,.95],[4.66,.85],[4.91,.73],[4.92,.28],[4.22,.25],[2.10,.20],[.23,.23]];
  a.fill(W,...pts.map(([x,y])=>[z(x),y]));a.fill(R,...pts.map(([x,y])=>[z(.04+.984*x),.028+.93*y]));
  a.line(S,.015,...pts.map(([x,y])=>[z(x),y]));const flip=a.flipped(),chi=flip?3.00:2.00,hustler=flip?1.94:3.06;
  const outlined=(t,x,h,size,color)=>{for(const dx of [-.009,0,.009])for(const dy of [-.008,0,.008])a.word(t,z(x+dx),h+dy,size,BL,{slant:1,squash:.83});a.word(t,z(x),h,size,color,{slant:1,squash:.83});};
  outlined('CHI-TOWN',chi,.63,.146,Y);outlined('HUSTLER',hustler,.63,.158,B);
  a.word('WEIMER',z(.93),.70,.065,W);a.word('QUAKER STATE',z(.99),.58,.044,W);a.word('FUEL INJECTION',z(3.98),.82,.044,Y);a.word('HOT ROD',z(4.40),.68,.063,Y);
  for(const [x,y,col] of [[.42,.68,Y],[1.25,.32,W],[2.63,.35,Y],[2.76,.35,W],[2.9,.35,Y],[4.32,.49,W]]){a.fill(col,[z(x-.053),y-.019],[z(x+.053),y-.019],[z(x+.053),y+.019],[z(x-.053),y+.019]);a.line(BL,.006,[z(x-.035),y],[z(x+.034),y]);}
 });
 a.top(()=>{
  // Original red-orange flame field with gold pinstriped silver tongues on hood.
  const grad=a.c.createLinearGradient(a.X(z(.04)),0,a.X(z(1.80)),0);grad.addColorStop(0,Y);grad.addColorStop(.18,'#f25c36');grad.addColorStop(.56,'#b93c36');grad.addColorStop(1,'#a8abad');
  a.fill(grad,[z(.05),-.82],[z(1.70),-.81],[z(1.70),.81],[z(.05),.82]);
  for(let j=0;j<9;j++){const p=-.70+j*.175,e=1.63+.09*Math.sin(j*3.4),start=.49+.15*(j%3),hi=[],lo=[];
   for(let t=0;t<=20;t++){const q=t/20,d=start+(e-start)*q,w=.081*Math.sin(Math.PI*q)**.85,cy=p+.047*Math.sin(q*4*Math.PI+j)*Math.sin(Math.PI*q);hi.push([z(d),cy+w]);lo.unshift([z(d),cy-w]);}a.fill(Y,...hi,...lo);
   const mid=p;const hi2=hi.map(([x,y])=>[x,mid+.70*(y-mid)]),lo2=lo.map(([x,y])=>[x,mid+.70*(y-mid)]);a.fill(S,...hi2,...lo2);
  }
  a.word('Dodge',z(.22),0,.141,BL,{turn:Math.PI/2,slant:1,squash:.95});
  a.fill(B,[z(2.94),-.77],[z(3.19),-.77],[z(3.41),.77],[z(3.16),.77]);a.line(W,.012,[z(2.92),-.77],[z(3.14),.77]);
 });
 a.tail(()=>a.line(R,.021,[-.78,.71],[.78,.71]));
}]};
