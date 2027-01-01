// Convention cars, set n: artwork and trim, from photographs of each car.
import {studio,redline,branded,glazed,several} from './roadconv-kit.js?v=2';
import {clubTools} from './roadclub.js?v=5';
import {forms26} from './road26.js?v=4';
import {recoat,alike,sift} from './road100-fine.js?v=1';
import {nuts,rings,plate} from './roadrlc-kit.js?v=2';
import {rims,bare} from './roadhouse.js?v=2';
import {coupeBay} from './road13.js?v=5';
import {STRIDE,lin} from './mesh.js?v=5';
const unit=t=>Math.min(1,Math.max(0,t)),smooth=t=>unit(t)**2*(3-2*unit(t)),mix=(a,b,t)=>a+(b-a)*t,WHITE=[.86,.85,.81];
// (what shows below a closed hind wing of the arch behind it, in the colour of the car)
const hemmed=(rear,y)=>ctx=>sift(ctx,0,(p,c)=>alike(c.slice(0,3),ctx.paint)&&p.every(q=>q[0]>.80&&q[1]<y&&Math.abs(q[2]-rear)<.30));
const near=f=>(ctx,...a)=>{if(ctx.close)f(ctx,...a);};
const rect=(a,b,c,d)=>[[a,b],[c,b],[c,d],[a,d]];

// ==== the lead sled of 1990: wheels well forward, a low roof that runs out into two fins with a lip between them, teeth behind the bumper ====
const PP={front:.56,wb:2.92,rake:0,half:2.60,y:.84};
// The line of the wings: level from the lamp to the door, down in a step behind it, then a slow fall to the end of the fin.
const LINE=[[0,.790],[1.00,.812],[1.42,.812],[1.90,.796],[2.20,.735],[2.42,.690],[2.70,.680],[3.50,.660],[4.20,.590],[4.56,.510],[4.95,.330]];
const along=(rows,d)=>{let k=1;while(k<rows.length-1&&d>rows[k][0])k++;const [a,p]=rows[k-1],[b,q]=rows[k];return mix(p,q,smooth((d-a)/(b-a)));};
const swept=(line,heel)=>(d,y,{w,t,top,axles})=>{
  const [f]=axles,q=Math.hypot(d-f[0],Math.max(0,y-f[1]))-f[1],o=.012*smooth((.070-q)/.050)*smooth((top-.010-y)/.09);
  const fall=.022*smooth((along(line,d)+.055-y)/.130)*smooth((d-.10)/.30)*(1-.5*smooth((d-4.3)/.6)),foot=heel+1.5*Math.max(0,.52-y),hip=.012*smooth((d-foot)/.10)*smooth((.60-y)/.10);
  return w-.018+fall+hip+.004*Math.sin(Math.PI*Math.min(1,t*1.15))-.060*t**3+o;
 };
const SLED={front:PP.front,cuts:[[0,.03,.07,.12,.19,.28,.37,.46,.56,.66,.77,.88,1],[0,.10,.22,.34,.44,.52,.60,.68,.76,.86,1]],
 sideWidth:swept(LINE,2.62),
 body:[[0,.780,.725,.760],[.04,.826,.768,.820],[.12,.868,.806,.870],[.30,.906,.828,.910],[.60,.944,.842,.934],[1.00,.984,.858,.944],[1.18,1.000,.878,.947],[1.40,1.016,.944,.950],[1.70,1.028,.970,.950],[2.10,1.028,.968,.950],[2.60,1.024,.964,.952],[3.00,1.016,.962,.956],[3.40,.996,.954,.958],[3.80,.950,.930,.950],[4.10,.880,.888,.934],[4.35,.784,.812,.908],[4.55,.686,.724,.880],[4.75,.572,.606,.838],[4.90,.478,.490,.790],[4.980,.430,.432,.744]],
 roof:[[1.420,1.050],[1.520,1.128],[1.620,1.196],[1.740,1.252],[1.900,1.286],[2.150,1.302],[2.500,1.290],[2.900,1.240],[3.200,1.180],[3.500,1.106],[3.760,1.030],[3.960,.966],[4.070,.930]],
 cabin:{oval:.16,a:1.390,b:1.760,c:3.420,d:4.030,drop:.86,header:.090}};
// (the lid of the donor, hung for this lower body)
const LIDDED={open:false,opens:(kit,api)=>coupeBay(kit,api,{LID:1.340,EDGE:d=>mix(.255,.620,smooth((d+.05)/1.35)),half:.250,high:.948,lip:9,D:.010,Y:.0,start:.140,shelf:-.050})};
// What the casting does not have: the donor's whole face and tail, the bright lines round its glass and along its sills.
const gone=(p,c,kit)=>{if(p.every(([x,y,d])=>y>.90&&d>3.45&&d<4.13)&&!alike(c.slice(0,3),[.004,.005,.007]))return true;const all=f=>p.every(f),bright=alike(c.slice(0,3),kit.steel);
 return bright&&all(([x,y,d])=>d<.80&&y<.45&&x>.6)|| all(([x,y,d])=>d<.36&&y<.80)||all(([x,y,d])=>d>4.62&&y<.60)||bright&&all(([x,y,d])=>y>.90&&d>1.3)||bright&&all(([x,y,d])=>x>.60&&y<.32&&d>1.0);};
const sled=({post='paint',lens=[.80,.80,.78],plate='LOW 49',metal,back,nose}={})=>(ctx,kit,{tag})=>{
 const {g,G,hero,close,hi,far,paint,PAINT,bonnet,side,dz,line,twin,blob,prow,stern}=ctx,{C,CHROME,LIGHT,LENS,grille,seal,range,grid,tint}=kit,{lamp,drum}=clubTools(kit).shop(ctx);
 const steel=metal?lin(metal):kit.steel,chrome=[steel,CHROME],n=hero?20:close?14:hi?8:4,deep=[.010,.011,.013];
 const beam=(f,b,sec,c,m,shape)=>grid(g,range(n,t=>{const u=b*t;return sec.map(s=>{const [y,l]=shape(u,s);return f(u,y,l);});}),c,m,(sec[0][0]<sec.at(-1)[0])!==(f===stern));
 twin(()=>{
  // ---- the mouth: broad, its upper edge bowed, a row of fat teeth in two halves ----
  blob(prow,[[-.02,.330,.592],[.400,.330,.586],[.600,.330,.572],[.690,.340,.540]],deep,grille,.004,{n,across:hi?4:2,r0:0,r1:.040,rim:hi&&[.010,...chrome,.012]});
  const N=close?5:3;if(hi)for(let j=0;j<N;j++){const x=close?.036+j*.140:.06+j*.24,w=close?.046:.075,top=.582-.030*smooth((x-.35)/.35);
   blob(prow,[[x-w,.480,top-.02],[x-w*.5,.466,top],[x+w*.5,.466,top],[x+w,.480,top-.02]],...chrome,.040,{n:close?8:4,across:close?5:3,r0:.02,r1:.02});
   if(close)blob(prow,[[x-w,.372,.450],[x-w*.5,.360,.466],[x+w*.5,.360,.466],[x+w,.372,.450]],...chrome,.052,{n:close?8:4,across:close?4:3,r0:.02,r1:.02});}
  // the lip of the bonnet over it, and small lamps let into the ends of the wings
  if(hi)line(prow,[[0,.612],[.300,.616],[.480,.640],[.560,.690],[.590,.745]],.0060,tint(paint,.35),seal,.003);
  {const x=.700,y=.660,p=prow(x,y,0);lamp([x,y,p[2]-dz(0)+.004],[.20,.04,-1],.072,{ring:nose?lin(nose):paint,c:lens,out:.018,bucket:.04});}
  // the bumper: one plain deep bar from wheel to wheel
  beam(prow,.985,!hi?[[.372,.010],[.300,.094],[.226,.0]]:[[.378,-.004],[.374,.060],[.352,.090],[.300,.100],[.254,.090],[.230,.060],[.226,-.004]],...chrome,(u,[y,l])=>{const k=smooth((u-.74)/.25);return [y,l>0?l*mix(1,.55,k)*(.25+.75*smooth((.995-u)/.05)):l];});
  // ---- the tail: a lip of the body's own between the fins, a bright gap before it, a lamp in each corner ----
  if(!far){
   grid(g,range(hi?8:3,t=>{const x=.560*t;return [4.400,4.420,4.520,4.545].map((d,i)=>{const p=bonnet(d,x);return [p[0],p[1]+[.002,.005,.005,.002][i],p[2]];});}),...chrome,true);
   grid(g,range(hi?10:4,t=>{const x=.600*t,f=1-.5*smooth((x-.50)/.10);return [[4.530,.002],[4.532,.050],[4.548,.062],[4.70,.046],[4.86,.018],[4.93,.002]].map(([d,l])=>{const p=bonnet(d,x);return [p[0],p[1]+l*f,p[2]];});}),paint,PAINT,true);
  }
  // ---- painted corners: the post beside the screen, the round ends of the slot behind ----
  if(!far){
   const P=(d,y,l)=>{const q=ctx.pane(d,Math.min(y,ctx.rail(d)[1]-.002));return [q[0]+l,q[1],q[2]];};
   grid(g,range(hi?6:3,t=>{const y=mix(1.000,1.235,t);return [mix(1.38,1.60,t),mix(1.520,1.755,t)].map(d=>P(d,y,.007));}),paint,PAINT,true);
   // (the sheet behind the slot, its edge bowed)
   const Q=(t,u,l)=>{const p=ctx.screen(2,t,u);return [p[0],p[1]+l*.8,p[2]+l*.5];};
   grid(g,[[.545,.004],[.565,.016],[.66,.018],[.76,.022],[.87,.026],[.985,.026],[1.045,.016]].map(([t,l])=>range(close?10:hi?5:2,u=>Q(t,u,l))),back?lin(back):paint,PAINT);
  }
  blob(stern,[[.560,.370,.420],[.576,.362,.428],[.690,.362,.428],[.706,.370,.418]],[.74,.030,.022],LIGHT,.014,{n:close?10:5,across:close?5:3,r0:.012,r1:.012});
  // ---- flank: the plated pipe under the sill with its turned end, the guard at the foot of the hind wing ----
  const d1=2.960,X=d=>side(d,.215,0)[0]-.020;
  grid(g,range(close?20:hi?8:3,t=>range(hi?8:4,u=>{const q=(u*.5)*2*Math.PI-Math.PI/2,d=mix(.960,d1,t);return [X(d)+.034*Math.cos(q)*mix(.5,1,smooth(t/.04)),.180+.028*Math.sin(q),dz(d)];})),...chrome);
  if(far)return;
  drum([X(d1),.176,d1],'z',[[.030,-.02],[.042,-.005],[.047,.030],[.045,.080],[.034,.098],[.0005,.100]],...chrome,close?16:8);
  if(hi)for(let j=0;j<4;j+=close?1:2){const d=2.700+j*.090,y=.490-j*.072;blob(side,[[d-.040,y-.012,y+.014],[d-.030,y-.018,y+.020],[d+.040,y-.022,y+.012],[d+.052,y-.018,y+.004]],...(post==='chrome'?chrome:[steel,CHROME]),.012,{n:4,across:3,r0:.006,r1:.006});}
 });
 if(back)recoat(ctx,0,([x,y,d],c)=>x<.70&&y>.80&&d>3.92&&d<4.16&&alike(c,paint),lin(back),PAINT);
 if(hero&&plate)tag(ctx,.330,stern(0,.330,.010)[2],1,plate,[.012,.012,.013],[.86,.86,.84],.180,.050);
};
// Points in centimetres, "x y,x y", from the photographs; m: the same moved, stretched or turned over.
const cm=(s,m=p=>p)=>s.split(',').map(q=>m(q.trim().split(' ').map(v=>v/100)));
// One licked shape after another: outlines and ribbons ([points, width at the root]) that share an edge.
const forge=({trace,curve,fire},shapes,licks,styles)=>{for(const o of styles){for(const q of shapes)trace(curve(q,true),o);if(licks.length)fire(null,licks,[o]);}};

// A ribbon through points that comes to a point at both ends; w: its width, at: where it is widest.
const strand=(pts,w,at=.35)=>{
 const n=pts.length,P=i=>pts[Math.max(0,Math.min(n-1,i))],spot=u=>{const v=Math.min(n-1.0001,Math.max(0,u)*(n-1)),i=Math.floor(v),f=v-i,[p,q,r,z]=[P(i-1),P(i),P(i+1),P(i+2)];return [0,1].map(k=>.5*(2*q[k]+(r[k]-p[k])*f+(2*p[k]-5*q[k]+4*r[k]-z[k])*f*f+(3*q[k]-p[k]-3*r[k]+z[k])*f**3));};
 const L=[],R=[],N=30;for(let i=0;i<=N;i++){const u=i/N,[x,y]=spot(u),[a,b]=spot(u-.012),[d,e]=spot(Math.min(1,u+.012)),l=Math.hypot(d-a,e-b)||1,g=w/2*(u<at?Math.sqrt(Math.max(0,1-(1-u/at)**2)):1-((u-at)/(1-at))**2);L.push([x-(e-b)/l*g,y+(d-a)/l*g]);R.push([x+(e-b)/l*g,y-(d-a)/l*g]);}
 const q=[...L,...R.reverse()];return (m,l)=>{m(...q[0]);for(const k of q.slice(1))l(...k);l(...q[0]);};
};
const weave=({trace,curve},shapes,strands,styles)=>{for(const o of styles){for(const q of shapes)trace(curve(q,true),o);for(const q of strands)trace(strand(...q),o);}};

