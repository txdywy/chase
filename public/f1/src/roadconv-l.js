// Convention cars, set l: artwork and trim, from photographs of each car. Emblems and lettering of brands and people are left out.
import {studio,redline,several} from './roadconv-kit.js?v=2';
import {recoat,alike} from './road100-fine.js?v=1';
const WHITE='#f6f4f4',VIOLET='#7a54b0',RED='#b8303c',PEARL='#e9e6e0',BLUE=[.022,.034,.200];
// Small beach drawings: a blossom of n petals, a leaf, a wave that curls over.
const blossom=(S,x,y,r,turn=0,ink=WHITE,heart='#a80c78',n=5)=>{for(let i=0;i<n;i++){const a=turn+i*2*Math.PI/n;S.disc(ink,x+r*.58*Math.cos(a),y+r*.58*Math.sin(a),r*.42);}S.disc(heart,x,y,r*.20);};
const leaf=(S,x,y,r,a,ink=WHITE)=>{const u=Math.cos(a)*r,v=Math.sin(a)*r;S.trace((m,l,b)=>{m(x-u,y-v);b(x-u*.3-v*.6,y-v*.3+u*.6,x+u*.3-v*.6,y+v*.3+u*.6,x+u,y+v);b(x+u*.3+v*.5,y+v*.3-u*.5,x-u*.3+v*.5,y-v*.3-u*.5,x-u,y-v);},{fill:ink});};

export const TRIM={
 // The show truck: a thin line along the crease that breaks into three waves at the nose, a garden of white blossoms between the wheels,
 // the name of the club and a palm at the tail, three round signs behind the rear wheel.
 'cv-gxj06':{
  art(t){
   const S=studio(t,{front:1.280,wb:2.286,half:2.50,y:.90});
   S.flank(()=>{
    S.line(WHITE,.013,[1.02,.700],[4.58,.720]);
    for(const [i,x] of [1.02,.78,.54].entries())S.trace(S.curve([[x,.700],[x-.070,.712],[x-.115,.772],[x-.175,.782],[x-.205,.735],[x-.170,.704],[x-.140,.728]]),{line:WHITE,w:.026-.002*i});
    // blossoms and leaves, thick as wallpaper, inside a panel that follows the wheel arches
    let q=7;const u=()=>(q=(q*16807)%2147483647)/2147483647;
    for(let i=0;i<13;i++)for(let j=0;j<3;j++){const x=1.80+i*.110+(j%2)*.055,y=.330+j*.105;
     if((i+j)%2)blossom(S,x+(u()-.5)*.03,y+(u()-.5)*.03,.046+u()*.016,u()*6);
     else{leaf(S,x-.020,y+.015,.044,u()*3);leaf(S,x+.026,y-.018,.036,u()*3);S.disc(WHITE,x+.01,y+.046,.009);}}
    for(let i=0;i<9;i++)leaf(S,1.86+i*.158,.282,.050,(i%2?1:-1)*.35);
    // a round sign, a sun with eight rays, a curl
    S.disc(WHITE,4.180,.500,.105);S.line('#a80c78',.016,[4.180,.405],[4.180,.595]);S.line('#a80c78',.016,[4.085,.500],[4.275,.500]);for(const [a,b] of [[-1,-1],[1,-1],[-1,1],[1,1]])S.disc('#a80c78',4.180+a*.045,.500+b*.045,.022);
    for(let i=0;i<4;i++){const a=i*Math.PI/4;S.line(WHITE,.022,[4.420-.070*Math.cos(a),.510-.070*Math.sin(a)],[4.420+.070*Math.cos(a),.510+.070*Math.sin(a)]);}
    S.trace(S.curve([[4.625,.545],[4.580,.560],[4.560,.520],[4.590,.485],[4.630,.500],[4.605,.525]]),{line:WHITE,w:.018});
    blossom(S,.700,.420,.055,.3);blossom(S,.560,.360,.036,1);
    S.cut('SURF CLUB - 21',4.02,.800,.066,WHITE,null,0,{font:'900'});
    S.trace(S.curve([[4.52,.735],[4.545,.800],[4.560,.850]]),{line:WHITE,w:.018});for(const a of [.2,1.2,2.4,3.3])leaf(S,4.560+.045*Math.cos(a),.850+.030*Math.sin(a),.046,a);
   });
   // the roof: lettering between two blossoms
   S.plan(()=>{S.cut('SURF',1.16,.0,.150,WHITE,null,0,{slant:1,turn:Math.PI/2});for(const s of [-1,1])blossom(S,1.16,s*.42,.085,s);S.line(WHITE,.012,[1.33,-.40],[1.33,.40]);});
  },
  after:redline([0,1]),
 },
 // The van: bare plating, violet flames with a red edge that start at the cowl and lick back over the lower body, the years on the panel.
 'cv-p2193':{
  art(t){
   const S=studio(t,{front:.550,wb:2.630,half:2.20,y:.62});
   S.flank(()=>{
    const body=[[1.22,.740],[1.38,.760],[1.50,.800],[1.60,.900],[1.72,1.005],[1.95,1.035],[2.20,1.030],[2.34,.940],[2.46,.800],[2.66,.735],[2.95,.760],[3.60,.780],[3.60,.20],[1.22,.20]];
    S.fire(body,[[[[2.12,.975],[2.40,1.055],[2.62,1.020],[2.86,1.075]],.115],[[[2.26,.880],[2.62,.950],[2.90,.985],[3.12,.965],[3.38,1.050]],.115],[[[2.36,.780],[2.74,.850],[3.02,.875],[3.20,.850],[3.40,.915]],.105]],[{line:RED,w:.020},{fill:VIOLET}]);
    // a tongue of bare metal in the violet of the cowl
    {const p=S.curve([[1.480,.800],[1.500,.700],[1.430,.640],[1.385,.680],[1.440,.760]],true);S.trace(p,{line:RED,w:.016});S.trace(p,{fill:'#c9cfd5'});}
    // the panel, the plate on the door
    S.cut('1969-2009',2.800,1.480,.120,'#5f4aa6',RED,.013,{font:'900',squash:.9});S.cut('1969-2009',2.800,1.480,.120,'#5f4aa6','#f4f2ee',.006,{font:'900',squash:.9});
    S.cut('NATIONALS',2.000,1.050,.082,WHITE,'#3a2a5c',.009,{squash:.86});
    S.fill(RED,[2.255,.915],[2.215,.985,2.10,.960,1.98,.965],[1.86,.970,1.80,.955,1.735,.905],[1.78,.905,1.82,.885,1.86,.880],[2.00,.880,2.10,.895,2.255,.915]);
    S.cut('RACING',1.985,.924,.046,PEARL,null,0,{slant:1});
    S.cut('40',1.985,.775,.140,WHITE,'#3a2a5c',.012);
    S.fill(PEARL,[2.215,.630],[2.215,.672],[1.755,.672],[1.755,.630]);S.cut('YEARS OF CARS',1.985,.651,.030,'#3a2a5c',null,0,{slant:1});
   });
   S.rear(()=>S.fill(VIOLET,[-1,.20],[1,.20],[1,.960],[-1,.960]));
  },
  // wings and boards in violet
  after:several(redline([0,1]),(ctx,kit)=>recoat(ctx,0,(p,c)=>alike(c,BLUE),kit.lin(VIOLET).map(v=>v*.80),kit.C(.16,.05,.89))),
 },
};
