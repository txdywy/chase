// Original shortened loops. Control points in plan view, followed by height
// samples at equal fractions of one lap. Both curves close across the grid.
const stages=[
 ['Odawara','小田原峰道','箱根长上坡 · 山顶折返 · 连弯下山',8420,'Spa',
 [[0,0],[340,0],[590,95],[740,315],[930,310],[1020,560],[1280,720],[1230,950],[980,1040],[810,920],[900,700],[690,580],[590,870],[670,1150],[360,1350],[40,1300],[-240,1430],[-570,1270],[-620,1010],[-850,860],[-630,720],[-290,890],[-140,730],[-390,570],[-825,490],[-1040,250],[-780,0],[-340,0]],
 [0,18,72,123,151,179,142,109,67,39,17,3]],
 ['Ashi','芦之湖 GT','湖畔长弧 · 林间起伏 · 山脊盲弯',7630,'Spa',
 [[0,0],[360,0],[720,20],[940,180],[810,450],[520,690],[610,990],[710,1260],[400,1620],[40,1910],[-330,1970],[-500,1730],[-340,1490],[-670,1370],[-880,1120],[-830,910],[-1010,620],[-910,420],[-650,350],[-800,100],[-590,0],[-340,0]],
 [0,3,12,56,81,51,18,43,88,64,23,5]],
 ['Manazuru','真鹤半岛','海上桥梁 · 岬角隧道 · 技术弯',6980,'Silverstone',
 [[0,0],[390,0],[800,40],[1030,140],[960,400],[1240,630],[1180,890],[860,1020],[840,1260],[500,1320],[230,1100],[370,890],[680,820],[540,570],[200,700],[-130,1170],[-520,990],[-490,710],[-790,520],[-990,260],[-740,0],[-380,0]],
 [0,1,6,39,52,25,13,32,58,39,11,2]],
 ['Seaside','海滨双车道','海岸高速段 · 大回转 · 高速 S 弯',8100,'Monza',
 [[0,0],[500,0],[1120,0],[1620,50],[1930,250],[1940,520],[1780,690],[1510,620],[1260,370],[910,350],[510,670],[150,750],[-250,470],[-560,500],[-840,760],[-1260,760],[-1670,530],[-1790,260],[-1510,40],[-1020,0],[-460,0]],
 [0,1,2,10,33,24,39,16,29,17,4,1]],
 ['Atami','热海幽灵','港湾冲刺 · 市街直角弯 · 山腰折返',6470,'Shanghai',
 [[0,0],[370,0],[850,0],[960,90],[960,460],[810,560],[570,520],[550,890],[790,1050],[670,1270],[310,1170],[40,1440],[-290,1260],[-440,1030],[-230,850],[150,880],[140,640],[-590,610],[-790,820],[-1030,720],[-950,440],[-620,360],[-810,150],[-710,0],[-360,0]],
 [0,1,5,21,49,80,57,37,26,44,21,4]]
];

function course(points,length){
 const path=[],n=points.length;
 for(let i=0;i<n;i++)for(let j=0;j<100;j++){
  const u=j/100,b=[(1-u)**3,4-6*u*u+3*u**3,1+3*u+3*u*u-3*u**3,u**3];
  path.push([0,1].map(k=>b.reduce((s,w,h)=>s+w*points[(i+n+h-1)%n][k]/6,0)));
 }
 const scale=length/path.reduce((s,[x,y],i)=>{const p=path[(i+1)%path.length];return s+Math.hypot(x-p[0],y-p[1]);},0);
 return path.map(([x,y],i)=>{
  const width=5.4+1.3*Math.max(0,1-Math.min(i,path.length-i)/90);
  return [x*scale,-y*scale,width,width].map(v=>v.toFixed(3)).join(',');
 }).join('\n');
}
export const MFG=stages.map(([id,name,note,official,environment,points,heights],i)=>{
 const xs=points.map(p=>p[0]),ys=points.map(p=>p[1]),cx=(Math.min(...xs)+Math.max(...xs))/2,cy=(Math.min(...ys)+Math.max(...ys))/2;
 const scale=Math.min(14/Math.max(...xs.map(x=>Math.abs(x-cx))),10/Math.max(...ys.map(y=>Math.abs(y-cy))));
 return {id,name,note,official,environment,mfg:i+1,country:'日本 · MFG TOP 15',aero:[1,1],
  palette:['#a5c9de','#f3e3c7','#355146','#545e51'],
  elevation:{L:official,roll:[30,17,9,4,12][i],k:heights.map((h,j)=>[j*official/heights.length,h])},
  route:()=>course(points,official),
  outline:points.map(([x,y])=>[16+(x-cx)*scale,11.5+(y-cy)*scale].join(',')).join(' ')};
});

// Sample without replacement. Keep a single draw across asynchronous mesh loads.
export function drawMFG(teams,player,random=Math.random){
 const pool=teams.filter(t=>t.road&&t.id!==player?.id),cars=player?.road?[player]:[];
 while(cars.length<15){
  if(!pool.length)throw Error('MFG requires 15 road cars');
  cars.push(pool.splice(Math.floor(random()*pool.length),1)[0]);
 }
 return cars;
}
