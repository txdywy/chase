// Virtual Garage Series 10, physical redemption 2025. Figures/dimensions below
// are simulator targets approximating the full-size vehicle and styling; not toy dimensions.
const sourceBase='https://warmwheels.com/hw/';
const sources=[
 ['94 Audi Avant RS2','94-audi-avant-rs2/spectraflame-laser-red-2025-rr10spm'],
 ['Nissan Skyline GT-R (BCNR33)','nissan-skyline-gt-r-bcnr33/spectraflame-black-2025-rr5spm'],
 ['Cupra e-Racer','cupra-e-racer/spectraflame-dark-blue-2025-rr10spm'],
 ['70 Dodge Charger R/T','70-dodge-charger-r-t/zamac-2025-radial']
];
const D=(length,width,height,wheelbase,trackF,trackR)=>({length,width,height,wheelbase,trackF,trackR}),T=(front,rear,rimF,rimR)=>({front,rear,rimF,rimR});
const mk=(i,sku,code,name,short,make,year,paint,trim,wheel,dims,tyres,p)=>({key:'nft-'+sku.toLowerCase(),id:949+i,code,name:name+' · NFT',short,make:make+' · Hot Wheels NFT',year,series:'NFT 限定',collection:'VIRTUAL GARAGE / SERIES 10 · '+sku+' (2025)',estimated:true,ratios:null,paint,trim,wheel,dims,tyres,engine:p[0],layout:p[1],gearbox:p[2],drive:p[3],gears:p[4],shift:p[5],ps:p[6],kw:Math.round(p[6]*.7355),nm:p[7],kg:p[8],zero100:p[9],vmax:p[10],rpm:{torque:[p[11],p[11]],power:[p[12],p[12]]},est:{redline:p[13],lat:p[14],brake:p[15],down:p[16],downAt:250,front:p[17],...(i===2?{cda:.92}:{})},sources:[['实体 '+sources[i][0]+'（实物照片、SKU、漆面与轮圈）',sourceBase+sources[i][1]],['实物正反面照片','https://www.hwcgarage.com/en/vehicle/'+['hw-94-audi-avant-rs2-2025-rouge-jgl67','nissan-skyline-gt-r-2025-noir-jhg80','cupra-e-racer-2025-bleu-jgl65','70-dodge-charger-rt-2025-argent-hxn10'][i]],['实体兑换系列目录','https://catalog.hwcollectorsnews.com/seriesdefinitions/details/2117']]});
export const CARS=[
 mk(0,'JGL67','RS2','奥迪 Avant RS2','Avant RS2','Audi',1994,'#ce1e29','#18191d','#dadde0',D(4.54,1.74,1.40,2.597,1.475,1.475),T('245/40 R17','245/40 R17',17,17),['2.2 L 涡轮增压直五','前置四驱','6 速手动','AWD',6,.21,315,410,1595,4.8,262,3000,6500,6800,.99,1.04,0,.59]),
 mk(1,'JHG80','R33','日产 Skyline GT-R R33','GT-R R33','Nissan',1995,'#36373e','#17171b','#f2eee7',D(4.70,1.80,1.36,2.72,1.55,1.55),T('245/45 R17','245/45 R17',17,17),['2.6 L 双涡轮直六','前置四驱','5 速手动','AWD',5,.21,280,368,1540,5.3,250,4400,6800,7300,1.02,1.05,30,.54]),
 mk(2,'JGL65','CER','Cupra e-Racer','e-Racer','Cupra',2018,'#244f9c','#17191d','#d6a053',D(4.55,2.048,1.42,2.64,1.64,1.64),T('265/35 R18','275/35 R18',18,18),['四电机纯电 680 PS（仿真）','电动后驱','固定减速比（扭矩曲线近似）','RWD',1,.02,680,1370,1700,3.4,272,1800,6000,6800,1.20,1.26,180,.47]),
 mk(3,'HXN10','C70','道奇 Charger R/T','Charger R/T 70','Dodge',1970,'#cdcfcb','#202127','#171719',D(5.27,1.95,1.36,2.97,1.58,1.58),T('245/45 R17','295/40 R17',17,17),['机械增压 V8（游戏估计）','前置后驱','4 速手动','RWD',4,.23,470,680,1720,5.7,245,3000,5800,6500,.93,.95,0,.57])
];
// First = actual release. Remaining alternate finishes labelled simulation, not NFT releases.
CARS.find(c=>c.id===950).sources.push(['实物照片','https://www.hwcgarage.com/en/vehicle/nissan-skyline-gt-r-2025-noir-jhg80'],['实物后侧与轮圈','https://findmyhw.com/en/diecast-hot-wheels/nissan-skyline-gt-r-JHG80_1']);
export const PAINT=Object.fromEntries(CARS.map((c,i)=>[c.key,{id:c.id,number:'S10-'+['01','14','26','38'][i],finishes:[
 {name:['NFT 激光红 RS2','NFT 黑曜痛车 R33','NFT 深蓝 e-Racer','NFT 裸锌银 Charger'][i],paint:c.paint,ink:c.paint,coat:i===2?[.191,.09,.198,.142]:i===0?[.182,.091,.184,.125]:i===3?[.045,.184,.198,.073]:[0,.12,.12,0],art:1},
 {name:c.short+' 原色无移印模拟',paint:c.paint,ink:c.paint,coat:i===3?[.2,.03,.20,0]:[0,.14,.12,0]},
 {name:c.short+' 冰灰模拟',paint:'#8d99a2',ink:'#8d99a2',coat:[.2,.15,.15,0]},
 {name:c.short+' 夜色模拟',paint:'#343041',ink:'#343041',coat:[0,.12,.15,0],art:1}
]}]));
const pixel10=(fill,z,y,w,h,color)=>{const glyph=['01001110','11011011','01011011','01011011','11101110'];for(let j=0;j<5;j++)for(let k=0;k<8;k++)if(glyph[j][k]==='1'){const x=z+(k-4)*w/8,Y=y+(2-j)*h/5;fill(color,[x,Y],[x+w/8,Y],[x+w/8,Y+h/5],[x,Y+h/5]);}};
const W='#f4f2e9',K='#171c21',G='#b99d6c',S='#a1a8ad',O='#ed632c',BLUE='#145c9c',PINK='#d86caa',PALE='#f0c8bc';
export const ART={
 'nft-jgl67':[({fill,line,word,both,tail,flipped})=>{
   const pearl='#fffcf8',graphite='#282b34';
   both(()=>{
    fill(pearl,[-.17,.565],[.892,.565],[1.083,.903],[.009,.903]);
    fill(pearl,[-.432,.269],[.704,.269],[.813,.461],[-.337,.461]);
    fill(graphite,[.995,.767],[1.407,.906],[1.258,.94],[.905,.936]);
    line(graphite,.012,[-.436,.263],[.717,.263],[.834,.459]);
    // Pixel numerals need the same reflection compensation as type on the opposite door.
    const z=-.531;
    pixel10((c,...pts)=>fill(c,...pts.map(([x,y])=>[flipped()?2*z-x:x,y])),z,.555,.286,.236,pearl);
    for(const [start,y,cols,rows] of [[-.702,.299,4,2],[1.542,.708,5,3]]){
     for(let i=0;i<cols;i++)for(let j=0;j<rows;j++){
      if((i+j)%4===1)continue;
      const x=start+i*.087,h=y+j*.084;
      fill(pearl,[x,h],[x+.032,h],[x+.032,h+.032],[x,h+.032]);
     }
    }
    word('Audi quattro',.167,.369,.071,graphite,{slant:1});
    word('HWVG',-.428,.786,.049,pearl,{slant:1});
    word('Hot Wheels',1.982,.363,.047,pearl,{slant:1});
   });
   tail(()=>word('RS2',.62,.650,.036,W));
 }],
 'nft-jhg80':[({c,X,Y,metre,fill,line,word,both,top,tail,flipped})=>{
  // JHG80. Draw in an elevation with axle centres at 337 and 1497.
  // Mirror the artwork with the body, then typeset each side upright.
  const unit=2.72/1160,z=x=>(917-x)*unit,h=y=>.867-(y-100)*.00219;
  const ink='#1c101f',wine='#632042',rose='#de548c',pink='#ff95bb',blush='#ffcede';
  const snow='#fffaff',gold='#ffdc9e',sky='#00a0dd',navy='#003758';
  const draw=(path,color,edge,width=5)=>{
   const p=new Path2D(path);
   if(color){c.fillStyle=color;c.fill(p);}
   if(edge){c.lineWidth=width;c.strokeStyle=edge;c.stroke(p);}
  };
  const stroke=(path,col,w)=>draw(path,null,col,w);
  const dot=(x,y,r,col)=>{c.beginPath();c.arc(x,y,r,0,Math.PI*2);c.fillStyle=col;c.fill();};
  const flower=(x,y,r,color,angle=0,edge=null)=>{
   c.save();c.translate(x,y);c.rotate(angle);c.scale(r/50,r/50);
   for(let i=0;i<5;i++){
    draw('M0 1 Q-26 -20 -8 -48 L0 -42 8 -48 Q26 -18 0 1',color,edge,2.8);
    if(r>26){stroke('M0 -6 L0 -24',rose,2);dot(0,-24,3,gold);}
    c.rotate(Math.PI*.4);
   }
   dot(0,0,9,rose);dot(0,0,5,gold);c.restore();
  };
  // Racing lettering in its own upright frame on either door.
  const racingMark=()=>{
   const p='M0 45L14 0H29L24 16H39L44 0H59L45 45H30L35 29H20L15 45Z M61 0H76L73 27L89 3H101L98 27L115 0H131L101 45H84L87 23L72 45H55Z M119 45L133 0H173Q186 0 181 14L178 21Q176 28 164 28L175 45H156L143 20H163L166 12H145L135 45Z M186 0H236L232 13H214L204 45H188L198 13H182Z';
   draw(p,snow,'#ec7ca1',5);draw(p,snow);
  };
  both(()=>{
   c.save();c.translate(X(z(0)),Y(h(0)));c.scale(-unit*metre,.00219*metre);
   c.lineCap='round';c.lineJoin='round';
   // Blue enamel panels and the two interrupted pink pinstripes.
   draw('M42 172L194 175 342 127 632 155 737 149 1190 148 1210 270 822 270 495 230 309 181 192 217Z',navy);
   draw('M46 160L166 177 293 160 176 199 82 183Z M453 167L611 151 483 217Z M812 326H1368L1296 358H857Z',sky);
   draw('M862 130C990 153 1072 78 1098 165C1024 114 955 178 862 130 M204 187Q369 121 494 201Q344 158 204 187 M1219 356Q1241 379 1159 391L1319 397Q1227 388 1252 356',snow);
   draw('M791 214H1192V274H766Z','#251a2c');
   stroke('M755 273H1365 M816 321H1338 M1654 269H1760L1811 326H1650',rose,6);
   draw('M836 264L1114 270 1050 276 1196 298 942 284Z',pink);
   draw('M937 265L1100 291 946 276 973 292 837 266Z',snow);
   draw('M68 214Q179 236 243 209Q204 240 185 238Z M1076 351L1191 370 1049 376Z',snow);
   flower(257,142,23,snow,.23);flower(178,161,12,gold);
   flower(376,138,30,pink,.3);flower(515,295,87,snow,.08,rose);
   flower(934,379,87,snow,.05,rose);flower(1083,370,49,blush,0,rose);
   flower(1019,320,26,gold,.3);flower(1164,324,23,snow,.1);
   flower(1010,412,32,rose,.3);flower(861,303,37,snow,.5);

   // Windblown ponytail and lacquered headphone band.
   draw('M665 137Q584 84 456 111Q413 119 388 98Q403 124 472 133Q391 124 312 161Q433 122 480 203L444 190Q496 261 606 256Q525 267 596 313Q561 267 664 279L716 208Z',rose,ink,8);
   draw('M627 120C524 237 450 114 347 153C460 100 493 167 591 111Q485 130 438 112Q574 83 627 120',pink,ink,5);
   draw('M475 172Q524 216 606 157Q589 274 475 204L509 215Z',navy,ink);
   draw('M616 137C567 255 545 249 448 189Q582 339 648 185Z',pink,ink,7);
   stroke('M391 148C458 118 533 209 602 127 M519 244Q584 262 613 171',snow,6);
   stroke('M442 164Q528 146 578 146 M522 206L555 226 M585 255Q521 281 596 294',wine,4);
   stroke('M302 147Q346 128 396 144 M407 110Q475 138 519 126 M520 251Q557 270 578 253',pink,5);
   stroke('M407 157Q473 143 512 179 M616 191Q604 236 573 249',blush,4);
   flower(480,168,14,gold,.5);
   draw('M435 158Q539 232 592 186Q492 208 435 158 M299 156Q384 126 447 155Q363 146 299 156',blush,wine,3);
   stroke('M287 155Q362 141 430 165 M468 138Q534 154 579 127 M555 231Q603 213 608 166',snow,4);
   // Kimono, overlapping lapels and fine gold brocade.
   draw('M532 429L533 372Q585 313 646 306L664 266 754 265 806 319 838 409 884 433Z',snow,ink,7);
   draw('M551 334Q634 272 695 341L791 433H487L491 357Q522 353 573 378Z',pink,wine);
   draw('M524 408Q571 376 613 394Q674 240 739 365L786 432H517Z',rose,ink,6);
   draw('M623 372Q656 295 718 356L741 392Q691 313 623 372 M505 376Q556 353 605 395Z',gold);
   draw('M640 281Q720 261 787 337L813 394 690 312Z M675 286L819 418 785 401Z',ink);
   draw('M711 300L808 385 809 424 769 380Z M773 318L824 350 844 395Z',snow,ink,4);
   stroke('M547 402Q607 374 625 420 M666 404Q690 370 710 401 M722 409L697 372',wine,4);
   for(const [x,y,r] of [[553,393,12],[619,405,22],[658,366,13],[699,397,10],[747,414,16],[822,400,14]])flower(x,y,r,gold,.48);
   // Three-quarter portrait looking toward the front axle.
   c.save();c.translate(109,-13);c.scale(.886,1.116);
   draw('M630 101Q595 154 648 238L683 277 707 262 736 321 750 261 817 256 842 190 809 103Z',rose,ink,7);
   draw('M652 193L688 269 732 317 751 263 703 221Z','#c38077',ink,5);
   draw('M671 162Q657 248 750 267Q762 271 772 262L804 226 818 164 776 126 696 126Z','#ffe0be',ink,6);
   draw('M686 177L715 170 780 177 807 148 718 125Z','#e8a091');
   draw('M690 102L804 102Q839 146 818 246L804 211 793 251 796 187 780 132Q781 175 745 207L742 186 717 154 700 145 683 205 711 233 677 216Q704 318 748 355Q665 320 651 186Z',pink,ink,6);
   draw('M672 127Q655 218 690 278L717 327Q660 275 664 172 M779 109L803 159 808 224 820 198 811 141 M733 156L753 188 763 177Z',wine);
   stroke('M698 109L690 146 M762 107L779 144 M793 112Q826 157 813 190 M723 105L744 143 M688 248L713 298',wine,4);
   draw('M694 135L706 115 707 126 716 118 719 134 730 114 735 130 744 117 750 128 754 117 765 140Z M654 122Q638 197 668 235Q656 172 666 114',snow);
   draw('M707 145Q701 154 710 165L773 163Q784 151 769 142Z','#b94975',ink,4);
   stroke('M720 145L723 162 M732 145L735 162 M746 144L749 160 M760 144L763 160',ink,3);
   draw('M581 109Q613 123 616 188L629 241Q649 255 664 229L649 155 621 102Z','#0e1020',ink,6);
   stroke('M593 112L610 135 M628 145Q653 200 644 235',snow,6);
   stroke('M619 174Q640 191 633 231',sky,6);
   for(const [x,y,sx] of [[702,201,1],[777,193,.77]]){
    c.save();c.translate(x,y);c.transform(sx,-.1,-.1,1,0,0);
    draw('M-23 -6Q-5 -13 17 -6Q12 18 -4 17Q-16 14 -23 -6',snow,ink,3);
    dot(1,1,12,'#85416c');dot(2,-2,9,ink);
    draw('M-28 -12L-20 -9Q-3 -21 23 -8L17 1Q3 -8 -16 -1L-17 6Z',ink);
    dot(6,-2,4,snow);dot(-2,8,2.5,blush);c.restore();
   }
   stroke('M750 217L754 224 750 226 M742 246L750 249 M686 180L710 179 M769 177L787 168',ink,3.7);
   c.restore();
   for(const [x,y] of [[598,361],[651,403],[711,375],[802,386],[577,391]]){
    stroke('M'+(x-11)+' '+y+'l11 -10 11 10 -11 10Z',gold,2.3);
    dot(x,y,3.4,snow);
   }
   c.save();c.translate(flipped()?847:1083,215);c.scale(flipped()?1:-1,1);racingMark();c.restore();
   c.restore();
   const label=(str,x,y,height,color,width=1,italic=1)=>word(str,z(x),h(y),height*.00219,color,{slant:italic,squash:width});
   fill(snow,[z(1093),h(181)],[z(1201),h(181)],[z(1201),h(261)],[z(1093),h(261)]);
   label('27',1147,224,64,K,1,0);label('HWVG',1147,162,17,snow,1.4);
   // Slight overprint keeps the kana legible at race mip levels.
   for(const offset of [-1,1])label('ホットホイール',962+offset,184,22,snow,1.01);
   label('Hot Wheels',1294,186,19,snow,.89);label('HWGRFX',1289,249,15,rose,1.15);
   label('RR',1721,302,20,snow,2);label('drift',99,260,30,snow,1.41);
   label('CHAMPION',100,287,11,snow,1.32);
  });
  top(()=>{
   for(const k of [-1,1]){
    const bolt=[[-2.025,.328],[-1.391,.555],[-1.476,.436],[-.869,.579],[-1.625,.295],[-1.526,.408]];
    for(const [col,scale] of [[rose,1],[snow,.8]])fill(col,...bolt.map(([a,b])=>[-1.477+(a+1.477)*scale,k*(.426+(b-.426)*scale)]));
    line(sky,.013,[-1.923,.446*k],[-1.288,.579*k],[-1.375,.507*k],[-.95,.6*k]);
    word('27',-1.158,k*.277,.119,snow,{turn:Math.PI/2,slant:1});
   }
   c.save();c.translate(X(-1.403),Y(-.328));c.rotate(Math.PI/2);
   c.scale(metre*.00278,metre*.00294);racingMark();c.restore();
   word('RR',-1.671,0,.04,snow,{turn:Math.PI/2,slant:1,squash:1.8});
   word('HWVG',-1.854,0,.054,snow,{turn:Math.PI/2,squash:1.4});
   word('Hot Wheels',-2.042,0,.045,snow,{turn:Math.PI/2,slant:1});
  });
  tail(()=>{fill(K,[-.18,.34],[.18,.34],[.18,.47],[-.18,.47]);word('SEE YA',0,.405,.045,gold);});
 }],
 'nft-jgl65':[({fill,line,word,both,top,tail})=>{
  const gold='#e2ac4d',pearl='#fffbee';
  both(()=>{
   for(let j=0;j<12;j++){
    const z=-.466+j*.099,lo=j>8?.235+(j-8)*.097:.23,hi=.824+j*.006;
    const edge=y=>z+.91*(y-.23);
    fill(j<6?gold:pearl,[edge(lo),lo],[edge(lo)+.058,lo],[edge(hi)+.058,hi],[edge(hi),hi]);
   }
   fill(gold,[-.759,.223],[-.515,.223],[-.399,.36],[-.407,.518],[-.666,.518],[-.759,.413]);
   word('2',-.573,.363,.218,pearl,{slant:1});
   fill(pearl,[-.026,.646],[.149,.542],[.17,.254],[.253,.558],[.545,.814],[.18,.617]);
   fill(gold,[.693,.863],[1.239,.903],[1.432,.791],[1.118,.833]);
   for(let j=0;j<3;j++)line(gold,.02,[.649+j*.078,.262+j*.099],[.931+j*.064,.468+j*.092]);
   word('HWVG',-.621,.644,.055,gold,{slant:1});
   line(gold,.015,[-.931,.733],[-.849,.64],[-.813,.712],[-.931,.733]);
  });
  top(()=>{
   for(const sign of [-1,1]){
    line(gold,.014,[-1.975,sign*.135],[-1.215,sign*.228]);
    for(let j=0;j<9;j++)line(pearl,.009,[-1.871+j*.076,sign*(.143+j*.009)],[-1.848+j*.076,sign*(.175+j*.009)]);
   }
  });
  tail(()=>word('C U P R A',0,.715,.047,G));
 }],
 'nft-hxn10':[({c,X,Y,fill,line,word,both,top,tail,flipped})=>{
  const sky='#278ecc',orange='#ff7628';
  both(()=>{
   fill(BLUE,[-.662,.424],[-.657,.795],[.67,.861],[1.365,.906],[2.681,.889],[2.684,.55],[1.75,.591],[.78,.461]);
   fill(sky,[-.624,.469],[-.621,.773],[.843,.844],[1.572,.887],[2.61,.848],[2.61,.791],[.699,.554]);
   fill(orange,[2.042,.398],[2.203,.414],[2.24,.937],[2.069,.942]);
   // Continuous script in local lettering coordinates so the descender clears the rear arch.
   c.save();c.translate(X(.289),Y(.625));c.scale((flipped()?-1:1)*(X(1)-X(0))/529,(Y(0)-Y(1))/400);
   c.transform(1,0,-.34,1,-488,-33);c.lineCap='round';c.lineJoin='round';
   const script=new Path2D('M208 9 C232 -38 55 -23 33 34 C10 100 174 85 226 40 L262 -14 L213 69 Q320 -28 282 50 Q258 91 335 36 M405 24 C373 3 302 64 336 67 Q360 70 408 20 Q354 97 437 45 L474 17 L445 65 Q491 7 517 23 L492 40 M609 27 C581 0 498 65 537 67 Q563 70 617 20 L556 102 C531 140 473 115 538 94 Q602 75 662 31 M646 49 C748 36 722 -8 662 29 Q599 90 709 57 L770 17 L739 65 Q804 -4 825 27 L810 37 M804 63 L952 42');
   c.strokeStyle=BLUE;c.lineWidth=23;c.stroke(script);
   c.strokeStyle=orange;c.lineWidth=14;c.stroke(script);
   c.restore();
   word('Dodge',.08,.772,.078,K,{slant:1});
   word('HWVG',.777,.366,.06,K,{slant:1});
   word('Hot Wheels',-1.285,.759,.069,O,{slant:1});
   for(let j=0;j<3;j++)line(K,.014,[-.821+j*.034,.544],[-.846+j*.034,.671]);
  });
  top(()=>{for(const sign of [-1,1]){
   line(sky,.075,[-2.56,sign*.301],[-.91,sign*.326]);
   line(orange,.027,[-2.56,sign*.37],[-.87,sign*.389]);
   fill(sky,[1.636,0],[2.71,0],[2.71,sign*.137],[1.636,sign*.137]);
   line(orange,.045,[1.641,sign*.164],[2.72,sign*.164]);
  }});
  tail(()=>word('HWVG',0,.488,.05,G));
 }]
};
