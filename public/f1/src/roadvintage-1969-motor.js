// The bare V8 that the United States Classics of 1969 share (roadvintage-1969-vicky.js, -woody.js): a block on a bell housing, a head a side with a
// sloping lid and four bolts, ribs for its ports, a fluted blower case under a scoop that climbs to its mouth in front, and a distributor behind with
// two leads. Cast in one piece of grey metal. Drawn from photographs of both castings; no scans, no marks.
import {mix,zinc,ZINC} from './roadvintage-1970-tools.js?v=1';
// at: where a point of the Vicky's motor goes in another car (x, height, distance) -> the same.
export const motor=(ctx,kit,tool,at)=>{
 const {C}=kit,{g,close,hi,twin}=ctx,{pick,K,z,face,form,rod,drum}=tool,cast=[zinc,ZINC(C)],F=[0,0,-1],B=[0,0,1],start=g.n,z0=z([0,0,0])[2];
 {form(0,[[.345,.36,.535,.80],[.360,.42,.535,.83],[.835,.42,.535,.83],[.850,.36,.535,.79]],...cast,{e:6,seg:18});
  form(0,[[.840,.210,.545,.700],[.870,.265,.545,.735],[.925,.255,.545,.720],[.955,.200,.545,.690]],...cast,{e:3,seg:18});
  twin(()=>{
   // (the head with its sloping lid, four bolts on it)
   const sec=[[.140,.855],[.205,.868],[.222,.866],[.318,.780],[.327,.765],[.324,.742],[.300,.732],[.200,.735]],d0=.355,d1=.840;face(sec.map(([x,y],i)=>[d0,d0+.012,d1-.012,d1].map((d,j)=>z([x-(j%3?0:.008),y-(j%3?0:i<5?.008:0),d]))),...cast,[.6,.8,0]);
   for(const [d,n] of [[d0,F],[d1,B]]){const r=sec.map(([x,y],i)=>z([x-.008,y-(i<5?.008:0),d]));face([r,r.map(()=>z([.24,.78,d]))],...cast,n);}
   if(hi)for(let j=0;j<4;j++){const d=.438+j*.112;const o=[.280,.8215,d],c=.67,s=.74,r=.017,k=pick(9,7,4,4),ring=(q,h)=>K(k,0,2*Math.PI).map(a=>z([o[0]+c*h+s*q*Math.cos(a),o[1]+s*h-c*q*Math.cos(a),d+q*Math.sin(a)]));if(close)face([ring(r,-.004),ring(r*.92,.009),ring(.0005,.014)],...cast,[c,s,0]);
    // (a port under it: a thick half-round rib that tapers inwards to its foot)
    g.tube([[.292,.735],[.286,.690],[.262,.620],[.235,.560]].map(([x,y])=>z([x,y,.420+j*.122])),.026,.026,{sides:pick(10,7,5,4),c:cast[0],m:cast[1],up:[0,0,1],scale:[1,1,.9,.7]});}
   // (two pegs on each lid's inner edge)
   if(hi)for(const d of [.480,.706])drum([.172,.850,d],'y',[[.024,0],[.023,.045],[.016,.052],[.0005,.053]],...cast,pick(12,8,5,4));
  });
  // (the blower: a ribbed case under a scoop whose mouth flares to the front)
  form(0,[[.396,.232,.84,.980],[.408,.252,.84,1.000],[.645,.252,.84,1.000],[.658,.232,.84,.982]],...cast,{e:9,seg:22});form(0,[[.376,.300,.835,.870],[.388,.318,.835,.882],[.655,.318,.835,.882],[.667,.300,.835,.870]],...cast,{e:10,seg:20});
  if(hi)twin(()=>{for(let j=0;j<4;j++)form(.127,[[.416+j*.060,.014,.880,.965],[.426+j*.060,.022,.880,.972],[.446+j*.060,.022,.880,.972],[.456+j*.060,.014,.880,.965]],...cast,{e:3,seg:8});});
  // (the scoop: a hood that climbs to its narrow mouth in front, its flanks hollow, spreading to the case)
  {const S=[[.392,.058,1.090,.114],[.398,.059,1.092,.114],[.45,.056,1.083,.112],[.54,.050,1.070,.108],[.615,.042,1.056,.100],[.638,.034,1.044,.092]],row=(q,o=0)=>S.map(([d,w,y,b])=>z([mix(b,w,q**.62)-o,mix(.998,y,q)-o*.3,d]));
   twin(()=>{face([row(0),row(.18),row(.4),row(.7),row(.93),row(1,.006),S.map(([d,,y])=>z([0,y-.002,d]))],...cast,[.7,.7,0]);
    for(const [i,n] of [[0,F],[5,B]]){const q=[0,.18,.4,.7,.93,1].map(v=>{const [d,w,y,b]=S[i];return z([mix(b,w,v**.62),mix(.998,y,v),d]);});face([q,q.map(p=>[0,p[1],p[2]])],...cast,n);}});}
  // (the round cover of the drive in front, the distributor behind with its two leads)
  form(0,[[.326,.110,.60,.945],[.336,.138,.60,.970],[.392,.146,.60,.978]],...cast,{e:2.4,seg:20});
  if(hi){drum([0,.830,.790],'y',[[.040,0],[.040,.048],[.030,.060],[.030,.092],[.018,.104],[.0005,.106]],...cast,pick(16,11,6,5));twin(()=>rod([[.020,.915,.790],[.075,.910,.780],[.122,.895,.762]],.011,...cast,pick(6,5,4,4)));}}
 if(at)for(let i=start;i<g.n;i++){const k=i*17,p=at(g.v[k],g.v[k+1],g.v[k+2]-z0);g.v[k]=p[0];g.v[k+1]=p[1];g.v[k+2]=p[2]+z0;}
};
