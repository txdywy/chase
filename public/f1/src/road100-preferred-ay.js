import {clubTools} from './roadclub.js?v=5';
const keys=['100-29213-coe-box','100-29361-coe-flatbed'],P=o=>({fairing:.045,crisp:.012,ownDoors:true,thin:true,fan:17,columns:12,shoulder:[.095,.080],sill:.42,flare:[0,.52,.60],clearance:.035,cuts:[[0,.04,.08,.15,.23,.32,.42,.52,.62,.72,.82,.90,.96,1],[0,.12,.26,.40,.56,.72,.86,1]],...o});
const shape=P({front:.95,length:8.50,tandemRear:.54,eye:.24,well:d=>d<2.22?.62:.43,arches:[[.43,.018,0,1],[.010,-.18,0,1]],
 body:[[0,.82,.79,.55],[.08,1.03,.97,.66],[.24,1.31,1.19,.82],[.52,1.87,1.60,1.00],[.78,2.05,1.84,1.075],[.95,2.10,1.93,1.09],[1.21,2.11,1.99,1.06],[1.51,2.11,2.03,1.02],[1.81,2.10,2.04,1.00],[2.05,2.04,1.95,.975],[2.22,1.82,1.65,.85],[2.35,.82,.78,.64],[2.5,.72,.69,.47],[3.3,.72,.69,.45],[4.3,.72,.69,.45],[5.3,.71,.69,.45],[6.25,.71,.69,.45],[7.15,.71,.69,.45],[8.1,.69,.67,.45],[8.50,.66,.63,.46]],
 nose:[[.45,.07],[.58,.022],[.77,0],[.93,.02],[1.12,.07]],tail:[[.43,.05],[.56,.02],[.62,0]],sweep:[.13,.08],
 roof:[[.60,1.97],[.68,2.21],[.76,2.48],[.87,2.66],[.99,2.75],[1.20,2.78],[1.58,2.78],[1.88,2.74],[2.01,2.62],[2.08,2.39],[2.15,2.15],[2.23,1.90]],
 cabin:{a:.60,b:.99,c:1.92,d:2.25,base:.94,roof:.81,door:1.83,quarter:2.13,crown:.025,round:.036,trim:.020,margin:[.72,.59],blend:.13,chrome:false,flat:true,header:.29,drop:.19,pull:[.055,.035,-.018,-.030],low:.20},seat:1.55,trimming:['#202123','#292a2a',true],hem:(d,o)=>d>2.35?.43:o,
 floor:d=>d>2.35?.43:.40,sideWidth(d,y,{w,t}){return w-.045*t*t;}});