// ---- 15th show: silver tongues over violet ones, on the front wing and again on the hind one, read off the yellow car's side ----
// (outline, light, violet: closed runs of distance and height in steps of 2 mm; what lies inside two of them is open again)
const TONGUE=['2208 51 2208 115 2206 121 2209 126 2210 137 2226 150 2244 151 2274 146 2302 147 2298 153 2296 162 2308 172 2344 171 2372 165 2394 163 2402 159 2409 162 2401 169 2378 175 2361 185 2360 189 2368 194 2371 200 2370 203 2362 207 2308 213 2250 210 2232 216 2224 215 2204 220 2194 219 2186 223 2172 222 2169 231 2174 233 2194 232 2204 228 2232 234 2270 233 2313 226 2362 226 2376 231 2380 237 2366 242 2356 250 2324 259 2276 259 2252 256 2244 261 2228 262 2214 267 2196 268 2190 270 2182 280 2183 284 2174 287 2168 296 2150 303 2126 316 2082 326 2050 326 2007 317 1986 317 1970 315 1948 322 1938 321 1907 311 1906 307 1900 304 1854 302 1823 312 1819 315 1820 320 1817 324 1782 333 1754 334 1712 332 1703 326 1704 322 1684 312 1675 305 1700 300 1704 297 1704 291 1678 272 1658 271 1655 276 1662 285 1662 287 1652 289 1620 286 1610 289 1609 295 1612 302 1630 311 1650 324 1664 328 1674 326 1676 328 1674 332 1666 331 1638 334 1616 331 1594 332 1562 326 1520 333 1510 332 1499 338 1492 338 1490 320 1491 154 1688 52 2123 52 2123 116 2136 121 2146 128 2162 131 2176 138 2186 134 2183 117 2183 52|1014 51 1014 117 1018 123 1012 131 1009 153 1015 168 1026 179 1042 189 1052 192 1060 190 1070 181 1076 181 1075 196 1080 202 1084 204 1144 207 1158 203 1196 198 1188 207 1152 221 1128 227 1120 236 1124 240 1152 243 1172 235 1192 238 1198 233 1208 231 1213 234 1172 246 1154 248 1142 255 1118 261 1104 263 1028 262 980 273 976 276 976 280 988 290 1016 288 1066 295 1074 296 1094 288 1124 285 1152 286 1200 295 1134 299 1111 309 1084 310 1062 324 1048 328 1032 339 973 351 969 362 972 365 1026 362 1029 365 1024 373 996 377 978 372 958 376 950 374 944 378 938 386 926 386 910 392 846 392 823 387 821 385 823 381 821 378 770 351 757 358 759 362 790 385 808 390 810 393 808 395 790 398 776 396 767 390 763 380 738 367 681 389 676 392 666 392 660 388 660 397 656 399 581 399 566 393 546 379 550 377 558 382 570 385 578 383 586 373 587 368 586 360 578 348 569 342 560 339 516 336 501 340 502 124 522 127 622 124 808 123 811 118 811 52 906 52 906 123 920 139 934 142 936 145 933 149 934 151 944 157 954 159 956 171 970 168 987 177 986 180 982 181 974 175 970 175 964 180 958 182 932 172 925 182 930 187 944 194 972 201 978 200 979 196 972 185 986 186 998 176 996 172 993 169 993 162 990 156 992 147 990 139 994 130 1000 126 1004 116 1004 52|758 230 752 229 745 233 742 241 744 246 752 249 758 257 768 263 792 255 810 258 806 263 796 261 790 265 785 272 788 279 814 282 826 281 852 269 857 261 854 251 842 243 823 238 780 241 776 244 774 248 770 248 766 245 764 235|2013 182 1990 185 1972 183 1952 189 1936 190 1928 181 1924 183 1910 184 1906 188 1909 198 1928 211 1955 206 1974 199 1986 200 1989 204 1982 211 1990 217 2010 209 2034 208 2043 204 2046 196 2045 192|1735 188 1728 188 1704 198 1702 210 1707 217 1742 229 1760 225 1773 215 1775 203 1769 194 1760 190|2274 51 2274 120 2249 120 2245 116 2245 52|598 244 591 244 587 246 588 249 572 252 571 264 574 272 588 287 598 292 604 293 611 290 614 279 620 278 621 268 618 255|806 163 792 163 776 171 766 179 772 187 776 187 794 181 804 185 830 190 840 196 853 193 854 187 850 182|682 311 675 312 666 318 669 330 675 336 696 343 710 344 722 340 734 333 733 330 718 323 697 318 691 314|2015 146 1984 148 1972 152 1968 156 1957 157 1953 161 1959 167 1961 172 1970 173 2017 160 2020 150|2086 232 2078 232 2074 237 2086 250 2102 253 2118 252 2129 245 2127 238 2120 235|626 209 610 214 608 218 612 222 610 227 630 230 656 229 662 225 656 214|927 294 912 294 898 298 893 304 893 312 902 317 928 311 936 301 933 297|923 231 906 233 910 239 908 245 940 252 955 247 954 240 938 232|1811 159 1802 158 1791 165 1795 172 1802 175 1830 179 1841 172 1838 168 1830 164|2082 154 2072 156 2058 167 2060 170 2094 173 2110 167 2101 161|813 314 807 315 802 324 818 334 836 340 846 330 834 321 820 318|872 204 866 203 857 209 857 218 860 221 872 225 888 222 893 217 894 213 890 207|628 328 620 328 608 337 608 340 616 346 628 347 634 351 643 351 644 338|2035 129 2027 130 2030 135 2028 140 2030 143 2047 148 2066 148 2069 146 2067 142 2046 130|824 197 804 197 788 201 785 205 795 214 804 215 820 208|2442 184 2447 187 2445 189 2431 191 2436 194 2433 196 2429 196 2422 192 2398 193 2395 197 2400 200 2399 202 2384 205 2379 203 2380 199 2387 197 2386 194 2390 189 2422 189 2426 185|1044 224 1034 225 1012 233 1008 237 1014 239 1028 240 1034 237 1047 237 1049 235 1046 231 1048 227|1921 276 1899 276 1895 284 1912 287 1920 287 1930 283|2013 263 2003 264 2005 272 2013 276 2035 274 2027 268|1520 303 1514 303 1508 307 1516 314 1530 313 1544 309 1540 306|1962 300 1950 301 1947 306 1952 310 1962 311 1972 306',
 '1878 51 1877 117 1874 123 1866 126 1857 135 1860 147 1865 152 1882 160 1898 162 1960 138 1999 141 1964 150 1948 158 1927 176 1890 186 1874 185 1854 179 1840 166 1830 160 1792 149 1736 148 1712 152 1704 161 1694 167 1684 169 1672 176 1666 185 1655 198 1656 213 1662 225 1678 234 1714 240 1748 237 1766 231 1778 217 1780 205 1774 193 1750 181 1762 174 1818 181 1834 190 1860 215 1874 223 1888 227 1916 225 1964 208 1966 209 1968 217 1974 225 2011 226 2039 222 2045 220 2055 208 2054 197 2046 188 2010 179 1972 180 1955 184 1962 178 1984 171 2010 167 2026 166 2042 167 2070 176 2122 197 2162 202 2202 202 2232 199 2280 188 2311 189 2261 206 2205 216 2152 219 2106 218 2088 223 2072 231 2067 242 2073 252 2088 260 2100 262 2120 260 2144 250 2154 244 2204 236 2254 240 2315 252 2300 254 2246 252 2196 259 2172 265 2160 269 2146 281 2134 286 2087 300 2083 304 2058 311 2082 314 2130 308 2129 311 2117 315 2084 322 2054 322 2019 317 1986 316 1974 314 1956 316 1954 315 1956 313 1984 310 1976 303 1956 297 1932 302 1947 316 1944 319 1936 320 1933 318 1929 312 1910 304 1856 298 1828 306 1802 324 1790 328 1754 332 1726 330 1702 319 1690 310 1701 303 1712 299 1714 292 1708 284 1680 271 1660 269 1655 270 1648 278 1640 275 1624 274 1616 276 1600 283 1610 303 1628 316 1653 328 1651 330 1630 331 1590 320 1570 318 1562 320 1540 316 1544 315 1558 315 1561 313 1558 308 1534 296 1512 294 1498 298 1495 302 1494 307 1505 315 1520 318 1522 322 1507 328 1492 329 1492 153 1688 51|904 51 904 131 901 146 906 161 914 177 930 190 948 199 982 208 1028 205 1070 190 1070 197 1064 205 1045 218 994 233 960 225 958 228 968 231 966 233 958 233 942 231 922 227 912 221 884 199 860 187 842 174 802 158 756 152 720 155 705 160 688 172 685 177 683 184 684 198 686 207 692 211 708 217 728 215 768 193 796 188 804 189 810 193 782 200 768 214 738 236 730 239 708 241 700 239 670 214 642 202 616 196 580 198 570 205 556 208 544 220 534 226 520 242 515 254 514 266 516 276 523 289 540 300 560 309 576 309 588 305 606 304 625 283 628 258 626 254 610 243 596 241 593 239 600 235 624 234 636 235 656 241 660 248 667 253 688 276 704 281 714 288 732 289 772 268 782 266 783 276 788 283 802 288 817 290 844 281 854 274 860 264 858 251 844 241 828 236 800 236 782 239 778 239 776 236 788 226 818 219 832 219 873 231 904 247 922 253 942 256 978 256 1014 250 1060 238 1086 235 1101 236 1072 241 1060 249 1046 254 970 274 928 273 916 270 894 273 884 280 874 295 876 304 881 313 894 320 918 321 964 299 998 292 1018 292 1082 301 1099 306 1020 310 992 314 971 322 926 353 884 360 856 358 830 348 826 343 844 343 855 338 857 332 856 320 850 312 840 307 824 304 814 306 801 315 800 322 802 332 811 348 821 358 846 372 868 377 894 377 918 374 941 365 956 362 952 368 932 383 890 390 852 389 837 386 833 381 798 364 780 351 742 332 732 324 680 305 626 304 612 308 602 320 599 328 602 338 610 349 646 358 658 356 664 352 678 350 684 346 716 348 747 357 767 371 772 376 726 362 702 359 688 361 668 377 666 383 658 383 653 387 656 399 590 399 581 396 580 392 590 380 593 365 589 350 576 337 546 330 523 330 501 336 502 124 508 125 508 128 522 129 630 124 810 123 854 150 866 164 888 176 879 145 886 122 885 52|2112 51 2112 117 2140 139 2160 148 2188 156 2214 159 2238 159 2274 152 2290 147 2296 147 2296 149 2290 155 2277 165 2256 175 2206 182 2166 184 2144 181 2124 173 2106 160 2054 131 2010 118 2008 115 2008 52 2082 52 2082 115 2084 118 2086 52|2274 51 2274 120 2248 119 2245 115 2245 52|1914 272 1898 272 1884 275 1850 273 1818 276 1786 275 1764 276 1759 278 1770 285 1790 288 1844 282 1878 283 1914 290 1938 289 1941 287 1928 277|866 51 867 118 858 121 844 118 841 115 841 52|2208 51 2208 117 2198 122 2192 122 2186 116 2186 52|2009 261 1996 260 1986 263 1981 272 1990 285 2006 287 2006 280 2030 280 2043 274 2042 267 2035 268|838 51 839 115 834 118 828 115 828 52|2019 293 2014 292 2008 298 2014 303 2056 303',
 '2000 51 2000 113 2005 122 1977 130 1974 135 1964 133 1952 136 1904 163 1876 159 1865 152 1858 135 1871 114 1872 52|616 192 620 198 619 204 606 208 591 222 589 236 572 242 563 255 566 269 598 302 578 305 538 297 524 290 515 255 530 230 528 225 520 221 520 215 528 214 542 220 576 197 588 200|1776 147 1792 150 1791 156 1768 160 1748 170 1725 173 1697 192 1691 204 1693 209 1701 219 1729 235 1728 240 1714 243 1686 238 1662 226 1656 199 1664 193 1670 179 1680 170 1693 168 1710 154|766 148 780 155 781 161 762 175 757 183 758 193 748 205 738 211 730 211 707 200 692 199 676 185 680 177 702 159 714 156 721 150 728 149 736 156|676 226 690 241 710 244 728 240 748 256 762 276 732 290 714 288 700 278 686 286 676 285 670 278 660 274 648 252 656 248 660 263 668 263 678 272 690 271 694 258 688 243 672 237 672 228|1862 180 1894 192 1925 223 1914 228 1892 231 1872 224 1841 202 1839 186|1044 311 1064 313 1063 316 1059 320 1046 325 1030 336 990 344 964 343 959 340 959 336 971 324 988 318|1796 249 1808 264 1826 270 1855 270 1858 278 1836 279 1824 288 1818 282 1808 288 1792 290 1772 285 1768 280 1770 259|624 298 632 305 648 305 656 311 665 332 679 346 678 352 674 353 664 350 656 354 656 342 654 338 626 320 619 320 615 313 604 306 605 302|844 118 864 121 882 130 868 151 862 151 830 133 808 128|962 275 968 280 970 294 958 301 950 295 922 288 904 290 882 304 877 303 874 298 875 293 886 284 920 285 942 276|1082 207 1126 212 1167 209 1148 219 1106 225 1072 217 1070 207|1740 51 1740 114 1745 124 1738 130 1728 129 1708 137 1704 132 1707 123 1726 120 1732 116 1732 52|1002 138 1006 160 1014 173 1037 195 1036 201 1026 200 1003 179 995 153 997 143|700 361 724 363 719 371 688 381 678 379 676 373 680 368|652 151 667 161 661 172 656 173 642 168 634 157 619 154|2142 220 2156 230 2156 236 2150 239 2107 224|2158 185 2178 188 2189 197 2172 201 2151 197 2146 194 2144 188|992 237 1003 248 994 252 974 255 962 242 968 238|2039 213 2044 216 2043 221 2021 229 2011 230 2001 224 2005 219 2015 220|824 305 852 311 854 322 848 323 823 315 818 308|682 203 692 206 701 223 694 224 686 217 669 210 670 204|2284 169 2293 174 2293 180 2270 185 2266 184 2270 180 2272 171|2194 123 2214 153 2214 157 2202 154 2196 145 2195 135 2190 128'].map(q=>q.split('|').map(r=>{const v=r.split(' ').map(n=>n/500);return v.filter((_,i)=>i%2===0).map((x,i)=>[x,v[2*i+1]]);}));
