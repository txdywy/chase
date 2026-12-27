// JCP45 2026 Elite 64 Mercedes-Benz G 63 AMG 6×6. Exact physical
// matte black, red rim lips, chrome front and rear bars, black/red seats,
// separate short pickup tray and a real tandem pair of rear axles.
// Body and deck stations independently fitted against the physical photos.
import {tailor,shell,lipOver} from './road100-tailor.js?v=1';
import {fit} from './road100-sport.js?v=1';
import {five,mix,unit,smooth,bump} from './road100-trim.js?v=1';
import {parts26} from './road26f.js?v=3';
import {clubTools} from './roadclub.js?v=5';
import {lin} from './mesh.js?v=5';
const key='elite-jcp45',L=5.81,F=.84,WB=3.66,ZN=F+WB,T=.58,B0=3.32;
const shape=fit({...shell,eliteCompactLOD:true,eliteSixLOD:true,fan:24,front:F,length:L,tandemRear:T,ownDoors:true,sill:.60,clearance:.035,shoulder:[.067,.052],arches:[[.488,.016,0,1],[.012,-.30,0,1]],fairing:.045,crisp:.010,well:d=>d<B0?.62:.43,
 body:[[0,1.39,1.385,.86],[.07,1.425,1.42,.92],[.22,1.449,1.446,.948],[.59,1.465,1.46,.962],[.84,1.475,1.47,.971],[1.10,1.478,1.475,.966],[1.37,1.489,1.484,.94],[1.68,1.49,1.485,.93],[2.14,1.49,1.485,.932],[2.56,1.49,1.485,.934],[3.03,1.49,1.485,.931],[3.20,1.49,1.485,.923],[3.32,1.45,1.44,.92],[3.40,.85,.84,.56],[3.49,.82,.81,.49],[4.0,.82,.81,.49],[4.58,.82,.81,.49],[5.0,.82,.81,.49],[5.55,.82,.81,.49],[5.81,.80,.79,.48]],
 nose:[[.60,.07],[.76,.022],[.93,.011],[1.12,.025],[1.30,.038],[1.38,.049]],tail:[[.61,.012],[.72,.014],[.79,.018]],sweep:[.064,.032],
 roof:[[1.27,1.48],[1.38,1.79],[1.49,2.04],[1.58,2.15],[1.78,2.174],[2.18,2.176],[2.65,2.176],[3.08,2.16],[3.22,2.08],[3.30,1.77],[3.32,1.48]],
 cabin:{a:1.27,b:1.61,c:3.17,d:3.33,base:.86,roof:.79,door:2.21,quarter:3.19,closed:false,flat:true,crown:.022,round:.047,blend:.12,margin:[.92,.88],trim:.016,header:.060,drop:.054,low:.07,glassTint:'#363a3e'},seat:1.97,trimming:['#bb2428','#201c1d',true],columns:14,
 bonnet(d,x,{yc,yh,f}){return mix(yc,yh,f*f)+.024*smooth(d/.22)*smooth((1.18-d)/.19)*smooth((.62-x)/.13);},
 sideWidth(d,y,{w,t,top,axles}){return w-.032*t*t-.015*smooth((.88-y)/.22)+lipOver(axles,d,y,top,.017);},hem:(d,o)=>d>B0+.13?.60:Math.max(.60,o),floor:()=>.59,eye:.13},[.455,.455])(WB);
