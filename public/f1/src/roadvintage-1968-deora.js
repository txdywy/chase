// The Deora of 1968 (roadvintage-redline.js says how it is made).
import {pack as deora} from './road15f.js?v=2';
import {donorPack} from './road100-donor.js?v=3';
import {original} from './roadvintage-redline.js?v=1';
import {alike} from './road100-fine.js?v=1';
// (the colours of the later boards, and the height where their fins begin)
const BOARD=[[.86,.50,.010],[.80,.120,.008]],LOW=1.07;
export const pack=donorPack([
 original({pack:deora,car:'deora',key:'vintage-6210-us-purple',open:false,
  // (the boards of the American cars have low fins, and one of them is nearer red)
  after:({g,G})=>{for(let k=0;k<g.v.length;k+=17){const c=g.v.slice(k+6,k+9),y=g.v[k+1],d=g.v[k+2]-G.z0;if(g.v[k+16]!==0||d<1.9||!BOARD.some(q=>alike(c,q)))continue;if(alike(c,BOARD[1]))for(let j=0;j<3;j++)g.v[k+6+j]=[.78,.050,.008][j];if(d>3.5&&y>LOW)g.v[k+1]=LOW+(y-LOW)*.45;}},
  dye:[[[.030,.031,.035],'#e6dcc2'],[[.10,.10,.11],'#cabd9c']]}),
]);