// hole: what lies under the whole; edge, shade: the outline and the violet; body: colours from black to silver, front and hind.
const TIPS=[['212 60.6,226 58.6,242 59.6,256 57',.030],['206 52,224 51,238 48,253 47.5',.030],['214 44.4,226 44,236 41,244 36',.034],['446 50.6,466 48.4,480 47.4,494 47.6',.022],['440 41.6,462 39.6,480 38.6,496 39.4',.026],['446 38,462 36.6,474 34.4,486 31',.028],['203 36,199 31,200 25.6,204.5 21',.032]];
const turn=L=>Math.sign(L.reduce((a,[x,y],i)=>{const [u,v]=L[(i+1)%L.length];return a+x*v-u*y;},0));
const tongues=(s,{hole,edge,shade,body,deep=edge})=>{const {c,M,curve,X,Y,trace,fill}=s,K='#0c0c0e';
 for(const [p,w] of TIPS){const q=strand(cm(p),w,.2);trace(q,{line:edge,w:.012});trace(q,{fill:shade});}
 const way=turn(TONGUE[0][0]),eyes=TONGUE[0].filter(L=>turn(L)!==way).map(L=>curve(L,true));for(const q of eyes){trace(q,{line:edge,w:.024});trace(q,{fill:hole});}
 [[deep,.012],[body,.014],[shade,0]].forEach(([col,w],i)=>{c.beginPath();for(const L of TONGUE[i]){curve(L,true)((x,y)=>c.moveTo(X(x),Y(y)),(x,y)=>c.lineTo(X(x),Y(y)),(a,b,d,e,x,y)=>c.bezierCurveTo(X(a),Y(b),X(d),Y(e),X(x),Y(y)));c.closePath();}if(w){c.strokeStyle=edge;c.lineWidth=w*M;c.stroke();}c.fillStyle=col;c.fill('evenodd');});
 // (where the sheet joins the black behind the wheels)
 fill(K,...rect(.97,.245,1.020,.665));fill(K,...rect(2.94,.33,3.002,.630));
};
// ---- the lid of the same car, one half of it: [from the nose, from the middle] ----
const LID={dark:[['60 14,48 9,35 7,25 13,26 21,33 19',.080],['62 48,50 40,40 33,29 28,18 30,22 40,31 45',.090],['56 44,72 58,88 62,104 58',.070]],lit:[['44 5,60 1,78 5,92 16,105 27,117 31,129 25',.110],['56 14,72 21,85 23,96 33,108 37,121 39,134 43',.090],['40 16,54 29,64 40,72 50,86 54,100 52,116 49,130 47',.095],['62 34,72 44,84 47,96 43,106 40',.050]],eyes:['58 8,64 5,72 7,66 11','68 27,76 24,82 28,75 31','70 39,75 36,80 39,75 42','86 38,92 34,98 38,92 41']};
const lidfire=(t,{hole,edge,shade,body,w=.022})=>{for(const s of [-1,1]){const m=([x,y])=>[x,y*s],r=a=>a.map(([p,k])=>[cm(p,m),k]);
 forge(t,[],r(LID.dark),[{line:edge,w},{fill:shade}]);forge(t,[],r(LID.lit),[{line:edge,w},{fill:body}]);for(const e of LID.eyes){t.trace(t.curve(cm(e,m),true),{line:edge,w:w*.8});t.trace(t.curve(cm(e,m),true),{fill:hole});}}};
