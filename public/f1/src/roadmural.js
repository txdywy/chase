// The valkyrie painted down the flanks of the S2000: an original figure, drawn here in curves, after the
// airbrushed comic-style portraits that street-racing cars of the early 2000s wore on their doors.
// Metres throughout, like the other artwork (roadpaint.js): z from the middle of the wheelbase, height.
const mix=(a,b,t)=>a+(b-a)*t;
export function valkyrie({c,fill,line,disc,word,both,top,tail,sides,X,Y,metre},K){
 // A closed or open Catmull-Rom curve through the points, as Bezier pieces for the canvas.
 const trace=(pts,closed)=>{
  const n=pts.length,at=i=>closed?pts[(i+n)%n]:pts[Math.max(0,Math.min(n-1,i))];
  c.beginPath();c.moveTo(X(pts[0][0]),Y(pts[0][1]));
  for(let i=0;i<(closed?n:n-1);i++){
   const [a,b,d,e]=[at(i-1),at(i),at(i+1),at(i+2)];
   c.bezierCurveTo(X(b[0]+(d[0]-a[0])/6),Y(b[1]+(d[1]-a[1])/6),X(d[0]-(e[0]-b[0])/6),Y(d[1]-(e[1]-b[1])/6),X(d[0]),Y(d[1]));
  }
  if(closed)c.closePath();
 };
 const ramp=(cols,[x0,y0],[x1,y1])=>{const g=c.createLinearGradient(X(x0),Y(y0),X(x1),Y(y1));cols.forEach((k,i)=>g.addColorStop(i/(cols.length-1),k));return g;};
 const shape=(pts,col,w=.004,ink=K.ink)=>{trace(pts,true);c.fillStyle=col;c.fill();if(w){c.strokeStyle=ink;c.lineWidth=w*metre;c.lineJoin='round';c.stroke();}};
 const stroke=(pts,col,w)=>{trace(pts,false);c.strokeStyle=col;c.lineWidth=w*metre;c.lineCap=c.lineJoin='round';c.stroke();};
 // A lock of hair or a stroke of the brush: a spine that swells to `w` and runs out to a point.
 const lock=(spine,w,col,ink=.0035,swell=.35)=>{
  const n=spine.length,left=[],right=[];
  spine.forEach(([x,y],i)=>{
   const a=spine[Math.max(0,i-1)],b=spine[Math.min(n-1,i+1)],l=Math.hypot(b[0]-a[0],b[1]-a[1])||1,t=i/(n-1);
   const r=w/2*(t<swell?mix(ink?.55:.08,1,Math.sin(t/swell*Math.PI/2)):Math.pow(1-(t-swell)/(1-swell),.8));
   left.push([x-(b[1]-a[1])/l*r,y+(b[0]-a[0])/l*r]);right.push([x+(b[1]-a[1])/l*r,y-(b[0]-a[0])/l*r]);
  });
  shape([...left.slice(0,-1),spine[n-1],...right.slice(0,-1).reverse()],col,ink);
 };
 // One feather: from its root along an angle, blunt-ended, with a quill.
 const feather=(x,y,a,l,w,col,ink=.003)=>{
  const at=(u,v)=>[x+l*u*Math.cos(a)-w*v*Math.sin(a)-l*.10*u*u*Math.sin(a),y+l*u*Math.sin(a)+w*v*Math.cos(a)+l*.10*u*u*Math.cos(a)];
  shape([at(0,-.18),at(.35,-.48),at(.75,-.46),at(.96,-.20),at(1,.08),at(.88,.36),at(.5,.50),at(.15,.34)],col,ink);
  if(ink)stroke([at(.12,.03),at(.5,.04),at(.82,.03)],K.plume[2],.0022);
 };
 // A spread wing: rows of feathers, the long ones underneath.
 const wing=(x,y,a,size,n=7,turn=1)=>{
  for(const [row,len,shade] of [[0,1,1],[1,.66,0]])for(let i=n-1;i>=0;i--){
   const t=i/(n-1),b=a+turn*(t*.95-.12*row),l=size*len*(1-.50*t);
   feather(x+turn*0+Math.cos(a)*size*.10*t,y+Math.sin(a)*size*.04*t,b,l,size*.17,ramp([K.plume[shade],K.plume[shade],K.plume[shade+1]],[x,y],[x+l*Math.cos(b),y+l*Math.sin(b)]));
  }
 };
 const petal=(x,y,r,a)=>{const at=(u,v)=>[x+r*(u*Math.cos(a)-v*Math.sin(a)),y+r*(u*Math.sin(a)+v*Math.cos(a))];shape([at(-1,0),at(-.2,.55),at(.8,.42),at(.62,0),at(.8,-.42),at(-.2,-.55)],K.plume[0],0);};
 const star=(x,y,r)=>fill(K.glow,[x,y+r],[x+r*.16,y+r*.16],[x+r*.7,y],[x+r*.16,y-r*.16],[x,y-r],[x-r*.16,y-r*.16],[x-r*.7,y],[x-r*.16,y+r*.16]);

 both(()=>{
  // Brush strokes of speed along the sill and over the front wing.
  lock([[-1.80,.50],[-1.30,.700],[-.70,.640],[-.10,.44],[.95,.285]],.12,K.flash,0,.5);
  lock([[-1.60,.62],[-1.20,.745],[-.70,.70],[-.35,.60]],.030,K.glow,0,.5);
  lock([[-.88,.235],[-.30,.300],[.35,.265],[.95,.250]],.050,K.glow,0,.5);
  lock([[1.95,.52],[1.70,.66],[1.20,.745],[.55,.70],[.10,.55]],.13,K.flash,0,.5);

  // Her wing, folded back along the rear quarter.
  wing(.30,.36,.10,1.06,7,.62);

  // Hair streaming out behind her: broad locks with finer ones laid between them.
  const H=(a,b,cols=K.hair)=>ramp(cols,a,b);
  const mane=[[.080,[[-.10,.60],[.08,.500],[.24,.400],[.40,.330],[.60,.310],[.80,.345]]],[.100,[[-.10,.62],[.10,.565],[.30,.475],[.52,.470],[.74,.530],[.94,.545]]],
   [.120,[[-.10,.66],[.12,.660],[.36,.590],[.62,.630],[.92,.690],[1.24,.680]]],[.115,[[-.12,.70],[.12,.735],[.40,.700],[.72,.745],[1.10,.750],[1.52,.785]]],
   [.050,[[-.08,.55],[.10,.440],[.24,.320],[.36,.262],[.50,.255]]],[.050,[[-.05,.60],[.16,.520],[.38,.415],[.60,.415],[.76,.450]]],[.052,[[-.05,.64],[.18,.615],[.42,.535],[.70,.575],[1.02,.610]]],
   [.050,[[-.05,.69],[.20,.700],[.48,.650],[.82,.705],[1.22,.728]]],[.036,[[-.05,.72],[.20,.770],[.50,.745],[.85,.780],[1.20,.790]]]];
  for(const [w,p] of mane){
   lock(p,w,H(p[0],p.at(-1)),.0042,.34);
   if(w>.07)for(const [d,k,q] of [[.24,K.hair[2],.0032],[-.02,K.hair[2],.0026],[-.24,K.hair[1],.0042]])stroke(p.slice(1,-1).map(([x,y],i)=>[x,y+w*d*(1-.22*i)]),k,q);
  }

  // From here on a head of about 27 cm, in its own units: P(u, v), one unit is half the height of the face.
  const o=[-.130,.572],s=.134,P=(u,v)=>[o[0]+u*s,o[1]+v*s],Q=a=>a.map(([u,v])=>P(u,v)),px=w=>w*s;
  // Neck, gorget and shoulder plates.
  shape(Q([[-.25,-.8],[-.22,-1.45],[-.45,-1.75],[.75,-1.75],[.46,-1.40],[.42,-.6]]),ramp([K.skin[1],K.skin[2]],P(-.3,-1),P(.5,-1.5)),.0035);
  shape(Q([[-.55,-1.55],[-.05,-1.92],[.62,-1.50],[1.15,-1.75],[1.75,-2.10],[1.95,-2.75],[-1.35,-2.75],[-1.20,-2.10],[-.90,-1.78]]),ramp(K.steel,P(-.6,-1.5),P(1,-2.8)),.0045);
  shape(Q([[-.60,-1.50],[-.05,-1.88],[.66,-1.44],[.74,-1.60],[-.05,-2.12],[-.72,-1.66]]),ramp(K.gold,P(-.5,-1.4),P(.6,-2)),.0035);
  shape(Q([[.95,-1.62],[1.55,-1.60],[2.05,-1.98],[2.20,-2.62],[1.70,-2.40],[1.20,-2.30],[.90,-2.05]]),ramp(K.steel,P(1,-1.6),P(2.1,-2.6)),.0045);
  stroke(Q([[1.00,-1.98],[1.45,-2.04],[1.95,-2.36]]),K.gold[1],.0075);stroke(Q([[1.08,-1.74],[1.52,-1.72],[1.90,-1.98]]),K.steel[0],.0050);
  shape(Q([[-1.02,-1.72],[-1.42,-1.98],[-1.52,-2.60],[-1.15,-2.40],[-.86,-2.02]]),ramp(K.steel,P(-1,-1.7),P(-1.5,-2.6)),.0045);
  shape(Q([[-.05,-2.10],[.12,-2.30],[-.05,-2.52],[-.22,-2.30]]),K.eye[1],.0035);disc('#ffffff',...P(-.09,-2.24),px(.045));

  // Back of the head, ear side locks.
  shape(Q([[-.72,.55],[-.45,1.12],[.15,1.32],[.78,1.05],[1.10,.40],[1.12,-.35],[.90,-.95],[.55,-.70],[.60,.10],[-.55,.30]]),H(P(0,1.2),P(1,-.9)),.0045);

  // Face, turned a little towards the front of the car.
  shape(Q([[-.80,.30],[-.80,-.10],[-.70,-.45],[-.45,-.80],[-.20,-1.02],[-.02,-1.02],[.28,-.80],[.60,-.42],[.76,.02],[.72,.55],[.10,.95],[-.60,.80]]),ramp(K.skin,P(-.7,.4),P(.8,-.9)),.0045);
  // shade under the fringe and blush
  shape(Q([[-.76,.30],[-.40,.18],[.10,.26],[.66,.10],[.72,.55],[.10,.80],[-.66,.70]]),K.skin[2],0);
  for(const [u,v,r] of [[-.56,-.42,.15],[.36,-.42,.18]]){const g=c.createRadialGradient(X(P(u,v)[0]),Y(P(u,v)[1]),0,X(P(u,v)[0]),Y(P(u,v)[1]),px(r*1.5)*metre);g.addColorStop(0,K.blush+'cc');g.addColorStop(1,K.blush+'00');c.fillStyle=g;c.beginPath();c.arc(X(P(u,v)[0]),Y(P(u,v)[1]),px(r*1.5)*metre,0,7);c.fill();}
  // Eyes: sharp upper lids, tall irises lit from below.
  for(const [u,w,k] of [[-.46,.21,-1],[.26,.27,1]]){
   const v=-.10,white=Q([[u-w,v+.02],[u-w*.55,v+.20],[u+w*.25,v+.22],[u+w,v+.08],[u+w*.62,v-.17],[u-w*.45,v-.18]]);
   shape(white,'#fffdfd',0);
   c.save();trace(white,true);c.clip();
   const e=P(u-.03,v+.01);
   c.beginPath();c.ellipse(X(e[0]),Y(e[1]),px(.150)*metre,px(.215)*metre,0,0,7);c.fillStyle=ramp(K.eye,P(u,v+.2),P(u,v-.2));c.fill();c.strokeStyle=K.ink;c.lineWidth=px(.03)*metre;c.stroke();
   c.beginPath();c.ellipse(X(e[0]),Y(e[1]),px(.062)*metre,px(.100)*metre,0,0,7);c.fillStyle=K.ink;c.fill();
   disc('#ffffff',...P(u-.085,v+.095),px(.052));disc('#ffffff',...P(u+.045,v-.085),px(.028));
   c.restore();
   stroke(Q([[u-w*1.02,v+.00],[u-w*.55,v+.205],[u+w*.25,v+.235],[u+w*1.02,v+.09]]),K.ink,px(.062));
   // lashes at the outer corner, a fine lower lid, the brow
   const q=k>0?[[u+w*.8,v+.15],[u+w*1.12,v+.09],[u+w*1.42,v+.20]]:[[u-w*.8,v+.12],[u-w*1.08,v+.04],[u-w*1.32,v+.13]];
   lock(Q(q),px(.09),K.ink,0,.4);
   stroke(Q([[u-w*.35,v-.195],[u+w*.2,v-.205],[u+w*.62,v-.165]]),K.lips[1],px(.022));
   stroke(Q(k>0?[[u-w*.95,v+.36],[u-w*.1,v+.47],[u+w*1.0,v+.36]]:[[u-w*.85,v+.36],[u+w*.1,v+.45],[u+w*.95,v+.35]]),K.lips[1],px(.045));
  }
  stroke(Q([[-.17,-.36],[-.215,-.455],[-.155,-.475]]),K.lips[1],px(.030));
  // Lips: a small closed smile.
  shape(Q([[-.29,-.660],[-.19,-.625],[-.135,-.640],[-.08,-.622],[.06,-.650],[-.03,-.735],[-.14,-.755],[-.23,-.725]]),K.lips[0],0);
  stroke(Q([[-.31,-.655],[-.14,-.680],[.09,-.635]]),K.lips[1],px(.024));stroke(Q([[-.17,-.715],[-.09,-.715]]),'#ffd0df',px(.025));

  // Fringe swept back from a parting over the near eye, and a long lock in front of the ear.
  const F=H(P(-.3,1.1),P(.3,.1),[K.hair[0],K.hair[0],K.hair[1]]);
  lock(Q([[.62,.70],[.80,.20],[.78,-.40],[.92,-.95],[.78,-1.50]]),px(.34),H(P(.6,.8),P(.8,-1.5)),.0040,.35);
  lock(Q([[-.70,.62],[-.92,.20],[-.90,-.35],[-1.05,-.85]]),px(.24),H(P(-.7,.6),P(-1,-.9)),.0040,.35);
  lock(Q([[-.15,1.02],[-.55,.72],[-.74,.38],[-.72,.12]]),px(.36),F,.0038,.35);
  lock(Q([[-.10,1.04],[-.32,.70],[-.40,.38],[-.33,.14]]),px(.34),F,.0038,.35);
  lock(Q([[-.05,1.05],[.05,.72],[.03,.42],[-.08,.20]]),px(.36),F,.0038,.35);
  lock(Q([[-.02,1.05],[.34,.76],[.42,.42],[.34,.18]]),px(.38),F,.0038,.35);
  lock(Q([[.02,1.05],[.58,.80],[.78,.42],[.74,.08]]),px(.36),F,.0038,.35);

  // Helm: a gold circlet that dips to a point over the brow, a crest, and a wing at the temple.
  shape(Q([[-.80,.66],[-.52,.86],[-.16,.74],[.24,.90],[.92,.64],[.98,.84],[.62,1.22],[.05,1.46],[-.48,1.26],[-.78,.92]]),ramp(K.steel,P(-.5,1.4),P(.9,.7)),.0045);
  stroke(Q([[-.50,1.12],[-.05,1.32],[.50,1.18]]),'#ffffff',px(.055));
  shape(Q([[-.86,.60],[-.50,.78],[-.17,.52],[.22,.82],[.95,.54],[1.00,.72],[.26,1.02],[-.16,.80],[-.52,.98],[-.86,.78]]),ramp(K.gold,P(-.4,1),P(.4,.5)),.0040);
  shape(Q([[-.17,.98],[-.06,.78],[-.17,.56],[-.28,.78]]),K.eye[1],.0035);disc('#ffffff',...P(-.20,.84),px(.040));
  wing(...P(.62,.80),.30,.250,6,.85);
  shape(Q([[.62,1.08],[.88,.84],[.66,.56],[.42,.82]]),ramp(K.gold,P(.5,1),P(.8,.6)),.0040);
  disc(K.eye[1],...P(.65,.82),px(.085));disc('#ffffff',...P(.62,.86),px(.03));

  // Petals and glints on the wind, and her name along the sill.
  for(const [x,y,r,a] of [[-.62,.700,.020,.4],[-.50,.43,.024,-.5],[-.74,.50,.016,1.1],[.72,.400,.018,.3],[1.62,.620,.020,-.2],[1.42,.560,.015,.8],[-1.70,.60,.015,.2]])petal(x,y,r,a);
  for(const [x,y,r] of [[-.56,.560,.046],[.66,.745,.030],[1.80,.720,.040],[-.70,.330,.028]])star(x,y,r);
  c.save();c.shadowColor=K.ink;c.shadowBlur=0;c.shadowOffsetX=.008*metre;c.shadowOffsetY=.008*metre;word('VALKYRIE',.42,.222,.062,K.word,{slant:1});c.restore();
 });

 top(()=>{
  // Bonnet: a pair of wings opening from a jewel, a blade of light down the middle; two strokes on the boot.
  const x0=-1.18;
  sides(s=>{
   for(let i=0;i<6;i++){const t=i/5,a=s*(1.32-.98*t),l=.50-.10*t+(i===0?-.06:0);
    // (the plan view has z across and the car's width down: feathers are drawn directly in it)
    const at=(u,v)=>[x0+.02+l*u*Math.cos(a)-s*.075*v*Math.sin(Math.abs(a)),s*.03+l*u*Math.sin(a)+s*.075*v*Math.cos(a)];
    shape([at(0,-.15),at(.4,-.5),at(.8,-.45),at(1,0),at(.8,.45),at(.35,.42)],i%2?K.plume[1]:K.plume[0],.0045);stroke([at(.15,0),at(.8,0)],K.plume[2],.003);}
   // swirls curling off the wings towards the lamps
   const curl=(x,y,r,a,turns,w,col)=>lock(Array.from({length:22},(_,i)=>{const t=i/21,q=a+s*turns*t*Math.PI*2,k=r*(1-.80*t);return [x+k*Math.cos(q),s*y+k*Math.sin(q)];}),w,col,0,.30);
   curl(-1.50,.40,.135,s*-.6,1.15,.034,K.flash);curl(-1.50,.40,.110,s*-.4,1.05,.012,K.glow);curl(-.98,.50,.080,s*2.4,1.1,.022,K.flash);
   lock([[-1.92,s*.10],[-1.60,s*.20],[-1.30,s*.34],[-1.10,s*.50]],.045,K.flash,0,.5);
   lock([[1.25,s*.18],[1.55,s*.30],[1.68,s*.34],[1.78,s*.36]],.06,K.flash,0,.5);lock([[1.30,s*.12],[1.55,s*.22],[1.75,s*.27]],.022,K.glow,0,.5);
  });
  fill(K.gold[1],[x0-.52,0],[x0-.05,.040],[x0+.42,0],[x0-.05,-.040]);fill(K.gold[0],[x0-.52,0],[x0-.05,.040],[x0+.42,0]);
  shape([[x0-.13,0],[x0-.02,.075],[x0+.09,0],[x0-.02,-.075]],ramp(K.gold,[x0,-.07],[x0,.07]),.0045);shape([[x0-.08,0],[x0-.02,.042],[x0+.04,0],[x0-.02,-.042]],K.eye[1],.003);
 });
 tail(()=>{word('VALKYRIE',0,.800,.048,K.word,{slant:1});});
}
