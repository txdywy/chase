// A smooth closed line through hand-set points, for artwork that is drawn point by point after a photograph of the car it belongs to.
// Each point is [distance, height] or [distance, height, 1] where the line has a sharp corner; S turns a distance into the artwork's measure.
export const traced=(S,pts)=>{const n=pts.length,q=j=>pts[(j+n)%n],out=[];
 for(let j=0;j<=n;j++){const [x,y]=q(j);if(!j){out.push([S(x),y]);continue;}
  const a=q(j-1),b=q(j),before=q(j-2),after=q(j+1),p1=a[2]?a:[a[0]+(b[0]-before[0])/6,a[1]+(b[1]-before[1])/6],p2=b[2]?b:[b[0]-(after[0]-a[0])/6,b[1]-(after[1]-a[1])/6];
  out.push([S(p1[0]),p1[1],S(p2[0]),p2[1],S(x),y]);}
 return out;};