// ---- what is written on the roof and the deck of both cars of 2001: a pennant of flame, three lines, a star with the number ----
const paper=(t,I='#e9e6de')=>{const {cut,trace,curve,fill,line,disc}=t,T=-Math.PI/2,W='#e9e6de',R='#c22a2a';
 // (the pennant: a head of three tongues, a belly, a swallow's tail)
 const flag=curve(cm('199 -50,205 -38,212 -30,206 -14,205 2,210 18,214 32,222 44,233 50,228 38,229 24,235 8,239 -10,238 -28,230 -44,220 -52,210 -55,217 -47,209 -51'),true);
 trace(flag,{line:W,w:.050});trace(flag,{line:R,w:.026});trace(flag,{fill:t.blend(2.0,-.55,2.0,.1,'#f0b028','#e05a20','#c22a2a')});
 cut('COLLECTORS',2.222,.030,.105,'#f3cf2e','#7a1512',.008,{turn:T,slant:1,squash:.86});
 cut('NEWSLETTER',2.60,0,.225,R,W,.012,{turn:T,squash:.47});cut('15 Years By Collectors,',2.870,0,.084,W,null,0,{turn:T,squash:.80});cut('For Collectors',3.000,0,.084,W,null,0,{turn:T,squash:.80});
 const D=x=>4.225+(x-4.145)*.70;cut("Collectors' Convention",4.095,0,.036,W,null,0,{turn:T,font:'800'});
 for(const v of [-1,1])t.fire(null,[['422 14,408 24,398 22,388 30',.075],['420 6,404 12,396 8,386 14',.070],['426 24,414 34,402 36,392 44',.060]].map(([p,w])=>[cm(p,([x,y])=>[Math.max(4.09,D(x)),y*v*.80]),w*.72]),[{line:'#6a3a86',w:.014},{fill:'#c8842a'}]);
 fill('#6a3a86',...Array.from({length:10},(_,i)=>{const a=i*Math.PI/5,r=i%2?.060:.145;return [D(4.145)-Math.cos(a)*r,Math.sin(a)*r*1.1];}));
 cut('15',D(4.105),-.01,.130,W,'#17171a',.011,{turn:T,slant:1});cut('th ANNUAL',D(4.225),0,.046,W,R,.010,{turn:T,slant:1});
 cut('Irvine, CA  October 11-14, 2001',4.365,0,.028,I,null,0,{turn:T,font:'700'});
};
const newsletter=yellow=>({...LIDDED,shape:{...SLED,trimming:yellow?['#e9e6dc','#4a2f86']:['#d9d6cc','#26262a']},drop:gone,wheel:{wall:undefined},after:several(hemmed(3.48,.194),sled({plate:yellow?'NEWS 15':'DINNER',back:K0}),nuts,rings(.018,.056,WHITE),glazed(yellow?'#20222a':'#1a1c20',false)),art(t){
 const s=studio(t,PP),{flank,plan,rear,fill,trace,curve,blend}=s,K='#0c0c0e',Y='#f2d417',hole=yellow?Y:K;
 const o={hole,edge:yellow?'#942620':'#b34a56',deep:yellow?undefined:'#5d2563',shade:yellow?'#4c123f':'#6d2a74',glow:yellow?'#d8842a':'#b34a56'};
 if(yellow)plan(()=>{fill(K,...cm('4 -34,16 -48,40 -53,90 -57,138 -61,138 61,90 57,40 53,16 48,4 34'));for(const v of [-1,1])fill(K,[1.30,0],[1.36,v*.60],[1.72,v*.70],[3.60,v*.66],[3.92,v*.62],[4.02,v*.52],[4.05,0]);});
 flank(()=>{
  if(yellow){
   fill(K,[1.34,1.012],[3.38,1.000],[3.70,.968],[4.08,.915],[4.08,1.4],[1.34,1.4]);
   // the wing round the wheel and what follows it
   const wing=curve(cm('30 0,23 46,28 63,39 75.5,58 81,75 79,90 74,100 70,107 68.4,113 69,117 72,117.6 75.5,114 77,110 75.6,106.5 71,108.5 77,113 80.5,121 81.5,130 80,137 77.5,146 74,150 69,150 50,152 30,156 23,130 23.4,100 25,99 0'),true);
   trace(wing,{line:o.edge,w:.022});trace(wing,{fill:K});
   fill(Y,...cm('30 73,42 77.4,58 79,74 75.5,81 70.5,70 73.6,56 75.2,42 74.6'));
   const point=(m,l)=>{m(2.55,.500);for(const p of cm('262 50.8,272 53.5,281 59,289 66.6,300 67.4,314 65.8,330 66.4,340 62,352 58,360 44,372 30,388 20,392 0,330 0,316 20.5'))l(...p);};
   trace(point,{line:o.edge,w:.018});trace(point,{fill:K});
   for(const e of ['301 61.4,304 64.4,311 64,318 65.8,310 61.2','322 58,325 63.8,331 65.4,338 64.8,342 61,340 56,333 54,328 54.4,331 57.6'])trace(curve(cm(e),true),{line:o.edge,w:.018}),trace(curve(cm(e),true),{fill:Y});
  }
  tongues(s,{...o,body:blend(1.03,.5,4.60,.5,K,[.08,K],[.17,'#77756f'],[.27,'#a9a69e'],[.44,'#b9b6ae'],[.441,K],[.62,K],[.74,'#77756f'],[.86,'#aeaba3'],[1,'#c2bfb7'])});
 });
 plan(()=>{lidfire(s,{...o,hole:K,edge:'#a8404c',shade:'#6d2a74',body:blend(.25,0,1.0,0,K,'#8b8a85','#b9b6ae')});paper(s,yellow?K:undefined);});
}});
// ---- 3rd Nationals: one broad panel of pale blue behind the front wheel, long ovals let into it; one car fades from violet to black, the other is its reverse ----
// A shield with the number between flames, read from the side of the car. at: distance from the nose, r: half its width.
const shield35=(t,at,r,{rim,field,ink,dark,top='3rd ANNUAL NATIONALS',foot='1968-2003',turn=Math.PI,x=0,wide=1,flame})=>{
 const {c,X,Y,M,trace,curve,cut,line}=t;c.save();c.translate(X(at),Y(x));c.rotate(turn);c.scale(wide,1);c.translate(-X(0),-Y(0));const q=(s,f=1)=>cm(s,([a,b])=>[a*f*r,-b*r]);
 for(const f of [-1,1])for(const l of ['30 -76,66 -72,96 -52,108 -30','52 -52,90 -38,102 -8,88 12,100 42','54 -26,80 -6,80 22,66 34,78 60','44 6,58 26,52 44,62 66']){const p=strand(q(l,f),.23*r,.34);trace(p,{line:dark,w:.075*r});trace(p,{fill:rim});trace(strand(q(l,f),.10*r,.30),{fill:flame||ink});}
 const sh=q('0 -78,-22 -66,-52 -58,-70 -34,-64 -6,-48 18,-52 44,-26 36,0 46,26 36,52 44,48 18,64 -6,70 -34,52 -58,22 -66');
 trace(curve(sh,true),{line:dark,w:.17*r});trace(curve(sh,true),{line:rim,w:.10*r});trace(curve(sh,true),{fill:dark});
 const f=q('0 -68,-22 -58,-48 -50,-60 -30,-54 -8,0 0,54 -8,60 -30,48 -50,22 -58');trace(curve(f,true),{fill:field});
 const w=(text,y,h,col,edge,e,o)=>cut(text,0,-y*r,h*r,col,edge,e*r,o);
 w('35',-.31,.42,ink,dark,.030,{squash:.92});w('ANNIVERSARY',.16,.19,rim,ink,.026,{squash:.80});w(top,.62,.13,rim,dark,.03,{squash:.86});w(foot,-.98,.15,rim,dark,.035);c.restore();
};
const K0='#08080a',EGGS=[[1.66,.628,.54,.100],[2.71,.365,.42,.062]];
const pool=violet=>({...LIDDED,shape:{...SLED,trimming:violet?['#17171b','#1d1b22']:['#4a2f86','#241a3c']},drop:gone,wheel:{wall:undefined},after:several(hemmed(3.48,.194),sled({plate:'68-03',back:violet?undefined:K0,nose:violet?K0:undefined}),nuts,rings(.018,.056,WHITE),glazed('#101116')),art(t){
 const s=studio(t,PP),{flank,plan,rear,fill,trace,curve,blend,c,X,Y,M}=s,K='#08080a',V=violet?'#3f2378':'#35209a',E='#2f86b4';
 const oval=([x,y,a,b],col,o=0)=>{c.beginPath();c.ellipse(X(x),Y(y),(a+o)*M,(b+o)*M*(t.scaleY?t.scaleY():1),0,0,7);c.fillStyle=col;c.fill();};
 const clear=violet?'rgba(8,8,10,0)':'rgba(8,8,10,0)';
 flank(()=>{
  // the other colour: on one car from the lamps back along the wing, on the other everywhere but there
  if(violet)fill(blend(.60,.5,2.45,.5,K,[.40,K],[1,clear].slice()),...cm('-10 0,-10 105,120 105,142 92,190 86,222 78,245 74,245 0'));
  else{fill(K,...cm('136 160,136 97,150 90,190 85,215 78,240 73,270 71,498 71,498 160'));fill(blend(.35,.5,2.70,.5,clear,[.25,'rgba(8,8,10,.15)'],[1,K]),...cm('0 0,0 90,136 97,150 90,190 85,215 78,240 73,270 71,270 0'));fill(K,[2.68,0],[2.68,.73],[4.99,.73],[4.99,0]);}
  const sea=blend(.9,.4,4.5,.4,'#b9d9e6',[.22,'#a9cfe0'],[.50,'#6fa9c9'],[1,'#3f7ba6']);
  const panel=curve(cm('30 74,46 79.5,70 82.5,100 83.8,135 83,170 79,206 72.5,196 72.8,206 71,216 68,232 69,262 68.4,320 65.4,386 62,340 61.6,300 60.6,270 60,242 60.4,224 58.6,214 54.6,216 50.6,228 47.4,250 46.6,300 46.8,360 47,420 46.8,444 42.5,466 32.5,440 27.6,400 24.8,350 22.6,336 23.4,300 25.6,268 25.8,252 23,248 19,240 10,90 10,90 30,86 50,76 63,60 71.4,44 74'),true);
  trace(panel,{line:E,w:.030});trace(panel,{fill:sea});
  const a=violet?K:blend(1.1,.5,2.3,.5,V,'#1c1256'),b=violet?K:blend(2.1,.5,3.3,.5,'#251678',K);
  oval(EGGS[0],E,.016);oval(EGGS[0],a);oval(EGGS[1],E,.014);oval(EGGS[1],b);
  // (a pennant of plain letters where the maker's own stands)
  s.fire(null,[[cm('352 30,376 40,400 31,424 39,448 34'),.085]],[{fill:'#5b49ad'}]);s.cut('CINCINNATI',3.86,.350,.062,'#a9cfe0','#4a3a9a',.006,{slant:1});
 });
 plan(()=>{
  if(violet)fill(blend(.30,0,1.30,0,K,clear),[0,-1],[1.3,-1],[1.3,1],[0,1]);else fill(K,[.45,-.62],[1.36,-.62],[1.36,-1],[4.99,-1],[4.99,1],[1.36,1],[1.36,.62],[.45,.62],[.45,-.62]),fill(blend(.10,0,.46,0,clear,K),[.08,-.62],[.46,-.62],[.46,.62],[.08,.62]);
  const lid=[];const half='4 0,14 14,28 27,48 38,76 47,104 53,132 56,120 51,106 46,100 40,108 36,122 36,137 38,124 31,112 26,108 20,118 18,136 21,122 14,96 10,70 4';
  const L=cm(half),R=L.slice(0,-1).reverse().map(([x,y])=>[x,-y]);const p=curve([...L,[.66,0],...R].filter((v,i,a)=>!i||v[0]!==a[i-1][0]||v[1]!==a[i-1][1]),true);
  trace(p,{line:E,w:.030});trace(p,{fill:blend(.05,0,1.35,0,'#b9d9e6',[.6,'#a3cde0'],[1,'#5f9fc4'])});
  for(const v of [-1,1]){const o=curve(cm('56 27,68 31,90 33.4,108 32,114 29,106 26,88 23.6,68 24').map(([x,y])=>[x,y*v]),true);trace(o,{line:E,w:.024});trace(o,{fill:K});}
  shield35(s,2.55,.40,{rim:violet?'#f0efe9':'#b9a8ea',field:violet?'#d9dfe6':'#cfc6ee',ink:violet?'#4a2c8c':'#4b34a8',dark:violet?'#0d0d10':'#1a1238'});
 });
 if(!violet)rear(()=>fill(K,[-1,0],[1,0],[1,1.2],[-1,1.2]));
}});
// ---- 18th show: a sheet of colour from yellow at the nose to wine red at the tail over bare chrome, long cuts through it, blue along their edges ----
const chromed=t=>{
 const s=studio(t,PP),{flank,plan,rear,fill,trace,curve,blend,cut,disc,c,X,Y,M}=s,B='#34507c',W='#eceae4',T=-Math.PI/2;
 const heat=(x=0)=>blend(x+.10,.5,x+4.6,.5,'#e2cf2a',[.22,'#dfc425'],[.36,'#d98524'],[.47,'#b8301f'],[.60,'#94202a'],[.74,'#6c1838'],[1,'#4a1638']);
 // cuts let the plating through: their edge is laid first, then the whole is taken out
 const slit=(shapes,licks,w=.030)=>{const go=(o,g)=>{c.globalCompositeOperation=g;weave(s,shapes.map(q=>cm(q)),licks.map(([p,k])=>[cm(p),k]),[o]);};go({line:B,w},'source-atop');go({fill:'#000'},'destination-out');c.globalCompositeOperation='source-over';};
 flank(()=>{
  const h=heat();
  // the sheet, then the tongues that run on from it
  weave(s,[],[['236 88,270 89.5,310 90.5,360 89.5,400 86,432 80',.130],['244 77,280 74,320 72,370 71,420 69.5,446 67',.150],['236 57,280 57,330 57.4,390 56.6,430 52',.085],['250 32,300 28,350 29.6,400 30,450 30.6,486 34',.200]].map(([p,k])=>[cm(p),k]),[{line:B,w:.026},{fill:h}]);
  fill(h,...cm('-10 0,-10 120,120 104,142 95.5,236 95.5,262 93,270 84,262 72,254 64,256 52,250 45,262 36,272 27,262 19,262 0'));
  slit(['68 76.8,84 79.4,103 77.8,95 73.4,87.4 68.4,80 72.6','150 98,190 98.6,220 96.4,236 91.2,220 93.4,190 95.4,150 96','134 90.6,150 87.6,170 84.8,192 83.2,212 79.2,236 73.4,268 68.6,300 65.6,300 62.6,262 65,232 69.4,210 75.4,190 79,170 81.6,150 84.4',
   '123 56.4,134 59.2,150 58.6,163 56,151 53.4,153 50.6,142 50.4,131 53','98 41.4,110 37.6,126 33.8,144 32.6,161 32.8,146 28.4,126 26.4,110 28.8,101 34.6'],
   [['236 54,214 61,190 69,160 73.6,130 72.6,108 69,97 64.6',.078],['106 71,94.4 65,93 57,102 50.4,118 45,140 41.6,164 42,186 45.4,204 48.4',.074],['130 57.6,150 60,174 56.8,198 51,226 47.4,262 46.6,300 45',.074],['300 43,262 42.4,226 43,196 45.4,176 44',.090],['262 40,230 36.8,200 33,176 29.4,152 27.4',.066],['316 61.6,290 65.6,274 71.4,258 77',.070],['420 81.6,360 82.6,310 83.4,284 86',.075],['420 46.8,350 48.4,300 48.6,262 48',.070],['20 70,34 76,50 79.4,66 80',.022],['352 22,320 24.6,296 30,276 36',.090]]);
 });
 plan(()=>{
  // the lid: yellow all over, thin cuts that run forward from the screen
  fill(blend(.1,0,1.42,0,'#e2cf2a',[.6,'#dfc425'],[1,'#dc9a26']),[-.05,-1],[1.36,-1],[1.42,-.60],[1.42,.60],[1.36,1],[-.05,1]);
  const L=[];for(const v of [-1,1])for(const [x,e,b,w] of [[.045,.62,.02,.040],[.120,.34,.05,.034],[.200,.74,.02,.050],[.275,.42,.06,.036],[.350,.60,.02,.052],[.430,.30,.05,.034],[.500,.66,.00,.060],[.565,.86,-.02,.040]])L.push([[[1.44,v*x],[mix(1.44,e,.35),v*(x+b)],[mix(1.44,e,.7),v*(x-b*.3)],[e,v*(x-.02)]],w]);
  const go=(o,g)=>{c.globalCompositeOperation=g;weave(s,[],L,[o]);};go({line:B,w:.018},'source-atop');go({fill:'#000'},'destination-out');c.globalCompositeOperation='source-over';
  // the roof: tongues from the head of the screen, longest at the sides
  const R=blend(1.72,0,3.3,0,'#c22c26',[.5,'#9a2030'],[1,'#5c1a40']),F=[];for(const v of [-1,1])for(const [x,e,w] of [[.05,2.02,.07],[.15,2.16,.075],[.25,2.10,.07],[.35,2.36,.085],[.45,2.62,.090],[.55,3.05,.100],[.62,3.42,.090]])F.push([[[1.74,v*x*.96],[mix(1.74,e,.35),v*(x+.018)],[mix(1.74,e,.7),v*(x-.012)],[e,v*(x+.006)]],w]);
  weave(s,[],F,[{line:B,w:.020},{fill:R}]);
  // an oval for the show between them, read from behind the car
  c.save();c.translate(X(2.62),Y(0));c.rotate(T);c.translate(-X(0),-Y(0));const e=(a,b,col)=>{c.beginPath();c.ellipse(X(0),Y(0),a*M,b*M,0,0,7);c.fillStyle=col;c.fill();};
  e(.435,.245,W);e(.420,.230,'#23242a');for(const f of [-1,1])s.fire(null,[[[[f*.10,.05],[f*.24,.01],[f*.32,-.06],[f*.40,-.03]],.11],[[[f*.08,-.02],[f*.22,-.07],[f*.30,-.13]],.09]],[{fill:'#d8821e'}]);
  trace(curve(cm('-15 -9,15 -9,14 4,0 16,-14 4'),true),{line:W,w:.022});trace(curve(cm('-15 -9,15 -9,14 4,0 16,-14 4'),true),{fill:'#d8821e'});
  cut('18',0,-.005,.120,'#23242a',W,.010);cut('ANNUAL',0,-.105,.036,'#23242a',W,.006);c.restore();
  // (letters round the oval)
  const ring=(text,a0,a1,q)=>[...text].forEach((ch,i)=>{const a=mix(a0,a1,(i+.5)/text.length),x=.355*Math.cos(a),y=.178*Math.sin(a);cut(ch,2.62-y,-x,.040,W,null,0,{turn:T+(q?1:-1)*(q?a-Math.PI/2:a-Math.PI/2)*(q?1:-1)});});void ring;
  cut('COLLECTORS CONVENTION',2.62-.310,0,.045,W,B,.008,{turn:T,squash:.90});cut('IRVINE CA · OCTOBER 6-10, 2004',2.62+.315,0,.034,W,B,.008,{turn:T,squash:.90});
 });
};
// ---- 2nd Nationals, for the children's houses: red under a white roof, tongues drawn in outline, white panels on the hind wings ----
// A road wheel between two chequered flags, read from behind the car; words: [text, how far behind the middle, size, edge, its width]
const flags=({fill,disc,cut},x,words)=>{const W='#f1efe8';
 for(const v of [-1,1])for(let i=0;i<5;i++)for(let j=0;j<4;j++)fill((i+j)%2?'#15161a':W,...[[i,j],[i+1,j],[i+1,j+1],[i,j+1]].map(([a,b])=>[x-.115+b*.055-.006*a,v*(.15+a*.052)]));
 disc('#8f1a1e',x,0,.185);disc('#17181c',x,0,.165);disc('#6e7278',x,0,.120);for(let i=0;i<5;i++){const a=i*Math.PI*.4,p=o=>[x+.11*Math.cos(a+o),.11*Math.sin(a+o)];fill('#17181c',[x,0],p(-.22),p(.22));}
 for(const [text,d,h,edge,w] of words)cut(text,x+d,0,h,W,edge,w,{turn:-Math.PI/2,squash:.92});
};
const FIRE2=[[.04,-.60],...cm('15 -57,30 -50,42 -47,50 -49,58 -54,66 -55.5,75 -51,66 -52.6,58 -49.6,51.6 -42,51 -35,56 -30,62 -28.5,70 -32,80 -38,92 -39.5,102 -35,90 -37.4,80 -34.6,70 -27,62 -23,54 -22.5,47 -26,40 -34,33 -42,26 -44.5,22 -41,21 -32,25 -20,33 -13,44 -11,56 -14,70 -21,86 -26,100 -24,117 -12,102 -21,90 -23.5,80 -21,74 -13,75 -6,82 -2,90 -2,98 -6,106 -8.5,115 -6,125 0,114 -5,105 -6,96 -1,86 3,76 4,68 2,58 -4,46 -7.5,34 -6,23 -1,17 7,19 17,27 25,40 27.5,52 25,64 19,78 16,90 18,102 23.5,113 22,122 17,110 25,100 27,90 23.5,80 21.5,72 26,70 33,75 39,84 42,95 40,111 30,98 41,85 44.5,72 41,60 36,46 34,40 38.5,46 42,60 42,70 48,80 53,93 52,80 55.5,68 52,56 46,46 45,36 50,20 52,4 50')];
const charity=t=>{
 const s=studio(t,PP),{flank,plan,fill,trace,curve,blend,cut,line,disc,c}=s,W='#f1efe8',G='#d3a02c',R='#c0202a',B='#2a4ea2',T=-Math.PI/2;
 flank(()=>{
  fill('#e6bc4a',[-.2,.50],[.035,.50],[.035,.80],[-.2,.80]);fill(W,[1.28,1.06],[1.36,.955],[1.50,.930],[1.62,.985],[1.72,1.012],[3.36,1.000],[3.62,.972],[4.10,.900],[4.10,1.5],[1.28,1.5]);
  const up=([x,y])=>[x,.2+(y-.2)*1.30],q=v=>cm(v,up);
  const tongue=curve(q('20 38,36 55,50 59.4,64 59.8,85 55.5,110 49.4,135 48.5,155 52,175 54.4,195 53,216 47,200 50,185 52.6,170 51.6,159 47.4,158 44,165 42,180 42.4,195 44,210 43,231 39.6,210 40.4,190 39.6,165 40,145 42.6,128 46.4,117 45,112.6 40,117 34.4,135 30.2,155 30.6,175 35,195 38.4,215 37.4,242 32,220 34.6,200 35.4,188 32,184 28.2,192 25,215 24.8,235 25.6,250 24,220 22.6,190 22,170 24,150 27.4,136 26,130 22.8,135 18,130 8,20 8'),true);
  trace(tongue,{line:'#8a1a12',w:.026});trace(tongue,{fill:blend(.80,.4,1.75,.4,'#e6b533',[.25,'#dba33a'],[.55,'#c4502c'],[1,'#b7282a'])});trace(tongue,{line:G,w:.013});
  const p=q('238 41.2,262 43.4,320 44,498 45.4,496 38,478 32,440 26,390 21.6,340 20,298 19.6,280 22,262 33,250 39');fill(W,...p);line('#b9b7b0',.006,...p);
  cut("CHILDREN'S HOUSE CHARITIES",3.78,.392,.066,'#c98f92',null,0,{font:'700',face:'Georgia, serif',squash:.98});
 });
 plan(()=>{
  fill(W,[1.40,-.98],[1.40,.98],[1.76,.80],[3.60,.72],[3.98,.68],[4.06,.50],[4.09,0],[4.06,-.50],[3.98,-.68],[3.60,-.72],[1.76,-.80]);
  const f=curve([...FIRE2.map(([x,y])=>[x+(x>.05?0:-.09),y+.05]),[-.09,.2],[-.09,-.2]].filter((v,i,a)=>!i||v[0]!==a[i-1][0]||v[1]!==a[i-1][1]),true);
  trace(f,{line:'#8a1a12',w:.030});trace(f,{fill:blend(.02,0,.95,0,'#ecd58a',[.22,'#e3b23a'],[.48,'#c9562c'],[1,'#b7282a'])});trace(f,{line:G,w:.016});
  // the drawing on the roof: a house in one blue line with smoke over its chimney, a sun, a heart and a striped flag in it
  const pen=(p,w=.016)=>line(B,w,...cm(p));pen('330 -32,331 29,276 33,241 2,272 -33,330 -32');pen('255 -14,247 -19,240 -13,248 -6',.013);trace(curve(cm('242 -17,234 -22,232 -14,226 -20,220 -26,215 -20')),{line:B,w:.013});
  disc(B,3.03,.095,.112);disc('#eebb2c',3.03,.095,.100);for(let j=0;j<5;j++)line(B,.008,[2.965+j*.032,.02],[2.970+j*.032,.17]);
  trace(curve(cm('304 -8,292 -20,282 -18,281 -8,288 -4,281 0,284 8,294 6'),true),{fill:R});
  fill(R,...cm('287 10,280 -3,262 5,268 19'));for(const o of [0,.045,.09])line(W,.012,[2.835-o,.095+o*.25],[2.775-o,-.015+o*.55]);
  for(const v of [-1,1])cut("CHILDREN'S HOUSE CHARITIES",2.66,v*.475,.062,R,null,0,{turn:v>0?0:Math.PI,font:'700',face:'Georgia, serif',squash:.92});
  flags(s,4.205,[['NATIONALS',.030,.088,'#9c1b20',.014],['2nd ANNUAL',-.130,.040,'#17181c',.009],['APRIL 11-14, 2002',.130,.028,'#17181c',.008]]);
 });
};
// ---- 6th Nationals: dark aqua over plating, one bright line along the wings, a red line round each tyre ----
const pinline=t=>{const {flank,trace,curve}=studio(t,PP);flank(()=>trace(curve(cm('8 79,40 80.6,100 81.5,150 81.2,190 79.8,212 77.2,228 72.2,245 69,300 67.6,360 65.6,410 60.6,450 53,475 45,493 35')),{line:'#e6ebea',w:.017}));};
// the plated wheels with a ring of slots and a cap, a broad white wall round them
const HUBS={count:10,width:.0300,lip:.026,twist:0,caliper:'#1c1d20',dish:.018,polished:true,hub:true,taper:[.90,1.0,1.10,1.55],cap:'#d9dcdf',wall:[.008,.080],ribs:undefined,bright:undefined,tone:undefined};
// ==== the Mercury of 1949 with a cut roof, on the shell of the sled above: a high round back, two panes in raised frames, tall lamps in the ends of the wings ====
const MC={front:.70,wb:3.05,rake:0,half:2.77,y:.80};
const WING=[[0,.800],[.80,.835],[1.45,.832],[1.90,.805],[2.20,.755],[2.45,.712],[2.80,.696],[3.50,.680],[4.20,.630],[4.70,.550],[4.95,.470]];
const COUPE={front:MC.front,length:4.900,cuts:SLED.cuts,sideWidth:swept(WING,3.02),
 shoulderAt(d){const e=1-smooth(d/.50),b=smooth((d-1.0)/.7),c=smooth((d-4.2)/.6);return [.180-.040*e-.090*b+.050*c,.140-.020*e-.060*b+.030*c];},
 body:[[0,.800,.735,.745],[.04,.850,.785,.805],[.12,.892,.826,.860],[.30,.930,.858,.902],[.60,.968,.880,.930],[1.00,1.005,.894,.944],[1.22,1.026,.916,.948],[1.45,1.045,.982,.950],[1.70,1.052,.998,.950],[2.60,1.050,.998,.952],[3.40,1.040,.990,.952],[3.80,1.010,.970,.948],[4.10,.965,.936,.936],[4.40,.900,.882,.908],[4.60,.836,.824,.872],[4.74,.766,.758,.832],[4.84,.684,.682,.790],[4.900,.612,.612,.752]],
 tail:[[.250,.150],[.330,.080],[.420,.026],[.500,.002],[.560,0],[.640,.014]],
 roof:[[1.450,1.076],[1.550,1.156],[1.660,1.228],[1.800,1.286],[1.980,1.314],[2.250,1.327],[2.550,1.320],[2.900,1.284],[3.200,1.228],[3.480,1.154],[3.720,1.078],[3.900,1.014],[3.980,.988]],
 cabin:{oval:.22,a:1.430,b:1.800,c:3.360,d:3.950,quarter:3.440,drop:.74,header:.100}};
