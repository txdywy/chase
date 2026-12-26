// 2018 Hot Wheels Design Team employee gift, genuine prelaunch readable ID.
// No verified retail SKU exists for the gift. Preserve a unique edition key.
const key='id-2018-employee-rodger-dodger',paint='#db9c18',navy='#163d92',W='#fffef3',K='#121317',B='#1594d8',R='#cc222a';
export const CARS=[{
 key,id:1199,code:'IEX',name:'Rodger Dodger · 2018 员工纪念 id',short:'Rodger Dodger · 2018',make:'Hot Wheels · 设计团队限定',year:1974,idReleaseYear:2018,physicalSku:null,physicalEdition:'2018-EMPLOYEE-RODGER-DODGER',series:'id 限定',collection:'HOT WHEELS ID / 2018 DESIGN TEAM EMPLOYEE GIFT',
 estimated:true,engine:'模拟机械增压 V8',layout:'前置后驱',gearbox:'5 速手动（估算）',drive:'RWD',gears:5,shift:.22,ps:760,kw:559,nm:1000,kg:1540,zero100:3.5,vmax:265,rpm:{torque:[4000,4000],power:[6200,6200]},ratios:null,
 dims:{length:4.90,width:2.03,height:1.53,wheelbase:3.04,trackF:1.56,trackR:1.57},tyres:{front:'245/45 R20',rear:'325/50 R22',rimF:20,rimR:22},est:{lat:.90,brake:.91,cda:.96,redline:6700,front:.54},paint,trim:'#212326',wheel:'#121416',
 sources:[['Orange Track Diecast · 2018 设计团队实际礼品，设计师提供照片，后续确认 id 识别','https://orangetrackdiecast.com/2018/12/14/speaking-of-employee-exclusive-hot-wheels-cars-the-hw-design-teams-receive-their-rodger-dodger-today/'],['Hot Wheels id 早期发行核对 · 2019–2021 tracker','https://orangetrackdiecast.com/2019/06/14/list-of-the-2019-hot-wheels-id-series/']]
}];
export const PAINT={[key]:{id:1199,number:'ID1199',finishes:[{name:'2018 员工限定 · 鎏金18号 (原实物)',ink:paint,paint,coat:[0,.148,.078,0],art:1},{name:'2018 员工限定 · 裸金模拟',ink:paint,paint,coat:[0,.148,.078,0]},{name:'2018 员工限定 · 银镀模拟',ink:'#b8bbc0',paint:'#b8bbc0',coat:[0,.13,.08,0],art:1},{name:'2018 员工限定 · 深蓝模拟',ink:navy,paint:navy,coat:[0,.20,.09,0],art:1}]}};
export const ART={[key]:[({both,top,tail,fill,line,word,disc})=>{
 both(()=>{
  line(B,.021,[-2.25,.91],[-1.48,.947],[-.65,.96],[.60,.98],[1.60,1.04],[2.38,.95]);
  // Real 18 competition plate with red Hot Wheels band.
  fill(K,[-.11,.48],[.51,.48],[.51,.94],[-.11,.94]);fill(W,[-.085,.50],[.485,.50],[.485,.81],[-.085,.81]);word('18',.20,.656,.246,K,{slant:1});word('HOT WHEELS',.20,.874,.058,R,{slant:1});
  word('DESIGN',-.72,.83,.077,W,{slant:1});word('Marketing',-.72,.72,.054,'#e7edf2',{slant:1});word('Brand',-.72,.61,.048,W,{slant:1});word('Creative',-.72,.55,.046,W,{slant:1});word('DEVELOPMENT',-.72,.45,.036,W,{slant:1});
  // Thin outlined id glyph rather than a fabricated digital identity chip.
  line('#74501a',.016,[.77,.52],[.77,.79]);disc('#74501a',.77,.87,.042);line('#74501a',.019,[.99,.51],[.99,.80],[1.10,.86],[1.25,.80],[1.25,.51],[.99,.51]);
  // The physical blue checkers along the nose corner.
  for(let i=0;i<4;i++)for(let j=0;j<2;j++)if((i+j)%2===0)fill(B,[-2.14+i*.07,.62+j*.065],[-2.08+i*.07,.62+j*.065],[-2.08+i*.07,.675+j*.065],[-2.14+i*.07,.675+j*.065]);
 });
 top(()=>{
  fill(K,[-2.35,-.52],[-.69,-.52],[-.69,.52],[-2.35,.52]);
  fill(K,[1.45,-.42],[2.35,-.42],[2.35,.42],[1.45,.42]);
  for(const t of [-1,1]){line(B,.028,[-2.25,t*.18],[-.72,t*.18]);line(B,.028,[1.20,t*.18],[2.32,t*.18]);}
  fill(K,[.11,-.34],[.84,-.34],[.84,.34],[.11,.34]);fill(W,[.14,-.31],[.81,-.31],[.81,.20],[.14,.20]);word('18',.48,-.06,.28,K,{turn:Math.PI/2,slant:1});word('HOT WHEELS',.48,.26,.052,R,{turn:Math.PI/2});
  word('50',-2.01,.0,.26,'#d3a241',{turn:Math.PI/2,slant:1});word('HOT WHEELS',-2.23,0,.046,'#d3a241',{turn:Math.PI/2});
 });
 tail(()=>{line(B,.024,[-.24,.94],[.24,.94]);word('HWHEELS',0,.52,.045,'#f4d77b');});
}]};