export const shapes={[keys[0]]:{...shape},[keys[1]]:{...shape,cabin:{...shape.cabin},trimming:['#c5c5c2','#bdbdbb',true]}};
const w={count:5,width:.032,lip:.022,twist:0,dish:.025,polished:true,bright:true,cap:'#d7d7d3',tone:'#d7d7d3',hub:true};export const wheels={[keys[0]]:w,[keys[1]]:{...w,count:5,width:.036}};
export function features(kit){const {C,CHROME,METAL,LENS,LIGHT,lin,range,grid,grille,seal}=kit,{shop,letters}=clubTools(kit),chrome=lin('#d8d8d4'),black=lin('#1a1a1b'),white=lin('#ecebe3'),amber=lin('#e19531'),red=lin('#b72025'),blue=lin('#2085ca'),satin=C(.49,.03,.40);const paintBox=(c,rows,col,m)=>c.g.loft(rows.map(([d,w,b,t,e])=>({z:c.dz(d),w:2*w,bot:b,top:t,e})),{seg:c.hi?22:10,sub:1,c:col,m});
 const truck=(c,i)=>{const {g,G,S,hi,hero,close,twin,dz,prow,stern,side,paint,PAINT}=c,{rod,box,drum}=shop(c);
  // Exact white flatbed has a blue enamel nose panel, white outer fenders.
  // Lay it against the curved cab, before the chrome grille and headlamps.
  if(i===1)grid(g,range(close?23:hi?4:3,t=>{const y=.56+1.02*t,w=.53+.15*Math.sin(Math.PI*t)-.046*t;return range(close?17:hi?3:2,u=>prow((2*u-1)*w,y,.008));}),blue,C(.27,.04,.60),true);
  // Tall oval grille, integrated rounded front fenders and actual running boards.
  c.blob(prow,[[-.45,.77,1.26],[-.30,.60,1.41],[0,.55,1.47],[.30,.60,1.41],[.45,.77,1.26]],chrome,CHROME,.030,{n:hi?22:8,across:5,r0:.021,r1:.021});
  c.blob(prow,[[-.40,.80,1.23],[-.25,.65,1.36],[0,.60,1.42],[.25,.65,1.36],[.40,.80,1.23]],black,grille,.040,{n:hi?20:8,across:5,r0:.018,r1:.018});
  for(let j=0;j<(hi?12:6);j++){const x=-.34+.68*j/(hi?11:6),f=Math.sqrt(Math.max(.15,1-(x/.43)**2));c.line(prow,[[x,1.02-.41*f],[x,1.02+.39*f]],.010,chrome,CHROME,.045,true);}
  c.line(prow,[[-.92,.43],[-.68,.39],[0,.36],[.68,.39],[.92,.43]],.050,chrome,CHROME,.028,false);
  twin(()=>{const p=prow(.74,1.00,.018);shop(c).lamp([p[0],p[1],p[2]-G.z0],[.12,0,-1],.105,{ring:chrome,c:white,m:LENS,out:.018,bucket:.025});c.line(side,[[.54,1.48],[.64,1.37],[1.40,1.36],[2.03,1.37]],.020,chrome,CHROME,.012,true);
   c.line(side,[[.76,1.42],[.79,.63],[1.97,.64],[2.03,1.49]],.007,black,seal,.011,true);c.line(side,[[1.81,1.46],[1.97,1.46]],.014,chrome,CHROME,.012,true);
   box(.96,.46,1.81,.30,.12,.65,chrome,CHROME);
   rod([[.93,1.55,2.13],[.98,2.48,2.13],[.98,2.71,2.13]],.034,chrome,CHROME,hi?10:5);
   rod([[.83,1.98,.83],[1.05,2.10,.89],[1.10,2.12,1.02]],.018,chrome,CHROME,hi?8:5);box(1.095,2.12,1.04,.078,.22,.12,chrome,CHROME);
   for(let j=0;j<2;j++)drum([.72,.49,2.36+j*.26],'z',[[.18,-.18],[.18,.18],[.165,.19],[.001,.19]],chrome,CHROME,hi?12:7);
  });
  for(let j=0;j<5;j++){const x=-.43+j*.215;box(x,2.79,.94,.085,.055,.12,amber,LENS);}
  if(c.screen){const p=t=>{const q=c.screen(0,t,0);q[2]-=.009;return q;};g.tube(range(hi?12:6,t=>p(.08+.84*t)),.024,.024,{sides:hi?9:5,c:paint,m:PAINT,up:[0,1,0]});}
  // The 3 actual axle beams connect their wheel centres. Rear pairs spin about
  // their respective centres, not a fake painted second tyre.
  for(const [d,y,t] of [[S.front,G.rF,G.trackF],[S.front+G.WB-S.tandemRear,G.rR,G.trackR],[S.front+G.WB+S.tandemRear,G.rR,G.trackR]])box(0,y,d,t-.13,.075,.09,black,METAL);
  if(i===0){
   // Enclosed streamline cargo box: swept yellow fender skirt, lower
   // ribbed bright trim, no unverified hinged doors.
   paintBox(c,[[2.28,1.09,1.76,2.86,7],[2.36,1.16,1.76,2.94,9],[8.34,1.16,1.76,2.94,9],[8.47,1.09,1.76,2.85,7]],paint,PAINT);
   paintBox(c,[[2.28,1.12,.81,1.76,8],[2.38,1.16,.76,1.78,9],[8.31,1.16,.76,1.78,9],[8.48,1.10,.82,1.76,7]],chrome,CHROME);
   twin(()=>{for(let j=0;j<(hi?10:5);j++){let y=.90+j*.76/(hi?9:4);rod([[1.157,y,2.45],[1.157,y,8.24]],.018,chrome,CHROME,hi?7:4);}
    // Yellow metal lower skirt wraps partially over both rear axles; actual rubber remains visible.
    const d0=5.09,d1=7.12;grid(g,range(hi?23:10,t=>{let d=d0+(d1-d0)*t,y=.78+.36*Math.sin(Math.PI*t);return [[1.167,.57,dz(d)],[1.174,y,dz(d)]];}),paint,PAINT,true);
    rod([[1.14,.61,2.31],[1.16,.61,8.39]],.042,paint,PAINT,hi?9:5);box(.82,.62,8.49,.12,.13,.055,red,LIGHT);
   });
   c.line(stern,[[-.85,1.2],[.85,1.2]],.023,chrome,CHROME,.018,false);
  }else{
   // Actual 1997 flatbed mold with documented tilting metal deck, pivot
   // near the rear axles. Cab, fuel tanks, frame and all wheels stay fixed.
   box(0,.64,5.44,1.35,.30,5.97,black,satin);
   c.frame=[g.n,0];
   paintBox(c,[[2.34,1.13,1.01,1.065,7],[2.40,1.18,1.01,1.08,8],[8.40,1.18,1.01,1.08,8],[8.48,1.12,1.01,1.065,7]],paint,PAINT);
   // Closed actual deck plate: top and underside have distinct curved edge
   // returns; hero resolution keeps the long, subtly bevelled cast plate
   // continuous through the hinge motion, not an independently floating face.
   const w=d=>1.18-.06*Math.max(0,1-Math.min(d-2.34,8.48-d)/.10);
   const at=(d,x,bottom)=>[x*w(d),bottom?1.082:1.102+.008*(1-x*x)-.006*Math.pow(Math.abs(x),8),dz(d)];
   for(const bottom of [false,true])grid(g,range(hero?48:hi?18:8,t=>{const dd=2.34+(8.48-2.34)*t;return range(hero?26:hi?10:4,u=>at(dd,2*u-1,bottom));}),paint,PAINT,bottom);
   for(const side of [-1,1])grid(g,range(hero?32:hi?14:6,t=>{const dd=2.34+(8.48-2.34)*t;return[at(dd,side,true),at(dd,side,false)];}),paint,PAINT,side>0);
   if(hi){c.g.box(0,1.115,dz(5.69),.30,.010,.32,paint,PAINT);}

   twin(()=>{rod([[1.172,1.027,2.36],[1.173,1.027,8.43]],.028,blue,C(.27,.04,.60),hi?8:4);box(.78,.90,3.04,.28,.19,1.34,paint,PAINT);box(.79,.92,8.43,.15,.13,.04,red,LIGHT);});
   if(hi)drum([0,1.15,5.69],'y',[[.024,-.02],[.024,.06],[.020,.063],[.0001,.063]],chrome,CHROME,12);
   c.frame[1]=g.n;
   // Separate silver hinge pin and fixed support remain on the chassis.
   rod([[-.57,.73,6.77],[.57,.73,6.77]],.035,chrome,CHROME,hi?10:6);
  }
 };
 return {[keys[0]]:c=>truck(c,0),[keys[1]]:c=>truck(c,1)};
}
export function openers(){return {[keys[1]]:c=>{const [a,b]=c.frame;for(let j=a*17;j<b*17;j+=17){c.g.v[j+13]=0;c.g.v[j+14]=.99;c.g.v[j+15]=c.dz(6.77);c.g.v[j+16]=7.5;}}};}
export const pack={shapes,wheels,features,openers};