const extra=(p,c,kit)=>{const all=f=>p.every(f),bright=alike(c.slice(0,3),kit.steel);
 return all(([x,y,d])=>y>.90&&d>3.35&&d<4.13)&&!alike(c.slice(0,3),[.004,.005,.007])||all(([x,y,d])=>x>.68&&y<1.0&&d>1.45&&d<2.54)||all(([x,y,d])=>x>.60&&y<.33&&d>1.0&&d<4.72)||all(([x,y,d])=>d>4.55&&x>.40&&x<.80&&y>.37&&y<.46)||bright&&all(([x,y,d])=>y>.90&&d>1.3);};
const coupe=({frame,plate,flash=[.80,.80,.78]}={})=>(ctx,kit,{tag})=>{
 const {g,hero,close,hi,far,paint,PAINT,side,dz,line,twin,blob,stern,screen}=ctx,{CHROME,LIGHT,seal,range,grid,tint,steel}=kit,{drum}=clubTools(kit).shop(ctx),chrome=[steel,CHROME],{dense}=forms26(kit),shut=tint(paint,.14);
 // (the rings of the lamps in the colour of the wings)
 recoat(ctx,0,([x,y,d],c,m)=>d<.40&&x>.50&&x<.82&&y>.56&&y<.84&&alike(c,steel),paint,PAINT);void flash;
 twin(()=>{
  if(!far){
   const P=(d,y,l)=>{const q=ctx.pane(d,Math.min(y,ctx.rail(d)[1]-.002));return [q[0]+l,q[1],q[2]];},top=d=>ctx.rail(d)[1]-.080,foot=1.018,F=frame?[lin(frame),CHROME]:[paint.map(v=>Math.min(1,v*1.25+.03)),PAINT];
   // what is painted round the two panes: the corner beside the screen, the post, the tip behind
   grid(g,range(hi?6:3,t=>{const y=mix(1.000,1.255,t);return [mix(1.40,1.62,t),mix(1.600,1.780,t)].map(d=>P(d,y,.007));}),paint,PAINT,true);
   grid(g,range(hi?4:2,t=>[2.660,2.780].map(d=>P(d-.012*t,mix(1.000,1.300,t),.008))),paint,PAINT,true);
   if(hi){const w=close?.0125:.016;
    line(P,[[1.650,foot],[1.690,1.085],[1.760,1.170],[1.850,top(1.85)-.008],...range(close?6:3,t=>{const d=mix(1.95,2.52,t);return [d,top(d)];}),[2.610,top(2.61)-.012],[2.640,top(2.64)-.050],[2.642,foot],[2.20,foot],[1.650,foot]],w,...F,.014);
    line(P,[[2.790,foot],[2.786,top(2.79)-.050],[2.806,top(2.80)-.014],[2.860,top(2.86)-.006],[2.960,top(2.96)-.010],[3.080,mix(top(3.08),foot,.22)],[3.180,mix(top(3.18),foot,.55)],[3.250,foot+.012],[3.200,foot],[3.00,foot],[2.790,foot]],w,...F,.014);}
   const Q=(t,u,l)=>{const p=screen(2,t,u);return [p[0],p[1]+l*.8,p[2]+l*.5];};
   grid(g,[[.545,.004],[.565,.014],[.66,.016],[.76,.020],[.87,.022],[.985,.022],[1.045,.012]].map(([t,l])=>range(close?10:hi?5:2,u=>Q(t,u,l))),paint,PAINT);
  }
  // ---- the lamps: narrow and upright at the corners ----
  blob(stern,[[.632,.500,.640],[.646,.480,.668],[.700,.480,.664],[.716,.500,.636]],[.42,.012,.016],LIGHT,.018,{n:close?10:5,across:close?6:3,r0:.016,r1:.016,rim:!hi?null:[.008,paint,PAINT,.020]});
  // ---- flank: doors, a plated pipe, the bright teeth at the foot of the hind wing ----
  if(!far)line(side,dense([[1.590,.985],[1.500,.880],[1.440,.760],[1.415,.600],[1.410,.280],[1.440,.240],[2.690,.240],[2.722,.280],[2.726,.600],[2.722,.985]],close?.10:.2),.0052,shut,seal,.004);
  const d1=3.080,X=d=>side(d,.215,0)[0]-.022;
  grid(g,range(close?20:hi?8:3,t=>range(hi?8:4,u=>{const q=(u*.5)*2*Math.PI-Math.PI/2,d=mix(1.120,d1,t);return [X(d)+.034*Math.cos(q)*mix(.5,1,smooth(t/.04)),.178+.030*Math.sin(q),dz(d)];})),...chrome);
  if(far)return;
  drum([X(d1),.176,d1],'z',[[.030,-.02],[.040,-.005],[.046,.030],[.044,.080],[.034,.096],[.0005,.098]],...chrome,close?16:8);
  if(hi)for(let j=0;j<4;j++){const d=2.960+j*.092,y=.590-j*.105;blob(side,[[d-.034,y-.016,y+.020],[d-.024,y-.024,y+.028],[d+.034,y-.032,y+.014],[d+.046,y-.026,y+.002]],...chrome,.014,{n:4,across:3,r0:.006,r1:.006});}
 });
 if(hero&&plate)tag(ctx,.410,stern(0,.410,.020)[2],1,plate,[.012,.012,.013],[.86,.86,.84],.200,.056);
};
const LIDDED49={open:false,opens:(kit,api)=>coupeBay(kit,api,{LID:1.340,EDGE:d=>mix(.255,.620,smooth((d+.05)/1.35)),half:.250,high:.972,lip:9,D:.010,Y:.020,start:.140,shelf:-.060})};
// ---- 19th show: pearl silver over gold metalflake, violet along every edge, long eyes of the gold in it ----
const pearl=t=>{
 const s=studio(t,MC),{flank,plan,trace,curve,blend,c,cut,fill,disc}=s,V='#4b2568',L='#8d78a4',T=-Math.PI/2,GO=g=>{c.globalCompositeOperation=g;};
 // a violet line, a paler one inside it, then the silver; an eye is cut out to the paint and edged the same way
 const lay=(shapes,strands)=>weave(s,shapes,strands,[{line:V,w:.042},{line:L,w:.016},{fill:blend(.3,.5,4.2,.5,'#c4bebb',[.25,'#b3acad'],[.55,'#a295a6'],[1,'#86729a'])}]);
 const eyes=list=>{for(const e of list){const p=curve(cm(e),true);trace(p,{line:L,w:.052});trace(p,{line:V,w:.036});GO('destination-out');trace(p,{fill:'#000'});GO('source-over');}};
 flank(()=>{
  lay(['20 40,24 60,32 67,46 72.4,70 74.6,100 73,120 69,136 66.6,152 67.4,170 69.6,190 72.6,212 73.8,240 72,262 69.6,250 66.6,226 65,214 62,232 60,252 59.6,276 57,300 55,300 51,280 45.6,250 41.6,226 38.4,244 35.4,256 32.6,236 28,214 26.6,192 27.4,172 30,146 28.4,122 30,107 25,98 20,90 10,60 6,30 10'].map(q=>cm(q)),
   [['236 72,262 69.8,300 67,346 66,390 62.6,420 60',.040],['200 62.6,240 63.8,280 66,316 65,350 64',.034],['290 55,312 56.8,336 60.2,360 59.4,392 53,430 46,474 42',.052],['286 53,316 51.6,350 47.4,390 46.2,430 43,460 39',.040],['250 34,276 34,300 38.4,320 38.6,350 36.2,386 33.4,414 38',.040],['236 27,266 27.6,300 30.4,340 29,384 28',.034],['276 44.6,300 47,320 46,350 43.6',.030]].map(([p,w])=>[cm(p),w]));
  eyes(['119 58,122 62,132 65,148 64.6,176 60.6,214 58.4,190 53.6,166 50,144 48.8,127 50.4,120 54','190 67,196 69.6,214 70.4,238 68.6,262 66.8,236 65,212 64.2,196 64.4','213 49.6,217 53,232 55.2,256 54.6,280 51.6,297 48.4,276 45,250 43.6,228 43.4,216 45.8',
   '131 41,136 44,152 44.6,176 42.4,206 41,236 39.8,206 37.8,176 36,150 36,135 37.6','186 30.4,192 32.6,212 32.4,240 30.6,216 29,196 28.4','327 52.4,336 54.4,356 54,388 50,360 49.6,338 50','281 33.6,288 35.6,300 36,309 34.4,298 31.8,286 31.6']);
 });
 plan(()=>{
  // (the photograph shows the lid and the roof only edge on: silver down the middle of both, violet at its edge)
  const m=p=>[p[0],-p[1]],A=cm('2 0,8 10,20 20,40 29,66 35,92 40,122 42,138 47,120 36,104 31,122 27,139 30,122 20,110 14,126 9,138 11,124 3,112 0');
  lay([[...A,...A.slice(1,-1).reverse().map(m)]],[]);eyes(['52 8,62 14,84 17,102 16,86 10,66 6','52 -8,62 -14,84 -17,102 -16,86 -10,66 -6','70 25,84 31,104 35,92 28,78 24','70 -25,84 -31,104 -35,92 -28,78 -24']);
  const R=[];for(const v of [-1,1]){const q=(p,w)=>R.push([cm(p,([x,y])=>[x,y*v]),w]);q('172 6,196 12,226 8,262 14,300 8,336 11',.10);q('172 24,200 28,240 23,282 29,330 22',.085);q('172 41,204 43,240 38,276 42,312 38',.070);}
  lay([],R);
  // the deck: a ring, the face of a car, the number of the show
  disc('#e08a2a',4.31,0,.225);disc('#f1efe8',4.31,0,.195);disc('#1d2f86',4.31,0,.185);
  trace(curve(cm('420 -13,417 0,420 13,428 17,434 15,434 -15,428 -17'),true),{fill:'#101c56'});for(const v of [-1,1]){disc('#f1efe8',4.292,v*.120,.030);disc('#8d939c',4.292,v*.120,.018);}for(let j=0;j<3;j++)fill('#c9ced6',[4.284+j*.014,-.08],[4.284+j*.014,.08],[4.290+j*.014,.08],[4.290+j*.014,-.08]);
  cut('19th',4.395,0,.105,'#f1efe8','#e08a2a',.012,{turn:T});cut('ANNUAL',4.475,0,.060,'#f1efe8','#101c56',.012,{turn:T});cut('COLLECTORS CONVENTION',4.560,0,.040,'#f1efe8','#101c56',.010,{turn:T});
 });
};
// ---- 17th show: cream tongues outlined in midnight blue over orange metalflake, crowded on the lid, long and crossing along the sides ----
const licks=t=>{
 const s=studio(t,MC),{flank,plan}=s,st=[{line:'#15142c',w:.026},{fill:'#e9d49a'}],T=-Math.PI/2;
 const run=(...q)=>weave(s,[],q.map(([p,w,at])=>[typeof p==='string'?cm(p):p,w*.78,at]),st);
 flank(()=>{
  // from the lamp over the wheel, a loop on the top of the wing
  run(['4 52,14 64,30 73,60 77.6,100 76.4,140 73,184 70.4',.055,.12],['3 44,10 56,22 60,40 64,70 69,96 68',.060,.15],['8 76,40 81,90 83.6,146 85.4',.040,.2]);
  // behind the wheel: two bodies with long crossing tails
  run(['96 30,120 36,150 44,176 55,196 65,220 73.6,250 73.4,280 70,310 72.6,336 74.6,362 78.4',.090,.46],['150 46,180 54,206 55,234 63,262 70.4,288 75.6,312 74,340 69.6',.056,.35],['98 24,130 28,166 34,200 41,232 52,262 60,292 58.4,322 54.6,352 53',.090,.42],['170 36,204 39,240 44.4,274 52,304 59.4,330 60',.050,.35],['120 22,170 25,220 31,264 40.4,300 44,340 41',.060,.4]);
  weave(s,['166 47,184 55.4,200 64.6,212 69.6,207 63.4,205 57.4,196 52.6,182 49.4','104 25,128 31,150 38,166 41,160 35,140 30,120 25'].map(q=>cm(q)),[],st);
  // the hind wing
  weave(s,['370 56,390 61.4,408 67,420 68.4,408 62.6,409 57.4,418 55,398 54.4','362 41,380 43.6,396 43,410 41.4,398 37,404 32,390 32.4'].map(q=>cm(q)),[],st);
  run(['318 54,350 55,384 60,412 66.6,444 69,474 66,494 62',.090,.34],['336 53,370 57,400 57,436 54.4,470 50.4,492 46',.070,.34],['316 38,350 40,382 43.6,414 42,446 37,476 36',.080,.36],['300 27,340 28,380 31,420 29,456 27.6',.060,.36]);
 });
 plan(()=>{
  for(const v of [-1,1]){const m=p=>[p[0],v*p[1]],q=(p,w,at)=>[cm(p,m),w,at];
   run(q('4 14,12 10,26 18,42 24.6,60 23,74 15.6,88 12.6,101 17.6',.058,.3),q('8 2,24 4,40 13.6,56 13.8,70 7.4,80 6,90 10.4',.050,.4),q('5 23.6,20 28,44 30.4,62 28,76 21.6,92 17,106 21.6,119 28',.074,.42),q('14 33.4,30 37,50 38.8,72 35.8,88 30.4,101 33,119 36.4',.078,.5),
    q('21 43.6,34 42,52 45.4,70 47,86 50,99 58.6,109 61.6',.062,.3),q('34 50,52 56.8,72 60.4,92 66,115 72.6',.090,.30),q('84 45.4,96 47,106 54,117 53,129 57',.060,.2),q('88 46.4,104 45,114 43,126 45',.044,.2),q('48 53,66 53.4,84 53.6,100 56,112 63',.040,.3));
   run([cm('14 54,34 61,62 69,92 75',m),.045,.15],[cm('10 70,34 78,78 83,146 86',m),.055,.12],[cm('17 53,10 62,9 71,16 77',m),.070,.5]);
   run([cm('474 58,466 62,456 62',m),.022,.3]);}
  shield35(s,4.36,.225,{rim:'#e6c9b4',field:'#eceae4',ink:'#b0202a',dark:'#191a24',top:'17th ANNUAL CONVENTION',turn:T});
 });
};
// ---- 5th Nationals: the open car, black behind, violet from the nose back; black drops edged in red run forward into it ----
const OPEN={front:.78,wb:2.997,rake:0,half:2.77,y:.95};
const drops=t=>{
 const s=studio(t,OPEN),{flank,plan,fill,curve,trace}=s,M='#911873',R='#c23a24',K='#0b0b0d';
 const drip=list=>weave(s,[],list.map(([p,w])=>[typeof p==='string'?cm(p):p,w*.82,.10]),[{line:R,w:.026},{fill:K}]);
 flank(()=>{
  fill(M,...cm('-10 0,-10 120,100 120,140 101,150 95,240 94,330 93,380 91,430 85,462 76,470 66,462 50,440 40,400 34,366 24,350 0'));
  drip([['97 70,120 71.6,150 80,188 91,230 99',.066],['130 67,152 67.4,172 73.4,200 83,232 92',.086],['180 61,198 63.6,214 61.6,240 56.6,270 60,304 65,340 71,380 74',.080],['134 47.6,152 47,168 41.4,186 36,220 36.4,262 42,300 50,344 56,392 61,440 70',.066],['147 35,166 34.6,186 30.4,212 30,250 34.4,292 40.6,334 47.4,376 50.4,430 60',.074],
   ['208 76.4,236 76.6,262 83.6,292 91',.086],['248 68,272 69,294 65.4,322 69,354 66.4,392 72,434 81',.074],['271 53,296 53.4,318 60,352 62,392 62.6,436 70',.074],['191 42.6,216 46.4,246 50.4,276 47,312 50.4,344 53',.060],['234 26.6,262 28.4,294 34,330 42,366 45.6,410 52',.084],['114 16.4,136 21,172 23.6,214 24.6',.120],['302 83,330 83.4,362 89,392 92',.080],['367 76,392 75.6,424 80.4,454 80',.074],
   ['398 54,422 56.4,452 62.6,474 64',.090],['422 69.4,444 70,468 72',.070],['312 28,336 32,366 32,410 40',.080],['362 37.4,390 40.6,430 43,470 50',.090],['262 18,300 20,344 24,390 24',.080],['340 22,370 27,410 30,460 34',.110]]);
 });
 plan(()=>{
  fill(M,[-.05,-1],[1.18,-1],[1.36,-.66],[1.44,-.3],[1.44,.3],[1.36,.66],[1.18,1],[-.05,1]);
  for(const v of [-1,1]){const q=(p,w)=>[cm(p,([x,y])=>[x,y*v]),w];drip([q('44 9,68 11,92 7,120 10,150 8',.090),q('26 23,50 25.4,74 21,100 24.6,150 22',.080),q('62 35.4,84 38,108 34,150 37',.086),q('36 45,58 48,82 44,108 49,150 48',.080),q('88 60,110 60,150 64',.090),q('80 15.6,100 17,150 15',.050),q('98 30,120 29,150 30',.060)]);}
  flags(s,4.30,[['NATIONALS',.040,.082,'#9c1b20',.014],['5th ANNUAL',-.085,.054,'#9c1b20',.010],['APRIL 13-17, 2005',.150,.030,'#17181c',.008]]);
 });
};
// (the folded hood under a white cover, a black frame round the screen, lamp rings in the colour of the wings)
const opened=(ctx,kit)=>{const {steel}=kit;
 recoat(ctx,0,([x,y,d],c)=>alike(c,[.70,.58,.33]),[.020,.020,.023],kit.C(.50,.03,.10));
 recoat(ctx,0,([x,y,d],c)=>y>.88&&d>3.50&&d<3.93&&alike(c,[.022,.023,.026]),lin('#d9d8d4'),kit.C(.50,.03,.10));
 recoat(ctx,0,([x,y,d],c)=>d<.40&&x>.50&&x<.82&&y>.56&&y<.84&&alike(c,steel),lin('#911873'),ctx.PAINT);
 recoat(ctx,0,([x,y,d],c)=>d<.42&&alike(c,ctx.paint),lin('#911873'),ctx.PAINT);
 recoat(ctx,0,([x,y,d],c)=>d>1.40&&d<1.95&&y>1.02&&alike(c,steel),[.012,.012,.014],kit.C(.16,.05,.89));};