const wheel={...five,count:10,width:.016,lip:.025,dish:.041,tone:'#24272a',cap:'#b4b7bb',capRadius:.062,bright:false,polished:false,unpolished:true,hub:true,caliper:'#202124',lug:.010};
const black=lin('#161719'),rub=lin('#25272b'),metal=lin('#c6c6c5'),red=lin('#a92d32'),wood=lin('#7c6c56'),white=lin('#f2f1ed');
export const pack=tailor(key,{shape,wheel,parts:t=>{
 const {ctx,g,G,dz,hi,close,hero,far,prow,stern,side,bonnet,twin,grid,range,line,mouth,beam,joint,rod,drum,disc,blob,box,paint,PAINT,ink,clear,LENS,LIGHT,chrome,gloss,satin,ruby,C}=t;
 const body=[paint,PAINT],dark=[black,satin],cm=C(.26,.72,.37),mat=C(.54,.04,.18),rimY=G.rR,bedEnds=[3.35,5.82],rear=[ZN-T,ZN+T];
 // Real chrome slat grille, Mercedes star, separate circular lenses.
 mouth(prow,[[-.01,1.0,1.29],[.45,1.0,1.29],[.61,1.03,1.26]],.016,dark,.014);
 for(let i=0;i<(hi?7:4);i++){const y=1.02+i*.031;line(prow,[[-.56,y],[.56,y]],.012,metal,cm,.025);}
 const cp=prow(0,1.15,.035);drum([0,1.15,cp[2]-G.z0],'z',[[.10,-.007],[.086,-.016],[.080,-.017]],metal,cm,20);if(hi)for(let j=0;j<3;j++){const a=j*2*Math.PI/3;line(prow,[[0,1.15],[.077*Math.sin(a),1.15+.077*Math.cos(a)]],.012,metal,cm,.040);}
 twin(()=>{
  blob(prow,[[.64,.99,1.29],[.86,.99,1.29],[.90,1.035,1.265]],rub,satin,.014,{n:hi?12:6,r0:.012,r1:.012});
  disc(prow,.766,1.15,.024,[[.117,.098,.004,metal,cm],[.098,.0005,.013,clear,LENS]]);
  if(hi){blob(prow,[[.67,.805,.875],[.84,.805,.875]],white,LENS,.022,{n:8,r0:.007,r1:.007});line(prow,[[.61,1.362],[.78,1.38]],.012,white,LIGHT,.019);}
  // Angular front overfender and dark side rocker with chrome side exhaust.
  if(hi){for(const d of [1.55,2.43])joint(side,[[d,1.44],[d,.80],[d+.71,.80],[d+.71,1.44]],.004,black,satin,.007);rod([[.89,1.43,1.40],[1.035,1.62,1.50]],.022,black,satin,8);box(1.05,1.63,1.51,.105,.19,.18,black,satin);}
  // Angular fenders wrap each massive tire rather than pencil-thin arches.
  for(const a of [F,...rear]){const P=G.rF+.050,h=G.rF,r0=P+.002,r1=P+.093,r2=P+.128;
   const count=hero?18:close?10:hi?8:far?5:6;
   const point=(ang,R,x)=>[x,h+R*Math.sin(ang),dz(a-R*Math.cos(ang))];
   grid(g,range(count,u=>{const ang=mix(-.04,Math.PI+.04,u);return[point(ang,r0,1.048),point(ang,r1,1.091),point(ang,r2,.952)]}),rub,mat,true);
   if(hi)grid(g,range(count,u=>{const ang=mix(-.05,Math.PI+.05,u);return[point(ang,r0,1.050),point(ang,r0-.020,.985)]}),black,satin,true);
  }
  if(hi){for(const d of [1.85,2.70]){const q=side(d,1.34,.010);box(q[0]+.006,1.34,d,.025,.033,.15,rub,satin);}
   line(side,[[1.34,1.21],[3.19,1.21]],.015,rub,mat,.010);
   line(side,[[1.34,.89],[3.19,.89]],.014,rub,mat,.010);
  }
  rod([[.83,.67,1.50],[.98,.67,1.76],[.98,.67,3.19]],.038,metal,cm,8);
  if(hi)for(const d of [2.75,2.91])drum([.93,.655,d],'x',[[.051,-.04],[.051,.016],[.04,.018],[.039,-.027]],metal,cm,16);
  // Rear tray is a body of its own over the actual tandem pair. Wide
  // individual rounded arch edges, not a single fake wheel opening.
  const R=G.rR+.050;const rows=[3.35,5.82,...range(hero?35:close?24:hi?13:far?5:8,u=>mix(3.35,5.82,u)),...rear.flatMap(a=>range(hero?18:close?13:hi?9:far?4:5,u=>a-R*Math.cos(Math.PI*u)))].filter(d=>d>=3.35&&d<=5.82).sort((a,b)=>a-b).filter((d,i,ds)=>!i||d-ds[i-1]>.001);
  const lower=d=>{let y=.625;for(const a of rear){const u=Math.abs(d-a)/R;if(u<1)y=Math.max(y,rimY+Math.sqrt(R*R-(d-a)**2));}return Math.min(1.18,y);};
  grid(g,rows.map(d=>range(hi?5:3,v=>[.948-.022*Math.sin(v*Math.PI),mix(1.50,lower(d),v),dz(d)])),paint,PAINT,true);
  grid(g,rows.map(d=>[[.948,lower(d),dz(d)],[1.049,lower(d)+.040,dz(d)],[1.093,lower(d)+.085,dz(d)]]),black,mat,true);
  grid(g,rows.map(d=>[[.948,1.50,dz(d)],[.792,1.49,dz(d)],[.792,.99,dz(d)]]),black,satin,true);
  // Chrome running board and visible dark arch bolt line.
  
  // Real black external bed roll bar and integral horizontal top rim.
  rod([[.834,1.50,3.35],[.826,2.135,3.42],[.81,2.16,3.65],[.82,1.92,4.56],[.83,1.51,4.96]],.035,black,satin,9);
  rod([[.94,1.49,3.36],[.94,1.49,5.79]],.035,black,satin,8);
  box(.84,1.04,5.84,.20,.24,.065,black,satin);box(.83,1.055,5.884,.18,.055,.018,ruby,LIGHT);box(.83,1.114,5.884,.18,.036,.018,ruby,LIGHT);
 });
 // Complete fixed pickup tray floor, aft gate and rear chrome bumper.
 box(0,.99,4.59,1.58,.075,2.43,wood,mat);for(let j=-4;j<=4;j++)if(hi)rod([[j*.17,1.035,3.40],[j*.17,1.035,5.78]],.007,dark[0],mat,5);
 box(0,1.26,5.80,1.84,.46,.075,paint,PAINT);box(0,.82,5.83,1.96,.12,.19,metal,cm);
 box(0,1.05,5.854,.33,.095,.015,white,satin);
 rod([[-.83,2.135,3.42],[.83,2.135,3.42]],.035,black,satin,8);
 beam(prow,.94,[[.59,-.005],[.63,.059],[.72,.06],[.79,.002]],()=>[0,0,1],dark);box(0,.924,-.034,.37,.102,.018,white,satin);if(hi)for(const s of [-1,1]){box(s*.67,.74,-.037,.27,.105,.021,rub,satin);box(s*.67,.73,-.05,.15,.05,.022,metal,cm);}
 box(0,.80,3.83,.8,.24,3.8,black,mat);
 for(const a of [F,...rear])box(0,G.rR,a,1.74,.11,.12,metal,t.kit.METAL);
 // Correct red ring on each independently rotating Real Rider, six wheels.
 const {turning,block}=parts26(t.kit);
 const wheelRing=(z,r,X,k,a)=>{const p=[X,r,z];g.lathe(p,[[.253,.149],[.248,.155],[.242,.156]],{axis:'x',segs:hi?28:12,c:red,m:cm,e:[X,r,z,k+.1]});};
 // Install rings and actual offroad tread lugs with the same per-axle pin.
 for(const [k,ds,r,track]of [[2,[F],G.rF,G.trackF],[1,rear,G.rR,G.trackR]])for(const d of ds)for(const s of [-1,1]){
  const X=s*track/2,z=dz(d);if(hi){g.lathe([X,r,z],[[.244,s*.150],[.252,s*.154],[.252,s*.157],[.244,s*.157]],{axis:'x',segs:close?36:20,c:red,m:cm,e:[X,r,z,k+.1]});}
  if(close){const N=hero?17:7,w=.315;for(let j=0;j<N;j++)for(const q of [-1,1]){
    let a=j*2*Math.PI/N+(q>0?Math.PI/N:0),rot=(u,v,h)=>{const b=a+u/r;return[X+q*w*.25+v,Math.max(0,r+(r-.010+h)*Math.cos(b)),z+(r-.010+h)*Math.sin(b)];};
    const start=g.n;block(g,rot,hero?.08:.13,w*.46,.019);for(let i=start;i<g.n;i++){const o=i*17;g.v[o+13]=X;g.v[o+14]=r;g.v[o+15]=z;g.v[o+16]=k;}
  }}
 }
}});