// ==== the Buick of 1951, as the shows of 2001 and 2003 had it ====
const FINE={front:.90,wb:3.28,rake:0,half:3.05,y:.90};
const SWEEP=[[.60,.606],[.90,.606],[1.40,.596],[1.90,.572],[2.40,.526],[2.80,.468],[3.16,.388],[3.40,.306],[3.56,.220],[3.66,.120]];
const onwheel=([x,y,d])=>x>.60&&y<.72&&(Math.abs(d-FINE.front)<.36||Math.abs(d-FINE.front-FINE.wb)<.36);
// ---- 1st Nationals: blue metalflake under a white roof, silver on the closed hind wheels, fine silver lines on the lid, the deck and the wings ----
const pinned=t=>{
 const s=studio(t,FINE),{flank,plan,fill,trace,curve,cut}=s,S='#a9b3b9',W='#eeece4';
 const pen=(p,w=.008,m)=>trace(curve(cm(p,m)),{line:S,w:w*.85}),leaf=(p,m)=>trace(curve(cm(p,m),true),{line:S,w:.007});
 flank(()=>{
  fill(W,[1.66,1.040],[2.00,1.030],[4.00,1.010],[4.36,1.000],[4.46,1.03],[4.46,1.70],[1.66,1.70]);
  fill('#b7bab9',...cm('393 10,384.5 28,380 39,383 46.5,393 48.5,440 47.7,480 45.2,520 40,550 36,550 10'));
  s.fire(null,[[cm('498 30,494 39,478 37,462 42,446 36'),.085],[cm('497 41,484 45,470 43'),.040]],[{line:'#7fa9c4',w:.010},{fill:'#8fb6cf'}]);cut('NATIONALS',4.705,.372,.052,'#e9eef0','#4c7f9f',.006,{slant:1,squash:.86});
  pen('24 65,36 71.6,54 73.6,74 70,92 66.4,102 70');pen('22 71,40 66.6,60 65.6,80 69.6,98 74');pen('28 68.6,48 69.4,70 73.4,96 71');pen('36 64.6,58 70.4,84 73.8');
  pen('349 75,366 81.6,390 86.4,420 87.6,456 86.6,492 82.6,517 76',.011);pen('424 80,450 81.4,476 79.4,498 74.6,518 67');pen('432 71.6,456 74.6,484 76.4,512 74');pen('428 77,446 74.2,470 71.6,500 70.6,517 71');pen('440 83,462 78,486 73.4,512 70');
  trace(strand(cm('474 76.6,494 76,510 73.4,520 69'),.022,.5),{fill:S});
 });
 plan(()=>{
  fill(W,[1.99,-.56],[2.06,-.62],[2.20,-.64],[3.60,-.62],[3.76,-.60],[3.82,-.50],[3.82,.50],[3.76,.60],[3.60,.62],[2.20,.64],[2.06,.62],[1.99,.56]);
  for(const v of [-1,1]){const m=([x,y])=>[x,y*v];
   // the lid: a long straight line either side, an almond in the middle with a tail like a fish's, loops outside
   pen('168 37,130 33,90 27,50 19,20 10',.011,m);pen('166 30,140 13,128 9,112 12,98 7,80 3,40 0',.008,m);pen('166 30,154 16,140 3',.008,m);pen('150 13,130 3,112 5,100 0',.008,m);pen('158 22,136 18,112 20,90 14,64 7',.008,m);
   pen('172 48,150 53,124 50,96 45,60 34',.008,m);pen('160 57,136 48,112 52,86 41',.008,m);pen('146 60,126 57,104 46',.008,m);
   // the deck: a spear in the middle, a feather of loops to each side
   leaf('444 0,456 14,470 30,490 48,478 26,462 8',m);pen('444 0,460 20,482 40,508 56',.008,m);pen('448 10,470 22,488 34,502 50',.008,m);pen('444 0,470 6,500 4,518 0',.008,m);pen('458 4,480 12,506 9',.008,m);
  }
  // the roof, read from the side: a chequered flag that flies back in two points, a slanted word over it, the show and the place in small type
  const K='#17181b',R='#c8232a',X=x=>2.92-x,F=p=>cm(p,([x,y])=>[X(x),y]);
  const flag='-34 -9,-6 -3,20 1,60 3,52 -2,30 -5,54 -14,38 -13,14 -11,-4 -16,-10 -11,-26 -18,-39 -26';
  trace((m,l)=>{const p=F(flag);m(...p[0]);for(const q of p.slice(1))l(...q);},{line:R,w:.030});trace((m,l)=>{const p=F(flag);m(...p[0]);for(const q of p.slice(1))l(...q);},{fill:W});
  const {c}=s;c.save();trace((m,l)=>{const p=F(flag);m(...p[0]);for(const q of p.slice(1))l(...q);l(...p[0]);},{fill:W});c.clip();for(let i=-8;i<13;i++)for(let j=-6;j<2;j++)if((i+j)%2===0)fill(K,...[[i,j],[i+1,j],[i+1,j+1],[i,j+1]].map(([a,b])=>[X(a*.055+b*.018),b*.050+a*.009]));c.restore();
  cut('Nationals',X(-.115),.045,.150,W,K,.017,{turn:Math.PI+.12,slant:1,squash:.86});
  s.fire(null,[[F('26 14,10 16,-10 13,-26 21').map(q=>q),.085]],[{line:K,w:.016},{fill:R}]);
  cut('1st ANNUAL',X(-.50),.180,.052,K,null,0,{turn:Math.PI,font:'700'});cut("COLLECTORS",X(.50),.165,.052,K,null,0,{turn:Math.PI,font:'700'});
  cut('APRIL 5-8, 2001',X(.20),-.215,.044,K,null,0,{turn:Math.PI,font:'700'});cut('OAK BROOK, ILLINOIS',X(.20),-.285,.044,K,null,0,{turn:Math.PI,font:'700'});
 });
};
// ---- 3rd Nationals: black, cream below the bright sweep, the shield of the show right across the roof, red glass, laced wheels ----
const cream=t=>{
 const s=studio(t,FINE),{flank,plan,fill,cut}=s;
 flank(()=>{fill('#f8f0b8',...SWEEP,[3.66,0],[.60,0]);cut('Cincinnati',1.800,.330,.088,'#17171a',null,0,{slant:1,font:'700',face:'"Monotype Corsiva","Apple Chancery","URW Chancery L",Georgia,serif',squash:.98});});
 plan(()=>shield35(s,2.92,.55,{x:.075,rim:'#dfe6c4',field:'#e6ebd2',ink:'#b5262b',dark:'#0c0c0e',wide:1.24}));
};
// The casting's roof sits lower and flatter than the full-size car's, and no post stands between its side windows.
const FLAT=[[1.760,1.080],[1.880,1.166],[1.990,1.236],[2.110,1.288],[2.260,1.318],[2.500,1.334],[2.800,1.340],[3.100,1.338],[3.420,1.326],[3.720,1.296],[3.930,1.252],[4.080,1.192],[4.220,1.110],[4.330,1.030]];
const nopost=(p,c)=>alike(c.slice(0,3),[.60,.61,.61])&&p.every(([x,y,d])=>y>1.0&&Math.abs(d-(3.290-.21*Math.min(1,Math.max(0,(y-1.0)/.33))))<.060)&&!p.every(([x,y])=>y<1.022)&&!p.every(([x,y])=>y>1.215&&y<1.268);
// (its plate gives way to one of its own; on the black car the frames round the glass are black too)
const tagged=p=>p.every(([x,y,d])=>x<.135&&y>.41&&y<.53&&d>5.2);
const darkframes=(ctx,kit)=>recoat(ctx,0,([x,y,d],c,m)=>x>.40&&y>1.0&&d>1.66&&d<4.5&&(alike(c,[.60,.61,.61])||alike(c,kit.steel)&&alike(m,kit.CHROME)),[.010,.010,.012],kit.C(.16,.05,.89));
const LACE={count:20,width:.0036,lip:.016,twist:0,dish:.014,lace:1,polished:true,bright:true,cap:'#d9dbdc',tone:'#d8dadb',wall:undefined,holes:undefined,taper:undefined,hub:undefined,ribs:undefined,caliper:undefined};
// ==== the Tail Dragger of 1998: plain bumpers at both ends, a narrow grille of upright bars in the cleft of the nose, one long side window ====
const TD={front:.82,wb:3.08,rake:0,half:2.74,y:.80};
const dragged=(p,c,kit)=>{const all=f=>p.every(f),bright=alike(c.slice(0,3),kit.steel);
 return all(([x,y,d])=>d<.36&&x<.68&&y>.29&&y<.55)||all(([x,y,d])=>d>4.40&&x<.40&&y>.27&&y<.42)||bright&&all(([x,y,d])=>x<.05&&y>.80&&(d<.70||d>4.4))||!bright&&all(([x,y,d])=>x>.50&&y>1.08&&d>2.755&&d<2.835);};
const tails=({metal='#c9ccd0',plate})=>(ctx,kit,{tag})=>{
 const {g,hero,close,hi,far,dz,twin,blob,line,prow,stern}=ctx,{CHROME,grille,range,grid}=kit,M=lin(metal),n=hero?18:close?12:hi?8:3;
 recoat(ctx,0,([x,y,d],c)=>x>.70&&y<.24&&d>1.6&&d<3.2&&alike(c,kit.steel),M,CHROME);void far;void dz;
 const beam=(f,b,sec)=>grid(g,range(n,t=>{const u=b*t;return sec.map(([y,l])=>f(u,y,l>0?l*mix(1,.5,smooth((u-.60)/.30))*(.25+.75*smooth((b+.010-u)/.05)):l));}),M,CHROME,(sec[0][0]<sec.at(-1)[0])!==(f===stern));
 twin(()=>{
  beam(prow,.900,!hi?[[.330,.010],[.270,.080],[.205,0]]:[[.334,-.004],[.330,.050],[.310,.078],[.270,.088],[.232,.078],[.212,.050],[.208,-.004]]);
  beam(stern,.780,!hi?[[.350,.010],[.290,.070],[.225,0]]:[[.354,-.004],[.350,.046],[.330,.070],[.290,.080],[.252,.070],[.232,.046],[.228,-.004]]);
  blob(prow,[[-.02,.330,.700],[.070,.330,.670],[.130,.334,.560],[.180,.342,.420]],[.010,.011,.013],grille,.004,{n:close?8:4,across:hi?6:3,r0:0,r1:.02,rim:hi&&[.008,M,CHROME,.010]});
  if(hi)for(const [x,top] of [[0,.680],[.035,.672],[.070,.640],[.105,.590],[.140,.500]])line(prow,[[x,.350],[x,top]],.0090,M,CHROME,.014);
 });
 if(hero&&plate)tag(ctx,.430,stern(0,.430,.020)[2],1,plate,[.012,.012,.013],[.86,.86,.84],.240,.064);
};
// ---- the black one: yellow tongues with orange edges from the back of the front wing, a cream roof, tyres white nearly to the tread ----
const hotrod=t=>{
 const s=studio(t,TD),{flank,plan,rear,fill,trace,curve,cut}=s,Y='#efbf2e',O='#dc5f24',C='#e9e3cd',K='#0a0a0c',T=-Math.PI/2;void rear;
 const lit=(shape,holes)=>{const p=curve(cm(shape),true),q=holes.map(h=>curve(cm(h),true));trace(p,{line:O,w:.030});trace(p,{fill:Y});
  for(const [w,c] of [[.066,'#e8932c'],[.046,O]]){s.c.save();trace(p,{fill:'rgba(0,0,0,0)'});s.c.clip();for(const k of [p,...q])trace(k,{line:c,w});s.c.restore();}for(const k of q)trace(k,{fill:K});};
 flank(()=>{
  fill(C,[1.60,1.10],[1.70,1.120],[3.30,1.120],[3.70,1.080],[4.10,.985],[4.12,1.8],[1.60,1.8]);
  lit('176 12,177 34,178 52,176.6 64,173 74,166 79.6,156 83,146 85.4,137 90,140 96.4,147 100,155 98,163 94.6,170 93.4,178 96.4,188 101,204 101.4,222 98.4,240 98.6,252 101,264 101,276 99.4,282 95.6,284 92.4,292 93,302 96.6,312 98.4,325 97,325 93.4,312 90,300 86.4,290 83.6,284 82.4,294 85,308 85,322 81.6,336 79.2,350 81,360 85.6,369 90.4,360 82,349 76.6,336 72.4,321 71.6,308 75.2,299 77,292.4 75.4,288.4 70.6,289.4 65.8,296 63,306 64,317 66.6,309 60,299 56.4,289 55.2,280 56.8,286 53.6,295 52.4,294 50.4,285 46.6,277 43.6,282 43.4,291 46.4,302 47.6,313 47,323 45.4,331 44.6,331 42,320 39.6,307 39,294 38.4,284 35.8,276 32.4,282 30.2,288 27,292 22,280 21.4,262 20,240 17,214 14,196 12',
   ['184 82.6,190 82,199 81,208 82.2,216 86,209 80.6,200 76,192 73.6,186 76.4,183.6 80','198 89,203 91.8,209 90,217 88,222 86,211 85.2,202 86','234 79.6,245 78.6,260 78,277 78.6,266 72.4,257 67.4,246 65.6,238 68,233 73.6','252 89,257 93.4,266 93.4,274 92,280 90,273 88,260 87','204.6 62,207 68.4,215 69.6,222 67,230 61.6,242 58,258 58.4,246 53.4,230 51.6,215 52.6,206.4 56.6',
    '206 40.4,210 43.4,220 43,228 40,236 34.4,226 36.4,217 36.6,208 36.6','222 29,228 32,237 30.4,247 27.6,240 26.4,229 26.4','252.6 45,257 49,266 48.4,275 47.4,280 45.4,272 40,264 39,256 41','204 17,210 22,220 20.8,236 17.6,220 14,206 13']);
  // (what licks over the front wing, all in orange)
  const run=(...q)=>weave(s,[],q.map(([p,w,at])=>[cm(p),w,at]),[{line:'#a53a14',w:.012},{fill:'#e4662a'}]);
  run(['24 88,30 83,44 83,58 87,74 87.4,96 89,122 86.4',.032,.3],['40 90,52 94,64 91.6,58 87.6,48 88',.022,.4],['62 88,78 93,96 94,112 90',.020,.4],['12 80,22 86,34 90,50 91',.024,.4]);
  // the anniversary, on the hind wing
  cut('30',4.075,.420,.150,'#f0c63a',O,.026,{squash:1.05});cut('YEARS OF COOL',4.075,.262,.052,'#e9e6da',null,0,{squash:.90});
 });
 plan(()=>{
  fill(C,[1.55,-.76],[1.70,-.80],[3.40,-.80],[3.90,-.74],[4.10,-.60],[4.16,0],[4.10,.60],[3.90,.74],[3.40,.80],[1.70,.80],[1.55,.76]);
  // the lid: one sheet from the point of the nose, long tongues to the screen
  const half='6 0,11 14,26 26,46 36,66 43,88 47,108 57,132 62,118 50,104 41,122 41,146 47,132 34,150 30,122 24,142 14,160 12,136 5,118 0',A=cm(half),B=A.slice(1,-1).reverse().map(([x,y])=>[x,-y]),p=curve([...A,...B],true);
  trace(p,{line:O,w:.034});trace(p,{fill:Y});s.c.save();trace(p,{fill:'rgba(0,0,0,0)'});s.c.clip();trace(p,{line:O,w:.050});s.c.restore();
  for(const v of [-1,1])for(const e of ['62 9,72 15,90 17,112 15,92 9,74 6','56 24,70 32,88 35,102 30,86 25,70 21']){const q=curve(cm(e,([x,y])=>[x,y*v]),true);trace(q,{line:O,w:.034});trace(q,{fill:K});}
  // the deck: red tongues that show on either side of the roof's tail
  for(const v of [-1,1])weave(s,[],[['420 62,436 58,452 60,470 54',.040,.3],['424 48,440 44,456 46,472 40',.034,.3]].map(([p,w,at])=>[cm(p,([x,y])=>[x,y*v]),w,at]),[{fill:'#c93c26'}]);
  // on the roof: the show in a red burst and a chequered tab, small type ahead of it; the date behind the little window
  for(const v of [-1,1])s.fire(null,[[cm('266 6,262 18,270 28,260 40',([x,y])=>[x,y*v]),.20]],[{line:K,w:.020},{fill:'#d8434a'}]);
  for(let i=0;i<6;i++)for(let j=0;j<3;j++)fill((i+j)%2?K:'#f1efe8',...rect(2.74+j*.05,-.15+i*.05,2.79+j*.05,-.10+i*.05));
  cut('12th',2.560,0,.130,'#f1efe8',K,.018,{turn:T,slant:1});cut('ANNUAL',2.685,0,.066,'#f1efe8',K,.012,{turn:T});cut('CONVENTION',2.945,0,.056,K,null,0,{turn:T});cut('COLLECTORS',2.330,0,.052,'#6b4a26',null,0,{turn:T});cut('1998',2.235,0,.044,'#6b4a26',null,0,{turn:T});
  cut('ANAHEIM, CALIFORNIA',3.920,0,.050,K,null,0,{turn:T,squash:.92});cut('OCTOBER 16-18, 1998',4.000,0,.044,'#b5541f',null,0,{turn:T,squash:.92});
 });
};
// ---- the finale: red in front, neon yellow behind, their edge a row of long scallops ----
const finale=t=>{
 const s=studio(t,TD),{flank,plan,fill,trace,curve,cut,c}=s,R='#c91f24',Y='#c4ee12',W='#f1efe8',T=-Math.PI/2;
 // the edge between two colours: tips of the yellow and the ends of the red between them, [distance, height]
 const comb=(tips,ends,[a,b])=>(m,l,z)=>{m(-.3,a);l(ends[0][0],a);tips.forEach(([d,y],i)=>{const [e0,h0]=ends[i],[e1,h1]=ends[i+1];l(e0,h0);z(mix(e0,d,.55),h0+(y-h0)*.10,d,mix(h0,y,.35),d,y);z(d,mix(h1,y,.35),mix(e1,d,.55),h1+(y-h1)*.10,e1,h1);});l(ends.at(-1)[0],b);l(-.3,b);};
 flank(()=>{
  trace(comb([[2.42,.315],[2.27,.545],[2.08,.800],[1.88,1.060],[1.88,1.440]],[[2.95,.175],[3.02,.425],[2.96,.665],[2.80,.940],[2.30,1.250],[1.90,1.60]],[0,1.8]),{fill:R});
  cut('30',3.170,.940,.165,R,W,.020,{slant:1});cut('years of cool',3.150,.765,.082,R,W,.012,{slant:1,font:'700',face:'Georgia, serif'});
  weave(s,[],['366 21,388 30,404 24,424 33','364 27,382 38,400 32,416 41','372 18,392 21,410 17,426 22'].map((q,i)=>[cm(q),[.060,.056,.044][i],.3]),[{line:W,w:.022},{fill:'#cf4a20'}]);
  // the town along the seam of the front wing
  const f=s.flipped();[...'ANAHEIM'].forEach((h,i)=>{const u=f?i/6:1-i/6;cut(h,1.905-.150*u-.02*Math.sin(Math.PI*u),.700+.320*u,.052,'#e0c030',null,0,{turn:f?-1.15:1.15,slant:1});});
 });
 plan(()=>{
  const e=[],tp=[];for(let i=-4;i<=4;i++)e.push([Math.abs(i)===4?1.96:2.74-.012*i*i,i*.135]);for(let i=-3.5;i<=3.5;i++)tp.push([2.30-.010*i*i,i*.135]);
  trace(comb(tp,e,[-1.1,1.1]),{fill:R});fill(R,[-.3,-1.1],[1.86,-1.1],[1.86,1.1],[-.3,1.1]);
  for(const v of [-1,1])[...'CALIFORNIA'].forEach((h,i)=>{const u=v<0?i/9:1-i/9;cut(h,1.60-.52*u,v*(.735+.025*Math.sin(Math.PI*u)),.050,'#e0c030',null,0,{turn:v<0?Math.PI:0,slant:1});});
  // the emblem on the lid, upright to whoever stands before the car: a sunburst, a winged ring, a ribbon
  const x=.80,U=Math.PI/2,at=(a,b)=>[x+b,a];for(let i=0;i<18;i++){const a=i*Math.PI/9,r=i%2?.30:.40;fill('#eec62c',at(.15*Math.cos(a-.12),.15*Math.sin(a-.12)),at(r*Math.cos(a),r*Math.sin(a)),at(.15*Math.cos(a+.12),.15*Math.sin(a+.12)));}
  for(const v of [-1,1])for(let j=0;j<3;j++){const p=[at(v*.10,.02-j*.036),at(v*(.40-j*.06),.115-j*.045),at(v*(.37-j*.06),.060-j*.045),at(v*.12,-.03-j*.036)];fill('#1a1a1c',...p.map(([a,b])=>[mix(a,x,-.06),b*1.05]));fill(W,...p);}
  s.disc('#1a1a1c',x,0,.165);s.disc(W,x,0,.150);s.disc(R,x,0,.128);s.disc(W,x,0,.098);cut('30',x,0,.105,'#1a1a1c',W,.010,{turn:U,slant:1});
  fill('#1a1a1c',at(-.185,-.125),at(.185,-.125),at(.215,-.215),at(-.215,-.215));fill('#d8434a',at(-.172,-.137),at(.172,-.137),at(.197,-.203),at(-.197,-.203));cut('YEARS OF COOL',x-.170,0,.036,W,null,0,{turn:U});
  cut('COLLECTORS CONVENTION',x+.375,0,.044,'#eec62c',null,0,{turn:U,squash:.98});cut('1998',x+.460,0,.050,'#eec62c',null,0,{turn:U,squash:1.2});
  // the date and the number of the show on the deck
  cut('12TH ANNUAL',3.840,0,.064,R,null,0,{turn:T,slant:1,squash:1.05});cut('OCTOBER 16-18, 1998',3.950,0,.064,R,null,0,{turn:T,slant:1,squash:1.0});
  cut('12',4.360,.02,.170,R,W,.022,{turn:T,slant:1});cut('th',4.300,-.155,.060,R,W,.012,{turn:T,slant:1});void c;void curve;
 });
};
export const TRIM={
 'cv-j7480':{...LIDDED49,shape:{...COUPE,trimming:['#26262a','#1c1c20']},wheel:{...HUBS},drop:extra,after:several(hemmed(3.75,.194),coupe({plate:'LEAD 49'}),glazed('#17181a')),art:pearl},
 'cv-b9891':{...LIDDED49,shape:{...COUPE,trimming:['#e2d3ae','#c9b98e',true]},wheel:{...HUBS},drop:extra,after:several(hemmed(3.75,.194),coupe({plate:'NO 17',frame:'#d9cfc8'}),glazed('#2a1c20',false)),art:licks},
 'cv-h9267':{shape:{trimming:['#1d1d20','#141417',true]},after:several(opened,hemmed(3.777,.196)),art:drops},
 'cv-h1527':{...LIDDED,shape:{...SLED,trimming:['#8c1a1e','#5c1216']},drop:gone,wheel:{...bare,wall:undefined},after:several(hemmed(3.48,.194),sled({plate:'DINE 18',nose:'#e2cf2a'}),rims('street',{light:true,cap:'#9a9da2'}),glazed('#1d2836',false)),art:chromed},
 'cv-53959':newsletter(false),
 'cv-53959y':newsletter(true),
 'cv-k3814':{...LIDDED,shape:{...SLED,trimming:['#eceae2','#c9c7bf',true]},drop:gone,wheel:{...bare,wall:undefined},after:several(hemmed(3.48,.194),sled({plate:'NAT 06',lens:[.86,.87,.88]}),rims('redline',{light:true,c:'#5d6166',cap:'#4a4d52'}),redline([0,1],{c:'#c8242a',at:.34,w:.013}),glazed('#1c2426',false)),art:pinline},
 'cv-b8534':pool(false),
 'cv-b9609':pool(true),
 'cv-56263':{...LIDDED,shape:{...SLED,trimming:['#eceae2','#c9c7bf',true]},drop:gone,wheel:{...bare,wall:undefined},after:several(hemmed(3.48,.194),sled({plate:'NAT 02',metal:'#e0b24a',back:'#f1efe8'}),rims('slots',{light:true,cap:'#8c9094'}),near(rings(.062,.016,WHITE)),glazed('#a8800c')),art:charity},
 'cv-52700':{shape:{roof:FLAT},drop:(p,c)=>tagged(p)||nopost(p,c),after:several(plate('SOFINE51',.470,.016,.240),glazed('#1c2226',false)),art:pinned},
 'cv-3natbaggy':{shape:{roof:FLAT,trimming:['#7a1418','#4a0c10']},wheel:{...LACE,count:18},drop:(p,c)=>p.every(onwheel)||tagged(p)||nopost(p,c),after:several(darkframes,plate('NAT 03',.470,.016,.220),glazed('#8e1016')),art:cream},
 'cv-21423':{open:true,shape:{trimming:['#5a2f8a','#3a1f5c'],cabin:{oval:.60}},wheel:{...bare,wall:undefined},drop:dragged,after:several(tails({metal:'#caa24a',plate:'NO 12'}),hemmed(3.90,.110),rims('slots',{light:true,cap:'#8c9094'}),rings(.016,.118,WHITE),glazed('#17181b',false)),art:hotrod},
 'cv-20650':{open:true,shape:{trimming:['#1b1b1e','#141416'],cabin:{oval:.60}},wheel:{...LACE},drop:dragged,after:several(ctx=>recoat(ctx,0,([x,y,d],c)=>d<1.86&&alike(c,ctx.paint),lin('#c91f24'),ctx.PAINT),tails({plate:'FINALE'}),hemmed(3.90,.110),glazed('#22282a',false)),art:finale},
};
// (two gifts to the employees stand on the same body)
export {PP,SLED,gone,hemmed,sled};
