// Finishes and artwork of the 2026 releases (road26.js, road26b.js, road26c.js), in the form roadpaint.js describes.
// stripe on the hatchback: the arches, sills and lower doors, masked in the shader (roadfinish.js).
export const FINISH26={
 oxbow:[
  {name:'牛血红',ink:'#a3202a',paint:'#66060d',coat:[0,.20,.10,.15]},
  {name:'釉绿',ink:'#1c9a70',paint:'#0d6a4c',coat:[0,.24,.12,.6]},
  {name:'柿子橙',ink:'#e8792a',paint:'#c4560f',coat:[-1,.06,.10,.94]},
  {name:'骨白犁沟纹',ink:'#d9cfb4',paint:'#cfc4a6',coat:[-1,.08,.08,.94],art:1},
 ],
 e30:[
  {name:'电镀青橄榄',ink:'#aaa61c',paint:'#a8aa12',coat:[0,.26,.15,0]},
  {name:'橄榄耐力',ink:'#f3ead2',paint:'#a8aa12',coat:[0,.26,.15,0],art:1},
  {name:'电镀冰川',ink:'#b9c6d2',paint:'#a9b8c6',coat:[0,.22,.16,0],wheel:'#c9ced4'},
  {name:'山路夜袭',ink:'#ff8a1f',paint:'#23262e',coat:[0,.18,.14,0],art:2},
 ],
 nsx:[
  {name:'电镀湛蓝',ink:'#1460e0',paint:'#0c62f4',coat:[0,.24,.15,0]},
  {name:'霓虹跑者',ink:'#3fe0ff',paint:'#0c62f4',coat:[0,.24,.15,0],art:1},
  {name:'电镀绯红',ink:'#d3141c',paint:'#cc0c14',coat:[0,.24,.15,0]},
  {name:'银翼 94',ink:'#cdd3da',paint:'#b8c0c8',coat:[0,.22,.16,0],art:2,wheel:'#b08a3c'},
 ],
 // (known by its livery, so that comes first)
 golf:[
  {name:'蓝橙耐力',ink:'#7cc4e4',paint:'#5fb4dc',stripe:'#f07c14',coat:[0,.34,.16,0],art:1},
  {name:'电镀水蓝',ink:'#4aa6d6',paint:'#5fb4dc',stripe:'#101114',coat:[0,.34,.16,0]},
  {name:'电镀火星红',ink:'#c8141a',paint:'#c00c12',stripe:'#101114',coat:[0,.24,.15,0],wheel:'#c9ced4'},
  {name:'橘猫拉力',ink:'#ffb21a',paint:'#d8dce0',stripe:'#f07c14',coat:[0,.30,.17,0],art:2},
 ],
 r32:[
  {name:'电镀岩灰',ink:'#8c867a',paint:'#5e564b',coat:[0,.22,.14,0]},
  {name:'湾岸极光',ink:'#46e0c8',paint:'#5e564b',coat:[0,.22,.14,0],art:1},
  {name:'电镀酒神红',ink:'#b0121e',paint:'#8e0a16',coat:[0,.24,.15,0]},
  {name:'晴空耐力 32',ink:'#2f7fe0',paint:'#1450b8',coat:[0,.26,.15,0],art:2,wheel:'#e8eaec'},
 ],
 // (another known by its livery)
 z240:[
  {name:'水蓝赛车 24',ink:'#35b4ea',paint:'#1194d4',coat:[0,.24,.15,0],art:1},
  {name:'镀铬追逐版 24',ink:'#dfe3e8',paint:'#dadde2',coat:[0,.12,.10,0],art:1},
  {name:'电镀水手蓝',ink:'#1a6fb4',paint:'#1194d4',coat:[0,.24,.15,0],wheel:'#c9ced4'},
  {name:'荒原拉力',ink:'#f0a02a',paint:'#b01a14',coat:[0,.26,.15,0],art:2},
 ],
 targa:[
  {name:'电镀古铜',ink:'#c87a34',paint:'#a4561a',coat:[0,.22,.14,0]},
  {name:'镀铬追逐版',ink:'#dfe3e8',paint:'#dadde2',coat:[0,.12,.10,0]},
  {name:'日落海岸线',ink:'#ff8a4a',paint:'#a4561a',coat:[0,.22,.14,0],art:1},
  {name:'高地格纹',ink:'#3f8f6a',paint:'#0d4a34',coat:[0,.24,.15,0],art:2,wheel:'#b08a3c'},
 ],
 s1:[
  {name:'拉力彩带 4',ink:'#2f74ff',paint:'#0a45c4',coat:[0,.26,.13,0],art:1},
  {name:'电镀赛蓝',ink:'#1450d0',paint:'#0a45c4',coat:[0,.26,.13,0]},
  {name:'电镀冰银',ink:'#c3ccd6',paint:'#b2bcc6',coat:[0,.20,.15,0],wheel:'#f0f0ec'},
  {name:'雪夜特殊赛段',ink:'#f2b81c',paint:'#1a1d24',coat:[0,.18,.14,0],art:2,wheel:'#f0f0ec'},
 ],
 // (the steel blue turns violet where the panels curve away)
 k720:[
  {name:'钢蓝飘带',ink:'#4a9cf0',paint:'#1626a4',stripe:'#5a34c8',coat:[.75,.24,.15,0],art:1},
  {name:'电镀钢蓝',ink:'#2434b8',paint:'#1626a4',stripe:'#5a34c8',coat:[.75,.24,.15,0]},
  {name:'糖果樱桃',ink:'#c4122c',paint:'#a80a20',stripe:'#d8501c',coat:[.6,.24,.15,0]},
  {name:'九零年代贴纸',ink:'#20c8b8',paint:'#0c8c90',stripe:'#12509c',coat:[.5,.24,.15,0],art:2},
 ],
 // (solid enamel, faded into the second colour along the sills)
 j2000:[
  {name:'烈日渐变',ink:'#ffd400',paint:'#f6d80a',stripe:'#e0200f',coat:[-1,.24,.13,0],art:1},
  {name:'赛道柠黄',ink:'#f6d80a',paint:'#f6d80a',stripe:'#f6d80a',coat:[-1,.24,.13,0]},
  {name:'电镀葡萄紫',ink:'#7a2cc0',paint:'#5a16a0',stripe:'#b01478',coat:[0,.24,.15,0]},
  {name:'加州海风',ink:'#46b4f0',paint:'#e8ecef',stripe:'#1468d0',coat:[-1,.24,.13,0],art:2},
 ],
 // (a dye that glows orange face on and pink wherever a panel turns away)
 demon:[
  {name:'电镀恶魔粉',ink:'#ff3aa0',paint:'#d23a1c',stripe:'#ff1f9c',coat:[1,.26,.14,0]},
  {name:'零百一秒七',ink:'#c9ced4',paint:'#d23a1c',stripe:'#ff1f9c',coat:[1,.26,.14,0],art:1},
  {name:'电镀李子紫',ink:'#7a2cc0',paint:'#3c1690',stripe:'#b01cb0',coat:[.8,.24,.15,0]},
  {name:'直线加速夜',ink:'#e8ff3a',paint:'#1a1c22',stripe:'#3a3f4c',coat:[.4,.18,.14,0],art:2},
 ],
 // (stripe: the enamel above the waist)
 f100:[
  {name:'湖水蓝双拼',ink:'#2a9ab4',paint:'#12809a',stripe:'#e6dcc2',coat:[0,.30,.14,0]},
  {name:'樱桃双拼',ink:'#b0141e',paint:'#980a14',stripe:'#ece4d0',coat:[0,.26,.14,0]},
  {name:'橄榄双拼',ink:'#6e7a2c',paint:'#5a6a14',stripe:'#20221e',coat:[0,.26,.14,0],wheel:'#b08a3c'},
  {name:'冲浪店送货车',ink:'#ffb84a',paint:'#12809a',stripe:'#e6dcc2',coat:[0,.30,.14,0],art:1},
 ],
 // (stripe: the pair of ribbons, on the finishes that wear them)
 cobra:[
  {name:'毒蛇红白带',ink:'#e01820',paint:'#c80a12',stripe:'#f2f0ea',coat:[0,.28,.12,0],art:1},
  {name:'电镀毒蛇红',ink:'#c80a12',paint:'#c80a12',stripe:'#f2f0ea',coat:[0,.28,.12,0]},
  {name:'湛蓝白带',ink:'#1c50c8',paint:'#0c2f9c',stripe:'#f2f0ea',coat:[0,.26,.13,0],art:1},
  {name:'黑金 427',ink:'#d8a83a',paint:'#15171c',stripe:'#c8942c',coat:[0,.18,.13,0],art:2},
 ],
 // (three colours along the body, in roadfinish.js, on the finishes whose satin share is not nought)
 javelin:[
  {name:'街头怪兽三色',ink:'#2478d8',paint:'#0a52b4',stripe:'#e8e8e4',coat:[0,.26,.13,.01],art:1},
  {name:'电镀标枪蓝',ink:'#1470d8',paint:'#0a52b4',coat:[0,.26,.13,0]},
  {name:'电镀酸橙绿',ink:'#6cc018',paint:'#4a9a0a',coat:[0,.26,.14,0]},
  {name:'赛道火线',ink:'#ff7a1c',paint:'#17191e',coat:[0,.18,.13,0],art:2},
 ],
 // (stripe: roof and boot)
 fleetline:[
  {name:'金棕双拼',ink:'#e0a818',paint:'#d49a0c',stripe:'#6a2014',coat:[0,.24,.13,.01]},
  {name:'镀铬追逐版 48',ink:'#dfe3e8',paint:'#dadde2',stripe:'#0c0d10',coat:[0,.12,.10,0]},
  {name:'翡翠银顶',ink:'#1c9a6a',paint:'#0a7048',stripe:'#a8b0b8',coat:[0,.24,.14,0]},
  {name:'周日巡游',ink:'#e86a9a',paint:'#5a1690',stripe:'#d8c8a0',coat:[0,.24,.14,0],art:1},
 ],
 // (stripe: the hard top)
 bronco:[
  {name:'越野红白带',ink:'#c8141c',paint:'#ae0e18',stripe:'#e2d8c0',coat:[0,.26,.13,0],art:1},
  {name:'镀铬追逐版 21',ink:'#dfe3e8',paint:'#cfd3d8',stripe:'#101114',coat:[0,.12,.10,0],art:2,wheel:'#c9ced4'},
  {name:'电镀湖蓝白顶',ink:'#2a90c8',paint:'#1478b0',stripe:'#e6e2d6',coat:[0,.26,.14,0]},
  {name:'沙漠黎明',ink:'#ffb04a',paint:'#c86a1c',stripe:'#2a2420',coat:[0,.26,.14,0],art:3},
 ],
 huayra:[
  {name:'电镀珍珠银',ink:'#c9ced4',paint:'#b9bdc2',coat:[0,.24,.17,0]},
  {name:'碳影流光',ink:'#ff6a1a',paint:'#1b1e24',coat:[0,.18,.14,0],art:1},
  {name:'电镀利古里亚蓝',ink:'#1a50c0',paint:'#0c3aa4',coat:[0,.24,.15,0],wheel:'#b08a3c'},
  {name:'三色赛道日 16',ink:'#1c9a58',paint:'#e4e6ea',coat:[0,.30,.18,0],art:2,wheel:'#c9ced4'},
 ],
 p312:[
  {name:'赛道红 1 号',ink:'#d3141c',paint:'#c8100c',coat:[-1,0,0,0],art:1},
  {name:'电镀红 25 号',ink:'#a80e12',paint:'#bc0a10',coat:[0,.24,.14,0],art:3,wheel:'#c9ced4'},
  {name:'电镀熔金',ink:'#e0a020',paint:'#c88a14',coat:[0,.26,.15,0]},
  {name:'深蓝私人车队 312',ink:'#ffd23a',paint:'#0a2c74',coat:[-1,0,0,0],art:2},
 ],
 rockster:[
  {name:'圣诞红白',ink:'#d3141c',paint:'#b80d16',coat:[0,.24,.15,0]},
  {name:'电镀松林绿',ink:'#1f8a4a',paint:'#0c6a34',coat:[0,.24,.15,0]},
  {name:'雪夜星光',ink:'#8ab8f0',paint:'#143a8c',coat:[0,.24,.15,0],art:1},
  {name:'姜饼 25',ink:'#e09048',paint:'#a8581c',coat:[0,.26,.14,0],art:2,wheel:'#b08a3c'},
 ],
 nova:[
  {name:'电镀水蓝白条',ink:'#2aa4d8',paint:'#2a9ccb',coat:[0,.24,.15,0],art:1},
  {name:'糖果酸橙白条',ink:'#8ac828',paint:'#5c9a10',coat:[0,.24,.15,0],art:1},
  {name:'电镀梅子紫',ink:'#7a2a78',paint:'#5a1458',coat:[0,.24,.15,0]},
  {name:'午夜烈焰 350',ink:'#ff8a1f',paint:'#15171c',coat:[0,.18,.13,0],art:2},
 ],
 p959:[
  {name:'电镀深紫',ink:'#6a2a9c',paint:'#5a2088',coat:[0,.22,.14,0]},
  {name:'沙海拉力 59',ink:'#2a62c8',paint:'#e6e8ea',coat:[0,.26,.15,0],art:1,wheel:'#e6e6e2'},
  {name:'电镀石榴红',ink:'#a01430',paint:'#7c0a1e',coat:[0,.24,.14,0]},
  {name:'银箭晨雾',ink:'#c3ccd6',paint:'#a9b2bb',coat:[0,.20,.14,0],art:2,wheel:'#c9ced4'},
 ],
 ht:[
  {name:'电镀粉白包围',ink:'#e0479f',paint:'#e63a9e',coat:[.55,.24,.15,0],stripe:'#e0301f'},
  {name:'电镀赛道银',ink:'#c3c9cf',paint:'#aab0b6',coat:[0,.20,.14,0]},
  {name:'电镀群青',ink:'#2456c8',paint:'#0f3aa0',coat:[0,.24,.15,0],wheel:'#b08a3c'},
  {name:'五十胜 73',ink:'#e8402a',paint:'#eceae2',coat:[-1,.24,.13,0],stripe:'#eceae2',art:1},
 ],
 fd:[
  {name:'电镀粉变色橙红',ink:'#e0479f',paint:'#e4359a',coat:[.85,.22,.14,0],stripe:'#e2401a'},
  {name:'电镀向日葵黄',ink:'#f4cc14',paint:'#e2b406',coat:[0,.24,.15,0],wheel:'#23262b'},
  {name:'电镀孔雀蓝紫',ink:'#2a6ad0',paint:'#0f4aa8',coat:[.8,.24,.15,0],stripe:'#5a22a8'},
  {name:'山道新月 13',ink:'#7fe0ff',paint:'#1a1c26',coat:[0,.18,.13,0],art:1},
 ],
 f499:[
  {name:'电镀赛车红 24 号',ink:'#c4121a',paint:'#b80c14',coat:[0,.24,.14,0],art:1},
  {name:'电镀赛道深红',ink:'#8e0a10',paint:'#b80c14',coat:[0,.24,.14,0]},
  {name:'摩德纳黄箭 99',ink:'#f5c400',paint:'#e0a806',coat:[0,.26,.14,0],art:2},
  {name:'碳黑夜战',ink:'#4a4f59',paint:'#1d2026',coat:[0,.18,.13,0],wheel:'#b08a3c'},
 ],
 p4:[
  {name:'镀铬红白条',ink:'#dfe3e8',paint:'#d3d6da',coat:[0,.12,.10,0],art:1},
  {name:'电镀意式红',ink:'#c4121a',paint:'#b80c14',coat:[0,.24,.14,0]},
  {name:'镀铬素车',ink:'#aeb4bc',paint:'#d3d6da',coat:[0,.12,.10,0]},
  {name:'长夜黄灯 67',ink:'#ffd23a',paint:'#a80a10',coat:[0,.24,.14,0],art:2,wheel:'#b08a3c'},
 ],
 supra:[
  {name:'电镀翡翠绿',ink:'#12a060',paint:'#077a4a',coat:[0,.20,.13,0]},
  {name:'电镀烈日橙',ink:'#ff8a1c',paint:'#e86208',coat:[0,.24,.14,0]},
  {name:'电镀珠光银',ink:'#ccd2d8',paint:'#b4bbc3',coat:[0,.22,.15,0]},
  {name:'午夜高架 97',ink:'#7de8b0',paint:'#101a2c',coat:[0,.18,.13,0],art:1},
 ],
 itr:[
  {name:'电镀钴蓝',ink:'#1f5cf0',paint:'#0a56dc',coat:[0,.20,.13,0],art:1},
  {name:'电镀日出黄',ink:'#ffd21a',paint:'#e8b404',coat:[0,.26,.15,0]},
  {name:'冠军白红徽',ink:'#f1efe6',paint:'#d9d8d0',coat:[0,.32,.16,0]},
  {name:'环道十二号',ink:'#ff5a3c',paint:'#a80f18',coat:[0,.22,.14,0],art:2},
 ],
 e36:[
  {name:'电镀熔金橙',ink:'#ff8c1a',paint:'#ff8a10',coat:[0,.26,.15,0]},
  {name:'电镀雪山白',ink:'#eef0f2',paint:'#d2d6da',coat:[0,.28,.16,0],art:1},
  {name:'电镀达喀尔黄绿',ink:'#c4d42a',paint:'#a6b80e',coat:[0,.26,.15,0]},
  {name:'电镀暮光紫',ink:'#7a4fd0',paint:'#3a1c86',coat:[0,.22,.14,0]},
 ],
 etype:[
  {name:'电镀森林绿',ink:'#0f8a52',paint:'#066a3e',coat:[0,.20,.13,0]},
  {name:'歌剧院酒红',ink:'#b0283c',paint:'#6a0818',coat:[0,.20,.13,0]},
  {name:'电镀雾银蓝',ink:'#a9bccb',paint:'#8fa6b8',coat:[0,.22,.15,0]},
  {name:'晨雾赛道 64',ink:'#f1ece0',paint:'#d8d3c4',coat:[0,.30,.16,0],art:1},
 ],
 e46:[
  {name:'电镀焰心红',ink:'#d0142a',paint:'#b80e1e',coat:[0,.20,.13,0],art:1},
  {name:'电镀冰川蓝',ink:'#4aa8e0',paint:'#1c7cc0',coat:[0,.22,.14,0]},
  {name:'电镀钛银',ink:'#b8bec6',paint:'#9aa2ab',coat:[0,.22,.15,0]},
  {name:'凤凰黄昏 46',ink:'#f0b41c',paint:'#c88a04',coat:[0,.26,.14,0],art:2},
 ],
 gt40:[
  {name:'亮黑银双条',ink:'#2c2f36',paint:'#0c0d10',coat:[0,.10,.07,0],art:1},
  {name:'电镀深海蓝',ink:'#1d57c8',paint:'#0a3a9c',coat:[0,.20,.13,0]},
  {name:'电镀暖金',ink:'#d8a850',paint:'#b07c24',coat:[0,.24,.14,0]},
  {name:'湖光长夜 6',ink:'#8fd0ea',paint:'#5fb0d4',coat:[.05,.30,.09,0],art:2},
 ],
 charger:[
  {name:'电镀霓虹粉',ink:'#ff4a7c',paint:'#ee2e64',coat:[0,.22,.13,0]},
  {name:'电镀紫罗兰夜',ink:'#8a3fc8',paint:'#5a1a94',coat:[0,.20,.13,0]},
  {name:'电镀青柠绿',ink:'#8fd42a',paint:'#62ac0c',coat:[0,.24,.14,0]},
  {name:'黑蜂尾带 69',ink:'#3a3f48',paint:'#14161a',coat:[0,.14,.10,0],art:1},
 ],
 cobrar:[
  {name:'电镀眼镜蛇红',ink:'#d01822',paint:'#b00c14',coat:[0,.20,.13,0],art:1},
  {name:'电镀矿石灰',ink:'#8b929c',paint:'#5f6772',coat:[0,.22,.14,0]},
  {name:'电镀赤日橙',ink:'#ff7a1c',paint:'#e05206',coat:[0,.24,.14,0]},
  {name:'公路雷暴 300',ink:'#e9ecef',paint:'#d6d9dc',coat:[.03,.28,.12,0],art:2},
 ],
 // (stripe: the satin cladding)
 typhoon:[
  {name:'电镀苹果红',ink:'#c8101e',paint:'#a40816',stripe:'#9b9c9e',coat:[0,.20,.13,0]},
  {name:'台风暗夜',ink:'#4a4e56',paint:'#17191e',stripe:'#26282c',coat:[0,.18,.13,0],wheel:'#8f949b'},
  {name:'电镀翠鸟绿',ink:'#0c9a80',paint:'#066a5a',stripe:'#8e9290',coat:[0,.22,.14,0]},
  {name:'雪线救援 92',ink:'#ff8a1c',paint:'#c9ced2',stripe:'#e8570c',coat:[0,.28,.16,0],art:1},
 ],
 // (stripe: bumpers and the moulding along the sills; known by its ribbons)
 ss454:[
  {name:'加州青彩带',ink:'#18b8c4',paint:'#0e97a4',stripe:'#4fd2cc',coat:[0,.32,.14,0],art:1},
  {name:'电镀青',ink:'#0a93a0',paint:'#0e97a4',stripe:'#4fd2cc',coat:[0,.32,.14,0]},
  {name:'老派黑银',ink:'#5a5f68',paint:'#17191e',stripe:'#202226',coat:[0,.18,.13,0]},
  {name:'电镀樱桃红',ink:'#c0101c',paint:'#9c0814',stripe:'#b4141e',coat:[0,.22,.13,0],art:2},
 ],
 // (stripe: bonnet, roof and pillars; known by its ribbons)
 sr5:[
  {name:'电镀蓝白彩带',ink:'#1a62d8',paint:'#0c54dc',stripe:'#eceeec',coat:[0,.30,.13,0],art:1},
  {name:'沙漠橙红',ink:'#e8541a',paint:'#c23208',stripe:'#eceeec',coat:[0,.24,.13,0],art:2},
  {name:'深夜越野黑',ink:'#5a5f68',paint:'#121317',stripe:'#121317',coat:[0,.18,.13,0],art:3},
  {name:'电镀松绿',ink:'#1a9a5a',paint:'#0a6a38',stripe:'#0a6a38',coat:[0,.24,.13,0]},
 ],
 // (known by its scallops)
 monte:[
  {name:'电镀蓝绿飘带',ink:'#1fb8c8',paint:'#12a4b8',coat:[0,.18,.10,0],art:1},
  {name:'电镀葡萄紫飘带',ink:'#8a4ad8',paint:'#6a2cb8',coat:[0,.20,.12,0],art:2},
  {name:'电镀烟熏银',ink:'#a8aeb4',paint:'#80868c',coat:[0,.14,.10,0]},
  {name:'糖果苹果红 75',ink:'#e0202c',paint:'#a80c18',coat:[0,.24,.14,0],art:3},
 ],
 impala:[
  {name:'电镀亮红金线白顶',ink:'#e02430',paint:'#c80f1c',coat:[0,.20,.12,0],art:1},
  {name:'电镀午夜蓝金线白顶',ink:'#2a5cd0',paint:'#123c9c',coat:[0,.20,.12,0],art:2},
  {name:'电镀翠玉白顶',ink:'#1ca070',paint:'#107850',coat:[0,.22,.13,0]},
  {name:'纯黑金线白顶',ink:'#4a4c52',paint:'#18191c',coat:[-1,.16,.05,0],art:1},
 ],
 // (cap and the middle of the lid stay black)
 w200:[
  {name:'电镀橄榄绿 413',ink:'#b8b428',paint:'#7c7a10',coat:[0,.22,.12,0],art:1},
  {name:'电镀铜橙 413',ink:'#e0702a',paint:'#b04a10',coat:[0,.22,.12,0],art:1},
  {name:'电镀深林绿',ink:'#2a8a58',paint:'#125c38',coat:[0,.24,.13,0]},
  {name:'山地白红线',ink:'#e8e6de',paint:'#d8d5cb',coat:[-1,.16,.05,0],art:2},
 ],
 // (wings, steps and bumper stay black)
 wagon:[
  {name:'电镀深酒红',ink:'#c8203a',paint:'#7c0d1b',coat:[0,.20,.11,0]},
  {name:'电镀松石蓝绿',ink:'#1fb0a4',paint:'#126a64',coat:[0,.22,.12,0]},
  {name:'林务绿',ink:'#5f8a4a',paint:'#2c4a28',coat:[-1,.18,.05,0]},
  {name:'农场奶油黄',ink:'#ecd58a',paint:'#d8b65c',coat:[-1,.18,.05,0],art:1},
 ],
 // (known by the pale panel in each side)
 kawabug:[
  {name:'电镀海湾蓝白腰',ink:'#28b4f0',paint:'#0c86c8',coat:[0,.24,.14,0],art:1},
  {name:'电镀樱桃红奶油腰',ink:'#f03a3a',paint:'#b4141a',coat:[0,.22,.13,0],art:2},
  {name:'电镀酪梨绿',ink:'#8ec23a',paint:'#4e8a14',coat:[0,.24,.14,0]},
  {name:'海滩奶油黄',ink:'#f2dfa0',paint:'#e2c878',coat:[-1,.18,.05,0]},
 ],
 s964:[
  {name:'镀铬薄荷绿铜条',ink:'#8fe0b0',paint:'#74c898',coat:[0,.16,.10,0],art:1},
  {name:'镀铬薄荷绿',ink:'#8fe0b0',paint:'#74c898',coat:[0,.16,.10,0]},
  {name:'电镀酒石紫',ink:'#a45ad8',paint:'#5a1c94',coat:[0,.24,.14,0]},
  {name:'象牙白铜条',ink:'#efe9da',paint:'#e4dcc8',coat:[-1,.18,.05,0],art:1},
 ],
 mangusta:[
  {name:'镀铬翠绿 23',ink:'#4fd070',paint:'#40c064',coat:[0,.16,.10,0],art:1},
  {name:'镀铬翠绿',ink:'#4fd070',paint:'#40c064',coat:[0,.16,.10,0]},
  {name:'电镀摩德纳橙',ink:'#ff8030',paint:'#e4560a',coat:[0,.24,.14,0]},
  {name:'深红黑盖 23',ink:'#c4202c',paint:'#8e0c16',coat:[0,.26,.14,0],art:1,wheel:'#c9ccd0'},
 ],
 willys:[
  {name:'镀铬圣诞红白焰',ink:'#e0202e',paint:'#a00c1c',coat:[0,.18,.10,0],art:1},
  {name:'镀铬圣诞红',ink:'#e0202e',paint:'#a00c1c',coat:[0,.18,.10,0]},
  {name:'镀铬松针绿白焰',ink:'#26a05c',paint:'#06602e',coat:[0,.20,.12,0],art:1},
  {name:'镀铬午夜紫',ink:'#8a4ce8',paint:'#4a1c9c',coat:[0,.20,.12,0]},
 ],
 ford32:[
  {name:'镀铬深红扑克牌',ink:'#d81e34',paint:'#980b1b',coat:[0,.16,.10,0],art:1},
  {name:'镀铬深红素色',ink:'#d81e34',paint:'#980b1b',coat:[0,.16,.10,0]},
  {name:'镀铬古铜金扑克牌',ink:'#d08a2c',paint:'#94500c',coat:[0,.18,.12,0],art:1},
  {name:'镀铬钢蓝',ink:'#3a78d8',paint:'#0c3488',coat:[0,.18,.12,0]},
 ],
 delivery:[
  {name:'镀铬亮粉白翼',ink:'#ff3aa8',paint:'#ec1c90',coat:[0,.18,.12,0],art:1},
  {name:'镀铬亮粉素色',ink:'#ff3aa8',paint:'#ec1c90',coat:[0,.18,.12,0]},
  {name:'镀铬湖绿送货字样',ink:'#22b8a8',paint:'#06807a',coat:[0,.20,.12,0],art:2},
  {name:'镀铬橘红送货字样',ink:'#f0641e',paint:'#c03808',coat:[0,.18,.12,0],art:2},
 ],
 bosshoss:[
  {name:'镀铬橄榄黄绿 016',ink:'#a8c42c',paint:'#7f9414',coat:[0,.18,.10,0],art:1},
  {name:'镀铬橄榄黄绿',ink:'#a8c42c',paint:'#7f9414',coat:[0,.18,.10,0]},
  {name:'镀铬酒红黑腰线',ink:'#c0244c',paint:'#7c0828',coat:[0,.20,.12,0],art:1},
  {name:'镀铬蓝绿',ink:'#1cb8b0',paint:'#06746e',coat:[0,.20,.12,0]},
 ],
 vette:[
  {name:'亮黑珊瑚红饰带',ink:'#34363c',paint:'#0b0b0e',coat:[0,.14,.08,0],art:1},
  {name:'镀铬火箭铜',ink:'#e87c34',paint:'#b04a0e',coat:[0,.20,.12,0]},
  {name:'镀铬冰蓝白饰带',ink:'#5cb4ec',paint:'#2476bc',coat:[0,.18,.11,0],art:2},
  {name:'镀铬玫瑰紫',ink:'#c84ce0',paint:'#8a1cae',coat:[0,.20,.12,0]},
 ],
 camaro67:[
  {name:'全镀铬黑红双条 20',ink:'#dfe3e6',paint:'#eceef0',coat:[0,.05,.04,0],art:1},
  {name:'镀铬樱桃红',ink:'#ee2c34',paint:'#c00a16',coat:[0,.20,.12,0]},
  {name:'镀铬海蓝黑条',ink:'#2a9af0',paint:'#0a62c4',coat:[0,.18,.11,0],art:2},
  {name:'镀铬金',ink:'#e8b63c',paint:'#c88a14',coat:[0,.16,.10,0]},
 ],
 snova:[
  {name:'镀铬蓝落日彩条',ink:'#3f7cff',paint:'#0f58e2',coat:[0,.16,.10,0],art:1},
  {name:'镀铬蓝',ink:'#3f7cff',paint:'#0f58e2',coat:[0,.16,.10,0]},
  {name:'电镀樱桃红彩条',ink:'#e0303a',paint:'#a80c1c',coat:[0,.24,.14,0],art:2},
  {name:'电镀苔原绿',ink:'#a4dc28',paint:'#62a810',coat:[0,.24,.14,0]},
 ],
 fleetside:[
  {name:'镀铬玫红白顶',ink:'#ff5c9c',paint:'#fb1762',coat:[0,.16,.10,0]},
  {name:'镀铬玫红白色火舌',ink:'#ff5c9c',paint:'#fb1762',coat:[0,.16,.10,0],art:1},
  {name:'镀铬酸橙绿白顶',ink:'#9adf3c',paint:'#4fae10',coat:[0,.18,.11,0]},
  {name:'镀铬水蓝车侧色带',ink:'#36b8e6',paint:'#0a86bc',coat:[0,.18,.11,0],art:2},
 ],
 // (the roof covering stays white)
 eldorado:[
  {name:'电镀玫粉白色下摆',ink:'#ff5aa8',paint:'#ff3a8e',coat:[0,.20,.11,0],art:1},
  {name:'电镀海蓝白色下摆',ink:'#3f9cf0',paint:'#0e58b4',coat:[0,.20,.11,0],art:1},
  {name:'电镀棕榈绿',ink:'#2cc07a',paint:'#0c7a44',coat:[0,.20,.11,0]},
  {name:'黑底金色下摆',ink:'#d8b45a',paint:'#141518',coat:[0,.12,.08,0],art:2},
 ],
 mb44:[
  {name:'电镀深红',ink:'#ff4a62',paint:'#a80f2c',coat:[0,.20,.11,0]},
  {name:'电镀橄榄黄绿',ink:'#c4d43a',paint:'#6e7c10',coat:[0,.20,.11,0]},
  {name:'电镀钴蓝攀爬线',ink:'#4a7cf0',paint:'#123c9c',coat:[0,.20,.11,0],art:1},
  {name:'沙漠哑光黄',ink:'#d8b878',paint:'#b08a4c',coat:[-1,.10,.20,.6],art:1},
 ],
 mustang67:[
  {name:'奥托蓝浅蓝双条纹',ink:'#4c8cff',paint:'#0a50dc',coat:[0,.20,.11,0],art:1},
  {name:'电镀烈焰红白条纹',ink:'#ff5048',paint:'#b01018',coat:[0,.20,.11,0],art:2},
  {name:'电镀苹果绿白条纹',ink:'#58d05a',paint:'#1a7a22',coat:[0,.20,.11,0],art:2},
  {name:'亮黑金条纹',ink:'#e0b85a',paint:'#0f1013',coat:[-1,.05,.12,.94],art:3},
 ],
 thunder:[
  {name:'电镀紫罗兰',ink:'#9a5cff',paint:'#5a22a8',coat:[0,.20,.11,0]},
  {name:'电镀朱砂红',ink:'#ff5048',paint:'#a81420',coat:[0,.20,.11,0]},
  {name:'电镀远洋蓝',ink:'#4aa8ff',paint:'#0c4a9c',coat:[0,.20,.11,0]},
  {name:'电镀墨绿双线',ink:'#4ad08a',paint:'#0a5230',coat:[0,.20,.11,0],art:1},
 ],
 kingkuda:[
  {name:'电镀孔雀蓝 3 号',ink:'#1c98b4',paint:'#066c90',coat:[0,.18,.11,0],art:1},
  {name:'电镀孔雀蓝素面',ink:'#1c98b4',paint:'#066c90',coat:[0,.18,.11,0]},
  {name:'电镀葡萄紫 4 号',ink:'#9040e0',paint:'#480c8c',coat:[0,.18,.11,0],art:1},
  {name:'电镀勃艮第红',ink:'#c42c40',paint:'#780818',coat:[0,.18,.11,0]},
 ],
 heavychevy:[
  {name:'电镀烈焰红 4 号',ink:'#f03438',paint:'#ac0a10',coat:[0,.18,.11,0],art:1},
  {name:'电镀烈焰红素面',ink:'#f03438',paint:'#ac0a10',coat:[0,.18,.11,0]},
  {name:'电镀水鸭绿白双条 7 号',ink:'#20c0a8',paint:'#046e5e',coat:[0,.18,.11,0],art:2},
  {name:'电镀午夜钴蓝',ink:'#3c6cf0',paint:'#0a2ca0',coat:[0,.18,.11,0]},
 ],
 cabbin:[
  {name:'电镀冰蓝深蓝火焰',ink:'#2a9ccc',paint:'#0a6e98',coat:[0,.18,.11,0],art:1},
  {name:'电镀冰蓝素面',ink:'#2a9ccc',paint:'#0a6e98',coat:[0,.18,.11,0]},
  {name:'电镀樱桃红拖车',ink:'#d8283c',paint:'#8e0a16',coat:[0,.18,.11,0]},
  {name:'电镀琥珀金拖车',ink:'#d89a28',paint:'#9a5a08',coat:[0,.18,.11,0]},
 ],
 tntbird:[
  {name:'电镀夜紫 1 号',ink:'#8a3ce0',paint:'#3a0a80',coat:[0,.18,.11,0],art:1},
  {name:'电镀爆竹红白带 1 号',ink:'#f0342c',paint:'#a80c0c',coat:[0,.18,.11,0],art:2},
  {name:'电镀黄铜橙',ink:'#d88a30',paint:'#9a4e0a',coat:[0,.18,.11,0]},
  {name:'电镀爆竹筒绿',ink:'#1c9a54',paint:'#065a2c',coat:[0,.18,.11,0]},
 ],
 lightfire:[
  {name:'电镀火鸟橙 2 号',ink:'#f07a1c',paint:'#d06206',coat:[0,.18,.11,0],art:1},
  {name:'电镀湖水蓝 9 号',ink:'#1c90b0',paint:'#055870',coat:[0,.18,.11,0],art:2},
  {name:'电镀陈酒红',ink:'#c42434',paint:'#7c0812',coat:[0,.18,.11,0]},
  {name:'电镀火鸟橙素面',ink:'#f07a1c',paint:'#d06206',coat:[0,.18,.11,0]},
 ],
 patriot:[
  {name:'珠光白蓝红 Cap',ink:'#c82020',paint:'#eeeee8',coat:[0,.12,.08,0],art:1},
  {name:'午夜蓝红带 Cap',ink:'#4060c0',paint:'#0c1238',coat:[0,.18,.10,1],art:2},
  {name:'金属天蓝 Cap',ink:'#2090d0',paint:'#06507c',coat:[0,.18,.10,1],art:3},
  {name:'枪灰银 Cap',ink:'#a0a4aa',paint:'#3c4046',coat:[0,.24,.12,1],art:0},
 ],
 sentinel:[
  {name:'金属碎银 Sentinel',ink:'#e060a0',paint:'#a8acb4',coat:[0,.24,.10,1],art:1},
  {name:'石板蓝 Sentinel',ink:'#50a0c0',paint:'#1c4e60',coat:[0,.18,.10,1],art:2},
  {name:'金属绿焰纹 Sentinel',ink:'#40c060',paint:'#0c6a2c',coat:[0,.18,.10,1],art:3},
  {name:'藏青铜甲纹 Sentinel',ink:'#f08020',paint:'#0c1030',coat:[0,.08,.06,0],art:4},
 ],
 goldenarrow:[
  {name:'镀铬亚黑绿纹 Arrow',ink:'#c8ccd0',paint:'#b4b8be',coat:[0,.36,.04,0],art:1},
  {name:'大红银顶 Arrow',ink:'#f03030',paint:'#b80c10',coat:[0,.14,.10,0],art:2},
  {name:'酸绿金腰 Arrow',ink:'#90d020',paint:'#5c9c08',coat:[0,.20,.12,0],art:3},
  {name:'珠光白青焰 Arrow',ink:'#30b0b0',paint:'#eeeee8',coat:[0,.10,.07,0],art:4},
 ],
 pickup29:[
  {name:'明黄木屋 29',ink:'#ffd838',paint:'#f4bc14',coat:[0,.12,.08,0],art:0},
  {name:'电镀古铜 29',ink:'#c07830',paint:'#7c400c',coat:[0,.24,.15,0],art:0},
  {name:'墨绿 29',ink:'#3c7c58',paint:'#0c3020',coat:[0,.14,.10,0],art:0},
  {name:'金属橙火焰 29',ink:'#f08020',paint:'#c85008',coat:[0,.24,.15,0],art:4},
 ],
 aok:[
  {name:'水蓝蓝翼 A-OK',ink:'#38c0d0',paint:'#0c8ca0',coat:[0,.24,.15,0],art:1},
  {name:'电镀银紫焰 A-OK',ink:'#c8ccd8',paint:'#b8bcc6',coat:[0,.34,.05,0],art:2},
  {name:'金属紫 A-OK',ink:'#8a7ce0',paint:'#5040a8',coat:[0,.24,.15,0],art:3},
  {name:'珍珠白蓝焰 A-OK',ink:'#5060d8',paint:'#ece8dc',coat:[0,.12,.08,0],art:4},
 ],
 londoncab:[
  {name:'金属金飞翼 Cab',ink:'#f0c458',paint:'#c48c20',coat:[0,.24,.15,0],art:1},
  {name:'闪粉酒红 Cab',ink:'#a83c34',paint:'#4c0c0c',coat:[0,.20,.12,0],art:0},
  {name:'经典黑 Cab',ink:'#9aa0a8',paint:'#0b0b0d',coat:[0,.12,.08,0],art:0},
  {name:'亮黄生日 Cab',ink:'#f8d818',paint:'#f0c004',coat:[0,.12,.08,0],art:4},
 ],
 escalade:[
  {name:'电镀红巨轮 Escalade',ink:'#e8485c',paint:'#a40c1c',coat:[0,.24,.15,0],art:0},
  {name:'金属深蓝 Escalade',ink:'#4c5cc8',paint:'#1c2280',coat:[0,.24,.15,0],art:0},
  {name:'黑身香槟腰 Escalade',ink:'#d8b878',paint:'#0c0c0f',coat:[0,.14,.10,0],art:3},
  {name:'珠光白紫飘带 Escalade',ink:'#b088e0',paint:'#f2f0f4',coat:[0,.08,.05,0],art:4},
 ],
 regal87:[
  {name:'电镀黑红线 GN',ink:'#8a9098',paint:'#0c0d11',coat:[0,.22,.10,0],art:0},
  {name:'黄黑银斜条 GN',ink:'#f8d020',paint:'#f0b808',coat:[0,.12,.08,0],art:2},
  {name:'黑身炭灰侧 GN',ink:'#6a6e74',paint:'#0a0b0d',coat:[0,.34,.30,0],art:3},
  {name:'银身黑腰 GN',ink:'#c8ccd2',paint:'#9ea4ab',coat:[0,.20,.14,0],art:4},
 ],
 chevy55:[
  {name:'浅蓝白年会 55',ink:'#a4d4ea',paint:'#74b4d6',coat:[0,.18,.11,0],art:1},
  {name:'黑橙蓝条 55',ink:'#e07818',paint:'#0b0b0e',coat:[0,.12,.08,0],art:2},
  {name:'白橙流焰 55',ink:'#e85818',paint:'#e04a10',coat:[0,.12,.08,0],art:3},
  {name:'金属紫 55',ink:'#6838c8',paint:'#36108c',coat:[0,.18,.11,0],art:0},
 ],
 nomad57:[
  {name:'金属铜身金顶 57',ink:'#f08850',paint:'#c4501c',coat:[0,.24,.15,0],art:1},
  {name:'亮黄银侧条 57',ink:'#f8d020',paint:'#e8b408',coat:[0,.12,.08,0],art:2},
  {name:'经典黑白顶 57',ink:'#d8d4cc',paint:'#0c0c0f',coat:[0,.12,.08,0],art:3},
  {name:'松石蓝白顶 57',ink:'#58c0c8',paint:'#1c8c98',coat:[0,.14,.10,0],art:3},
 ],
 deville63:[
  {name:'电镀粉红白焰银顶 63',ink:'#ff70b8',paint:'#d81878',coat:[0,.24,.15,0],art:1},
  {name:'哑黑蓝白焰 63',ink:'#3080d8',paint:'#0c0c0f',coat:[0,.62,.55,0],art:2},
  {name:'珍珠白金焰 63',ink:'#f0a828',paint:'#dcdad2',coat:[0,.16,.60,0],art:3},
  {name:'银灰酒红扇条 63',ink:'#c02858',paint:'#a8a6ae',coat:[0,.24,.15,0],art:4},
 ],
 turbinetime:[
  {name:'电镀黑橙喷气卡车',ink:'#e8641c',paint:'#101218',coat:[0,.30,.14,1],art:1},
  {name:'电镀深蓝金字喷气卡车',ink:'#3868c8',paint:'#0a2870',coat:[0,.30,.14,1],art:2},
  {name:'电镀深红银字喷气卡车',ink:'#c02838',paint:'#6c0812',coat:[0,.30,.14,1],art:3},
  {name:'电镀银灰喷气卡车',ink:'#a8b0b8',paint:'#70787f',coat:[0,.30,.14,1]},
 ],
 koolkombi:[
  {name:'电镀日光黄木纹 Kool Kombi',ink:'#f8b820',paint:'#f4b000',coat:[0,.24,.15,0],art:1},
  {name:'电镀海青木纹 Kool Kombi',ink:'#38b0a8',paint:'#04746c',coat:[0,.24,.15,0],art:2},
  {name:'电镀珊瑚红木纹 Kool Kombi',ink:'#e85848',paint:'#a82014',coat:[0,.24,.15,0],art:3},
  {name:'电镀紫色 Kool Kombi',ink:'#9050d0',paint:'#4c1494',coat:[0,.24,.15,0]},
 ],
 kafer:[
  {name:'水蓝白翼 18 号宽体甲壳虫',ink:'#90ccd8',paint:'#9cd4e0',coat:[0,.24,.15,0],art:1},
  {name:'银灰白翼 27 号宽体甲壳虫',ink:'#b8bec4',paint:'#8c949c',coat:[0,.24,.15,0],art:2},
  {name:'电镀深蓝白翼 41 号宽体甲壳虫',ink:'#2858b0',paint:'#0a2c74',coat:[0,.24,.15,0],art:3},
  {name:'电镀绿白翼宽体甲壳虫',ink:'#38a058',paint:'#085c24',coat:[0,.24,.15,0]},
 ],
 power70:[
  {name:'电镀紫白条高底盘 Power Wagon 70',ink:'#9038c0',paint:'#58107c',coat:[0,.24,.15,0],art:1},
  {name:'电镀橙黑条高底盘 Power Wagon 70',ink:'#e87018',paint:'#a83c04',coat:[0,.24,.15,0],art:2},
  {name:'电镀湖蓝白条高底盘 Power Wagon 70',ink:'#3898c8',paint:'#085078',coat:[0,.24,.15,0],art:3},
  {name:'电镀军绿高底盘 Power Wagon 70',ink:'#889048',paint:'#38400c',coat:[0,.24,.15,0]},
 ],
 wagon510:[
  {name:'曜石黑橙折线 510 旅行车',ink:'#f07818',paint:'#0e0e12',coat:[0,.24,.15,0],art:1},
  {name:'电镀冰蓝双色 510 旅行车',ink:'#48a8e0',paint:'#0a4c88',coat:[0,.24,.15,0],art:2},
  {name:'象牙白红折线 510 旅行车',ink:'#e8e0cc',paint:'#ccc4ae',coat:[0,.24,.15,0],art:3},
  {name:'电镀茶绿 510 旅行车',ink:'#90a848',paint:'#40560c',coat:[0,.24,.15,0]},
 ],
 svo84:[
  {name:'电镀橙红蓝斜条 Mustang 84',ink:'#e05820',paint:'#c04c08',coat:[0,.24,.15,0],art:1},
  {name:'电镀冰蓝橙斜条 Mustang 84',ink:'#48a0d8',paint:'#0c5488',coat:[0,.24,.15,0],art:2},
  {name:'电镀石墨绿斜条 Mustang 84',ink:'#707880',paint:'#30343a',coat:[0,.24,.15,0],art:3},
  {name:'电镀酒红 Mustang 84',ink:'#a02848',paint:'#5c0820',coat:[0,.24,.15,0]},
 ],
 charger70:[
  {name:'电镀深蓝渐黑条 Charger 70',ink:'#3848d0',paint:'#101478',coat:[0,.24,.15,0],art:1},
  {name:'电镀橙红渐黑条 Charger 70',ink:'#e04818',paint:'#a02404',coat:[0,.24,.15,0],art:2},
  {name:'电镀青柠渐黑条 Charger 70',ink:'#88b828',paint:'#3c6404',coat:[0,.24,.15,0],art:3},
  {name:'电镀银灰 Charger 70',ink:'#a0a4ac',paint:'#54585f',coat:[0,.24,.15,0]},
 ],
 challenger70:[
  {name:'电镀深蓝红顶白侧 Challenger 70',ink:'#3050c0',paint:'#0c1c78',coat:[0,.24,.15,0],art:1},
  {name:'电镀橙黑顶奶油侧 Challenger 70',ink:'#e87020',paint:'#b83c04',coat:[0,.24,.15,0],art:2},
  {name:'电镀翠绿白顶黑侧 Challenger 70',ink:'#30a050',paint:'#065020',coat:[0,.24,.15,0],art:3},
  {name:'电镀浅绿黑盖黄焰 Challenger 70',ink:'#a0dc50',paint:'#58981c',coat:[0,.24,.15,0],art:4},
 ],
 chevelle69:[
  {name:'电镀深红黑底火焰 Chevelle 69',ink:'#c03030',paint:'#6c0810',coat:[0,.24,.15,0],art:1},
  {name:'古铜橙黑底火焰 Chevelle 69',ink:'#d07828',paint:'#8c3a08',coat:[0,.24,.15,0],art:2},
  {name:'电镀海蓝银焰 Chevelle 69',ink:'#3070c0',paint:'#062c70',coat:[0,.24,.15,0],art:3},
  {name:'电镀橄榄绿 Chevelle 69',ink:'#809038',paint:'#344006',coat:[0,.24,.15,0]},
 ],
 challfc:[
  {name:'石墨黑红顶火焰翻壳 Challenger 70',ink:'#c83028',paint:'#26221e',coat:[0,.24,.15,0],art:1},
  {name:'电镀紫橙焰翻壳 Challenger 70',ink:'#8038b0',paint:'#480c74',coat:[0,.24,.15,0],art:2},
  {name:'电镀湖绿白焰翻壳 Challenger 70',ink:'#30a088',paint:'#085444',coat:[0,.24,.15,0],art:3},
  {name:'电镀金黄翻壳 Challenger 70',ink:'#e0b030',paint:'#b07804',coat:[0,.24,.15,0]},
 ],
 caddyfc:[
  {name:'铜橙黑顶火焰灵车赛车 59',ink:'#d07028',paint:'#a04408',coat:[0,.24,.15,0],art:1},
  {name:'电镀紫黑顶灵车赛车 59',ink:'#8848b8',paint:'#4c1470',coat:[0,.24,.15,0],art:2},
  {name:'电镀冰蓝黑顶灵车赛车 59',ink:'#58a8d8',paint:'#1c6494',coat:[0,.24,.15,0],art:3},
  {name:'电镀石墨黑顶灵车赛车 59',ink:'#70787e',paint:'#2c3034',coat:[0,.24,.15,0]},
 ],
 truck56:[
  {name:'黑翼铜橙火焰踏板皮卡 56',ink:'#c06024',paint:'#0c0c0e',coat:[0,.20,.12,0],art:1},
  {name:'黑翼湖蓝踏板皮卡 56',ink:'#3c98b8',paint:'#0c0e12',coat:[0,.20,.12,0],art:2},
  {name:'奶油翼深绿踏板皮卡 56',ink:'#4c9068',paint:'#d8d0b4',coat:[0,.20,.12,0],art:3},
  {name:'电镀葡萄紫踏板皮卡 56',ink:'#8040a8',paint:'#40105c',coat:[0,.24,.15,0]},
 ],
 blazer70:[
  {name:'电镀银白蓝焰越野 70',ink:'#c8d0d8',paint:'#a8b0b8',coat:[0,.24,.15,0],art:1},
  {name:'电镀橙黑焰越野 70',ink:'#e08030',paint:'#b85008',coat:[0,.24,.15,0],art:2},
  {name:'电镀海军蓝白双色越野 70',ink:'#3860a8',paint:'#0a2858',coat:[0,.24,.15,0],art:3},
  {name:'电镀深红越野 70',ink:'#c03038',paint:'#80080e',coat:[0,.24,.15,0]},
 ],
 wagoneer:[
  {name:'电镀铜橙黑顶火焰越野 88',ink:'#d07830',paint:'#a04808',coat:[0,.24,.15,0],art:1},
  {name:'电镀松绿白顶越野 88',ink:'#3c9468',paint:'#0a4c2c',coat:[0,.24,.15,0],art:2},
  {name:'电镀午夜蓝黑顶越野 88',ink:'#3868b0',paint:'#0a2c68',coat:[0,.24,.15,0],art:3},
  {name:'电镀银灰越野 88',ink:'#a8b0b8',paint:'#70787e',coat:[0,.24,.15,0]},
 ],
 deora:[
  {name:'电镀正红冲浪皮卡 68',ink:'#d02830',paint:'#940a14',coat:[0,.24,.15,0]},
  {name:'电镀金橙冲浪皮卡 68',ink:'#e09a30',paint:'#a85c08',coat:[0,.24,.15,0]},
  {name:'电镀海蓝冲浪皮卡 68',ink:'#2468c8',paint:'#083a88',coat:[0,.24,.15,0]},
  {name:'电镀橄榄绿白线冲浪皮卡 68',ink:'#98b030',paint:'#566c08',coat:[0,.24,.15,0],art:1},
 ],
 watson:[
  {name:'白红砖厂赛车 1',ink:'#f2f2ee',paint:'#e8e8e4',coat:[-1,0,0,0],art:1},
  {name:'浅蓝橙赛车 6',ink:'#8cc0e0',paint:'#6cacd8',coat:[-1,0,0,0],art:2},
  {name:'奶油绿赛车 16',ink:'#f0e4c0',paint:'#e8d8a8',coat:[-1,0,0,0],art:3},
  {name:'深红赛车 98',ink:'#a01c20',paint:'#780a10',coat:[-1,0,0,0]},
 ],
 tbucket:[
  {name:'亮蓝火焰 T 桶 22',ink:'#1c70dc',paint:'#0a4cc0',coat:[-1,0,0,0],art:1},
  {name:'奶黄火焰 T 桶 22',ink:'#e8b820',paint:'#e0a808',coat:[-1,0,0,0],art:2},
  {name:'大红火焰 T 桶 22',ink:'#d82018',paint:'#b80c08',coat:[-1,0,0,0],art:3},
  {name:'黑色 T 桶 22',ink:'#33363c',paint:'#08090b',coat:[-1,0,0,0]},
 ],
 muttmobile:[
  {name:'电镀宝蓝捕犬车 71',ink:'#2464d0',paint:'#083a94',coat:[0,.24,.15,0],art:1},
  {name:'电镀孔雀绿捕犬车 71',ink:'#18a8a0',paint:'#04686c',coat:[0,.24,.15,0],art:2},
  {name:'电镀品红捕犬车 71',ink:'#d02c80',paint:'#8c0c48',coat:[0,.24,.15,0],art:3},
  {name:'电镀古铜捕犬车 71',ink:'#c08030',paint:'#784408',coat:[0,.24,.15,0]},
 ],
 twinmill:[
  {name:'电镀深红双磨坊 69',ink:'#d82840',paint:'#a40c22',coat:[0,.24,.15,0],art:1},
  {name:'电镀翡翠绿双磨坊 69',ink:'#18a868',paint:'#046038',coat:[0,.24,.15,0],art:1},
  {name:'电镀青柠双磨坊 69',ink:'#b8c820',paint:'#74800a',coat:[0,.24,.15,0],art:2},
  {name:'电镀海蓝双磨坊 69',ink:'#3880d0',paint:'#0c3c8c',coat:[0,.24,.15,0]},
 ],
 surfcrate:[
  {name:'电镀黑铆钉冲浪箱 02',ink:'#5c6068',paint:'#0a0b0e',coat:[0,.24,.15,0],art:1},
  {name:'电镀深海蓝冲浪箱 02',ink:'#2c80c8',paint:'#06306c',coat:[0,.24,.15,0],art:2},
  {name:'电镀日落橘冲浪箱 02',ink:'#f0782c',paint:'#b84006',coat:[0,.24,.15,0],art:3},
  {name:'电镀苔绿冲浪箱 02',ink:'#4c9c50',paint:'#0c4418',coat:[0,.24,.15,0]},
 ],
 eviltwin:[
  {name:'哑橄榄黄黑焰双生 02',ink:'#a8a41c',paint:'#8a880c',coat:[-1,0,0,0],art:1},
  {name:'电镀冰蓝黑焰双生 02',ink:'#6cb4e0',paint:'#2c78b0',coat:[0,.24,.15,0],art:2},
  {name:'电镀橘焰双生 02',ink:'#f08030',paint:'#c04808',coat:[0,.24,.15,0],art:3},
  {name:'洋红银侧年会双生 04',ink:'#d03090',paint:'#8c0c54',coat:[0,.16,.10,0],art:4},
 ],
 shoebox:[
  {name:'明黄火焰鞋盒 49',ink:'#f8d428',paint:'#f0c010',coat:[-1,0,0,0],art:1},
  {name:'天蓝火焰鞋盒 49',ink:'#6cb8e0',paint:'#3c94c8',coat:[-1,0,0,0],art:2},
  {name:'奶油白火焰鞋盒 49',ink:'#f0e8d0',paint:'#e4d8b8',coat:[-1,0,0,0],art:3},
  {name:'电镀葡萄紫鞋盒 49',ink:'#8848c0',paint:'#3c0c80',coat:[0,.24,.15,0]},
 ],
 apache58:[
  {name:'大红双色道路服务车 58',ink:'#e84434',paint:'#cc1a14',coat:[-1,0,0,0],art:1},
  {name:'湖蓝双色皮卡 58',ink:'#4c9cc0',paint:'#1c6c94',coat:[-1,0,0,0],art:2},
  {name:'薄荷绿双色皮卡 58',ink:'#7cb89c',paint:'#3c8468',coat:[-1,0,0,0],art:3},
  {name:'电镀炭黑皮卡 58',ink:'#5c626c',paint:'#1a1d22',coat:[0,.24,.15,0]},
 ],
 hypermite:[
  {name:'亮黑 12 号微型短直车',ink:'#c02030',paint:'#0c0c10',coat:[.10,.30,.10,0],art:1},
  {name:'深紫花瓣微型短直车',ink:'#58d0a0',paint:'#1c0c38',coat:[.10,.30,.10,0],art:2},
  {name:'电镀湖绿微型短直车',ink:'#20b0a0',paint:'#066058',coat:[0,.24,.15,0]},
  {name:'电镀橘色微型短直车',ink:'#f07820',paint:'#a83406',coat:[0,.24,.15,0]},
 ],
 swoop:[
  {name:'电镀紫罗兰流线轿跑',ink:'#a838c4',paint:'#5e1078',coat:[0,.24,.15,0],art:1},
  {name:'电镀午夜蓝流线轿跑',ink:'#3a58c8',paint:'#0c1c78',coat:[0,.24,.15,0],art:2},
  {name:'电镀古铜流线轿跑',ink:'#c08040',paint:'#6c3410',coat:[0,.24,.15,0],art:3},
  {name:'电镀深绿流线轿跑',ink:'#30a068',paint:'#064c2c',coat:[0,.24,.15,0]},
 ],
 bajabug:[
  {name:'纯白火焰沙漠甲壳虫',ink:'#3a4a9c',paint:'#e6e7e4',coat:[-1,.34,.06,0],art:1},
  {name:'电镀日落橙沙漠甲壳虫',ink:'#f08020',paint:'#b43c06',coat:[0,.24,.15,0],art:1},
  {name:'电镀湖水蓝沙漠甲壳虫',ink:'#30a8c0',paint:'#0a5c74',coat:[0,.24,.15,0],art:2},
  {name:'沙黄沙漠甲壳虫',ink:'#d8b870',paint:'#c49a4c',coat:[0,.12,.08,0]},
 ],
 woody40:[
  {name:'电镀橄榄绿冲浪木旅行车',ink:'#94a834',paint:'#56681e',coat:[0,.24,.15,0],art:1},
  {name:'电镀海蓝冲浪木旅行车',ink:'#4090d0',paint:'#0c4478',coat:[0,.24,.15,0],art:1},
  {name:'奶油白冲浪木旅行车',ink:'#e8dcb8',paint:'#d8c898',coat:[0,.12,.08,0],art:1},
  {name:'电镀酒红冲浪木旅行车',ink:'#b83848',paint:'#640c18',coat:[0,.24,.15,0]},
 ],
 panel56:[
  {name:'电镀深蓝火焰厢车 56',ink:'#2c44c0',paint:'#0a1888',coat:[0,.24,.15,0],art:1},
  {name:'电镀深红火焰厢车 56',ink:'#c02c30',paint:'#7c060c',coat:[0,.24,.15,0],art:2},
  {name:'奶油黄街道厢车 56',ink:'#e0c878',paint:'#dcc06c',coat:[0,.12,.08,0],art:3},
  {name:'电镀金万圣夜厢车 56',ink:'#e0a030',paint:'#a06408',coat:[0,.24,.15,0],art:4},
 ],
 charger71:[
  {name:'电镀深紫快背 71',ink:'#8a3cc0',paint:'#5c1496',coat:[0,.24,.15,0],art:1},
  {name:'电镀柠绿快背 71',ink:'#a8b820',paint:'#6c7a04',coat:[0,.24,.15,0],art:1},
  {name:'奶油白红条快背 71',ink:'#d8d0b8',paint:'#d4ccb4',coat:[0,.12,.08,0],art:2},
  {name:'电镀铜橙快背 71',ink:'#d06828',paint:'#8c3004',coat:[0,.24,.15,0]},
 ],
 packard:[
  {name:'电镀双色蓝老轿车',ink:'#4484c0',paint:'#0a1a70',coat:[0,.24,.15,0],art:1},
  {name:'电镀酒红奶油老轿车',ink:'#8c2034',paint:'#40040e',coat:[0,.24,.15,0],art:2},
  {name:'亮黑银灰老轿车',ink:'#9aa2aa',paint:'#0b0c0f',coat:[0,.12,.08,0],art:3},
  {name:'浅蓝金线晚宴老轿车',ink:'#88bce4',paint:'#5a94c4',coat:[0,.14,.09,0],art:4},
 ],
 bajavan:[
  {name:'电镀蓝紫越野厢车',ink:'#5848e0',paint:'#160c80',coat:[0,.24,.15,0],art:1},
  {name:'亮黑彩条越野厢车',ink:'#f0a020',paint:'#0c0d10',coat:[0,.12,.08,0],art:1},
  {name:'沙漠橙越野厢车',ink:'#f08828',paint:'#d05808',coat:[0,.12,.08,0],art:2},
  {name:'电镀绿松越野厢车',ink:'#30b0a0',paint:'#06584c',coat:[0,.24,.15,0],art:2},
 ],
 coupe40:[
  {name:'电镀紫罗兰焰 40',ink:'#9858d8',paint:'#3a0c6c',coat:[0,.24,.15,0],art:1},
  {name:'电镀樱桃焰 40',ink:'#e83850',paint:'#8c0a1c',coat:[0,.24,.15,0],art:2},
  {name:'电镀湖蓝焰 40',ink:'#38a8d8',paint:'#0a4c78',coat:[0,.24,.15,0],art:3},
  {name:'亮黑经典 40',ink:'#90949c',paint:'#0b0c0f',coat:[0,.12,.08,0]},
 ],
 blown34:[
  {name:'闪片蓝红头热棒 34',ink:'#3c60e0',paint:'#0c1c90',coat:[.12,.30,.14,0],art:1},
  {name:'亮黑红头热棒 34',ink:'#e83820',paint:'#0b0c0f',coat:[0,.12,.08,0],art:1},
  {name:'珠光奶白焰头热棒 34',ink:'#f0a030',paint:'#c8c0ac',coat:[.06,.20,.10,0],art:2},
  {name:'电镀紫罗兰热棒 34',ink:'#9050d0',paint:'#3c0c80',coat:[0,.24,.15,0]},
 ],
 window34:[
  {name:'闪片酒红金焰 34',ink:'#c83048',paint:'#74081a',coat:[.12,.30,.14,0],art:1},
  {name:'电镀深蓝银焰 34',ink:'#3c68d8',paint:'#0c2478',coat:[0,.24,.15,0],art:2},
  {name:'亮黑橙焰 34',ink:'#e87820',paint:'#0c0d10',coat:[0,.12,.08,0],art:3},
  {name:'电镀墨绿三窗 34',ink:'#209060',paint:'#06482c',coat:[0,.24,.15,0]},
 ],
 vette63:[
  {name:'电镀玫红分窗 63',ink:'#e84060',paint:'#94102c',coat:[0,.24,.15,0],art:1},
  {name:'电镀银蓝分窗 63',ink:'#90b8d8',paint:'#3c6890',coat:[0,.24,.15,0],art:1},
  {name:'缎面银分窗 63',ink:'#d0d4d8',paint:'#a4a9ae',coat:[.10,.30,.10,0],art:2},
  {name:'黑黄 6 号年会分窗 63',ink:'#f0c010',paint:'#0c0c0f',coat:[0,.12,.08,0],art:3},
 ],
 charger67:[
  {name:'珠光银红腰带 67',ink:'#d8dade',paint:'#b9bdc2',coat:[.10,.30,.10,0],art:1},
  {name:'电镀午夜蓝快背 67',ink:'#4060d0',paint:'#101c74',coat:[0,.24,.15,0]},
  {name:'亮黑红腰带 67',ink:'#e02820',paint:'#0c0d10',coat:[0,.12,.08,0],art:2},
  {name:'电镀古铜白腰带 67',ink:'#d08838',paint:'#7c4408',coat:[0,.24,.15,0],art:3},
 ],
 vette65:[
  {name:'电镀冷却液绿 8 号',ink:'#a8d030',paint:'#6a9a0c',coat:[0,.24,.15,0],art:1},
  {name:'电镀冰蓝 27 号',ink:'#58b0e8',paint:'#1468a8',coat:[0,.24,.15,0],art:2},
  {name:'亮黑红条 65',ink:'#e84028',paint:'#0c0d10',coat:[0,.12,.08,0],art:3},
  {name:'电镀火红敞篷 65',ink:'#e83038',paint:'#980c14',coat:[0,.24,.15,0]},
 ],
 deliv34:[
  {name:'金属蓝橙焰 34',ink:'#40a0f0',paint:'#1a6cc0',coat:[.10,.30,.10,0],art:1},
  {name:'电镀樱桃红双色 34',ink:'#e03848',paint:'#8c0c18',coat:[0,.24,.15,0],art:2},
  {name:'亮黑红焰 34',ink:'#e84028',paint:'#0c0d10',coat:[0,.12,.08,0],art:3},
  {name:'电镀翡翠双色 34',ink:'#20b070',paint:'#065c34',coat:[0,.24,.15,0],art:2},
 ],
 deora2:[
  {name:'电镀铜橙浪花 10',ink:'#f07a30',paint:'#c04c0a',coat:[0,.24,.15,0],art:1},
  {name:'电镀海蓝浪花 10',ink:'#3a90e0',paint:'#0a3c8c',coat:[0,.24,.15,0],art:2},
  {name:'电镀紫罗兰 D2',ink:'#9060e0',paint:'#3c1488',coat:[0,.24,.15,0]},
  {name:'珍珠白红浪 10',ink:'#e8e8e2',paint:'#dcdcd6',coat:[0,.20,.12,0],art:3},
 ],
 sofine51:[
  {name:'苹果绿灰焰影 51',ink:'#6ac030',paint:'#5ca31a',coat:[0,.20,.12,0],art:1},
  {name:'电镀葡萄酒双色 51',ink:'#c04868',paint:'#6a0a28',coat:[0,.24,.15,0],art:2},
  {name:'亮黑橙焰影 51',ink:'#f07820',paint:'#0c0d10',coat:[0,.12,.08,0],art:3},
  {name:'珠光白蓝银焰 51',ink:'#e8ecf4',paint:'#f2f2ee',coat:[0,.10,.06,0],art:4},
 ],
 bugopen:[
  {name:'电镀玫红线焰敞篷 Bug',ink:'#e83890',paint:'#980848',coat:[0,.24,.15,0],art:1},
  {name:'电镀海蓝线焰敞篷 Bug',ink:'#28a0d8',paint:'#04547c',coat:[0,.24,.15,0],art:2},
  {name:'薄荷绿敞篷 Bug',ink:'#a8d8b8',paint:'#7cb494',coat:[0,.12,.08,0],art:3},
  {name:'电镀橘色线焰敞篷 Bug',ink:'#f08828',paint:'#b04a04',coat:[0,.24,.15,0],art:4},
 ],
 imp70:[
  {name:'金属深紫火焰小魔',ink:'#8a50c8',paint:'#2a1048',coat:[.20,.55,.14,0],art:1},
  {name:'电镀墨绿火焰小魔',ink:'#3cb070',paint:'#0a4a28',coat:[0,.24,.15,0],art:1},
  {name:'哑黑火焰小魔',ink:'#d06030',paint:'#141416',coat:[0,.40,.05,0],art:1},
  {name:'电镀樱红小魔',ink:'#e04050',paint:'#8a0818',coat:[0,.24,.15,0],art:2},
 ],
 barracudafc:[
  {name:'电镀紫白条翻壳 Cuda',ink:'#8a48e0',paint:'#3c1090',coat:[0,.24,.15,0],art:1},
  {name:'电镀深蓝白条翻壳 Cuda',ink:'#3070e0',paint:'#0a2c98',coat:[0,.24,.15,0],art:2},
  {name:'亮黑金条翻壳 Cuda',ink:'#c89838',paint:'#0c0c0f',coat:[0,.12,.08,0],art:3},
  {name:'电镀青柠黑条翻壳 Cuda',ink:'#a0d020',paint:'#4c7c06',coat:[0,.24,.15,0],art:4},
 ],
 buick50:[
  {name:'暗红黄白焰木旅行 50',ink:'#d84840',paint:'#6a0a10',coat:[0,.20,.12,0],art:1},
  {name:'电镀松绿木旅行 50',ink:'#30a070',paint:'#0a4a30',coat:[0,.24,.15,0],art:2},
  {name:'亮黑蓝焰木旅行 50',ink:'#5080e0',paint:'#0c0d10',coat:[0,.12,.08,0],art:3},
  {name:'电镀午夜蓝木旅行 50',ink:'#3a60c8',paint:'#0c1c60',coat:[0,.24,.15,0],art:2},
 ],
 nova68:[
  {name:'黑顶灰身棋盘线 Nova 68',ink:'#d84048',paint:'#9aa1a8',coat:[0,.24,.15,0],art:1},
  {name:'电镀冰蓝 Nova 68',ink:'#3a9ce8',paint:'#0a58b0',coat:[0,.24,.15,0],art:0},
  {name:'电镀橙白双条 Nova 68',ink:'#f08030',paint:'#c04c08',coat:[0,.24,.15,0],art:2},
  {name:'电镀绿银双条 Nova 68',ink:'#48c868',paint:'#0a6a28',coat:[0,.24,.15,0],art:3},
 ],
 merc51:[
  {name:'黑底橙焰长尾 51',ink:'#e88028',paint:'#0c0c0e',coat:[0,.12,.08,0],art:1},
  {name:'电镀深紫银叶长尾 51',ink:'#8a48d8',paint:'#40109a',coat:[0,.24,.15,0],art:2},
  {name:'象牙白绿叶长尾 51',ink:'#e8e2d0',paint:'#d8d0ba',coat:[0,.12,.08,0],art:3},
  {name:'电镀樱桃银叶长尾 51',ink:'#d03038',paint:'#8a0a14',coat:[0,.24,.15,0],art:2},
 ],
 woody37:[
  {name:'黑金属蓝焰木旅行车',ink:'#5080e8',paint:'#101218',coat:[.10,.30,.10,0],art:1},
  {name:'电镀海沫绿木旅行车',ink:'#58c8a0',paint:'#0f7858',coat:[0,.24,.15,0],art:0},
  {name:'奶油黄木旅行车',ink:'#f0d890',paint:'#d8b860',coat:[0,.12,.08,0],art:0},
  {name:'电镀波尔多木旅行车',ink:'#d04058',paint:'#780c20',coat:[0,.24,.15,0],art:0},
 ],
 coach63:[
  {name:'白骨堆黑色长车',ink:'#9a58e0',paint:'#0c0c0f',coat:[0,.14,.10,0],art:1},
  {name:'电镀午夜紫长车',ink:'#9048e0',paint:'#3a1088',coat:[0,.24,.15,0],art:2},
  {name:'珍珠灰长车',ink:'#c8ccd4',paint:'#9a9ea8',coat:[0,.16,.60,0],art:2},
  {name:'电镀深酒红长车',ink:'#c83058',paint:'#64061c',coat:[0,.24,.15,0],art:1},
 ],
 beachtoo:[
  {name:'电镀青绿黑焰巴士',ink:'#58c838',paint:'#1f7a10',coat:[0,.24,.15,0],art:1},
  {name:'电镀深蓝白条巴士',ink:'#3a62d8',paint:'#0c2a98',coat:[0,.24,.15,0],art:2},
  {name:'电镀石榴红白条巴士',ink:'#d03848',paint:'#7a0814',coat:[0,.24,.15,0],art:2},
  {name:'电镀葡萄紫白条巴士',ink:'#8a50d8',paint:'#44149c',coat:[0,.24,.15,0],art:2},
 ],
 motorhome:[
  {name:'烈焰橙房车',ink:'#f05828',paint:'#c8240c',coat:[0,.14,.08,0],art:1},
  {name:'电镀冰蓝飘带房车',ink:'#48b0e8',paint:'#0c5ca8',coat:[0,.24,.15,0],art:2},
  {name:'奶油棕条七十年代房车',ink:'#ece0c4',paint:'#dccca4',coat:[0,.10,.07,0],art:3},
  {name:'电镀祖母绿飘带房车',ink:'#38b478',paint:'#086040',coat:[0,.24,.15,0],art:2},
 ],
 byefocal:[
  {name:'电镀冰蓝火焰 Bye-Focal',ink:'#58b8f0',paint:'#1464b4',coat:[0,.24,.15,0],art:1},
  {name:'电镀品红双镜 Bye-Focal',ink:'#e040a0',paint:'#8c0c60',coat:[0,.24,.15,0],art:2},
  {name:'电镀柠绿双镜 Bye-Focal',ink:'#a8d828',paint:'#4c8408',coat:[0,.24,.15,0],art:2},
  {name:'电镀橘金火焰 Bye-Focal',ink:'#f09030',paint:'#a84404',coat:[0,.24,.15,0],art:1},
 ],
 sled49:[
  {name:'电镀深紫敞篷铅艇',ink:'#9058d0',paint:'#3c0c78',coat:[0,.24,.15,0],art:1},
  {name:'电镀樱桃红敞篷铅艇',ink:'#e03048',paint:'#8c0418',coat:[0,.24,.15,0],art:2},
  {name:'电镀海沫绿敞篷铅艇',ink:'#58c8a4',paint:'#187058',coat:[0,.24,.15,0],art:2},
  {name:'象牙白敞篷铅艇',ink:'#efe8d4',paint:'#dcd2b8',coat:[0,.12,.08,0],art:3},
 ],
 camino68:[
  {name:'电镀棕金鬼火 El Camino',ink:'#c08c40',paint:'#7c4a10',coat:[0,.24,.15,0],art:1},
  {name:'电镀深翠鬼火 El Camino',ink:'#2ca878',paint:'#085840',coat:[0,.24,.15,0],art:1},
  {name:'格兰纳达金 El Camino 68',ink:'#d8bc70',paint:'#b89444',coat:[0,.12,.08,0],art:2},
  {name:'电镀玫红鬼火 El Camino',ink:'#d83878',paint:'#8c0c3c',coat:[0,.24,.15,0],art:1},
 ],
 gt350:[
  {name:'金属深蓝黄焰 GT350',ink:'#3a56a0',paint:'#12286a',coat:[0,.30,.24,0],art:1},
  {name:'温布尔登白蓝条 GT350',ink:'#eceae0',paint:'#e0dccc',coat:[0,.10,.07,0],art:2},
  {name:'电镀黑金条 GT350',ink:'#4c4c54',paint:'#101014',coat:[0,.24,.15,0],art:3},
  {name:'电镀赛车绿 GT350',ink:'#2c9c54',paint:'#085024',coat:[0,.24,.15,0],art:3},
 ],
 superbird:[
  {name:'电镀橄榄金超级鸟',ink:'#a8a028',paint:'#5c5404',coat:[0,.24,.15,0],art:1},
  {name:'柠檬黄超级鸟',ink:'#f0d820',paint:'#e0c004',coat:[0,.12,.08,0],art:1},
  {name:'电镀赛道蓝超级鸟 43',ink:'#38a0e0',paint:'#0858a4',coat:[0,.24,.15,0],art:2},
  {name:'电镀番茄红超级鸟',ink:'#e84828',paint:'#a01404',coat:[0,.24,.15,0],art:2},
 ],
 runner70:[
  {name:'电镀宝蓝白顶 426',ink:'#3454d8',paint:'#0a1c9c',coat:[0,.24,.15,0],art:1},
  {name:'电镀石灰绿走鹃 70',ink:'#9cd028',paint:'#4c8404',coat:[0,.24,.15,0],art:2},
  {name:'燃橙走鹃 70',ink:'#f07018',paint:'#d84c04',coat:[0,.12,.08,0],art:2},
  {name:'电镀葡萄紫走鹃 70',ink:'#9048c8',paint:'#44108c',coat:[0,.24,.15,0],art:1},
 ],
 whip2:[
  {name:'金属金红纹奶油二代',ink:'#d8b018',paint:'#b88c04',coat:[0,.28,.20,0],art:1},
  {name:'电镀翠绿奶油二代',ink:'#38b838',paint:'#0c7414',coat:[0,.22,.15,0],art:2},
  {name:'电镀深蓝奶油二代',ink:'#3850c0',paint:'#101c74',coat:[0,.22,.15,0],art:3},
  {name:'珍珠白灰纹奶油二代',ink:'#efece4',paint:'#e2ded4',coat:[0,.14,.08,0],art:2},
 ],
 amazoom:[
  {name:'雨林绿方格疾行 08',ink:'#4a9a20',paint:'#2c7a14',coat:[0,.26,.18,0],art:1},
  {name:'电镀海蓝疾行 08',ink:'#2890e0',paint:'#0a4c98',coat:[0,.22,.15,0],art:2},
  {name:'辣椒红疾行 08',ink:'#d02818',paint:'#a01408',coat:[0,.12,.08,0],art:3},
  {name:'电镀深紫疾行 08',ink:'#7848c8',paint:'#3c1488',coat:[0,.22,.15,0],art:2},
 ],
 purple:[
  {name:'樱桃红银焰铅艇 49',ink:'#c01828',paint:'#8a0614',coat:[0,.18,.15,0],art:1},
  {name:'电镀葡萄紫铅艇 49',ink:'#8840c8',paint:'#4a1080',coat:[0,.22,.15,0],art:2},
  {name:'乌黑金焰铅艇 49',ink:'#404048',paint:'#0e0e12',coat:[0,.12,.08,0],art:3},
  {name:'电镀海蓝铅艇 49',ink:'#2888d8',paint:'#0a4890',coat:[0,.22,.15,0],art:2},
 ],
 flashsider:[
  {name:'亮黄火线踏板 56',ink:'#f0c800',paint:'#f0c400',coat:[0,.34,.12,0],art:1},
  {name:'电镀海蓝踏板 56',ink:'#2888d0',paint:'#0a4a88',coat:[0,.22,.15,0],art:2},
  {name:'橘红踏板 56',ink:'#e05018',paint:'#b83608',coat:[0,.12,.08,0],art:2},
  {name:'电镀草绿踏板 56',ink:'#58a838',paint:'#1c6414',coat:[0,.22,.15,0],art:2},
 ],
 nomad56:[
  {name:'哑黑火徽流浪者 56',ink:'#d83a20',paint:'#111113',coat:[0,.62,.55,0],art:1},
  {name:'电镀海蓝流浪者 56',ink:'#3098d8',paint:'#0a5490',coat:[0,.22,.15,0],art:2},
  {name:'樱桃红流浪者 56',ink:'#c82030',paint:'#980c18',coat:[0,.12,.08,0],art:2},
  {name:'电镀松绿流浪者 56',ink:'#30a878',paint:'#086040',coat:[0,.22,.15,0],art:2},
 ],
 whipcream:[
  {name:'电镀红金纹奶油',ink:'#e83428',paint:'#b00c10',coat:[0,.22,.15,0],art:1},
  {name:'电镀水蓝奶油',ink:'#30b0d0',paint:'#086c94',coat:[0,.22,.15,0]},
  {name:'电镀紫奶油',ink:'#8a40c8',paint:'#4a1488',coat:[0,.22,.15,0]},
  {name:'金属金红纹奶油',ink:'#d8b030',paint:'#a87c0c',coat:[0,.28,.22,0],art:2},
 ],
 ghia:[
  {name:'亮黑火焰吉亚',ink:'#e8641c',paint:'#0c0c0e',coat:[0,.10,.07,0],art:1},
  {name:'电镀蓝火焰吉亚',ink:'#3080e0',paint:'#0a3c98',coat:[0,.22,.15,0],art:1},
  {name:'象牙白条纹吉亚',ink:'#efe6cf',paint:'#e4d8bc',coat:[0,.12,.08,0],art:2},
  {name:'电镀紫火焰吉亚',ink:'#9048d8',paint:'#48148c',coat:[0,.22,.15,0],art:1},
 ],
 sandcrab:[
  {name:'电镀粉沙蟹',ink:'#f050a8',paint:'#c0147c',coat:[0,.22,.15,0],art:1},
  {name:'电镀绿花朵沙蟹',ink:'#58b828',paint:'#1c7008',coat:[0,.22,.15,0],art:2},
  {name:'电镀蓝沙蟹',ink:'#3888e8',paint:'#0c4cb4',coat:[0,.22,.15,0],art:1},
  {name:'电镀橙红花朵沙蟹',ink:'#ff6040',paint:'#d02c14',coat:[0,.22,.15,0],art:2},
 ],
 torino70:[
  {name:'金属金都灵 70',ink:'#c8a83c',paint:'#8c6c14',coat:[0,.30,.24,0],art:1},
  {name:'电镀紫红都灵 70',ink:'#d03078',paint:'#84083c',coat:[0,.24,.15,0],art:1},
  {name:'格拉伯橙都灵 70',ink:'#f07818',paint:'#d85404',coat:[0,.12,.08,0],art:2},
  {name:'电镀湖蓝都灵 70',ink:'#3080c8',paint:'#084888',coat:[0,.24,.15,0],art:1},
 ],
 bird69:[
  {name:'电镀深紫火鸟 69',ink:'#7a48c0',paint:'#34106c',coat:[0,.24,.15,0],art:1},
  {name:'电镀冰蓝火鸟 69',ink:'#48a0d8',paint:'#105c9c',coat:[0,.24,.15,0],art:1},
  {name:'卡梅奥白火鸟 69',ink:'#f0ede4',paint:'#e6e1d4',coat:[0,.12,.08,0],art:2},
  {name:'电镀翡翠火鸟 69',ink:'#28b868',paint:'#06662c',coat:[0,.24,.15,0],art:1},
 ],
 mustang65:[
  {name:'电镀黑小马 65',ink:'#4a5890',paint:'#141a38',coat:[0,.22,.15,0],art:1},
  {name:'罂粟红小马 65',ink:'#e8402c',paint:'#c01c0c',coat:[0,.12,.08,0],art:2},
  {name:'电镀绿松石小马 65',ink:'#30b0a8',paint:'#087068',coat:[0,.22,.15,0],art:1},
  {name:'温莎白小马 65',ink:'#ecebe4',paint:'#e0ddd0',coat:[0,.10,.07,0],art:2},
 ],
 samba:[
  {name:'电镀粉多窗巴士',ink:'#f03c80',paint:'#d81458',coat:[0,.24,.15,0],art:1},
  {name:'电镀水蓝多窗巴士',ink:'#40b8e0',paint:'#0880b4',coat:[0,.24,.15,0],art:1},
  {name:'电镀橙多窗巴士',ink:'#f88a30',paint:'#e05c08',coat:[0,.24,.15,0],art:1},
  {name:'电镀绿多窗巴士',ink:'#58c060',paint:'#107a2c',coat:[0,.24,.15,0],art:1},
 ],
 hotbird:[
  {name:'电镀古铜火鸟',ink:'#b87838',paint:'#a05a1c',coat:[0,.20,.16,0],art:1},
  {name:'黑金火鸟 78',ink:'#d8a83c',paint:'#0c0c0e',coat:[0,.20,.16,0],art:2},
  {name:'电镀红火鸟 78',ink:'#e83038',paint:'#a00814',coat:[0,.20,.16,0],art:2},
  {name:'电镀蓝火鸟 78',ink:'#3a80e8',paint:'#0c389c',coat:[0,.20,.16,0],art:1},
 ],
 goat69:[
  {name:'电镀橙山羊 69',ink:'#ff7a28',paint:'#ee6a10',coat:[0,.24,.15,0],art:1},
  {name:'电镀青绿山羊 69',ink:'#28b4b8',paint:'#04707c',coat:[0,.24,.15,0],art:1},
  {name:'电镀午夜蓝山羊 69',ink:'#3a68d0',paint:'#0a2480',coat:[0,.24,.15,0],art:2},
  {name:'古董白山羊 69',ink:'#ece6d4',paint:'#ddd4bc',coat:[0,.12,.08,0],art:2},
 ],
 signtruck:[
  {name:'电镀深蓝广告牌车',ink:'#2c50d8',paint:'#061880',coat:[0,.24,.15,0],art:1},
  {name:'电镀红广告牌车',ink:'#e83440',paint:'#980814',coat:[0,.24,.15,0],art:1},
  {name:'电镀黑广告牌车',ink:'#50545c',paint:'#0e0f12',coat:[0,.24,.15,0],art:1},
  {name:'电镀青绿广告牌车',ink:'#20b0a8',paint:'#046860',coat:[0,.24,.15,0],art:1},
 ],
 vendtruck:[
  {name:'电镀蓝售货车',ink:'#3468e8',paint:'#0a2494',coat:[0,.24,.15,0],art:1},
  {name:'电镀绿售货车',ink:'#38b858',paint:'#067028',coat:[0,.24,.15,0],art:1},
  {name:'电镀紫售货车',ink:'#9a4cdc',paint:'#420a80',coat:[0,.24,.15,0],art:1},
  {name:'电镀古铜售货车',ink:'#c88038',paint:'#744008',coat:[0,.24,.15,0],art:1},
 ],
 ramptruck:[
  {name:'电镀洋红板车',ink:'#f040b0',paint:'#a00868',coat:[0,.24,.15,0],art:1},
  {name:'电镀紫板车',ink:'#9848d8',paint:'#40087c',coat:[0,.24,.15,0],art:1},
  {name:'电镀海蓝板车',ink:'#28a0d8',paint:'#045880',coat:[0,.24,.15,0],art:1},
  {name:'电镀青黄板车',ink:'#b8d020',paint:'#6c8404',coat:[0,.24,.15,0],art:1},
 ],
 racetruck:[
  {name:'电镀黑赛车卡车',ink:'#50545c',paint:'#0e0f12',coat:[0,.24,.15,0],art:1},
  {name:'电镀紫赛车卡车',ink:'#a050e0',paint:'#480c8c',coat:[0,.24,.15,0],art:1},
  {name:'电镀深红赛车卡车',ink:'#e02c38',paint:'#8c0610',coat:[0,.24,.15,0],art:1},
  {name:'电镀钴蓝赛车卡车',ink:'#3478f0',paint:'#082ea8',coat:[0,.24,.15,0],art:1},
 ],
 towtruck:[
  {name:'电镀棕红拖车',ink:'#b04018',paint:'#6a1804',coat:[0,.24,.15,0],art:1},
  {name:'电镀深蓝拖车',ink:'#3070e0',paint:'#0a2ca0',coat:[0,.24,.15,0],art:1},
  {name:'电镀青绿拖车',ink:'#20b8b0',paint:'#04645c',coat:[0,.24,.15,0],art:1},
  {name:'电镀橙拖车',ink:'#f08030',paint:'#c04c08',coat:[0,.24,.15,0],art:1},
 ],
 chief:[
  {name:'电镀消防深红',ink:'#d02834',paint:'#8a0812',coat:[0,.24,.15,0],art:1},
  {name:'电镀消防亮红',ink:'#f04038',paint:'#c41408',coat:[0,.24,.15,0],art:1},
  {name:'电镀消防午夜蓝',ink:'#3050b0',paint:'#0c1c5c',coat:[0,.24,.15,0],art:1},
  {name:'电镀消防黑',ink:'#404448',paint:'#0c0d10',coat:[0,.24,.15,0],art:1},
 ],
 openfire:[
  {name:'电镀深红六轮火',ink:'#c02030',paint:'#7a0610',coat:[0,.24,.15,0],art:1},
  {name:'电镀洋红六轮火',ink:'#e030b0',paint:'#8c0868',coat:[0,.24,.15,0],art:1},
  {name:'电镀青黄六轮火',ink:'#b8c820',paint:'#6c7c04',coat:[0,.24,.15,0],art:1},
  {name:'电镀深蓝六轮火',ink:'#3070e0',paint:'#0a2c90',coat:[0,.24,.15,0],art:1},
 ],
 nitty:[
  {name:'电镀猫眼黄 1 号',ink:'#f4cc20',paint:'#d8a404',coat:[0,.24,.15,0],art:1},
  {name:'电镀猫眼铜 1 号',ink:'#d06430',paint:'#8c2c08',coat:[0,.24,.15,0],art:1},
  {name:'电镀猫眼红 1 号',ink:'#f03c44',paint:'#c00818',coat:[0,.24,.15,0],art:1},
  {name:'电镀猫眼绿 1 号',ink:'#2cc070',paint:'#046c34',coat:[0,.24,.15,0],art:1},
 ],
 weevil:[
  {name:'象甲亮粉 4 号',ink:'#f050b0',paint:'#c4148c',coat:[0,.24,.15,0],art:1},
  {name:'象甲深蓝 4 号',ink:'#3c6cf0',paint:'#0a2cc0',coat:[0,.24,.15,0],art:1},
  {name:'象甲正红 4 号',ink:'#f03c34',paint:'#c0100c',coat:[0,.24,.15,0],art:1},
  {name:'象甲青绿 4 号',ink:'#28c8a0',paint:'#068a68',coat:[0,.24,.15,0],art:1},
 ],
 coe38:[
  {name:'绿谷货运黑焰',ink:'#86c81c',paint:'#6cae0c',wheel:'#6cae0c',coat:[0,.20,.10,0],art:1},
  {name:'橙谷货运黑焰',ink:'#ff8a20',paint:'#e06608',wheel:'#e06608',coat:[0,.20,.10,0],art:1},
  {name:'蓝谷货运黑焰',ink:'#3c8cf0',paint:'#0c58c8',wheel:'#0c58c8',coat:[0,.20,.10,0],art:1},
  {name:'红谷货运黑焰',ink:'#e02c34',paint:'#b00810',wheel:'#b00810',coat:[0,.20,.10,0],art:1},
 ],
 eldo59:[
  {name:'聚光灯淡粉',ink:'#f0c8c0',paint:'#f2cfc4',coat:[-1,.20,.06,0],art:1},
  {name:'聚光灯奶油白',ink:'#f0e6cc',paint:'#ece2c8',coat:[-1,.20,.06,0],art:1},
  {name:'聚光灯薄荷',ink:'#9cd8c4',paint:'#8cc8b4',coat:[-1,.20,.06,0],art:1},
  {name:'聚光灯酒红',ink:'#b02840',paint:'#7c0c1e',coat:[-1,.20,.06,0],art:1},
 ],
 decovan:[
  {name:'夜行黑红焰',ink:'#6a7080',paint:'#0c0d11',coat:[0,.17,.10,0],art:1},
  {name:'夜行酒红红焰',ink:'#c03850',paint:'#4c0614',coat:[0,.17,.10,0],art:1},
  {name:'夜行墨绿红焰',ink:'#3c9068',paint:'#04301c',coat:[0,.17,.10,0],art:1},
  {name:'夜行蓝红焰',ink:'#3c68d0',paint:'#081f64',coat:[0,.17,.10,0],art:1},
 ],
 camaro70:[
  {name:'海岸蓝奶白双色',ink:'#48a8f8',paint:'#1c80ea',coat:[0,.17,.10,0],art:1},
  {name:'日落橙奶白双色',ink:'#ff9040',paint:'#d84c04',coat:[0,.17,.10,0],art:1},
  {name:'冲浪绿奶白双色',ink:'#48c890',paint:'#046844',coat:[0,.17,.10,0],art:1},
  {name:'樱桃红奶白双色',ink:'#f04858',paint:'#a80c1c',coat:[0,.17,.10,0],art:1},
 ],
 bonerod:[
  {name:'古铜金骨白热棒',ink:'#d8a040',paint:'#a87418',coat:[0,.17,.10,0],art:1},
  {name:'电镀黑骨白热棒',ink:'#7a8090',paint:'#13141a',coat:[0,.17,.10,0],art:1},
  {name:'电镀红骨白热棒',ink:'#e84850',paint:'#980c18',coat:[0,.17,.10,0],art:1},
  {name:'电镀蓝骨白热棒',ink:'#4080e8',paint:'#0c3498',coat:[0,.17,.10,0],art:1},
 ],
 camino80:[
  {name:'电镀黑低趴皮卡',ink:'#7a8090',paint:'#13151b',coat:[0,.17,.10,0],art:1},
  {name:'电镀酒红低趴皮卡',ink:'#d04060',paint:'#6c0820',coat:[0,.17,.10,0],art:1},
  {name:'电镀银灰低趴皮卡',ink:'#b0b8c4',paint:'#5c646e',coat:[0,.17,.10,0],art:1},
  {name:'电镀蓝低趴皮卡',ink:'#4088e0',paint:'#0c3c94',coat:[0,.17,.10,0],art:1},
 ],
 duster:[
  {name:'电镀紫白腰快背',ink:'#9a50e0',paint:'#4a0c8c',coat:[0,.17,.10,0],art:1},
  {name:'电镀橙白腰快背',ink:'#ff8a38',paint:'#c84804',coat:[0,.17,.10,0],art:1},
  {name:'电镀青黑腰快背',ink:'#38b8d8',paint:'#046088',coat:[0,.17,.10,0],art:2},
  {name:'电镀绿黑腰快背',ink:'#68c848',paint:'#1c6c0c',coat:[0,.17,.10,0],art:2},
 ],
 tribaby:[
  {name:'电镀铜橙金条',ink:'#f09058',paint:'#b44c14',coat:[0,.17,.10,0],art:1},
  {name:'电镀湖绿金条',ink:'#40c0b0',paint:'#04685c',coat:[0,.17,.10,0],art:1},
  {name:'电镀玫红三杯',ink:'#e84890',paint:'#a00c48',coat:[0,.17,.10,0],art:2},
  {name:'电镀绿三杯',ink:'#80c840',paint:'#386c04',coat:[0,.17,.10,0],art:2},
 ],
 pitcrew:[
  {name:'镜面电镀维修队',ink:'#dfe3e8',paint:'#d3d6da',coat:[0,.12,.10,0],art:1},
  {name:'珐琅白维修队',ink:'#f2f2ee',paint:'#dcdcd6',coat:[0,.12,.08,0],art:1},
  {name:'电镀蓝维修队',ink:'#4a80f0',paint:'#0c36a8',coat:[0,.12,.07,0],art:2},
  {name:'幻彩金紫蛛网维修队',ink:'#c090e0',paint:'#5c1c98',coat:[0,.12,.07,0],art:3},
 ],
 sugarcad:[
  {name:'电镀玫红蜜糖',ink:'#e8409c',paint:'#94084c',coat:[0,.17,.10,0],art:1},
  {name:'电镀橙蜜糖',ink:'#f08038',paint:'#b84408',coat:[0,.17,.10,0],art:1},
  {name:'电镀绿蜜糖',ink:'#40b850',paint:'#07641c',coat:[0,.17,.10,0],art:1},
  {name:'电镀蓝蜜糖',ink:'#4c84f0',paint:'#0c38a8',coat:[0,.17,.10,0],art:1},
 ],
 redbaron:[
  {name:'电镀深红男爵',ink:'#e03850',paint:'#980a1c',coat:[0,.17,.10,0],art:1},
  {name:'电镀紫红男爵',ink:'#d048a0',paint:'#8c0c58',coat:[0,.17,.10,0],art:1},
  {name:'电镀蓝男爵',ink:'#4478f0',paint:'#0c2ea8',coat:[0,.17,.10,0],art:1},
  {name:'电镀橄榄男爵',ink:'#a0a840',paint:'#4c5408',coat:[0,.17,.10,0],art:1},
 ],
 goat67:[
  {name:'金属红烈焰山羊',ink:'#d83a48',paint:'#8c0c1c',coat:[0,.17,.10,0],art:1},
  {name:'黑底烈焰山羊',ink:'#6a7080',paint:'#0b0c10',coat:[0,.17,.10,0],art:1},
  {name:'电镀蓝烈焰山羊',ink:'#4080e0',paint:'#0c3490',coat:[0,.17,.10,0],art:1},
  {name:'金属红素色山羊',ink:'#e04a58',paint:'#98101f',coat:[0,.17,.10,0],art:2},
 ],
 funnymoney:[
  {name:'电镀亮橙运钞车',ink:'#ff8a30',paint:'#e85a0a',coat:[0,.17,.10,0],art:1},
  {name:'金属银运钞车',ink:'#c8ccd2',paint:'#8a9098',coat:[0,.17,.10,0],art:1},
  {name:'电镀绿运钞车',ink:'#50b860',paint:'#0e6824',coat:[0,.17,.10,0],art:1},
  {name:'电镀蓝运钞车',ink:'#4c80e8',paint:'#1038a0',coat:[0,.17,.10,0],art:1},
 ],
 scoolbus:[
  {name:'电镀紫校巴',ink:'#a050d8',paint:'#4c0c78',coat:[0,.17,.10,0],art:1},
  {name:'经典黄校巴',ink:'#f4b820',paint:'#e09c08',coat:[0,.17,.10,0],art:2},
  {name:'电镀蓝校巴',ink:'#3c78e0',paint:'#0c3498',coat:[0,.17,.10,0],art:3},
  {name:'电镀绿校巴',ink:'#40b060',paint:'#0c5828',coat:[0,.17,.10,0],art:4},
 ],
 dbldemon:[
  {name:'电镀蓝双魔',ink:'#3c5cff',paint:'#0a1cb8',coat:[0,.17,.10,0],art:1},
  {name:'电镀酒红双魔',ink:'#e0405c',paint:'#8c0a24',coat:[0,.17,.10,0],art:1},
  {name:'电镀绿双魔',ink:'#48b850',paint:'#0c6418',coat:[0,.17,.10,0],art:1},
  {name:'电镀金双魔',ink:'#e0b040',paint:'#a06c08',coat:[0,.17,.10,0],art:1},
 ],
 nomad:[
  {name:'电镀橙游牧者',ink:'#ff8a34',paint:'#e4640c',coat:[0,.17,.10,0],art:1},
  {name:'电镀海蓝游牧者',ink:'#3890d8',paint:'#0c5098',coat:[0,.17,.10,0],art:1},
  {name:'电镀紫红游牧者',ink:'#c050c0',paint:'#78148c',coat:[0,.17,.10,0],art:1},
  {name:'电镀橄榄绿游牧者',ink:'#a0b030',paint:'#5c6c08',coat:[0,.17,.10,0],art:1},
 ],
 falcon64:[
  {name:'电镀玫红猎隼',ink:'#e04078',paint:'#c01450',coat:[0,.17,.10,0],art:1},
  {name:'电镀深蓝猎隼',ink:'#4080e0',paint:'#0c3890',coat:[0,.17,.10,0],art:1},
  {name:'电镀松绿猎隼',ink:'#30b080',paint:'#08583c',coat:[0,.17,.10,0],art:1},
  {name:'电镀琥珀猎隼',ink:'#f0a030',paint:'#b05c08',coat:[0,.17,.10,0],art:1},
 ],
 gremlin:[
  {name:'防冻液绿磨牙怪',ink:'#a0d020',paint:'#649a08',coat:[0,.17,.10,0],art:1},
  {name:'电镀紫磨牙怪',ink:'#b060e0',paint:'#50188c',coat:[0,.17,.10,0],art:1},
  {name:'电镀橙磨牙怪',ink:'#f08030',paint:'#c04c08',coat:[0,.17,.10,0],art:1},
  {name:'电镀冰蓝磨牙怪',ink:'#60b8f0',paint:'#1c70b8',coat:[0,.17,.10,0],art:1},
 ],
 vwfast:[
  {name:'红腰火焰快背',ink:'#e8b020',paint:'#f6f4f0',coat:[.06,.24,.04,0],art:1},
  {name:'蓝腰火焰快背',ink:'#58a8d8',paint:'#f2f5f8',coat:[.06,.24,.04,0],art:2},
  {name:'巴西绿素色快背',ink:'#48b070',paint:'#0c5428',coat:[.10,.22,.10,0]},
  {name:'樱桃红素色快背',ink:'#e04848',paint:'#7c0c12',coat:[.10,.22,.10,0]},
 ],
 gangster:[
  {name:'金色初雪',ink:'#c8904c',paint:'#b07c42',coat:[.34,.36,.05,.3],art:1},
  {name:'深海初雪',ink:'#4078b8',paint:'#103460',coat:[.42,.30,.08,.3],art:2},
  {name:'酒红素色长车',ink:'#b83048',paint:'#5c0818',coat:[.10,.22,.10,0]},
  {name:'夜黑素色长车',ink:'#808894',paint:'#0c0e12',coat:[.10,.20,.10,0]},
 ],
 monte70:[
  {name:'深蓝飘带二号',ink:'#3058c8',paint:'#0c1c70',coat:[.10,.22,.10,0],art:1},
  {name:'墨绿飘带二号',ink:'#2c9060',paint:'#08402a',coat:[.10,.22,.10,0],art:2},
  {name:'酒红素色轿跑',ink:'#c03048',paint:'#6c0c1c',coat:[.10,.22,.10,0]},
  {name:'沙金素色轿跑',ink:'#c8a868',paint:'#7c5c24',coat:[.15,.24,.10,0]},
 ],
 superbee:[
  {name:'青柠绿黑尾带',ink:'#58d048',paint:'#2ca81c',coat:[.15,.24,.10,0],art:1},
  {name:'柑橘橙黑尾带',ink:'#f08020',paint:'#b04c04',coat:[.10,.22,.10,0],art:1},
  {name:'亮黄黑尾带',ink:'#f0d020',paint:'#c89c04',coat:[0,.16,.10,0],art:1},
  {name:'亮银蓝黑尾带',ink:'#7090b0',paint:'#30506c',coat:[.15,.24,.10,0],art:1},
 ],
 vette62:[
  {name:'深蓝飘焰一号硬顶',ink:'#2c50c0',paint:'#0c1a6c',coat:[.10,.22,.10,0],art:1},
  {name:'樱桃红飘焰一号硬顶',ink:'#d02840',paint:'#7c0818',coat:[.10,.22,.10,0],art:2},
  {name:'罗马红素色硬顶',ink:'#d83028',paint:'#9c1410',coat:[0,.14,.10,0]},
  {name:'浅鹿皮米硬顶',ink:'#d0c4a4',paint:'#a89470',coat:[.10,.24,.10,0]},
 ],
 rocketbye:[
  {name:'电镀洋红火箭',ink:'#e040a8',paint:'#8a0a5c',coat:[0,.17,.10,0]},
  {name:'电镀柠金火箭',ink:'#e0c830',paint:'#887400',coat:[0,.17,.10,0]},
  {name:'电镀水蓝火箭',ink:'#38a8e0',paint:'#085c94',coat:[0,.17,.10,0]},
  {name:'电镀正红银箭纹',ink:'#e84040',paint:'#980c10',coat:[0,.17,.10,0],art:1},
 ],
 chevy56:[
  {name:'白尾火焰紫硬顶',ink:'#7c40b8',paint:'#48187c',coat:[.12,.24,.10,0],art:1},
  {name:'白尾火焰青蓝硬顶',ink:'#3090d0',paint:'#0c3c74',coat:[.12,.24,.10,0],art:1},
  {name:'白尾火焰樱桃红硬顶',ink:'#d83048',paint:'#780818',coat:[.12,.24,.10,0],art:1},
  {name:'黑紫双色硬顶',ink:'#584868',paint:'#100c18',coat:[0,.12,.09,0],art:1},
 ],
 cougar68:[
  {name:'电镀大红银裙',ink:'#e82c34',paint:'#a00810',coat:[0,.17,.10,0],art:1},
  {name:'电镀湖蓝银裙',ink:'#38a0d8',paint:'#0a4c88',coat:[0,.17,.10,0],art:1},
  {name:'电镀橄榄绿银裙',ink:'#88b040',paint:'#3c5c0c',coat:[0,.17,.10,0],art:1},
  {name:'电镀古铜银裙',ink:'#d08850',paint:'#78380c',coat:[0,.17,.10,0],art:1},
 ],
 cord:[
  {name:'电镀橄榄金敞篷',ink:'#d8b838',paint:'#a07c06',coat:[0,.17,.10,0]},
  {name:'电镀酒红奶油腰线敞篷',ink:'#d84858',paint:'#780c1c',coat:[0,.17,.10,0],art:1},
  {name:'电镀灰蓝敞篷',ink:'#80a0c8',paint:'#2c4c78',coat:[0,.17,.10,0]},
  {name:'电镀松绿敞篷',ink:'#50a080',paint:'#0c4c38',coat:[0,.17,.10,0]},
 ],
 buick57:[
  {name:'电镀冰蓝银腰旅行车',ink:'#48b0d8',paint:'#1070a0',coat:[0,.17,.10,0],art:1},
  {name:'电镀珊瑚红银腰旅行车',ink:'#f07060',paint:'#a42818',coat:[0,.17,.10,0],art:1},
  {name:'电镀薄荷绿银腰旅行车',ink:'#60c890',paint:'#1c6c44',coat:[0,.17,.10,0],art:1},
  {name:'电镀紫丁香银腰旅行车',ink:'#a880e0',paint:'#50289c',coat:[0,.17,.10,0],art:1},
 ],
 larger:[
  {name:'电镀橙铜黑顶 Charger',ink:'#f08830',paint:'#bc5408',coat:[0,.17,.10,0],art:1},
  {name:'电镀海蓝黑顶 Charger',ink:'#3c88f0',paint:'#083c9c',coat:[0,.17,.10,0],art:1},
  {name:'电镀橄榄黑顶 Charger',ink:'#98a838',paint:'#445008',coat:[0,.17,.10,0],art:1},
  {name:'电镀深紫黑顶 Charger',ink:'#a050d8',paint:'#4c0c84',coat:[0,.17,.10,0],art:1},
 ],
 jcar:[
  {name:'电镀冰蓝 J 型赛车',ink:'#80b8d0',paint:'#28606c',coat:[0,.17,.10,0],art:1},
  {name:'电镀草绿 J 型赛车',ink:'#80c850',paint:'#2c6c10',coat:[0,.17,.10,0],art:1},
  {name:'电镀深红 J 型赛车',ink:'#e84858',paint:'#8c0c18',coat:[0,.17,.10,0],art:1},
  {name:'电镀金黄 J 型赛车',ink:'#e8b840',paint:'#9c6804',coat:[0,.17,.10,0],art:1},
 ],
 mixer:[
  {name:'电镀棕褐搅拌车',ink:'#b06838',paint:'#4c200a',coat:[0,.17,.10,0],art:1},
  {name:'电镀石板蓝搅拌车',ink:'#6890d8',paint:'#1c3c80',coat:[0,.17,.10,0],art:1},
  {name:'电镀墨绿搅拌车',ink:'#48a870',paint:'#0c4828',coat:[0,.17,.10,0],art:1},
  {name:'电镀砖红搅拌车',ink:'#e86048',paint:'#941c0c',coat:[0,.17,.10,0],art:1},
 ],
 supervan:[
  {name:'镀金超级厢车',ink:'#f0c848',paint:'#c4921c',coat:[0,.12,.06,0],art:1},
  {name:'电镀湖绿厢车',ink:'#38d0a8',paint:'#0a6450',coat:[0,.17,.10,0],art:1},
  {name:'电镀铁锈红厢车',ink:'#f07040',paint:'#a83410',coat:[0,.17,.10,0],art:1},
  {name:'电镀午夜紫厢车',ink:'#8060f0',paint:'#2c1488',coat:[0,.17,.10,0],art:1},
 ],
 icet:[
  {name:'电镀冰茶黄绿',ink:'#d8e030',paint:'#7c8c04',coat:[0,.17,.10,0],art:1},
  {name:'电镀冰蓝冷饮',ink:'#58c8f0',paint:'#0c6c98',coat:[0,.17,.10,0],art:1},
  {name:'电镀蜜桃冷饮',ink:'#f89858',paint:'#b04c10',coat:[0,.17,.10,0],art:1},
  {name:'电镀莓紫冷饮',ink:'#d050c0',paint:'#741068',coat:[0,.17,.10,0],art:1},
 ],
 turbine:[
  {name:'电镀深蓝涡轮',ink:'#4060e8',paint:'#0a1e88',coat:[0,.17,.10,0],art:1},
  {name:'电镀火红涡轮',ink:'#f04830',paint:'#a81408',coat:[0,.17,.10,0],art:1},
  {name:'电镀翠绿涡轮',ink:'#38c868',paint:'#085c28',coat:[0,.17,.10,0],art:1},
  {name:'电镀亮紫涡轮',ink:'#b058f0',paint:'#4c1090',coat:[0,.17,.10,0],art:1},
 ],
 pinto:[
  {name:'镀金小毒车',ink:'#f0bc38',paint:'#c08a14',coat:[0,.12,.06,0],art:1},
  {name:'电镀毒绿小毒车',ink:'#70d838',paint:'#256808',coat:[0,.17,.10,0],art:1},
  {name:'电镀深蓝小毒车',ink:'#4878f0',paint:'#0c2c94',coat:[0,.17,.10,0],art:1},
  {name:'电镀玫红小毒车',ink:'#f050a0',paint:'#a80c58',coat:[0,.17,.10,0],art:1},
 ],
 rodger:[
  {name:'镀金闪避者',ink:'#f0c040',paint:'#cf9618',coat:[0,.12,.06,0],art:1},
  {name:'电镀梅紫闪避者',ink:'#c060e0',paint:'#5a1480',coat:[0,.17,.10,0],art:1},
  {name:'电镀青绿闪避者',ink:'#40d0b0',paint:'#0a6a58',coat:[0,.17,.10,0],art:1},
  {name:'电镀酒红闪避者',ink:'#e04058',paint:'#860c1c',coat:[0,.17,.10,0],art:1},
 ],
 goat73:[
  {name:'电镀草绿山羊',ink:'#90d838',paint:'#5c980c',coat:[0,.17,.10,0],art:1},
  {name:'电镀橘红山羊',ink:'#f06838',paint:'#a82c08',coat:[0,.17,.10,0],art:1},
  {name:'电镀海蓝山羊',ink:'#4898f0',paint:'#0c4494',coat:[0,.17,.10,0],art:1},
  {name:'电镀琥珀山羊',ink:'#f0b040',paint:'#a86808',coat:[0,.17,.10,0],art:1},
 ],
 noodlist:[
  {name:'电镀焦橙面条',ink:'#f07840',paint:'#8a3610',coat:[0,.17,.10,0],art:1},
  {name:'电镀翠绿面条',ink:'#60d068',paint:'#145c14',coat:[0,.17,.10,0],art:1},
  {name:'电镀深蓝面条',ink:'#5080f0',paint:'#0c2c90',coat:[0,.17,.10,0],art:1},
  {name:'电镀金黄面条',ink:'#f0c040',paint:'#a87408',coat:[0,.17,.10,0],art:1},
 ],
 ambulance:[
  {name:'电镀洋红救护车',ink:'#f050a8',paint:'#bc0e6c',coat:[0,.17,.10,0],art:1},
  {name:'电镀海蓝救护车',ink:'#50a8f0',paint:'#0c4c98',coat:[0,.17,.10,0],art:1},
  {name:'电镀翠绿救护车',ink:'#50d080',paint:'#0c6830',coat:[0,.17,.10,0],art:1},
  {name:'电镀橙红救护车',ink:'#f08040',paint:'#b83808',coat:[0,.17,.10,0],art:1},
 ],
 ttotaller:[
  {name:'电镀棕铜茶牌',ink:'#c88050',paint:'#96562a',coat:[0,.17,.10,0],art:1},
  {name:'电镀墨绿茶牌',ink:'#48b070',paint:'#0a4420',coat:[0,.17,.10,0],art:1},
  {name:'电镀深紫茶牌',ink:'#a068d8',paint:'#34105c',coat:[0,.17,.10,0],art:1},
  {name:'亮黑茶牌厢车',ink:'#8890a0',paint:'#08090c',coat:[0,.10,.08,0],art:1},
 ],
 bajabruiser:[
  {name:'电镀铜橙蓝斜带',ink:'#e88038',paint:'#b4540a',coat:[0,.18,.11,0],art:1},
  {name:'电镀沙漠绿蓝斜带',ink:'#58a050',paint:'#165c10',coat:[0,.18,.11,0],art:1},
  {name:'电镀正红蓝斜带',ink:'#e03838',paint:'#8c0408',coat:[0,.18,.11,0],art:1},
  {name:'电镀香槟素色',ink:'#d8b888',paint:'#8c6430',coat:[0,.18,.11,0]},
 ],
 surfpickup:[
  {name:'电镀紫扶桑花',ink:'#8040c8',paint:'#5618a4',coat:[0,.18,.11,0],art:1},
  {name:'电镀湖蓝扶桑花',ink:'#28a8c0',paint:'#046478',coat:[0,.18,.11,0],art:1},
  {name:'电镀桃红扶桑花',ink:'#e858a0',paint:'#a01058',coat:[0,.18,.11,0],art:1},
  {name:'电镀柠檬黄素色',ink:'#e0c830',paint:'#a88c04',coat:[0,.18,.11,0]},
 ],
 wrecker:[
  {name:'电镀真黑橙臂',ink:'#383a40',paint:'#0b0c0e',coat:[0,.12,.08,0],art:1},
  {name:'电镀拖车深蓝',ink:'#3868b8',paint:'#08245c',coat:[0,.18,.11,0],art:1},
  {name:'电镀拖车酒红',ink:'#b03848',paint:'#5c0814',coat:[0,.18,.11,0],art:1},
  {name:'道路救援白',ink:'#ecebe4',paint:'#dcdad0',coat:[-1,.34,.06,0],art:1},
 ],
 showoff:[
  {name:'电镀琥珀金白顶',ink:'#e0b030',paint:'#b0840a',coat:[0,.18,.11,0],art:1},
  {name:'电镀海蓝白顶',ink:'#38a0d8',paint:'#045c94',coat:[0,.18,.11,0],art:1},
  {name:'电镀玫红白顶',ink:'#e05090',paint:'#980c44',coat:[0,.18,.11,0],art:1},
  {name:'电镀橄榄绿白顶',ink:'#90a838',paint:'#445c04',coat:[0,.18,.11,0]},
 ],
 chargerfc:[
  {name:'电镀金火焰',ink:'#e0b030',paint:'#a87408',coat:[0,.18,.11,0],art:1},
  {name:'电镀橙火焰',ink:'#e07830',paint:'#a83c04',coat:[0,.18,.11,0],art:1},
  {name:'电镀银蓝火焰',ink:'#88a8c8',paint:'#5c7c9c',coat:[0,.18,.11,0],art:1},
  {name:'电镀古铜金素色',ink:'#b88830',paint:'#7c5008',coat:[0,.18,.11,0]},
 ],
 olds67:[
  {name:'电镀深红金星',ink:'#c83040',paint:'#6c0812',coat:[0,.18,.11,0],art:1},
  {name:'电镀午夜蓝金星',ink:'#4878d8',paint:'#0c2474',coat:[0,.18,.11,0],art:1},
  {name:'电镀墨绿金星',ink:'#38a068',paint:'#043c20',coat:[0,.18,.11,0],art:1},
  {name:'电镀紫黑顶',ink:'#9048c8',paint:'#3c0c68',coat:[0,.18,.11,0],art:2},
 ],
 coupe36:[
  {name:'蓝焰黑翼跑车',ink:'#3068e8',paint:'#0a2ab0',coat:[.10,.20,.10,0],art:1},
  {name:'红焰黑翼跑车',ink:'#e84038',paint:'#a40c0c',coat:[.10,.20,.10,0],art:1},
  {name:'紫焰黑翼跑车',ink:'#9048d8',paint:'#480c90',coat:[.10,.20,.10,0],art:1},
  {name:'橙焰黑翼跑车',ink:'#f09030',paint:'#c04c04',coat:[.10,.20,.10,0],art:1},
 ],
 vicky32:[
  {name:'电镀酒红维多利亚',ink:'#d83058',paint:'#780818',coat:[0,.17,.10,0],art:1},
  {name:'电镀海蓝维多利亚',ink:'#3c78e0',paint:'#0c3490',coat:[0,.17,.10,0],art:1},
  {name:'电镀橄榄维多利亚',ink:'#a8b030',paint:'#4c5404',coat:[0,.17,.10,0],art:1},
  {name:'亮黑白轮维多利亚',ink:'#8890a0',paint:'#08090c',coat:[0,.10,.08,0],art:1},
 ],
 chevy57:[
  {name:'白焰酒红硬顶',ink:'#d83058',paint:'#8c0a24',coat:[.15,.22,.10,0],art:1},
  {name:'白焰深蓝硬顶',ink:'#3868d0',paint:'#0c2878',coat:[.15,.22,.10,0],art:1},
  {name:'白焰亮黑硬顶',ink:'#8890a0',paint:'#08090c',coat:[0,.10,.08,0],art:1},
  {name:'白焰水绿硬顶',ink:'#58c8c0',paint:'#0c7470',coat:[.15,.22,.10,0],art:1},
 ],
 gtowagon:[
  {name:'电镀铜橙长顶',ink:'#e08848',paint:'#a03c0a',coat:[0,.18,.11,0],art:1},
  {name:'电镀铜橙黑顶',ink:'#f0a050',paint:'#b85410',coat:[0,.18,.11,0],art:2},
  {name:'电镀湖绿长顶',ink:'#40c0a0',paint:'#04604c',coat:[0,.18,.11,0],art:1},
  {name:'亮黑俱乐部货车',ink:'#8890a0',paint:'#08090c',coat:[0,.10,.08,0],art:1},
 ],
 ssexpress:[
  {name:'电镀酒红银框',ink:'#c84048',paint:'#7c0a14',coat:[0,.18,.11,0],art:1},
  {name:'电镀深蓝双条纹',ink:'#4070d8',paint:'#0c2c84',coat:[0,.18,.11,0],art:2},
  {name:'电镀古金双条纹',ink:'#d8a838',paint:'#8c5c08',coat:[0,.18,.11,0],art:2},
  {name:'亮黑银框快车',ink:'#8890a0',paint:'#08090c',coat:[0,.10,.08,0],art:1},
 ],
 dart68:[
  {name:'电镀嫩绿银顶',ink:'#a8e030',paint:'#84b000',coat:[0,.18,.11,0],art:1},
  {name:'电镀火红银顶',ink:'#f04838',paint:'#a81008',coat:[0,.18,.11,0],art:2},
  {name:'电镀湖蓝银顶',ink:'#38a0e0',paint:'#0c5898',coat:[0,.18,.11,0],art:1},
  {name:'亮黑银顶',ink:'#8890a0',paint:'#08090c',coat:[0,.10,.08,0],art:1},
 ],
 olds442:[
  {name:'电镀品紫白条',ink:'#e030b8',paint:'#b40a70',coat:[0,.18,.11,0],art:1},
  {name:'电镀橄榄参谋车',ink:'#a8a840',paint:'#4c4a0c',coat:[0,.18,.11,0],art:2},
  {name:'电镀天蓝椭圆窗',ink:'#40a8e8',paint:'#0c64a8',coat:[0,.18,.11,0],art:1},
  {name:'电镀橙红椭圆窗',ink:'#f07030',paint:'#b83c08',coat:[0,.18,.11,0],art:1},
 ],
 bigf1:[
  {name:'电镀深红泥地大脚',ink:'#d83040',paint:'#7a0812',coat:[0,.18,.11,0],art:1},
  {name:'电镀墨绿大脚',ink:'#48a868',paint:'#0c4a26',coat:[0,.18,.11,0]},
  {name:'电镀宝蓝大脚',ink:'#4080e0',paint:'#103c98',coat:[0,.18,.11,0]},
  {name:'亮黑大脚',ink:'#8890a0',paint:'#08090c',coat:[0,.10,.08,0]},
 ],
 camarofc:[
  {name:'金属紫粉腰带',ink:'#8840d0',paint:'#4a1488',coat:[0,.24,.14,0],art:1},
  {name:'电镀海蓝翻壳',ink:'#2888e0',paint:'#0c4ca0',coat:[0,.18,.11,0]},
  {name:'电镀正红翻壳',ink:'#f04038',paint:'#b01410',coat:[0,.18,.11,0]},
  {name:'电镀柠黄翻壳',ink:'#e8d830',paint:'#b09c08',coat:[0,.18,.11,0]},
 ],
 coe50:[
  {name:'白色果园双拼',ink:'#e8ece6',paint:'#e9e7de',coat:[-1,.34,.06,0],art:1},
  {name:'电镀古铜平头皮卡',ink:'#d09860',paint:'#8a4c18',coat:[0,.18,.11,0]},
  {name:'亮黑平头皮卡',ink:'#8890a0',paint:'#08090c',coat:[0,.10,.08,0]},
  {name:'电镀深蓝平头皮卡',ink:'#5080d8',paint:'#123c94',coat:[0,.18,.11,0]},
 ],
 hotheap:[
  {name:'电镀淡紫老爷车',ink:'#c090e0',paint:'#8848a8',coat:[0,.18,.11,0]},
  {name:'电镀深红老爷车',ink:'#e04848',paint:'#940c14',coat:[0,.18,.11,0]},
  {name:'珍珠紫描线',ink:'#d8c8ec',paint:'#a88cc8',coat:[0,.16,.12,0],art:1},
  {name:'电镀古金老爷车',ink:'#d8b048',paint:'#a07010',coat:[0,.18,.11,0]},
 ],
 bandit:[
  {name:'电镀粉泡泡顶',ink:'#f070b0',paint:'#c8307c',coat:[0,.18,.11,0]},
  {name:'电镀湖蓝泡泡顶',ink:'#58b8d8',paint:'#1c7ca4',coat:[0,.18,.11,0]},
  {name:'珍珠白铜色镶板',ink:'#e8dcc8',paint:'#d8d0c0',coat:[0,.16,.12,0],art:1},
  {name:'电镀橙红泡泡顶',ink:'#e85030',paint:'#a81808',coat:[0,.18,.11,0]},
 ],
 busted:[
  {name:'电镀宝蓝红鼻校队',ink:'#2c48c0',paint:'#0c1c80',coat:[.10,.20,.10,0],art:1},
  {name:'亮银玫红双拼火焰',ink:'#c8ccd0',paint:'#8c9094',coat:[.24,.24,.08,0],art:2},
  {name:'浅蓝幽灵校车',ink:'#8cb8e0',paint:'#6ca0d4',coat:[0,.16,.12,0],art:3},
  {name:'校车黄',ink:'#f0b020',paint:'#e09408',coat:[0,.16,.12,0],art:4},
 ],
 towncar:[
  {name:'星空黑洋红顶金线',ink:'#c81860',paint:'#0c0b0e',coat:[.12,.20,.10,0],art:1},
  {name:'午夜蓝象牙顶金线',ink:'#2c4078',paint:'#0a1430',coat:[.12,.20,.10,0],art:2},
  {name:'电镀深紫红礼宾',ink:'#8c1840',paint:'#4a0618',coat:[0,.18,.11,0]},
  {name:'星空黑素面礼宾',ink:'#38363c',paint:'#0c0b0e',coat:[.12,.20,.10,0]},
 ],
 mini01:[
  {name:'电镀酒红白顶双条纹',ink:'#a01c34',paint:'#5a0614',coat:[0,.18,.11,0],art:1},
  {name:'电镀深绿白顶双条纹',ink:'#1c7a48',paint:'#063c20',coat:[0,.18,.11,0],art:1},
  {name:'电镀海军蓝白顶双条纹',ink:'#2c54b0',paint:'#0a225c',coat:[0,.18,.11,0],art:1},
  {name:'电镀酒红素面',ink:'#a01c34',paint:'#5a0614',coat:[0,.18,.11,0]},
 ],
 hiway:[
  {name:'可可棕夜行货运',ink:'#8a5a38',paint:'#5a3018',coat:[.10,.22,.10,0],art:1},
  {name:'亮银海岸公路',ink:'#c8ccd2',paint:'#8a9098',coat:[.20,.24,.10,0],art:2},
  {name:'电镀深蓝夜行货运',ink:'#3060c0',paint:'#0c2c78',coat:[0,.18,.11,0],art:1},
  {name:'可可棕素面',ink:'#8a5a38',paint:'#5a3018',coat:[.10,.22,.10,0]},
 ],
 milkvan:[
  {name:'电镀草绿牛奶车彩条',ink:'#20a860',paint:'#07703a',coat:[0,.18,.11,0],art:1},
  {name:'电镀湖蓝牛奶车彩条',ink:'#2090c8',paint:'#0a5688',coat:[0,.18,.11,0],art:1},
  {name:'电镀橙牛奶车彩条',ink:'#e87820',paint:'#a84208',coat:[0,.18,.11,0],art:1},
  {name:'电镀草绿牛奶车素面',ink:'#20a860',paint:'#07703a',coat:[0,.18,.11,0]},
 ],
 bird57:[
  {name:'电镀亮红小鸟敞篷',ink:'#e02838',paint:'#9c0814',coat:[0,.18,.11,0]},
  {name:'电镀冰蓝小鸟敞篷',ink:'#8ca8e0',paint:'#4c6498',coat:[0,.18,.11,0]},
  {name:'电镀海水绿小鸟敞篷',ink:'#30b0a0',paint:'#0a6c60',coat:[0,.18,.11,0]},
  {name:'电镀香槟金小鸟敞篷',ink:'#c8a050',paint:'#7c5414',coat:[0,.18,.11,0],art:1},
 ],
 dragtruck:[
  {name:'电镀深蓝白货斗盖 11 号',ink:'#3850c8',paint:'#0c1868',coat:[0,.18,.11,0],art:1},
  {name:'电镀松石绿白货斗盖 11 号',ink:'#18a8a0',paint:'#046860',coat:[0,.18,.11,0],art:1},
  {name:'电镀紫罗兰白货斗盖 11 号',ink:'#8048c8',paint:'#3c1080',coat:[0,.18,.11,0],art:1},
  {name:'电镀深蓝白货斗盖素面',ink:'#3850c8',paint:'#0c1868',coat:[0,.18,.11,0]},
 ],
 mobster:[
  {name:'电镀真黑 夜枭弹孔',ink:'#4c4a70',paint:'#0a0a14',coat:[0,.18,.11,0],art:1},
  {name:'电镀午夜紫 夜枭弹孔',ink:'#7850b8',paint:'#2a1054',coat:[0,.18,.11,0],art:1},
  {name:'电镀勃艮第红 夜枭弹孔',ink:'#b02840',paint:'#560616',coat:[0,.18,.11,0],art:1},
  {name:'电镀真黑素面',ink:'#4c4a70',paint:'#0a0a14',coat:[0,.18,.11,0]},
 ],
 dodgevan:[
  {name:'电镀深翠绿青柠长彩条',ink:'#0c9058',paint:'#046e40',coat:[0,.18,.11,0],art:1},
  {name:'电镀湖蓝青柠长彩条',ink:'#1890c8',paint:'#04587e',coat:[0,.18,.11,0],art:1},
  {name:'电镀酒红青柠长彩条',ink:'#b82048',paint:'#780820',coat:[0,.18,.11,0],art:1},
  {name:'电镀深翠绿素面厢车',ink:'#0c9058',paint:'#046e40',coat:[0,.18,.11,0]},
 ],
 panel55:[
  {name:'电镀翡翠绿青柠彩条',ink:'#10a050',paint:'#057838',coat:[0,.18,.11,0],art:1},
  {name:'电镀宝石蓝青柠彩条',ink:'#2060d8',paint:'#083a94',coat:[0,.18,.11,0],art:1},
  {name:'电镀紫青柠彩条',ink:'#8a40d0',paint:'#4a148a',coat:[0,.18,.11,0],art:1},
  {name:'电镀翡翠绿素面',ink:'#10a050',paint:'#057838',coat:[0,.18,.11,0]},
 ],
 mightymav:[
  {name:'电镀洋红黑机盖',ink:'#f060e8',paint:'#b01cac',coat:[0,.18,.11,0],art:1},
  {name:'电镀酸橙黑机盖',ink:'#98d038',paint:'#4c8408',coat:[0,.18,.11,0],art:1},
  {name:'电镀橙黑机盖',ink:'#f08838',paint:'#b04808',coat:[0,.18,.11,0],art:1},
  {name:'电镀天蓝黑机盖',ink:'#50a8f0',paint:'#0c5ca8',coat:[0,.18,.11,0],art:1},
 ],
 dmc:[
  {name:'电镀不锈钢',ink:'#ccd2d8',paint:'#9ca1a6',coat:[0,.18,.11,0]},
  {name:'电镀枪灰鸥翼',ink:'#5c646e',paint:'#22262c',coat:[0,.18,.11,0]},
  {name:'电镀金箔鸥翼',ink:'#dcb04c',paint:'#a0741c',coat:[0,.18,.11,0]},
  {name:'电镀不锈钢红条',ink:'#d04848',paint:'#9ca1a6',coat:[0,.18,.11,0],art:1},
 ],
 dragger:[
  {name:'电镀深紫低趴',ink:'#9a5cd8',paint:'#52187e',coat:[0,.18,.11,0]},
  {name:'电镀酒红低趴',ink:'#c83050',paint:'#5c0c1c',coat:[0,.18,.11,0]},
  {name:'电镀午夜蓝低趴',ink:'#3058b8',paint:'#0a1e54',coat:[0,.18,.11,0]},
  {name:'电镀紫色描线',ink:'#c07cf0',paint:'#6a249c',coat:[0,.18,.11,0],art:1},
 ],
 cyclone65:[
  {name:'电镀正红白带',ink:'#e83430',paint:'#a80f10',coat:[0,.18,.11,0],art:1},
  {name:'电镀青绿白带',ink:'#28b4a8',paint:'#066e68',coat:[0,.18,.11,0],art:1},
  {name:'电镀深蓝白带',ink:'#3c68d8',paint:'#0a2c80',coat:[0,.18,.11,0],art:1},
  {name:'电镀金棕白带',ink:'#d89838',paint:'#94580c',coat:[0,.18,.11,0],art:1},
 ],
 irocz:[
  {name:'电镀深红银线',ink:'#e04028',paint:'#a41a0e',coat:[0,.18,.11,0],art:1},
  {name:'电镀黑金线',ink:'#3a3c42',paint:'#0c0d10',coat:[0,.18,.11,0],art:1},
  {name:'电镀钴蓝银线',ink:'#3c74e0',paint:'#0c348c',coat:[0,.18,.11,0],art:1},
  {name:'电镀银灰细线',ink:'#c0c6cc',paint:'#7c848c',coat:[0,.18,.11,0],art:1},
 ],
 gtx71:[
  {name:'电镀品红黑顶',ink:'#e048d0',paint:'#a41496',coat:[0,.18,.11,0],art:1},
  {name:'电镀柠檬黄黑顶',ink:'#e8c828',paint:'#a88404',coat:[0,.18,.11,0],art:1},
  {name:'电镀青柠黑顶',ink:'#88c838',paint:'#3c7c08',coat:[0,.18,.11,0],art:1},
  {name:'电镀宝石蓝黑顶',ink:'#3870d8',paint:'#0c3088',coat:[0,.18,.11,0],art:1},
 ],
 woody31:[
  {name:'电镀古铜木厢',ink:'#b08434',paint:'#6a4410',coat:[0,.18,.11,0]},
  {name:'电镀墨绿木厢',ink:'#2c8858',paint:'#0a4426',coat:[0,.18,.11,0]},
  {name:'电镀酒红木厢',ink:'#b02c40',paint:'#5c0814',coat:[0,.18,.11,0]},
  {name:'电镀藏蓝海边旅馆',ink:'#3860a8',paint:'#0c2458',coat:[0,.18,.11,0],art:1},
 ],
 merc:[
  {name:'电镀墨绿浅绿扇形',ink:'#2a9a58',paint:'#0e5e30',coat:[0,.18,.11,0],art:1},
  {name:'电镀葡萄紫敞篷',ink:'#7a3fb0',paint:'#34106a',coat:[0,.18,.11,0]},
  {name:'电镀石榴红敞篷',ink:'#c02840',paint:'#700814',coat:[0,.18,.11,0]},
  {name:'电镀午夜蓝敞篷',ink:'#2f56a8',paint:'#0a2058',coat:[0,.18,.11,0]},
 ],
 hornet:[
  {name:'电镀古铜黑奶油顶',ink:'#a88c2c',paint:'#403208',coat:[0,.18,.11,0],art:1},
  {name:'电镀酒红奶油顶',ink:'#b83048',paint:'#640818',coat:[0,.18,.11,0]},
  {name:'电镀海军蓝奶油顶',ink:'#3860b0',paint:'#0c2660',coat:[0,.18,.11,0]},
  {name:'电镀松绿奶油顶',ink:'#2c9478',paint:'#084838',coat:[0,.18,.11,0]},
 ],
 maverick:[
  {name:'电镀浅蓝银条',ink:'#48b4e8',paint:'#0e78b8',coat:[0,.18,.11,0],art:1},
  {name:'电镀莱姆绿银条',ink:'#98cc30',paint:'#508408',coat:[0,.18,.11,0],art:1},
  {name:'电镀橘红银条',ink:'#f06030',paint:'#b03008',coat:[0,.18,.11,0],art:1},
  {name:'电镀李子紫素面',ink:'#9040a8',paint:'#4c1064',coat:[0,.18,.11,0]},
 ],
 dumper:[
  {name:'电镀防冻液绿黄斗',ink:'#9cd038',paint:'#5c9410',coat:[0,.18,.11,0],art:1},
  {name:'电镀工地橙红',ink:'#f05c30',paint:'#b42c08',coat:[0,.18,.11,0],art:1},
  {name:'电镀矿山蓝',ink:'#3088d8',paint:'#0c4890',coat:[0,.18,.11,0],art:1},
  {name:'电镀紫晶工程版',ink:'#9048c8',paint:'#501080',coat:[0,.18,.11,0],art:1},
 ],
 vision:[
  {name:'电镀深绿细线',ink:'#20ac64',paint:'#067038',coat:[0,.18,.11,0],art:1},
  {name:'电镀青柠细线',ink:'#a8d040',paint:'#5c8408',coat:[0,.18,.11,0],art:1},
  {name:'电镀品红细线',ink:'#e03c90',paint:'#a00c50',coat:[0,.18,.11,0],art:1},
  {name:'电镀冰蓝细线',ink:'#58a8e8',paint:'#1c5ca8',coat:[0,.18,.11,0],art:1},
 ],
 otto:[
  {name:'电镀赤橙黑脊',ink:'#f87830',paint:'#d04e08',coat:[0,.18,.11,0],art:1},
  {name:'电镀古铜金黑脊',ink:'#d8a038',paint:'#946010',coat:[0,.18,.11,0],art:1},
  {name:'电镀湖蓝黑脊',ink:'#2ca0d0',paint:'#085c88',coat:[0,.18,.11,0],art:1},
  {name:'电镀紫红黑脊',ink:'#c83080',paint:'#800c48',coat:[0,.18,.11,0],art:1},
 ],
 mark3:[
  {name:'电镀玫瑰红黑顶',ink:'#c8324c',paint:'#8c0c24',coat:[0,.18,.11,0],art:1},
  {name:'电镀深蓝黑顶',ink:'#345cc0',paint:'#0c2a80',coat:[0,.18,.11,0]},
  {name:'电镀橄榄金黑顶',ink:'#b0a040',paint:'#6c5c10',coat:[0,.18,.11,0]},
  {name:'电镀茄紫黑顶',ink:'#8448a8',paint:'#481468',coat:[0,.18,.11,0]},
 ],
 passion:[
  {name:'电镀激情紫木纹',ink:'#d83c9c',paint:'#9c1468',coat:[0,.18,.10,0],art:1},
  {name:'电镀冲浪青木纹',ink:'#38bcc4',paint:'#0c7c88',coat:[0,.18,.10,0],art:1},
  {name:'电镀日落橙木纹',ink:'#f07828',paint:'#c04408',coat:[0,.18,.10,0],art:1},
  {name:'电镀午夜蓝木纹',ink:'#3c64d8',paint:'#102c94',coat:[0,.18,.10,0],art:1},
 ],
 honkytonk:[
  {name:'电镀酒馆红',ink:'#ee3038',paint:'#c00e18',coat:[0,.17,.10,0]},
  {name:'电镀威士忌金',ink:'#e8a830',paint:'#b06c08',coat:[0,.17,.10,0]},
  {name:'电镀夜场紫',ink:'#8c48d0',paint:'#4c1490',coat:[0,.17,.10,0]},
  {name:'哑光黑白焰热棒',ink:'#24262a',paint:'#121316',coat:[0,.48,0,0],art:1},
 ],
 dragbug:[
  {name:'电镀冰蓝橙火舌',ink:'#8adcee',paint:'#58b4cc',coat:[0,.20,.10,0],art:1},
  {name:'电镀夜蓝橙火舌',ink:'#3464c8',paint:'#0e3488',coat:[0,.20,.11,0],art:1},
  {name:'电镀酸绿橙火舌',ink:'#a0d838',paint:'#5c9808',coat:[0,.18,.11,0],art:1},
  {name:'电镀石墨橙火舌',ink:'#8c949c',paint:'#40464e',coat:[0,.20,.11,0],art:1},
 ],
 k917:[
  {name:'电镀冰蓝橙顶 20',ink:'#8cdcec',paint:'#58b4cc',coat:[0,.20,.10,0],art:1},
  {name:'电镀深蓝橙顶 20',ink:'#2c5cc0',paint:'#0a2c80',coat:[0,.20,.11,0],art:1},
  {name:'电镀银橙顶 20',ink:'#d0d6da',paint:'#90989e',coat:[0,.22,.12,0],art:1},
  {name:'赛道白橙顶 20',ink:'#f4f2ea',paint:'#e4e0d4',coat:[.05,.18,.10,0],art:1},
 ],
 mustang92:[
  {name:'电镀绯红黑下身红线',ink:'#f0202c',paint:'#c00a14',coat:[0,.18,.11,0],art:1},
  {name:'电镀钴蓝黑下身红线',ink:'#3070e8',paint:'#0a3ca0',coat:[0,.18,.11,0],art:1},
  {name:'电镀松绿黑下身红线',ink:'#28a060',paint:'#066030',coat:[0,.18,.11,0],art:1},
  {name:'月岩灰黑下身红线',ink:'#c8ccd0',paint:'#8c9298',coat:[.30,.24,.30,0],art:1},
 ],
 mustang69:[
  {name:'电镀柠黄回折黑条',ink:'#dcdc18',paint:'#aaa802',coat:[0,.18,.11,0],art:1},
  {name:'电镀橘金回折黑条',ink:'#f0a020',paint:'#c06c04',coat:[0,.18,.11,0],art:1},
  {name:'电镀冰海蓝回折黑条',ink:'#38a0e0',paint:'#0c64a4',coat:[0,.18,.11,0],art:1},
  {name:'电镀石榴红回折黑条',ink:'#d42438',paint:'#980818',coat:[0,.18,.11,0],art:1},
 ],
 galaxie:[
  {name:'电镀海蓝绿白顶',ink:'#18b494',paint:'#0a9a92',coat:[0,.18,.11,0],art:1},
  {name:'电镀宝石红白顶',ink:'#d82438',paint:'#980a1e',coat:[0,.18,.11,0]},
  {name:'电镀夜空蓝白顶',ink:'#2c5cb8',paint:'#0a2e74',coat:[0,.18,.11,0]},
  {name:'电镀古铜金白顶',ink:'#c89040',paint:'#845616',coat:[0,.18,.11,0]},
 ],
 firebirdfc:[
  {name:'电镀天蓝白焰',ink:'#189ae8',paint:'#0468b8',coat:[0,.18,.11,0],art:1},
  {name:'电镀烈橙白焰',ink:'#f86818',paint:'#c83c04',coat:[0,.18,.11,0],art:1},
  {name:'电镀翡翠白焰',ink:'#28b060',paint:'#06782e',coat:[0,.18,.11,0],art:1},
  {name:'电镀紫晶白焰',ink:'#8038d0',paint:'#4a1498',coat:[0,.18,.11,0],art:1},
 ],
 customamx:[
  {name:'电镀樱花粉双黑条',ink:'#ffa8dc',paint:'#e070b4',coat:[0,.18,.11,0],art:1},
  {name:'电镀薄荷绿双座',ink:'#28b058',paint:'#067a34',coat:[0,.18,.11,0]},
  {name:'电镀葡萄紫双座',ink:'#7030c0',paint:'#40108c',coat:[0,.18,.11,0]},
  {name:'电镀海军蓝双座',ink:'#2858a8',paint:'#082c6c',coat:[0,.18,.11,0]},
 ],
 rocketoil:[
  {name:'冰蓝橙白流线油罐',ink:'#48b4dc',paint:'#2a98c0',stripe:'#f0641a',coat:[0,.18,.11,0],art:1},
  {name:'珍珠白深紫油罐',ink:'#e8e6ee',paint:'#dcdae2',stripe:'#1a0e3c',coat:[-1,0,0,0]},
  {name:'墨黑深红油罐',ink:'#1c1c20',paint:'#0c0c0e',stripe:'#8c0a0e',coat:[-1,0,0,0]},
  {name:'电镀赤铜墨黑油罐',ink:'#d07830',paint:'#a04c10',stripe:'#0c0c0e',coat:[0,.18,.11,0]},
 ],
 maxitaxi:[
  {name:'电镀橙黄棋盘出租车',ink:'#ffb820',paint:'#ea9a06',coat:[0,.18,.11,0],art:1},
  {name:'电镀苹果绿棋盘出租车',ink:'#78c838',paint:'#3a8210',coat:[0,.18,.11,0],art:1},
  {name:'电镀玫红溜背',ink:'#e83890',paint:'#a00c54',coat:[0,.18,.11,0]},
  {name:'电镀皇家蓝溜背',ink:'#3870e0',paint:'#0a3090',coat:[0,.18,.11,0]},
 ],
 bucket:[
  {name:'电镀海水绿折线',ink:'#18c8a0',paint:'#069070',coat:[0,.18,.11,0]},
  {name:'电镀落日橙折线',ink:'#f08030',paint:'#a8440a',coat:[0,.18,.11,0]},
  {name:'电镀深紫折线',ink:'#9050d0',paint:'#421478',coat:[0,.18,.11,0]},
  {name:'电镀柠檬金折线',ink:'#d8c030',paint:'#8a7408',coat:[0,.18,.11,0],art:1},
 ],
 silverado:[
  {name:'电镀铜橙奶白腰带',ink:'#ff9030',paint:'#d06a08',coat:[0,.20,.12,0],art:1},
  {name:'电镀宝石红银腰带',ink:'#e02840',paint:'#860a1c',coat:[0,.20,.12,0],art:1},
  {name:'电镀湖水蓝越野',ink:'#3c9cd8',paint:'#0c5486',coat:[0,.20,.12,0]},
  {name:'午夜黑金腰带',ink:'#caa24c',paint:'#141518',coat:[-1,.10,.10,.94],art:2},
 ],
 dodge330:[
  {name:'电镀樱桃红 330',ink:'#dc2038',paint:'#a00a1e',coat:[0,.18,.11,0],art:1},
  {name:'电镀深海蓝 330',ink:'#2c64c0',paint:'#083078',coat:[0,.18,.11,0]},
  {name:'电镀香槟金 330',ink:'#d0a860',paint:'#8e6826',coat:[0,.18,.11,0]},
  {name:'电镀松石绿 330',ink:'#28a08c',paint:'#045c50',coat:[0,.18,.11,0]},
 ],
 haulflame:[
  {name:'电镀天蓝橙焰接驳车',ink:'#37a6ec',paint:'#0d70c4',coat:[0,.20,.12,0],art:1},
  {name:'电镀樱桃红接驳车',ink:'#c81c30',paint:'#7c0816',coat:[0,.18,.11,0]},
  {name:'柠檬黄接驳车实色',ink:'#f0c020',paint:'#e0a808',coat:[-1,0,0,0]},
  {name:'金属银接驳车',ink:'#b8bcc2',paint:'#8c9198',coat:[0,.20,.12,0]},
 ],
 greenwood:[
  {name:'电镀黑红焰宽体 1976',ink:'#2c2c34',paint:'#0a0a0e',coat:[0,.24,.12,0],art:1},
  {name:'耐力赛白宽体',ink:'#ececea',paint:'#d8d8d4',coat:[-1,0,0,0]},
  {name:'电镀海军蓝宽体',ink:'#2858b8',paint:'#062470',coat:[0,.18,.11,0]},
  {name:'金属银宽体',ink:'#b8bcc2',paint:'#8c9198',coat:[0,.20,.12,0]},
 ],
 airflow:[
  {name:'电镀古铜珍珠双色',ink:'#c07a4c',paint:'#8a4420',coat:[0,.20,.12,0],art:1},
  {name:'电镀酒红珍珠双色',ink:'#b01c3c',paint:'#5e0618',coat:[0,.18,.11,0]},
  {name:'电镀墨绿珍珠双色',ink:'#2c8a5c',paint:'#04402a',coat:[0,.18,.11,0]},
  {name:'夜空黑珍珠双色',ink:'#34363c',paint:'#0c0d10',coat:[-1,0,0,0]},
 ],
 elcamino:[
  {name:'电镀黑红焰皮卡',ink:'#2c2c32',paint:'#0a0a0d',coat:[0,.24,.12,0],art:1},
  {name:'电镀深蓝红顶皮卡',ink:'#2450a8',paint:'#06205c',coat:[0,.18,.11,0]},
  {name:'金属银红顶皮卡',ink:'#b8bcc2',paint:'#8a8f96',coat:[0,.20,.12,0]},
  {name:'奶油白红顶皮卡',ink:'#ece4d0',paint:'#d6ccb2',coat:[-1,0,0,0]},
 ],
 fury58:[
  {name:'电镀夜黑红矛 1958',ink:'#34304a',paint:'#15121f',coat:[0,.24,.12,0],art:1},
  {name:'电镀樱桃红尾鳍',ink:'#c81c2c',paint:'#7c0612',coat:[0,.18,.11,0]},
  {name:'电镀孔雀蓝尾鳍',ink:'#1c7ca8',paint:'#05415e',coat:[0,.18,.11,0]},
  {name:'尾鳍象牙白实色',ink:'#e8e2d0',paint:'#cfc8b4',coat:[-1,0,0,0]},
 ],
 dairy:[
  {name:'深水蓝绿白焰奶车',ink:'#2290a0',paint:'#14707e',coat:[0,.30,.14,1],art:1},
  {name:'奶车电镀深水蓝绿',ink:'#2290a0',paint:'#14707e',coat:[0,.30,.14,1]},
  {name:'奶车电镀草莓红',ink:'#d03048',paint:'#a81830',coat:[0,.30,.14,1]},
  {name:'奶车电镀香草金',ink:'#d8b050',paint:'#b88c28',coat:[0,.30,.14,1]},
 ],
 convoy:[
  {name:'珍珠白冰蓝运输公司涂装',ink:'#64c0dc',paint:'#3a9fc4',coat:[0,.30,.14,1],art:1},
  {name:'卧铺电镀冰蓝色',ink:'#64c0dc',paint:'#3a9fc4',coat:[0,.30,.14,1]},
  {name:'卧铺电镀翠绿',ink:'#1c9c58',paint:'#0a7a3c',coat:[0,.30,.14,1]},
  {name:'卧铺电镀紫红',ink:'#b02878',paint:'#8c1058',coat:[0,.30,.14,1]},
 ],
 longgone:[
  {name:'淘金黑金长途涂装',ink:'#c8901c',paint:'#a87008',coat:[0,.30,.14,1],art:1},
  {name:'长途电镀淘金色',ink:'#c8901c',paint:'#a87008',coat:[0,.30,.14,1]},
  {name:'长途电镀深红',ink:'#b01820',paint:'#8a0a14',coat:[0,.30,.14,1]},
  {name:'长途电镀深蓝',ink:'#1c50b4',paint:'#0c3a98',coat:[0,.30,.14,1]},
 ],
 gt293:[
  {name:'浅蓝橙耐力 93 号',ink:'#8cc4dc',paint:'#86bcd2',coat:[-1,0,0,0],art:1},
  {name:'浅蓝素面宽体',ink:'#8cc4dc',paint:'#86bcd2',coat:[-1,0,0,0]},
  {name:'火焰橙宽体',ink:'#f0701c',paint:'#d8500a',coat:[-1,0,0,0]},
  {name:'北极银宽体',ink:'#c4c8cc',paint:'#9a9ea4',coat:[0,.24,.13,0]},
 ],
 gmc64:[
  {name:'电镀节日金白弧 雪日专送',ink:'#d8a81c',paint:'#a88a08',coat:[0,.18,.11,0],art:1},
  {name:'电镀节日金素面厢车',ink:'#d8a81c',paint:'#a88a08',coat:[0,.18,.11,0]},
  {name:'电镀圣诞红厢车',ink:'#d42030',paint:'#92060e',coat:[0,.18,.11,0]},
  {name:'电镀冷杉绿厢车',ink:'#1c8a50',paint:'#04502a',coat:[0,.18,.11,0]},
 ],
 champ63:[
  {name:'金属闪片红黑顶 速度铺',ink:'#d02238',paint:'#8a0614',coat:[0,.18,.11,0],art:1},
  {name:'电镀宝石红素面皮卡',ink:'#d02238',paint:'#8a0614',coat:[0,.18,.11,0]},
  {name:'电镀铜橙皮卡',ink:'#e07a2a',paint:'#a84606',coat:[0,.18,.11,0]},
  {name:'电镀湖青皮卡',ink:'#2ca8b0',paint:'#066068',coat:[0,.18,.11,0]},
 ],
 goat64:[
  {name:'电镀亮红黑顶 1964',ink:'#d81a2c',paint:'#a00612',coat:[0,.18,.11,0],art:1},
  {name:'电镀冰川蓝黑顶',ink:'#3c8cc8',paint:'#0a4a80',coat:[0,.18,.11,0]},
  {name:'电镀古董金黑顶',ink:'#c89a34',paint:'#8a5a0c',coat:[0,.18,.11,0]},
  {name:'电镀松针绿黑顶',ink:'#2c8a58',paint:'#065030',coat:[0,.18,.11,0]},
 ],
 torino:[
  {name:'电镀橄榄绿金条 429',ink:'#8a9a28',paint:'#4a560a',coat:[0,.18,.11,0],art:1},
  {name:'电镀橄榄绿素面',ink:'#8a9a28',paint:'#4a560a',coat:[0,.18,.11,0]},
  {name:'电镀赤铜长尾',ink:'#d0682c',paint:'#8c3208',coat:[0,.18,.11,0]},
  {name:'电镀午夜海蓝长尾',ink:'#3a64c8',paint:'#0a2474',coat:[0,.18,.11,0]},
 ],
 barracuda:[
  {name:'电镀海浪蓝掀背',ink:'#2ca0f4',paint:'#0868c4',coat:[0,.17,.10,0]},
  {name:'电镀深海紫掀背',ink:'#8a4cf0',paint:'#3c0c94',coat:[0,.18,.11,0]},
  {name:'电镀海藻绿掀背',ink:'#34c878',paint:'#067038',coat:[0,.18,.11,0]},
  {name:'象牙白海浪拉花',ink:'#ece8dc',paint:'#e0dccf',coat:[.7,.22,.08,.96],art:1},
 ],
 firebird:[
  {name:'电镀海军蓝浅蓝座舱',ink:'#3a78f0',paint:'#0c56d4',coat:[0,.17,.10,0]},
  {name:'电镀樱桃红敞篷',ink:'#f04048',paint:'#a40a18',coat:[0,.18,.11,0]},
  {name:'电镀古董金敞篷',ink:'#d8b850',paint:'#94700e',coat:[0,.17,.10,0]},
  {name:'象牙白蓝色双条',ink:'#ece6d6',paint:'#e2dccb',coat:[.7,.22,.08,.96],art:1},
 ],
 cheetah:[
  {name:'电镀猎豹红黑篷顶',ink:'#f03a40',paint:'#a80c14',coat:[0,.18,.11,0]},
  {name:'电镀湖水蓝绿黑篷顶',ink:'#20b4b8',paint:'#066a74',coat:[0,.18,.11,0]},
  {name:'电镀蜂蜜金黑篷顶',ink:'#f0c040',paint:'#cf9618',coat:[0,.16,.10,0]},
  {name:'沙金豹纹黑篷顶',ink:'#f0cc80',paint:'#d8a850',coat:[-1,.26,.08,.90],art:1},
 ],
 silhouette:[
  {name:'电镀柠檬草绿',ink:'#c8d820',paint:'#a2a806',coat:[0,.16,.10,0]},
  {name:'电镀孔雀石青',ink:'#28c0c0',paint:'#06747c',coat:[0,.18,.11,0]},
  {name:'电镀覆盆子红',ink:'#f03a68',paint:'#a80c34',coat:[0,.18,.11,0]},
  {name:'珍珠贝母白彩带',ink:'#ece8e0',paint:'#dcd8d0',coat:[.6,.20,.08,.96],art:1},
 ],
 // (the covered roof stays black here too)
 cougar:[
  {name:'电镀蜜橘橙黑篷顶',ink:'#ff9a30',paint:'#e4640a',coat:[0,.18,.12,0]},
  {name:'电镀矢车菊蓝黑篷顶',ink:'#4a8cf0',paint:'#143c9c',coat:[0,.18,.12,0]},
  {name:'电镀翡翠绿黑篷顶',ink:'#3cc07a',paint:'#0a6238',coat:[0,.18,.12,0]},
  {name:'鸽灰酒红腰线',ink:'#c8ccce',paint:'#8e9498',coat:[.5,.24,.10,.94],art:1},
 ],
 // (the covered roof stays black)
 tbird:[
  {name:'电镀苦艾绿黑篷顶',ink:'#c0d62a',paint:'#7c900c',coat:[0,.18,.12,0]},
  {name:'电镀洋兰紫黑篷顶',ink:'#c04ae0',paint:'#5e1484',coat:[0,.18,.12,0]},
  {name:'电镀孔雀蓝黑篷顶',ink:'#1fb4c8',paint:'#07606e',coat:[0,.18,.12,0]},
  {name:'香槟金黑色腰线',ink:'#ead9ac',paint:'#b99a58',coat:[.6,.24,.10,.94],art:1},
 ],
 // (roof, window frames, snow and reindeer keep their colours)
 texas:[
  {name:'电镀冬青红奶白腰身',ink:'#e0245a',paint:'#8e0a2a',coat:[0,.22,.12,0],art:1},
  {name:'电镀云杉绿奶白腰身',ink:'#2f9a5c',paint:'#0f5a34',coat:[0,.22,.12,0],art:1},
  {name:'电镀冰湖蓝',ink:'#4fa8e0',paint:'#1a5f96',coat:[0,.22,.12,0]},
  {name:'午夜黑金腰身',ink:'#c8a04a',paint:'#141518',coat:[-1,.10,.10,.94],art:2},
 ],
 customvw:[
  {name:'电镀玫红白翼子板',ink:'#ff4aa8',paint:'#b80f62',coat:[0,.20,.11,0]},
  {name:'电镀青柠绿白翼子板',ink:'#9ad82a',paint:'#4c8a0c',coat:[0,.20,.11,0]},
  {name:'电镀琥珀橙白翼子板',ink:'#ff9a2a',paint:'#c8520a',coat:[0,.20,.11,0]},
  {name:'亮黑白腰线',ink:'#e8e6e0',paint:'#101114',coat:[-1,.05,.12,.94],art:1},
 ],
 steampunk:[
  {name:'电镀橄榄绿',ink:'#b4c040',paint:'#59620e',coat:[0,.20,.11,0]},
  {name:'古铜',ink:'#e08a5a',paint:'#7c3418',coat:[0,.16,.14,0]},
  {name:'电镀普鲁士蓝',ink:'#5a90e0',paint:'#123a78',coat:[0,.20,.11,0]},
  {name:'哑光炭黑金腰线',ink:'#d8b05a',paint:'#1b1c1e',coat:[-1,.10,.22,.6],art:1},
 ],
 tvbat:[
  {name:'电镀午夜钢蓝',ink:'#7aa8f0',paint:'#35588c',coat:[0,.20,.11,0]},
  {name:'剧集亮黑',ink:'#c8ccd4',paint:'#0c0d10',coat:[-1,.05,.12,.94]},
  {name:'电镀石榴酒红',ink:'#ff5a78',paint:'#6e1024',coat:[0,.20,.11,0]},
  {name:'电镀香槟金飞线',ink:'#f0cc7a',paint:'#a87c2c',coat:[0,.20,.11,0],art:1},
 ],
 // (camouflage printed over the plated paint, which shows between the patches)
 raptor:[
  {name:'电镀铜棕沙漠迷彩',ink:'#e09a4a',paint:'#9a5522',coat:[0,.22,.12,0],art:1},
  {name:'电镀松林绿丛林迷彩',ink:'#7fb04a',paint:'#2c5a22',coat:[0,.22,.12,0],art:2},
  {name:'电镀冰蓝雪地迷彩',ink:'#9cc4e6',paint:'#3a6a98',coat:[0,.22,.12,0],art:3},
  {name:'电镀熔岩橙素色',ink:'#ff7a2a',paint:'#d2440c',coat:[0,.22,.12,0]},
 ],
 grosser:[
  {name:'礼宾电镀钢蓝',ink:'#4f86dc',paint:'#1c4a9a',coat:[0,.14,.10,0]},
  {name:'礼宾钢蓝银色腰线',ink:'#4f86dc',paint:'#1c4a9a',coat:[0,.14,.10,0],art:1},
  {name:'礼宾电镀酒红',ink:'#b8323e',paint:'#6a0a18',coat:[0,.14,.10,0]},
  {name:'礼宾黑银色腰线',ink:'#8d939c',paint:'#17181b',coat:[0,.12,.08,0],art:1},
 ],
 hauler:[
  {name:'镀铬水蓝白色扇贝',ink:'#38bcff',paint:'#108ae0',coat:[0,.16,.10,0],art:1},
  {name:'镀铬水蓝素色',ink:'#38bcff',paint:'#108ae0',coat:[0,.16,.10,0]},
  {name:'镀铬橙白色扇贝',ink:'#ff8a2a',paint:'#e04e04',coat:[0,.18,.11,0],art:1},
  {name:'镀铬紫白色扇贝',ink:'#a86cf0',paint:'#5a1cb4',coat:[0,.18,.11,0],art:1},
 ],
 // (the line along the wings stays bright)
 lincoln:[
  {name:'礼宾电镀黑',ink:'#8d939c',paint:'#18191c',coat:[0,.12,.08,0]},
  {name:'电镀子夜蓝',ink:'#3a66d8',paint:'#142c78',coat:[0,.20,.11,0]},
  {name:'电镀勃艮第',ink:'#b8283e',paint:'#6a1020',coat:[0,.20,.11,0]},
  {name:'礼宾白金腰线',ink:'#efe9da',paint:'#dcd6c8',coat:[-1,.14,.05,0],art:1},
 ],
 // (known by the pale panel along its flanks)
 c10:[
  {name:'电镀海军蓝白腰',ink:'#2a50e0',paint:'#1436b4',coat:[0,.24,.13,0],art:1},
  {name:'电镀赤橙白腰',ink:'#f06a20',paint:'#c8440c',coat:[0,.22,.13,0],art:1},
  {name:'电镀湖绿奶油腰',ink:'#20a08c',paint:'#0c7466',coat:[0,.24,.14,0],art:2},
  {name:'电镀纯黑',ink:'#4a4e56',paint:'#18191d',coat:[0,.18,.13,0]},
 ],
 g63:[
  {name:'电镀湛海蓝',ink:'#2a6cf0',paint:'#0f4ccc',coat:[0,.22,.13,0]},
  {name:'电镀赤铜',ink:'#d0703a',paint:'#9c4416',coat:[0,.20,.12,0]},
  {name:'沙丘米实色',ink:'#d8c49a',paint:'#cdb684',coat:[-1,.36,.05,0]},
  {name:'越野白彩带 44',ink:'#e6e8ea',paint:'#eceded',coat:[-1,.34,.06,0],art:1},
 ],
 boss302:[
  {name:'电镀亮黄黑曲棍条',ink:'#f2b71c',paint:'#e6a61c',coat:[0,.20,.13,0],art:1},
  {name:'电镀绿松石黑曲棍条',ink:'#2ab0a8',paint:'#0a8078',coat:[0,.22,.13,0],art:1},
  {name:'电镀正红',ink:'#e02a20',paint:'#b80e0a',coat:[0,.22,.13,0]},
  {name:'纯白赛车 302',ink:'#dfe3e6',paint:'#eceeed',coat:[-1,.34,.06,0],art:2},
 ],
 ss69:[
  {name:'电镀艳粉白顶',ink:'#f0247c',paint:'#e0186c',coat:[0,.24,.14,0]},
  {name:'电镀蓝调蓝白顶',ink:'#2a78e0',paint:'#0a4cb4',coat:[0,.22,.13,0]},
  {name:'电镀橄榄金白顶',ink:'#c0a83c',paint:'#8c7414',coat:[0,.22,.13,0]},
  {name:'象牙白橙条 96',ink:'#ece6d6',paint:'#e9e4d6',coat:[-1,.34,.06,0],art:1},
 ],
 mcf1:[
  {name:'电镀琥珀橙',ink:'#ff9a28',paint:'#e87e0e',coat:[0,.17,.09,0]},
  {name:'电镀镁银',ink:'#c6cbd0',paint:'#9aa0a6',coat:[0,.14,.09,0]},
  {name:'电镀布鲁克兰绿',ink:'#2f9a5c',paint:'#0a5a2c',coat:[0,.20,.12,0]},
  {name:'石墨黑双橙条 98',ink:'#4a4f56',paint:'#17191c',coat:[0,.18,.10,0],art:1},
 ],
 jesko:[
  {name:'电镀灰钛橙线',ink:'#b8b0a0',paint:'#9c9484',coat:[0,.11,.08,0],art:1},
  {name:'电镀深空蓝灰',ink:'#6f8fb4',paint:'#34506e',coat:[0,.18,.11,0]},
  {name:'电镀北极光绿',ink:'#3cc48c',paint:'#0c7a50',coat:[0,.22,.13,0]},
  {name:'冰川白双橙线 106',ink:'#e8ecee',paint:'#e4e7e8',coat:[-1,.32,.05,0],art:2},
 ],
 tradesman:[
  {name:'电镀铜橙提基花纹',ink:'#f07a1a',paint:'#e0700e',coat:[0,.26,.13,0],art:1},
  {name:'电镀铜橙',ink:'#c8580c',paint:'#e0700e',coat:[0,.26,.13,0]},
  {name:'日落公路 77',ink:'#8a4a1c',paint:'#3a1c0c',coat:[0,.20,.13,0],art:2},
  {name:'电镀泻湖绿松石',ink:'#18b4a8',paint:'#089488',coat:[0,.24,.13,0]},
 ],
 cuda:[
  {name:'电镀酸柠绿黑顶',ink:'#a4e01e',paint:'#8fcc10',coat:[0,.24,.14,0]},
  {name:'电镀熔岩红黑顶',ink:'#e02a20',paint:'#b8100c',coat:[0,.22,.13,0]},
  {name:'电镀极夜蓝',ink:'#2a5cd0',paint:'#0c2f9c',coat:[0,.20,.13,0]},
  {name:'奶油白侧标 340',ink:'#d8d2c0',paint:'#e6e0cc',coat:[-1,.34,.06,0],art:1},
 ],
 fox93:[
  {name:'电镀影铬',ink:'#b9b4ad',paint:'#9a958f',coat:[0,.12,.09,0]},
  {name:'电镀波尔多红',ink:'#c0283c',paint:'#8e0f22',coat:[0,.22,.13,0]},
  {name:'活力红实色',ink:'#ff4334',paint:'#d8170f',coat:[-1,.34,.06,0]},
  {name:'暗夜双白条 107',ink:'#3c4654',paint:'#141a24',coat:[0,.16,.11,0],art:1},
 ],
 miura:[
  {name:'电镀防冻液绿',ink:'#a4dc28',paint:'#6fb412',coat:[0,.24,.14,0]},
  {name:'电镀曙光橙',ink:'#ff7a1e',paint:'#e85408',coat:[0,.24,.14,0]},
  {name:'电镀午夜蓝',ink:'#2f5fd0',paint:'#123a9c',coat:[0,.20,.13,0]},
  {name:'米兰黑腰线 70',ink:'#f2c21c',paint:'#e2a406',coat:[.05,.30,.09,0],art:1},
 ],
 brookwood:[
  {name:'电镀蓝扇贝纹',ink:'#1a62e0',paint:'#0d58dc',coat:[0,.38,.13,0],art:1},
  {name:'电镀蓝',ink:'#1a62e0',paint:'#0d58dc',coat:[0,.38,.13,0]},
  {name:'糖果紫扇贝纹',ink:'#8a2ad0',paint:'#5a109c',coat:[0,.32,.13,0],art:2},
  {name:'电镀珊瑚橙',ink:'#f07a5a',paint:'#d8512e',coat:[0,.24,.13,0]},
 ],
};
export const PAINT26={oxbow:{id:890,number:'890',atlas:{half:2.85,y:.60,side:.50}},e30:{id:14,number:'91'},nsx:{id:15,number:'94'},golf:{id:16,number:'1'},r32:{id:17,number:'32'},z240:{id:18,number:'24'},targa:{id:19,number:'88'},s1:{id:20,number:'4'},k720:{id:21,number:'72'},j2000:{id:22,number:'2'},demon:{id:23,number:'170'},f100:{id:24,number:'62'},cobra:{id:25,number:'427'},javelin:{id:26,number:'71'},fleetline:{id:27,number:'48'},bronco:{id:28,number:'66'},huayra:{id:29,number:'16'},p312:{id:30,number:'312'},rockster:{id:31,number:'25'},nova:{id:32,number:'350'},p959:{id:33,number:'59'},ht:{id:34,number:'73'},fd:{id:35,number:'13'},f499:{id:36,number:'499'},p4:{id:37,number:'67'},supra:{id:38,number:'97'},itr:{id:39,number:'12'},e36:{id:40,number:'36'},etype:{id:41,number:'64'},e46:{id:42,number:'3'},gt40:{id:43,number:'6'},charger:{id:44,number:'69'},cobrar:{id:45,number:'300'},typhoon:{id:46,number:'92'},ss454:{id:47,number:'454'},sr5:{id:48,number:'81'},brookwood:{id:49,number:'19'},miura:{id:50,number:'70'},fox93:{id:51,number:'107'},cuda:{id:52,number:'68'},tradesman:{id:53,number:'77'},jesko:{id:54,number:'106'},mcf1:{id:55,number:'98'},ss69:{id:56,number:'96'},boss302:{id:57,number:'302'},g63:{id:58,number:'44'},impala:{id:59,number:'409'},monte:{id:60,number:'75'},c10:{id:61,number:'10'},w200:{id:62,number:'413'},wagon:{id:63,number:'52'},lincoln:{id:64,number:'61'},kawabug:{id:65,number:'49'},s964:{id:66,number:'964'},mangusta:{id:67,number:'23'},snova:{id:68,number:'616'},camaro67:{id:69,number:'120'},vette:{id:70,number:'68C'},bosshoss:{id:71,number:'016'},willys:{id:72,number:'41'},ford32:{id:73,number:'5'},delivery:{id:74,number:'9'},fleetside:{id:75,number:'74'},hauler:{id:76,number:'750'},grosser:{id:77,number:'600'},eldorado:{id:78,number:'472',atlas:{half:3.0,y:1,side:.69}},raptor:{id:79,number:'617',atlas:{half:2.95,y:.71,side:.745}},mb44:{id:80,number:'104',atlas:{half:2.4,y:.73,side:.56}},thunder:{id:81,number:'803',atlas:{half:2.8,y:.55,side:.65}},tvbat:{id:82,number:'966'},mustang67:{id:83,number:'390',atlas:{half:2.5,y:.85,side:.60}},steampunk:{id:84,number:'619',atlas:{half:3.3,y:.55,side:.62}},customvw:{id:85,number:'268',atlas:{half:2.0,y:.90,side:.56}},texas:{id:86,number:'825',atlas:{half:2.75,y:.61,side:.60}},tbird:{id:87,number:'429',atlas:{half:2.65,y:.85,side:.56}},cougar:{id:88,number:'289',atlas:{half:2.55,y:.88,side:.56}},silhouette:{id:89,number:'563',atlas:{half:2.50,y:1.0,side:.56}},cheetah:{id:90,number:'961',atlas:{half:2.35,y:1.0,side:.56}},firebird:{id:91,number:'400',atlas:{half:2.55,y:.88,side:.56}},barracuda:{id:92,number:'273',atlas:{half:2.60,y:.88,side:.56}},kingkuda:{id:93,number:'426',atlas:{half:2.60,y:.88,side:.56}},heavychevy:{id:94,number:'396',atlas:{half:2.50,y:.88,side:.56}},cabbin:{id:95,number:'1995',atlas:{half:3.50,y:.56,side:.62}},tntbird:{id:96,number:'428',atlas:{half:2.65,y:.84,side:.56}},lightfire:{id:97,number:'402',atlas:{half:2.55,y:.88,side:.56}},torino:{id:98,number:'1972',atlas:{half:2.70,y:.90,side:.56}},goat64:{id:99,number:'1964',atlas:{half:2.70,y:.90,side:.56}},champ63:{id:100,number:'1963',atlas:{half:2.35,y:.90,side:.56}},gmc64:{id:101,number:'305',atlas:{half:2.50,y:.70,side:.62}},gt293:{id:102,number:'1993'},longgone:{id:103,number:'806',atlas:{half:3.30,y:.575,side:.50}},convoy:{id:104,number:'1937',atlas:{half:2.85,y:.56,side:.50}},dairy:{id:105,number:'1949',atlas:{half:2.62,y:.82,side:.60}},fury58:{id:106,number:'1958',atlas:{half:2.70,y:.90,side:.56}},elcamino:{id:107,number:'1971',atlas:{half:2.62,y:1.0,side:.60}},airflow:{id:108,number:'1934',atlas:{half:2.70,y:.90,side:.62}},greenwood:{id:109,number:'1976',atlas:{half:2.45,y:1.0,side:.66}},haulflame:{id:110,number:'2015',atlas:{half:3.20,y:.56,side:.68}},dodge330:{id:111,number:'330',atlas:{half:2.90,y:.90,side:.56}},silverado:{id:112,number:'1983',atlas:{half:2.75,y:.43,side:.70}},bucket:{id:113,number:'1974',atlas:{half:2.60,y:.90,side:.56}},maxitaxi:{id:114,number:'442',atlas:{half:2.60,y:.90,side:.56}},rocketoil:{id:115,number:'115',atlas:{half:3.80,y:.62,side:.60}},customamx:{id:116,number:'368',atlas:{half:2.40,y:.90,side:.56}},firebirdfc:{id:117,number:'277',atlas:{half:2.66,y:.95,side:.56}},galaxie:{id:118,number:'665',atlas:{half:2.72,y:1,side:.56}},patriot:{id:296,number:'76',atlas:{half:2.30,y:.80,side:.66}},sentinel:{id:295,number:'S40',atlas:{half:3.10,y:.70,side:.70}},goldenarrow:{id:294,number:'03A',atlas:{half:2.10,y:.66,side:.62}},pickup29:{id:293,number:'P29',atlas:{half:2.40,y:.62,side:.18}},aok:{id:292,number:'A29',atlas:{half:2.20,y:.62,side:.42}},londoncab:{id:291,number:'05C',atlas:{half:2.40,y:.90,side:.66}},escalade:{id:290,number:'BLG',atlas:{half:2.45,y:.98,side:.70}},regal87:{id:289,number:'87G',atlas:{half:2.50,y:.66,side:.70}},chevy55:{id:288,number:'55C',atlas:{half:2.50,y:.90,side:.70}},nomad57:{id:287,number:'57N',atlas:{half:2.60,y:.80,side:.70}},deville63:{id:286,number:'63D',atlas:{half:2.90,y:.72,side:.62}},turbinetime:{id:285,number:'JET',atlas:{half:3.30,y:.575,side:.50}},koolkombi:{id:284,number:'KKB',atlas:{half:1.75,y:.52,side:.60}},kafer:{id:283,number:'K18',atlas:{half:2.36,y:.60,side:.60}},power70:{id:282,number:'P7W',atlas:{half:2.60,y:.60,side:.60}},wagon510:{id:281,number:'W51',atlas:{half:2.20,y:.62,side:.60}},svo84:{id:280,number:'S84',atlas:{half:2.50,y:.62,side:.60}},charger70:{id:279,number:'C8R',atlas:{half:2.80,y:.62,side:.60}},challenger70:{id:278,number:'C7H',atlas:{half:2.60,y:.62,side:.60}},chevelle69:{id:277,number:'C9E',atlas:{half:2.70,y:.62,side:.60}},challfc:{id:276,number:'C3F',atlas:{half:2.70,y:.62,side:.60}},caddyfc:{id:275,number:'59L',atlas:{half:2.90,y:.62,side:.60}},truck56:{id:274,number:'F56',atlas:{half:2.46,y:.70,side:.60}},blazer70:{id:273,number:'B70',atlas:{half:2.44,y:.62,side:.60}},wagoneer:{id:272,number:'J88',atlas:{half:2.50,y:.62,side:.60}},deora:{id:271,number:'D68',atlas:{half:2.50,y:.90,side:.60}},watson:{id:270,number:'1W',atlas:{half:2.10,y:.80,side:.28}},tbucket:{id:269,number:'TBK',atlas:{half:1.80,y:.80,side:.40}},muttmobile:{id:268,number:'71M',atlas:{half:2.00,y:.58,side:.60}},twinmill:{id:267,number:'2TM',atlas:{half:2.05,y:.62,side:.60}},surfcrate:{id:266,number:'02W',atlas:{half:2.30,y:.62,side:.60}},eviltwin:{id:265,number:'02E',atlas:{half:2.82,y:.62,side:.60}},shoebox:{id:264,number:'49B',atlas:{half:2.44,y:.62,side:.60}},apache58:{id:263,number:'58A',atlas:{half:2.48,y:.62,side:.60}},hypermite:{id:262,number:'12H',atlas:{half:1.24,y:.40,side:.40}},swoop:{id:261,number:'3SC',atlas:{half:2.52,y:.62,side:.56}},bajabug:{id:260,number:'35B',atlas:{half:1.80,y:.66,side:.62}},woody40:{id:259,number:'40W',atlas:{half:2.42,y:.62,side:.60}},panel56:{id:258,number:'56P',atlas:{half:2.48,y:.62,side:.60}},charger71:{id:257,number:'71D',atlas:{half:2.62,y:.94,side:.62}},packard:{id:256,number:'P34',atlas:{half:2.80,y:.72,side:.58,tail:4.80}},bajavan:{id:255,number:'BJV',atlas:{half:2.60,y:.52,side:.60}},coupe40:{id:254,number:'40C',atlas:{half:2.35,y:.62,side:.36}},blown34:{id:253,number:'B34',atlas:{half:1.95,y:.68,side:.40}},window34:{id:252,number:'34W',atlas:{half:2.15,y:.62,side:.36}},vette63:{id:251,number:'63V',atlas:{half:2.30,y:.70,side:.60}},charger67:{id:250,number:'67C',atlas:{half:2.70,y:.62,side:.60}},vette65:{id:249,number:'65V',atlas:{half:2.30,y:.70,side:.60}},deliv34:{id:248,number:'34D',atlas:{half:2.20,y:.68,side:.20,tail:3.70}},deora2:{id:247,number:'D10',atlas:{half:2.30,y:.78,side:.46}},sofine51:{id:246,number:'51S',atlas:{half:2.76,y:.66,side:.52}},bugopen:{id:245,number:'BUG',atlas:{half:2.06,y:.52,side:.40}},imp70:{id:244,number:'IMP',atlas:{half:2.16,y:.70,side:.62}},barracudafc:{id:243,number:'C70',atlas:{half:2.60,y:.90,side:.56}},buick50:{id:242,number:'50B',atlas:{half:2.76,y:.66,side:.52}},nova68:{id:241,number:'68N',atlas:{half:2.36,y:.62,side:.48}},merc51:{id:240,number:'5M1',atlas:{half:2.68,y:.62,side:.48}},woody37:{id:239,number:'37W',atlas:{half:2.36,y:.72,side:.60}},coach63:{id:238,number:'63H',atlas:{half:3.24,y:.72,side:.62}},beachtoo:{id:237,number:'BBT',atlas:{half:2.10,y:.62,side:.60}},motorhome:{id:236,number:'GMH',atlas:{half:3.62,y:.62,side:.90}},byefocal:{id:235,number:'2F',atlas:{half:2.44,y:.84,side:.60}},sled49:{id:234,number:'49V',atlas:{half:2.80,y:.84,side:.58}},camino68:{id:233,number:'E68',atlas:{half:2.72,y:.84,side:.60}},gt350:{id:232,number:'350P',atlas:{half:2.42,y:.84,side:.50}},superbird:{id:231,number:'BRD',atlas:{half:2.92,y:.80,side:.60}},runner70:{id:230,number:'RR7',atlas:{half:2.72,y:.84,side:.60}},whip2:{id:229,number:'08W',atlas:{half:2.32,y:.95,side:.62}},amazoom:{id:228,number:'08Z',atlas:{half:2.34,y:.80,side:.56}},purple:{id:227,number:'49P',atlas:{half:2.60,y:.80,side:.70}},flashsider:{id:226,number:'56S',atlas:{half:2.32,y:.80,side:.70}},nomad56:{id:225,number:'56N',atlas:{half:2.60,y:.80,side:.70}},whipcream:{id:224,number:'70W',atlas:{half:2.24,y:.76,side:.44}},ghia:{id:223,number:'KG8',atlas:{half:2.36,y:.76,side:.46}},sandcrab:{id:222,number:'70K',atlas:{half:1.70,y:.76,side:.44}},torino70:{id:221,number:'70Q',atlas:{half:2.72,y:.84,side:.60}},bird69:{id:220,number:'69T',atlas:{half:2.55,y:.84,side:.56}},mustang65:{id:219,number:'65P',atlas:{half:2.42,y:.84,side:.50}},samba:{id:218,number:'23W',atlas:{half:2.18,y:.74,side:.40}},hotbird:{id:217,number:'78H',atlas:{half:2.62,y:.90,side:.56}},goat69:{id:216,number:'69G',atlas:{half:2.70,y:.90,side:.56}},signtruck:{id:215,number:'7BB',atlas:{half:2.30,y:.70,side:.36}},vendtruck:{id:214,number:'7VT',atlas:{half:2.30,y:.70,side:.36}},ramptruck:{id:213,number:'7RP',atlas:{half:2.30,y:.70,side:.36}},racetruck:{id:212,number:'7RC',atlas:{half:2.30,y:.70,side:.36}},towtruck:{id:211,number:'7TW',atlas:{half:2.30,y:.70,side:.36}},chief:{id:210,number:'11F',atlas:{half:2.70,y:.98,side:.56}},openfire:{id:209,number:'6F',atlas:{half:2.40,y:.95,side:.70}},nitty:{id:208,number:'1NG',atlas:{half:2.70,y:1.05,side:.62}},weevil:{id:207,number:'4EW',atlas:{half:2.0,y:.90,side:.56}},coe38:{id:206,number:'38C',atlas:{half:5.40,y:.50,side:.62}},eldo59:{id:205,number:'59E',atlas:{half:3.22,y:1.2,side:.62}},decovan:{id:204,number:'09D',atlas:{half:2.62,y:.68,side:.62}},camaro70:{id:203,number:'70R',atlas:{half:2.42,y:.80,side:.62}},bonerod:{id:202,number:'09B',atlas:{half:1.96,y:.74,side:.62}},camino80:{id:201,number:'80E',atlas:{half:2.60,y:.86,side:.62}},duster:{id:200,number:'71K',atlas:{half:2.48,y:.86,side:.62}},tribaby:{id:199,number:'3C',atlas:{half:2.08,y:.80,side:.62}},pitcrew:{id:198,number:'71P',atlas:{half:2.22,y:.80,side:.62}},sugarcad:{id:197,number:'71S',atlas:{half:2.76,y:.90,side:.62}},redbaron:{id:196,number:'70B',atlas:{half:1.62,y:.70,side:.62}},goat67:{id:195,number:'67F',atlas:{half:2.58,y:.90,side:.62}},funnymoney:{id:194,number:'72S',atlas:{half:2.60,y:.80,side:.60}},scoolbus:{id:193,number:'SC9',atlas:{half:2.92,y:.84,side:.70}},dbldemon:{id:192,number:'2XD',atlas:{half:2.16,y:.70,side:.62}},nomad:{id:191,number:'55N',atlas:{half:2.56,y:.80,side:.70}},falcon64:{id:190,number:'64S',atlas:{half:2.40,y:.80,side:.64}},gremlin:{id:189,number:'2G',atlas:{half:2.06,y:.72,side:.70}},vwfast:{id:188,number:'65F',atlas:{half:2.42,y:.86,side:.60}},gangster:{id:187,number:'10HC',atlas:{half:2.75,y:.84,side:.60}},monte70:{id:186,number:'70M2',atlas:{half:2.70,y:.88,side:.60}},superbee:{id:185,number:'69B',atlas:{half:2.70,y:.88,side:.60}},vette62:{id:184,number:'62V',atlas:{half:2.40,y:1.00,side:.62}},rocketbye:{id:183,number:'71R',atlas:{half:2.30,y:.60,side:.36}},chevy56:{id:182,number:'56H',atlas:{half:2.62,y:.84,side:.70}},cougar68:{id:181,number:'68E',atlas:{half:2.50,y:.90,side:.56}},cord:{id:180,number:'37F',atlas:{half:2.60,y:.90,side:.50}},buick57:{id:179,number:'57R',atlas:{half:2.75,y:.90,side:.56}},larger:{id:178,number:'69L',atlas:{half:2.75,y:.84,side:.56}},jcar:{id:177,number:'66J',atlas:{half:2.24,y:.92,side:.44}},mixer:{id:176,number:'70M',atlas:{half:3.40,y:.34,side:.44}},supervan:{id:175,number:'75V',atlas:{half:2.40,y:.48,side:.30}},icet:{id:174,number:'71C',atlas:{half:2.05,y:.60,side:.36}},turbine:{id:173,number:'73J',atlas:{half:1.90,y:.55,side:.36}},pinto:{id:172,number:'76P',atlas:{half:2.30,y:.60,side:.30}},rodger:{id:171,number:'73D',atlas:{half:2.60,y:.60,side:.40}},goat73:{id:170,number:'73G',atlas:{half:2.00,y:.55,side:.36}},noodlist:{id:169,number:'71N',atlas:{half:2.30,y:.42,side:.36}},ambulance:{id:168,number:'70A',atlas:{half:2.30,y:.70,side:.36}},ttotaller:{id:167,number:'71T',atlas:{half:2.00,y:.550,side:.36}},bajabruiser:{id:166,number:'74B',atlas:{half:2.30,y:.90,side:.56}},surfpickup:{id:165,number:'11S',atlas:{half:2.40,y:.90,side:.56}},wrecker:{id:164,number:'74W',atlas:{half:2.60,y:.90,side:.56}},showoff:{id:163,number:'71J',atlas:{half:2.50,y:.90,side:.56}},chargerfc:{id:162,number:'69F',atlas:{half:2.60,y:.90,side:.56}},olds67:{id:161,number:'67G',atlas:{half:2.60,y:.90,side:.56}},coupe36:{id:160,number:'36C',atlas:{half:2.16,y:.62,side:.235}},vicky32:{id:159,number:'32V',atlas:{half:2.10,y:.58,side:.36}},chevy57:{id:158,number:'57H',atlas:{half:2.62,y:.66,side:.70}},gtowagon:{id:157,number:'66W',atlas:{half:2.62,y:.90,side:.56}},ssexpress:{id:156,number:'70S',atlas:{half:2.62,y:.90,side:.56}},dart68:{id:155,number:'68D',atlas:{half:2.60,y:.90,side:.52}},olds442:{id:154,number:'42M',atlas:{half:2.70,y:.90,side:.56}},bigf1:{id:153,number:'51M',atlas:{half:2.70,y:.38,side:.56}},camarofc:{id:152,number:'70F',atlas:{half:2.66,y:.95,side:.56}},coe50:{id:151,number:'50C',atlas:{half:2.62,y:1.00,side:.80}},hotheap:{id:150,number:'68T',atlas:{half:1.80,y:.66,side:.44}},bandit:{id:149,number:'61B',atlas:{half:1.95,y:.90,side:.66}},busted:{id:148,number:'SB7',atlas:{half:2.75,y:.54,side:.86,tail:4.80}},towncar:{id:147,number:'35T',atlas:{half:3.20,y:.76,side:.52,tail:4.95}},mini01:{id:146,number:'12G',atlas:{half:2.05,y:.70,side:.54}},hiway:{id:145,number:'6WH',atlas:{half:3.96,y:.52,side:.80}},milkvan:{id:144,number:'2MK',atlas:{half:2.30,y:.70,side:.62}},bird57:{id:143,number:'57B',atlas:{half:2.45,y:1.10,side:.62}},dragtruck:{id:142,number:'T11',atlas:{half:2.40,y:.92,side:.52}},mobster:{id:141,number:'12B',atlas:{half:2.30,y:.80,side:.50}},dodgevan:{id:140,number:'66A',atlas:{half:2.40,y:.69,side:.62}},panel55:{id:139,number:'55P',atlas:{half:2.70,y:.74,side:.62}},mightymav:{id:138,number:'12M',atlas:{half:2.60,y:1,side:.56}},dmc:{id:137,number:'81G',atlas:{half:2.60,y:1,side:.56}},dragger:{id:136,number:'41T',atlas:{half:2.60,y:.90,side:.56}},cyclone65:{id:135,number:'65C',atlas:{half:2.60,y:.80,side:.56}},irocz:{id:134,number:'85Z',atlas:{half:2.60,y:.85,side:.56}},gtx71:{id:133,number:'71X',atlas:{half:2.70,y:.90,side:.56}},woody31:{id:132,number:'31W',atlas:{half:2.40,y:1.10,side:.50}},merc:{id:131,number:'49L',atlas:{half:2.60,y:.95,side:.56}},hornet:{id:130,number:'52H',atlas:{half:2.60,y:.95,side:.56}},maverick:{id:129,number:'71G',atlas:{half:2.40,y:.90,side:.56}},dumper:{id:128,number:'70T',atlas:{half:3.40,y:1.20,side:.80}},vision:{id:127,number:'2X8',atlas:{half:2.40,y:.80,side:.56}},otto:{id:126,number:'8',atlas:{half:2.50,y:.90,side:.56}},mark3:{id:125,number:'III',atlas:{half:2.80,y:.95,side:.56}},passion:{id:124,number:'W49',atlas:{half:2.70,y:.95,side:.56}},honkytonk:{id:123,number:'1932',atlas:{half:2.05,y:1.05,side:.40}},dragbug:{id:122,number:'452',atlas:{half:2.24,y:1.12,side:.40}},k917:{id:121,number:'917',atlas:{half:2.24,y:.80,side:.56}},mustang92:{id:120,number:'692',atlas:{half:2.36,y:.92,side:.56}},mustang69:{id:119,number:'669',atlas:{half:2.45,y:.92,side:.56}}};
const INK='#101318',PAPER='#f4f3ee';
// A smooth run of points through a few knots [z, y].
const run=(pts,n=6)=>pts.flatMap((p,i)=>{
 if(i===pts.length-1)return [p];
 const a=pts[Math.max(0,i-1)],b=pts[i+1],c=pts[Math.min(pts.length-1,i+2)];
 return Array.from({length:n},(_,k)=>{const t=k/n;return [0,1].map(j=>.5*(2*p[j]+(b[j]-a[j])*t+(2*a[j]-5*p[j]+4*b[j]-c[j])*t*t+(3*p[j]-a[j]-3*b[j]+c[j])*t**3));});
});
// Points of four numbers (a control point and an end) as cubics, the only curve that roadpaint.js draws.
const bend=pts=>pts.map((p,i)=>{if(p.length!==4)return p;const [a,b]=pts[i-1].slice(-2);return [a+(p[0]-a)*2/3,b+(p[1]-b)*2/3,p[2]+(p[0]-p[2])*2/3,p[3]+(p[1]-p[3])*2/3,p[2],p[3]];});
const smoothd=t=>{const u=Math.min(1,Math.max(0,t));return u*u*(3-2*u);};
const mixd=(a,b,t)=>a+(b-a)*t;
// The street racer's skirt: one colour below a line along the flank and in a band round each wheel, a thin line over it, a black bonnet.
const dusty=({both,top,fill,line,word},c,l)=>{const S=d=>d-2.3805,A=.830,Z=3.573,arc=(a,r,h)=>Array.from({length:17},(_,i)=>{const t=Math.PI*(1-i/16);return [S(a+r*Math.cos(t)),h+r*Math.sin(t)];});
 both(()=>{const band=k=>[[S(-.10),.602+k],...arc(A,.472+k,.340).filter(p=>p[1]>.602+k),...arc(Z,.504+k,.370).filter(p=>p[1]>.602+k),[S(4.90),.602+k]];
  fill(c,...band(0),[S(4.90),.10],[S(-.10),.10]);line(c,.011,...band(.026));
  word('thrust',S(1.930),.520,.072,l,{slant:.3});word('kick up',S(.400),.735,.046,'#e8eaee',{slant:.3});});
 top(()=>{for(const s of [1,-1])fill('#0a0b0d',[S(.11),0],[S(.11),s*.610],[S(.80),s*.650],[S(1.395),s*.680],[S(1.42),s*.640],[S(1.42),0]);});
};
// The Tri-Baby: three cups in a row on the quarter behind the door, a wisp of steam that curls away from them.
const cups=({fill,line},S,c)=>{
 for(let j=0;j<3;j++){const d=2.480+j*.135,y=.880-j*.004;fill(c,[S(d-.048),y],[S(d+.048),y],[S(d+.030),y-.086],[S(d-.030),y-.086]);line(c,.008,[S(d+.046),y-.012],[S(d+.070),y-.030],[S(d+.036),y-.056]);}
 line(c,.008,...run([[S(2.460),.905],[S(2.440),.955,S(2.540),.960,S(2.600),.932],[S(2.680),.898,S(2.780),.950,S(2.880),.920]]));
};
export const ART26={
 // Furrows: green lines ploughed side by side along the flank, turning up together behind the front wheel.
 oxbow:[({line,both})=>{const S=d=>d-2.36,G='#0d6a4c',C='#b8733c';
  // furrows: they run level along the cab, climb behind the door and go on along the sleeper
  both(()=>{for(let j=0;j<5;j++){const y=1.60+j*.085;line(j===2?C:G,.030,[S(.20),y-.10],[S(1.02),y-.10],[S(1.18),y-.10,S(1.22),y+.12,S(1.40),y+.12],[S(1.52),y+.12]);line(j===2?C:G,.030,[S(1.67),y+.12],[S(2.43),y+.12]);}
   for(let j=0;j<3;j++)line(j===1?C:G,.026,[S(1.25),.94+j*.055],[S(1.52),.94+j*.055]);});}],
 e30:[
  // 橄榄耐力: a cream sash along the crease, a hand of chequers behind the door, number boards.
  ({fill,line,word,roundel,both,top,tail,sides})=>{
   const W='#f3ead2',G='#c8912c';
   both(()=>{
    fill(W,[-2.4,.520],[2.4,.560],[2.4,.700],[-2.4,.660]);line(G,.014,[-2.4,.495],[2.4,.535]);line(INK,.007,[-2.4,.678],[2.4,.718]);
    for(let i=0;i<7;i++)for(let j=0;j<3;j++)if((i+j)%2)fill(INK,[.60+i*.047,.548+j*.044],[.647+i*.047,.548+j*.044],[.647+i*.047,.592+j*.044],[.60+i*.047,.592+j*.044]);
    roundel(-.12,.600,.165,W,INK,INK);word('KATZENWELT',-.52,.395,.036,W,{slant:1});word('MIKAN',1.70,.632,.060,INK,{slant:1});
   });
   top(()=>{fill(W,[-2.4,-.17],[2.4,-.17],[2.4,.17],[-2.4,.17]);sides(s=>line(G,.014,[-2.4,s*.200],[2.4,s*.200]));word('91',-1.42,0,.26,INK,{turn:-Math.PI/2});});
   tail(()=>{word('MIKAN',0,.850,.050,W,{slant:1});});
  },
  // 山路夜袭: a mountain road's bends in amber along a black car.
  ({fill,line,word,both,top,tail,sides})=>{
   const O='#ff8a1f',D='#8a3d08';
   both(()=>{
    for(const [c,w,o] of [[D,.030,-.030],[O,.020,0],['#ffd9a8',.006,.024]])line(c,w,[-2.4,.40+o],[-1.7,.40+o,-1.3,.66+o,-.8,.62+o],[-.3,.58+o,-.2,.36+o,.25,.38+o],[.75,.40+o,.70,.70+o,1.25,.70+o],[1.7,.70+o,1.9,.56+o,2.4,.58+o]);
    word('NIGHT PASS',.20,.605,.060,O,{slant:1});
   });
   top(()=>sides(s=>{line(O,.016,[-2.2,s*.24],[-1.05,s*.38]);line(D,.010,[-2.2,s*.28],[-1.05,s*.42]);}));
   tail(()=>{word('NIGHT PASS',0,.850,.040,O,{slant:1});});
  },
 ],
 nsx:[
  // 霓虹跑者: cyan and magenta light trails that rise from the nose and gather at the intake.
  ({fill,line,word,both,top,tail,sides})=>{
   const N='#39e2ff',P='#ff3fa8';
   both(()=>{
    for(let k=0;k<5;k++)line(k%2?P:N,.013-.002*k,[-2.4,.300+k*.030],[-1.2,.300+k*.034,-.4,.330+k*.050,.55,.400+k*.055],[1.1,.44+k*.050,1.7,.56+k*.036,2.4,.62+k*.030]);
    word('LIT RUNNER',-.32,.262,.050,'#e8fbff',{slant:1});
   });
   top(()=>sides(s=>{line(N,.012,[-2.1,s*.52],[-1.75,s*.72]);line(P,.008,[-2.1,s*.56],[-1.75,s*.76]);}));
  },
  // 银翼 94: a blood-red blade over silver, numbers on the doors.
  ({fill,line,word,roundel,both,tail})=>{
   const R='#c3101a';
   both(()=>{fill(R,[-2.4,.0],[2.4,.0],[2.4,.500],[.95,.385],[-.6,.290],[-2.4,.260]);line(INK,.010,[-2.4,.280],[-.6,.310],[.95,.405],[2.4,.520]);roundel(-.18,.560,.135,PAPER,INK,R);word('HELIOR',.52,.262,.060,PAPER,{slant:1});});
  },
 ],
 golf:[
  // 蓝橙耐力: the endurance colours of the casting: white keyline over the orange sills, a number
  // board on the door, a round emblem behind it and three small boards ahead. The words are made up.
  ({c,fill,line,disc,word,both,X,Y,metre,flipped})=>{
   const O='#f07c14',B='#1d3f9c',W='#f6f6f2';
   const board=(z0,z1,h0,h1,r,col)=>{c.beginPath();c.roundRect(X(z0),Y(h1),(z1-z0)*metre,(h1-h0)*metre,r*metre);c.fillStyle=col;c.fill();};
   both(()=>{
    line(W,.011,[-1.0,.326],[1.0,.326]);
    board(-.425,-.075,.385,.755,.032,INK);board(-.413,-.087,.397,.743,.024,W);
    // the figure one, as a slab-serif numeral
    const one=[[-.068,.455],[.068,.455],[.068,.495],[.034,.495],[.034,.690],[-.018,.690],[-.068,.665],[-.068,.625],[-.034,.632],[-.034,.495],[-.068,.495]],s=flipped()?1:-1;
    fill(INK,...one.map(([a,b])=>[-.25-a*s,b]));
    const x=.555,y=.575;disc(W,x,y,.178);disc(B,x,y,.166);disc(W,x,y,.146);disc(O,x,y,.136);
    c.save();c.beginPath();c.rect(X(x-.2),Y(y+.046),.4*metre,.092*metre);c.clip();disc(W,x,y,.146);c.restore();
    word('CHASE',x,y,.064,B);
    board(-.690,-.470,.700,.745,.006,INK);word('VELTRIX',-.580,.722,.030,W);
    word('silica',-.580,.640,.046,INK);line(INK,.006,[-.665,.606],[-.495,.606]);
    word('MIKAN',-.580,.545,.038,INK,{slant:1});line(INK,.007,[-.660,.514],[-.500,.514]);
    // two lucky horseshoes on the pillar
    for(const [a,b] of [[1.120,.980],[1.240,.958]])for(const [col,w] of [['#6b2c06',.036],[O,.026]])line(col,w,[a-.030,b+.052],[a-.052,b-.010,a-.046,b-.052,a+.010,b-.052],[a+.062,b-.046,a+.056,b+.006,a+.022,b+.056]);
   });
  },
  // 橘猫拉力: orange tabby stripes over silver, paw prints up the door.
  ({fill,line,disc,word,both,top,sides})=>{
   const O='#f07c14',D='#b84e08';
   const paw=(x,y,r,col)=>{disc(col,x,y,r);for(const [a,b] of [[-.95,.75],[-.35,1.25],[.35,1.25],[.95,.75]])disc(col,x+a*r,y+b*r,r*.40);};
   both(()=>{
    for(let i=0;i<6;i++){const z=.42+i*.20;fill(i%2?D:O,[z,1.2],[z+.03,.92,z+.01,.70,z-.05,.50],[z+.09,.66,z+.13,.92,z+.12,1.2]);}
    paw(-.46,.460,.046,O);paw(-.24,.600,.046,O);paw(-.02,.470,.046,D);line(INK,.010,[-1.0,.326],[1.0,.326]);word('NYAN GTI',-.24,.775,.050,INK,{slant:1});
   });
   top(()=>sides(s=>{for(let i=0;i<3;i++)fill(i%2?D:O,[-1.70+i*.24,s*1.0],[-1.64+i*.24,s*.30],[-1.56+i*.24,s*1.0]);}));
  },
 ],
 r32:[
  // 湾岸极光: bands of green and violet light running off the doors.
  ({fill,line,word,both,top,sides})=>{
   const A='#36e0c4',V='#8a5cff';
   both(()=>{
    for(let k=0;k<6;k++)line(k%2?V:A,.015-.0018*k,[-2.4,.30+k*.022],[-1.1,.30+k*.026,-.3,.34+k*.050,.6,.47+k*.046],[1.2,.55+k*.040,1.8,.66+k*.028,2.4,.70+k*.024]);
    word('BAYSHORE',.05,.300,.050,'#eafffb',{slant:1});
   });
   top(()=>sides(s=>{line(A,.012,[-2.2,s*.30],[-1.0,s*.46]);line(V,.008,[-2.2,s*.34],[-1.0,s*.50]);}));
  },
  // 晴空耐力 32: a white flash over blue with number boards.
  ({fill,line,word,roundel,both,top,tail})=>{
   const W='#f4f6f8',R='#d8202a';
   both(()=>{fill(W,[-2.4,.0],[2.4,.0],[2.4,.44],[.6,.50],[-.9,.36],[-2.4,.40]);line(R,.016,[-2.4,.425],[-.9,.385],[.6,.525],[2.4,.465]);roundel(-.02,.560,.150,W,INK,R);word('MIKAN',1.96,.340,.058,INK,{slant:1});word('VELTRIX',-.70,.262,.050,R,{slant:1});});
   top(()=>word('32',-1.40,0,.34,W,{turn:-Math.PI/2}));
   tail(()=>word('MIKAN',0,.450,.045,W,{slant:1}));
  },
 ],
 z240:[
  // 赛车 24: a white disc cut off by the black sill, small names ahead of the door.
  ({c,fill,disc,word,both,X,Y,metre})=>{
   const W='#f6f6f2',G='#3a4148';
   both(()=>{
    c.save();c.beginPath();c.rect(X(-.2),Y(.90),.9*metre,.505*metre);c.clip();disc(W,.235,.580,.290);c.restore();
    word('24',.235,.585,.330,INK,{squash:.56});
    word('VELTRIX',-.52,.775,.056,G,{slant:1});word('MIKAN',-.42,.680,.052,G);word('CHASE',-.40,.590,.040,G);word('HELIOR',-.40,.500,.040,G);
   });
  },
  // 荒原拉力: black bonnet line, a dusty sash of yellow, orange and white.
  ({fill,line,word,roundel,both,tail})=>{
   both(()=>{for(const [k,q] of ['#f4c832','#f0862a','#f4f0e4'].entries())fill(q,[-2.4,.46+k*.050],[2.4,.62+k*.050],[2.4,.67+k*.050],[-2.4,.51+k*.050]);roundel(.235,.570,.185,PAPER,INK,INK);word('SAFARI',-.50,.440,.066,PAPER,{slant:1});});
   tail(()=>word('24',0,.800,.05,PAPER));
  },
 ],
 targa:[
  // 日落海岸线: the sun going down in stripes along the flanks.
  ({fill,line,word,both,top,sides})=>{
   const S=['#5c1440','#b8203c','#f0562a','#ffa53a','#ffe08a'];
   both(()=>{S.forEach((q,k)=>fill(q,[-2.4,.285+k*.040],[.35,.285+k*.040],[2.4,.44+k*.044],[2.4,.476+k*.044],[.35,.318+k*.040],[-2.4,.318+k*.040]));word('SEASIDE',.22,.560,.060,'#ffe08a',{slant:1});});
   top(()=>sides(s=>S.slice(1).forEach((q,k)=>line(q,.018,[-1.95,s*(.08+k*.045)],[-.85,s*(.14+k*.060)]))));
  },
  // 高地格纹: a tartan band between two gold lines.
  ({c,fill,line,both,top,word})=>{
   const N='#0a2a4a',R='#b8232a',Y='#e0b23c',W='#e8e4d4';
   both(()=>{
    fill('#12603f',[-2.4,.300],[2.4,.300],[2.4,.520],[-2.4,.520]);c.save();c.globalAlpha=.62;
    for(let i=0;i<17;i++){const z=-2.4+i*.30;fill(N,[z,.300],[z+.13,.300],[z+.13,.520],[z,.520]);line(R,.018,[z+.215,.300],[z+.215,.520]);line(W,.006,[z+.065,.300],[z+.065,.520]);}
    fill(N,[-2.4,.350],[2.4,.350],[2.4,.415],[-2.4,.415]);line(R,.014,[-2.4,.465],[2.4,.465]);line(W,.005,[-2.4,.382],[2.4,.382]);c.restore();
    line(Y,.009,[-2.4,.300],[2.4,.300]);line(Y,.009,[-2.4,.520],[2.4,.520]);
   });
  },
 ],
 s1:[
  // 拉力彩带: white below a sash of gold, white and red that dives to the chin and climbs over the rear arch.
  ({c,fill,line,word,both,top,tail,X,Y,metre})=>{
   const W='#f1f1ec',G='#bf8416',R='#c4261c',B='#1a4fc0',at=(pts,o=0)=>run(pts.map(([d,y])=>[d-2.062,y+o]));
   const edge=[[-.05,.215],[.05,.262],[.20,.372],[.40,.535],[.60,.665],[.80,.738],[1.0,.762],[1.25,.760],[1.5,.750],[2.0,.748],[2.55,.752],[2.75,.770],[3.0,.796],[3.2,.835],[3.42,.915],[3.6,1.0]];
   const oval=(z,y,a,b)=>{c.beginPath();c.ellipse(X(z),Y(y),a*metre,b*metre,0,0,Math.PI*2);c.fillStyle='#a5331f';c.fill();};
   both(()=>{
    fill(W,...at(edge,-.004),[2.4,1.0],[2.4,0],[-2.4,0]);line(R,.020,...at(edge,-.004));
    fill(G,...at([[-.05,.165],[.05,.212],[.20,.318],[.40,.480],[.60,.612],[.80,.688],[1.0,.712],[1.25,.712],[1.5,.702],[2.0,.700],[2.55,.704],[2.75,.720],[3.0,.748],[3.2,.788],[3.42,.862],[3.55,.905],[3.95,.905]]),
     ...at([[-.05,.085],[.05,.135],[.20,.245],[.40,.405],[.60,.545],[.80,.628],[1.0,.655],[1.25,.655],[1.5,.644],[2.0,.642],[2.55,.644],[2.75,.656],[3.0,.680],[3.2,.704],[3.42,.738],[3.7,.790],[3.88,.868],[3.95,.905]]).reverse());
    word('4',-.365,.505,.300,INK,{squash:.86});
    word('REDLINE',.105,.545,.118,B,{squash:.86});line(R,.008,[-.170,.470],[.380,.470]);word('RALLY CLUB',.105,.420,.062,'#5a78c0',{squash:1.0});line(R,.008,[-.170,.372],[.380,.372]);
    oval(1.635,.540,.165,.100);word('CHASE',1.635,.540,.072,W);
   });
   top(()=>{
    c.save();c.beginPath();c.ellipse(X(-1.060),Y(0),.105*metre,.235*metre,0,0,Math.PI*2);c.fillStyle=W;c.fill();c.beginPath();c.ellipse(X(-1.060),Y(0),.093*metre,.222*metre,0,0,Math.PI*2);c.fillStyle='#a5331f';c.fill();c.restore();
    word('CHASE',-1.060,0,.098,W,{turn:Math.PI/2});
   });
   tail(()=>{fill(W,[-1,0],[1,0],[1,.868],[-1,.868]);word('MIKAN',-.26,.893,.034,W,{slant:1});word('KATZENWELT',.24,.893,.034,W,{slant:1});});
  },
  // 雪夜特殊赛段: yellow beams across black, a drift of snow along the sills.
  ({fill,line,disc,word,roundel,both,top,tail})=>{
   const Y='#f2b81c',W='#eef2f6';
   both(()=>{
    fill(Y,...run([[-2.1,.20],[-1.7,.50],[-1.2,.700],[-.5,.700],[.6,.700],[1.3,.860],[1.6,1.0]]),...run([[1.9,1.0],[1.4,.760],[.6,.610],[-.5,.610],[-1.2,.600],[-1.7,.400],[-2.1,.08]]));
    fill(W,...run([[-2.4,.16],[-1.6,.30],[-.8,.25],[.1,.34],[1.0,.27],[1.7,.42],[2.4,.36]]),[2.4,0],[-2.4,0]);
    for(let i=0;i<46;i++){const z=-1.9+(i*.618%1)*3.8,y=.30+(i*.377%1)*.52;disc(W,z,y,.006+(i%4)*.0035);}
    roundel(-.10,.520,.150,W,INK,INK);word('MIKAN',1.66,.560,.070,W,{slant:1});
   });
   top(()=>{fill(Y,[-1.95,-.10],[-.55,-.24],[-.55,.24],[-1.95,.10]);word('4',-1.20,0,.24,INK,{turn:-Math.PI/2});});
   tail(()=>word('SS9  NIGHT',0,.893,.036,Y,{slant:1}));
  },
 ],
 k720:[
  // 钢蓝飘带: long ribbons in three lighter blues, crossing from the front arch to the tail.
  ({c,fill,both})=>{
   const L='#4f9ff2',M='#2468cc',D='#173f9c';
   // a ribbon through knots [d, y], swelling to w in the middle and closing to a point at both ends
   const rib=(col,w,...k)=>{const p=run(k.map(([d,y])=>[d-2.2375,y]),8),n=p.length-1,o=s=>p.map(([z,y],i)=>[z,y+s*w*.5*Math.sin(Math.PI*Math.min(1,(i+.0)/n))**.7]);fill(col,...o(1),...o(-1).reverse());};
   both(()=>{
    c.globalAlpha=.92;
    rib(D,.200,[1.10,.16],[1.7,.34],[2.4,.32],[3.1,.42],[3.7,.60],[4.3,.44],[4.72,.36]);
    rib(D,.110,[1.12,.08],[1.8,.10],[2.5,.20],[3.0,.42],[3.6,.56],[4.2,.54],[4.74,.30]);
    rib(M,.060,[1.08,.46],[1.6,.60],[2.1,.60],[2.7,.48],[3.1,.52],[3.7,.68],[4.3,.60],[4.74,.46]);
    rib(M,.052,[1.16,.14],[1.7,.22],[2.2,.36],[2.8,.52],[3.4,.56],[4.0,.60],[4.74,.52]);
    rib(M,.048,[1.10,.30],[1.6,.45],[2.1,.44],[2.6,.32],[3.0,.36],[3.35,.54],[3.9,.60],[4.72,.42]);
    rib(M,.040,[1.20,.05],[1.9,.06],[2.6,.13],[3.0,.30],[3.3,.50],[3.8,.62],[4.4,.50],[4.74,.34]);
    rib(L,.036,[.98,.45],[1.4,.545],[1.9,.555],[2.5,.470],[3.0,.515],[3.6,.655],[4.1,.640],[4.72,.50]);
    rib(L,.030,[1.14,.40],[1.6,.515],[2.2,.500],[2.7,.545],[3.3,.625],[3.8,.690],[4.4,.600],[4.74,.54]);
    rib(L,.030,[1.12,.18],[1.5,.185],[2.0,.270],[2.5,.400],[3.0,.480],[3.5,.590],[4.1,.560],[4.74,.38]);
    rib(L,.026,[1.18,.24],[1.7,.300],[2.2,.180],[2.7,.110],[3.0,.200],[3.24,.420],[3.6,.560],[4.2,.500],[4.74,.24]);
    rib(L,.022,[1.30,.36],[1.8,.420],[2.3,.400],[2.8,.240],[3.1,.250]);
    rib(L,.020,[1.16,.09],[1.7,.150],[2.3,.120],[2.9,.060]);
    rib('#86c4ff',.012,[1.05,.50],[1.6,.580],[2.2,.575],[2.9,.560],[3.6,.705],[4.3,.640],[4.74,.56]);
    rib('#86c4ff',.010,[1.20,.28],[1.8,.360],[2.4,.260],[2.9,.330],[3.3,.545]);
    c.globalAlpha=1;
   });
  },
  // 九零年代贴纸: squiggles, triangles and a splash of pink on teal.
  ({fill,line,word,both,top,sides})=>{
   const P='#ff4f9a',Y='#ffd23c',V='#5a35c8';
   both(()=>{
    fill(V,...run([[-1.2,.22],[-.6,.40],[.2,.30],[1.0,.52],[1.8,.44],[2.4,.62]]),...run([[2.4,.40],[1.8,.26],[1.0,.34],[.2,.13],[-.6,.22],[-1.2,.14]]));
    for(const [a,b,w] of [[-.75,.52,.026],[1.66,.62,.024]])line(P,w,...Array.from({length:9},(_,i)=>[a+i*.075,b+(i%2?.040:-.040)]));
    for(const [a,b,r,k] of [[.12,.42,.075,Y],[.52,.18,.055,P],[2.06,.34,.060,Y],[-.98,.40,.045,Y]])fill(k,[a-r,b-r*.7],[a+r,b-r*.55],[a-.1*r,b+r]);
    word('CRUISE',-.28,.250,.092,Y,{slant:1});
   });
   top(()=>sides(s=>{line(P,.030,...Array.from({length:11},(_,i)=>[-1.96+i*.075,s*(.42+(i%2?.045:-.045))]));}));
  },
 ],
 j2000:[
  // 烈日渐变: a big square C in navy and pink behind the front wheel, bands trailing to the tail.
  ({fill,line,both,tail})=>{
   const N='#14146a',K='#e08cc8',S='#7fb4dc',A='#c9cbd0',F='#f0a832',R='#d24a28',G='#1c4a40',at=pts=>pts.map(([d,y])=>[d-2.205,y]);
   both(()=>{
    // three thin lines through the front wheel, stepping round the outside of the C
    line(S,.016,...at([[.12,.272],[.62,.290],[1.30,.318],[1.62,.330]]));line(A,.012,...at([[.12,.252],[.62,.268],[1.30,.294],[1.62,.306]]));line(G,.012,...at([[.12,.234],[.62,.250],[1.30,.270],[1.62,.280]]));
    fill(K,...at([[1.545,.215],[1.600,.350],[1.640,.372],[1.86,.380],[1.86,.215]]));fill(R,...at([[1.575,.232],[1.622,.345],[1.648,.356],[1.86,.362],[1.86,.232]]));
    line(S,.013,...at([[1.64,.326],[1.86,.332]]));line(A,.011,...at([[1.63,.300],[1.86,.306]]));line(G,.016,...at([[1.62,.268],[1.86,.274]]));
    fill(K,...at([[1.780,.160],[1.790,.225],[1.905,.510],[1.950,.540],[2.10,.545],[2.10,.160]]));
    // the bands behind: silver white, sky, green, under a navy keyline that runs to the tail
    fill('#dfe2e8',...at([[2.05,.540],[4.50,.640],[4.50,.430],[2.05,.380]]));
    fill(N,...at([[1.835,.160],[1.845,.215],[1.985,.515],[2.030,.545],[2.90,.592],[4.50,.640],[4.50,.622],[2.95,.572],[2.12,.520],[2.075,.480],[1.965,.215],[3.02,.240],[2.95,.196],[2.20,.160]]));
    fill(F,...at([[1.965,.208],[2.085,.490],[2.125,.515],[3.0,.560],[3.10,.500],[2.24,.470],[2.09,.262],[2.88,.292],[3.12,.300],[3.00,.236]]));
    fill('#f3dc62',...at([[2.60,.533],[3.0,.557],[3.35,.545],[3.35,.480],[2.75,.462]]));
    fill('#e07a34',...at([[2.150,.405],[2.185,.460],[2.95,.486],[2.85,.432]]));
    fill(S,...at([[2.120,.345],[2.150,.398],[4.50,.432],[4.50,.405],[3.2,.388]]));fill(A,...at([[2.12,.322],[2.13,.345],[3.25,.386],[4.50,.405],[4.50,.394],[3.25,.366]]));
    fill('#8c2a20',...at([[2.090,.262],[2.115,.322],[3.25,.366],[4.50,.394],[4.50,.372],[3.25,.330],[2.75,.284]]));fill(G,...at([[2.10,.284],[2.108,.304],[3.25,.350],[4.50,.384],[4.50,.374],[3.25,.334]]));
   });
   tail(()=>{fill('#e4e7ec',[-1,.468],[1,.468],[1,.560],[-1,.560]);fill('#4f8ec8',[-1,.436],[1,.436],[1,.470],[-1,.470]);line('#8c2a20',.030,[-1,.420],[1,.420]);line(G,.016,[-1,.392],[1,.392]);});
  },
  // 加州海风: rolling waves in two blues and a low sun on the door.
  ({c,fill,disc,line,word,both,top,sides})=>{
   const B='#1468d0',L='#46b4f0',O='#ff8c3a';
   both(()=>{
    disc(O,.20,.400,.190);for(let i=0;i<4;i++)line('#e8ecef',.010+i*.004,[-.10,.440-i*.044],[.50,.440-i*.044]);
    for(const [k,y,q] of [[L,.330,.0],[B,.270,.35]])fill(k,...run(Array.from({length:15},(_,i)=>[-2.4+i*.343,y+(i%2?.055:-.035)+q*.02])),[2.4,0],[-2.4,0]);
    word('PACIFIC',1.72,.500,.070,B,{slant:1});
   });
   top(()=>sides(s=>{line(L,.026,[-2.1,s*.34],[-.75,s*.48]);line(B,.014,[-2.1,s*.39],[-.75,s*.53]);}));
  },
 ],
 demon:[
  // 零百一秒七: a white timing slip along the door and thin lines off the front wheel.
  ({fill,line,word,both,tail})=>{
   const W='#f4f3ee',K='#101318';
   both(()=>{
    fill(W,[-.72,.300],[1.02,.300],[1.02,.345],[-.72,.345]);fill(K,[-.72,.262],[1.02,.262],[1.02,.292],[-.72,.292]);
    word('REDLINE STRIP',.15,.3225,.030,K);
    word('170',.62,.560,.200,W,{slant:1});for(let i=0;i<5;i++)line(W,.007,[-.95,.470+i*.040],[.10-i*.070,.470+i*.040]);
    word('8.91 SEC',-.30,.720,.050,W,{slant:1});
   });
   tail(()=>word('LAUNCH',-.52,.640,.050,W,{slant:1}));
  },
  // 直线加速夜: acid flames streaming back over black.
  ({fill,line,word,both})=>{
   const Y='#e8ff3a',G='#46d83a',D='#1c5a24';
   both(()=>{
    for(const [c,o,k] of [[D,.0,1],[G,.012,.80],[Y,.024,.56]])fill(c,...run([[-2.30,.30+o],[-1.4,.27+o],[-.6,.29+o],[1.9*k,.31+o]]),...run([[1.9*k,.31+o],[.9*k,.40],[.35*k,.375],[1.30*k,.52],[.45*k,.555],[-.10,.50],[.60*k,.68],[-.30,.70-o],[-.95,.62-o],[-1.7,.68-o],[-2.30,.60-o]]));
    word('MIDNIGHT 170',1.15,.800,.044,Y,{slant:1});
   });
  },
 ],
 f100:[
  // 冲浪店送货车: a shop sign on the door, a board along the bed.
  ({c,fill,line,disc,word,both,top,sides})=>{
   const W='#efe6cf',O='#ff9a3a',R='#d8402a';
   both(()=>{
    disc(O,.0,.500,.170);for(let i=0;i<4;i++)line('#12809a',.012+i*.004,[-.18,.470-i*.036],[.18,.470-i*.036]);
    word('CHASE',-.0,.690,.060,W);word('SURF SHOP',.0,.225,.046,W);
    fill(W,...run([[.62,.70],[1.1,.735],[1.8,.735],[2.35,.70]]),...run([[2.35,.70],[1.8,.665],[1.1,.665],[.62,.70]]));line(R,.012,[.68,.70],[2.28,.70]);
   });
   top(()=>sides(s=>{line(R,.026,[.62,s*.40],[2.42,s*.40]);line(O,.026,[.62,s*.44],[2.42,s*.44]);line('#12809a',.026,[.62,s*.48],[2.42,s*.48]);}));
  },
 ],
 cobra:[
  // 毒蛇红白带: the ribbons alone (roadfinish.js), a fine script on the wing.
  ({word,both})=>{both(()=>word('CHASE',-.40,.700,.020,'#f2f0ea'));},
  // 黑金 427: gold ribbons, a roundel on the door and a gold pinstripe.
  ({line,word,roundel,both})=>{
   const G='#d8a83a',W='#f2efe4';
   both(()=>{roundel(.16,.560,.170,W,G,'#101318');line(G,.009,[-1.0,.330],[.85,.330]);line(G,.004,[-1.0,.350],[.85,.350]);});
  },
 ],
 javelin:[
  // 街头怪兽三色: the colours alone (roadfinish.js), a line of script behind the door.
  ({word,both})=>{both(()=>word('STREET SERIES',.10,.700,.030,'#101318'));},
  // 赛道火线: an orange spear along the flank, a roundel on the door.
  ({fill,line,word,roundel,both,top,sides})=>{
   const O='#ff7a1c',Y='#ffc23a',W='#f4f3ee';
   both(()=>{fill(O,[-2.2,.90],[-.6,.96],[2.1,1.08],[2.1,.98],[-.6,.88],[-2.2,.80]);line(Y,.014,[-2.2,.775],[-.6,.855],[2.1,.955]);roundel(.02,.900,.150,W,O,'#101318');});
   top(()=>sides(s=>{line(O,.050,[-.25,s*.16],[2.15,s*.16]);line(Y,.014,[-.25,s*.205],[2.15,s*.205]);}));
  },
 ],
 fleetline:[
  // 周日巡游: hand-laid pinstripes and scallops in gold and rose.
  ({fill,line,word,both,top,sides})=>{
   const G='#e8c060',P='#f08ab4';
   both(()=>{
    for(const [z,w] of [[-.58,.62],[.56,.44]])fill(P,...run([[z,.60],[z+w*.4,.585],[z+w,.500]]),...run([[z+w,.500],[z+w*.4,.545],[z,.54]]));
    line(G,.007,...run([[-.62,.80],[-.2,.79],[.3,.77],[.85,.70]]));line(G,.005,...run([[-.62,.48],[-.2,.50],[.3,.46],[.85,.40]]));
    word('DOMINGO',.18,.330,.066,G,{slant:1});
   });
   top(()=>sides(s=>{line(G,.008,...run([[-1.95,s*.05],[-1.6,s*.20],[-1.1,s*.32],[-.75,s*.46]]));line(P,.014,...run([[-1.95,s*.02],[-1.6,s*.12],[-1.1,s*.22],[-.75,s*.36]]));}));
  },
 ],
 bronco:[
  // 越野红白带: two cream ribbons to a matt patch before the screen.
  ({fill,top,sides})=>{const W='#e2d8c0',K='#0c0d10';top(()=>{sides(s=>fill(W,[-1.90,s*.115],[-1.18,s*.115],[-1.06,s*.300],[-1.06,s*.520],[-1.10,s*.520],[-1.24,s*.235],[-1.90,s*.235]));fill(K,[-1.155,-.120],[-1.035,-.300],[-1.035,-.560],[-.66,-.600],[-.66,.600],[-1.035,.560],[-1.035,.300],[-1.155,.120]);});},
  // 镀铬追逐版 21: black over the bonnet, red ribbons.
  ({fill,top,sides})=>{const K='#0c0d10',R='#b0141c';top(()=>{fill(K,[-1.90,-.42],[-1.10,-.60],[-.66,-.62],[-.66,.62],[-1.10,.60],[-1.90,.42]);sides(s=>fill(R,[-1.90,s*.030],[-1.10,s*.030],[-1.10,s*.150],[-1.90,s*.150]));});},
  // 沙漠黎明: bands of a sunrise over dunes along the doors.
  ({fill,line,both,top,sides})=>{
   const S=['#5c1a2a','#a8321e','#e8641c','#ffb04a','#ffe0a0'];
   both(()=>S.forEach((q,k)=>fill(q,...run([[-1.75,.86+k*.045],[-.8,.80+k*.045],[.1,.87+k*.045],[1.1,.80+k*.045],[1.95,.88+k*.045]]),...run([[1.95,.835+k*.045],[1.1,.755+k*.045],[.1,.825+k*.045],[-.8,.755+k*.045],[-1.75,.815+k*.045]]))));
   top(()=>sides(s=>S.slice(1).forEach((q,k)=>line(q,.030,[-1.88,s*(.10+k*.050)],[-.75,s*(.18+k*.060)]))));
  },
 ],
 huayra:[
  // 碳影流光: strakes of orange drawn out of the nose, over the wings and along the door.
  ({fill,line,word,both,top,sides})=>{
   const O='#ff6a1a',Y='#ffb04a',G='#5a616c';
   both(()=>{
    fill(O,...run([[-.62,.640],[.10,.560],[.80,.560],[1.70,.720]]),...run([[1.70,.690],[.80,.505],[.10,.505],[-.62,.622]]));
    line(Y,.009,...run([[-.62,.600],[.10,.470],[.80,.470],[1.70,.665]]));line(G,.006,...run([[-.62,.575],[.10,.435],[.80,.435],[1.70,.640]]));
    word('NOTTURNO',.02,.620,.040,O,{slant:1});
   });
   top(()=>sides(s=>{fill(O,...run([[-2.24,s*.20],[-1.70,s*.27],[-1.15,s*.43]]),...run([[-1.15,s*.50],[-1.70,s*.33],[-2.24,s*.23]]));line(Y,.009,...run([[-2.24,s*.17],[-1.70,s*.235],[-1.15,s*.39]]));line(O,.030,...run([[.95,s*.50],[1.5,s*.46],[2.2,s*.42]]));}));
  },
  // 三色赛道日 16: the Italian colours sweeping back from the front wheel, a number on the door.
  ({fill,line,word,roundel,both,top,sides})=>{
   const G='#0a7a43',R='#c3101a',K='#101318';
   both(()=>{
    for(const [q,o] of [[G,0],[R,-.092]])fill(q,...run([[-.70,.440+o],[.15,.375+o],[.95,.440+o],[1.75,.700+o]]),...run([[1.75,.632+o],[.95,.360+o],[.15,.300+o],[-.70,.395+o]]));
    roundel(-.10,.560,.140);word('PETRAXA',.47,.590,.036,K,{slant:1});
   });
   top(()=>{sides(s=>line(K,.008,...run([[-2.24,s*.150],[-1.70,s*.185],[-1.15,s*.26]])));fill(G,[-2.24,-.12],[-1.15,-.19],[-1.15,-.07],[-2.24,-.045]);fill(R,[-2.24,.12],[-1.15,.19],[-1.15,.07],[-2.24,.045]);});
  },
 ],
 p312:[
  // 赛道红 1 号: white discs with a plain figure one on the nose, both doors and the tail deck, a few small stickers.
  ({line,disc,word,both,top,plate})=>{
   const W='#f4f3ee',K='#0c0d10',Y='#f4c414';
   both(()=>{
    disc(W,-.215,.480,.196);word('1',-.215,.476,.250,K);
    disc(Y,.055,.560,.030);word('C',.055,.560,.030,K);disc(W,.445,.560,.034);disc('#c3101a',.445,.560,.026);disc(W,.445,.560,.014);
    disc(Y,1.780,.500,.058);word('VELTRIX',1.780,.500,.017,'#c3101a');
    disc('#1d5fc0',1.620,.660,.036);word('MIKAN',1.620,.660,.013,W);
    word('HELIOR',-1.70,.335,.026,W);
   });
   top(()=>{disc(W,-1.590,0,.215);word('1',-1.590,0,.250,K,{turn:-Math.PI/2});disc(W,1.500,-.060,.215);word('1',1.500,-.060,.250,K,{turn:Math.PI/2});});
  },
  // 深蓝私人车队 312: a broad yellow band from nose to tail and yellow boards for the number.
  ({fill,line,disc,word,both,top})=>{
   const Y='#ffd23a',W='#f4f3ee',B='#0a2c74';
   both(()=>{disc(Y,-.215,.480,.200);disc(W,-.215,.480,.180);word('312',-.215,.477,.140,B);line(Y,.014,[-.62,.315],[.60,.315]);word('SILIQA',.47,.560,.032,Y,{slant:1});});
   top(()=>{fill(Y,[-2.4,-.17],[2.4,-.17],[2.4,.17],[-2.4,.17]);for(const s of [-1,1])line(Y,.012,[-2.4,s*.205],[2.4,s*.205]);word('312',-1.590,0,.170,B,{turn:-Math.PI/2});word('312',1.500,0,.170,B,{turn:Math.PI/2});});
  },
  // 电镀红 25 号: the heritage set's car, white discs and a slim 25 on nose, flanks and tail.
  ({disc,word,both,top})=>{
   const W='#f4f3ee',K='#0c0d10';
   both(()=>{disc(W,-.215,.480,.196);word('25',-.215,.476,.200,K,{squash:.80});});
   top(()=>{disc(W,-1.590,0,.215);word('25',-1.590,0,.215,K,{turn:Math.PI/2,squash:.80});disc(W,1.500,-.060,.215);word('25',1.500,-.060,.215,K,{turn:-Math.PI/2,squash:.80});});
  },
 ],
 rockster:[
  // 雪夜星光: snowflakes over the roof.
  ({line,disc,top})=>{
   const W='#eef4ff',L='#8ab8f0';
   top(()=>{
    for(const [z,x,r] of [[-.95,-.32,.17],[-.42,.28,.21],[-.30,-.40,.10],[-1.12,.30,.10],[-.72,-.02,.08],[-.18,-.10,.07]])for(let k=0;k<6;k++){
     const a=k*Math.PI/3+z,u=[Math.cos(a),Math.sin(a)],n=[-u[1],u[0]];line(W,r*.09,[z,x],[z+u[0]*r,x+u[1]*r]);
     for(const q of [-1,1])line(W,r*.07,[z+u[0]*r*.55,x+u[1]*r*.55],[z+(u[0]*.80+q*n[0]*.24)*r,x+(u[1]*.80+q*n[1]*.24)*r]);
    }
    for(let k=0;k<40;k++)disc(k%3?L:W,-1.28+(k*.618%1)*1.30,-.60+(k*.377%1)*1.20,.006+.006*(k%3));
   });
  },
  // 姜饼 25: icing piped round the roof, sugar buttons and the date.
  ({line,disc,word,top})=>{
   const W='#fbf3e4',D=['#d3141c','#1f8a4a','#ffc21a'];
   top(()=>{
    for(const x of [-.56,.56]){const a=[];for(let k=0;k<=44;k++)a.push([-1.24+k*.028,x+.026*Math.sin(k*Math.PI/2)]);line(W,.018,...a);}
    word('25',-.62,0,.34,W,{turn:-Math.PI/2});
    for(let k=0;k<6;k++)for(const s of [-1,1])disc(D[(k+(s>0?1:0))%3],-1.12+k*.20,s*.42,.030);
   });
  },
 ],
 nova:[
  // 电镀水蓝白条: two broad white ribbons with a fine line round each, on the bonnet and the boot.
  ({fill,line,top,sides})=>{
   const W='#f4f3ee';
   top(()=>sides(s=>{for(const [a,b] of [[-2.035,-.815],[1.86,2.47]]){fill(W,[a,s*.036],[b,s*.036],[b,s*.262],[a,s*.262]);line(W,.006,[a,s*.020],[b,s*.020]);line(W,.006,[a,s*.280],[b,s*.280]);}}));
  },
  // 午夜烈焰: three layers of flame licking back from the front wheel over black.
  ({fill,line,word,both,top,sides})=>{
   const Y='#ffd23c',O='#ff7a1a',R='#b81c10';
   both(()=>{
    for(const [c,o,k] of [[R,0,1],[O,.014,.82],[Y,.030,.60]])fill(c,...run([[-2.2,.24+o],[-1.4,.62+o*.4],[-.95,.66],[-.5,.36+o],[1.55*k-.3,.30+o]]),...run([[1.55*k-.3,.30+o],[.55*k-.2,.40],[.10*k-.2,.40],[1.15*k-.2,.52],[.25*k-.2,.565],[-.30,.53],[.75*k-.2,.70-o*.3],[-.10*k-.2,.725-o*.6],[-.75,.70-o*.6],[-1.4,.78-o*.6],[-2.2,.72-o]]));
    word('350',.95,.275,.105,Y,{slant:1});
   });
   top(()=>sides(s=>{for(const [c,o,k] of [[R,0,1],[O,.02,.80],[Y,.04,.58]])fill(c,...run([[-2.10,s*(.06+o)],[-1.60,s*(.10+o)],[-1.60+.95*k,s*.16]]),...run([[-1.60+.95*k,s*.16],[-1.50,s*.24],[-1.55+.62*k,s*.34],[-1.60,s*.40],[-1.62+.75*k,s*.54],[-1.75,s*(.60-o)],[-2.10,s*(.62-o)]]));}));
  },
 ],
 p959:[
  // 沙海拉力: blue, red and gold ribbons climb from the nose to the tail over pearl, a number on the door.
  ({fill,line,word,roundel,both,top,tail,sides})=>{
   const B='#1c4fb8',R='#d3202a',G='#d8a02c',at=(o,w)=>[...run([[-2.0,.40+o],[-1.2,.50+o],[-.5,.40+o],[.5,.42+o],[1.1,.62+o],[2.1,.72+o]]),...run([[-2.0,.40+o+w],[-1.2,.50+o+w],[-.5,.40+o+w],[.5,.42+o+w],[1.1,.62+o+w],[2.1,.72+o+w]]).reverse()];
   both(()=>{fill(B,...at(-.075,.060));fill(R,...at(-.010,.040));fill(G,...at(.034,.022));roundel(-.02,.560,.150,PAPER,INK,INK);word('DUNE RALLY',.10,.330,.050,B,{slant:1});word('MIKAN',1.60,.500,.050,INK,{slant:1});});
   top(()=>{sides(s=>{fill(B,[-1.95,s*.30],[-.62,s*.44],[-.62,s*.54],[-1.95,s*.38]);line(R,.030,[-1.95,s*.27],[-.62,s*.41]);line(G,.016,[-1.95,s*.245],[-.62,s*.385]);});word('59',-1.18,0,.30,INK,{turn:-Math.PI/2});});
   tail(()=>word('DUNE RALLY',0,.420,.050,B,{slant:1}));
  },
  // 银箭晨雾: bands of mist in cool greys along the lower body, a thin teal thread above them.
  ({fill,line,both,top,sides})=>{
   both(()=>{for(const [k,q] of ['#3c4650','#5a6670','#7c8892'].entries())fill(q,...run([[-2.1,.20+k*.06],[-1.0,.30+k*.05],[0,.26+k*.05],[1.0,.40+k*.05],[2.1,.46+k*.05]]),...run([[2.1,.42+k*.05],[1.0,.35+k*.05],[0,.21+k*.05],[-1.0,.25+k*.05],[-2.1,.13+k*.06]]));line('#1a9a96',.010,...run([[-2.1,.40],[-1.0,.455],[0,.415],[1.0,.555],[2.1,.615]]));});
   top(()=>sides(s=>line('#1a9a96',.014,[-1.9,s*.20],[-.62,s*.30])));
  },
 ],
 ht:[
  // 五十胜 73: a works racer's red flash from the grille to the tail on white, number boards.
  ({fill,line,word,roundel,both,top,tail,sides})=>{
   const R='#d8301c',N='#17233f';
   both(()=>{fill(R,[-2.2,.62],[-.85,.62],[-.55,.47],[2.4,.47],[2.4,.60],[-.45,.60],[-.75,.745],[-2.2,.745]);line(N,.012,[-2.2,.600],[-.87,.600],[-.57,.450],[2.4,.450]);roundel(-.02,.560,.165,PAPER,INK,N);word('HAKO RACING',.62,.665,.044,N,{slant:1});});
   top(()=>{fill(R,[-.70,-.16],[2.5,-.16],[2.5,.16],[-.70,.16]);sides(s=>line(N,.014,[-.70,s*.190],[2.5,s*.190]));});
   tail(()=>word('MIKAN',0,.690,.045,N,{slant:1}));
  },
 ],
 fd:[
  // 山道新月: a thin moon on the door, ridges in blue dusk behind it and one bright line of road.
  ({c,fill,disc,line,word,both,top,sides,X,Y,metre})=>{
   const L='#7fe0ff',A='#26406e',B='#182c50';
   both(()=>{
    c.save();c.beginPath();c.arc(X(.02),Y(.560),.140*metre,0,Math.PI*2);c.arc(X(.075),Y(.585),.122*metre,0,Math.PI*2,true);c.fillStyle='#ffe9a8';c.fill('evenodd');c.restore();
    fill(A,...run([[-2.2,.30],[-1.5,.46],[-.8,.32],[-.1,.40],[.6,.30],[1.3,.52],[1.8,.44],[2.3,.58]]),[2.3,0],[-2.2,0]);fill(B,...run([[-2.2,.18],[-1.2,.30],[-.4,.22],[.5,.27],[1.3,.36],[2.3,.38]]),[2.3,0],[-2.2,0]);
    line(L,.012,...run([[-2.2,.36],[-1.2,.42],[-.6,.26],[.2,.33],[.8,.24],[1.4,.46],[2.3,.50]]));
    for(let i=0;i<26;i++)disc('#eaf6ff',-1.8+(i*.618%1)*3.6,.60+(i*.377%1)*.24,.003+(i%3)*.0022);
    word('13',1.72,.655,.095,L,{slant:1});word('TOUGE CLUB',-.30,.200,.036,L,{slant:1});
   });
   top(()=>sides(s=>line(L,.012,...run([[-1.85,s*.06],[-1.5,s*.22],[-1.1,s*.16],[-.62,s*.36]]))));
  },
 ], f499:[
  // 电镀赛车红 24 号: the three colours of the flag in one broad band, over the roof and pods and down
  // the flanks to the sill, black pinstripes before and behind it; number on the nose and the doors.
  // (this car is longer than the sheet: roadpaint.js and the shader both draw it an eighth smaller)
  ({fill,line,disc,word,both,top})=>{
   const W='#f6f5f0',G='#1c9a58',R='#c4121a',K='#141013';
   both(()=>{
    // along the band: a = metres behind its leading edge, h = height; steeper up on the canopy
    const at=(a,h)=>[a+(h>.66?-.02-(h-.66)*1.0:.36*(.66-h)/.26-.02),h];
    const strip=(c,a,b)=>fill(c,...[1.2,.66,.40,.10].map(h=>at(a,h)),...[.10,.40,.66,1.2].map(h=>at(b,h)));
    strip(W,.120,.640);strip(G,.165,.235);strip(R,.560,.600);
    for(const a of [.005,.040,.075,.690,.725,.760])strip(K,a,a+.017);
    word('24',-.735,.350,.128,W,{squash:1.25});
   });
   top(()=>{
    // straight across the pods, a shallow vee over the roof
    const strip=(c,a,b)=>{const q=[[-1.2,0],[-.46,0],[-.40,-.10],[0,-.42],[.40,-.10],[.46,0],[1.2,0]];fill(c,...q.map(([x,o])=>[a+o,x]),...q.map(([x,o])=>[b+o,x]).reverse());};
    strip(W,.120,.640);strip(G,.165,.235);strip(R,.560,.600);for(const a of [.005,.040,.075,.690,.725,.760])strip(K,a,a+.017);
    disc(W,-2.216,0,.270);disc(R,-2.216,0,.260);disc(W,-2.216,0,.252);word('24',-2.216,0,.200,R,{turn:Math.PI/2,squash:1.35});
   });
  },
  // 摩德纳黄箭 99: black arrowheads pointing down the road and a number board on each flank.
  ({fill,line,word,roundel,both,top,sides})=>{
   const K='#15171b',W='#f6f5f0';
   both(()=>{for(const [z,w] of [[.10,.26],[.48,.13],[.72,.06]])fill(K,[z,.42],[z+.40,.90],[z+.40+w,.90],[z+w,.42],[z+.40+w,.05],[z+.40,.05]);word('99',-.735,.350,.128,K,{squash:1.2,slant:1});word('ROTOR',1.86,.600,.050,K,{slant:1});});
   top(()=>{sides(s=>line(K,.030,[-2.55,s*.34],[-1.40,s*.30]));fill(K,[-2.50,0],[-2.10,.20],[-1.98,.20],[-2.36,0],[-1.98,-.20],[-2.10,-.20]);for(const [z,w] of [[.10,.26],[.48,.13]])fill(K,[z,0],[z+.40,1.2],[z+.40+w,1.2],[z+w,0],[z+.40+w,-1.2],[z+.40,-1.2]);});
  },
 ],
 p4:[
  // 镀铬红白条: red edged with white from nose to roof, brush strokes of red, white and black over the
  // wings, checks over the rear wheels.
  ({fill,line,word,both,top,sides})=>{
   const W='#f6f5f0',R='#d8281c',K='#121316';
   both(()=>{
    // the strokes come down off the haunch and run out over the wheel arch
    fill(K,...run([[.34,.600],[.70,.720],[1.10,.790],[1.60,.760],[2.10,.700]]),...run([[2.10,.640],[1.60,.690],[1.10,.735],[.74,.660],[.34,.585]]));
    fill(R,...run([[.42,.640],[.66,.742],[1.00,.812]]),...run([[1.00,.790],[.70,.708],[.42,.628]]));
    const arc=(c,a0,a1,r0,r1)=>{const p=(a,r)=>[1.20+r*Math.cos(a),.325+r*Math.sin(a)];fill(c,...Array.from({length:7},(_,i)=>p(a0+(a1-a0)*i/6,r0)),...Array.from({length:7},(_,i)=>p(a1+(a0-a1)*i/6,r1)));};
    arc(W,2.75,2.30,.365,.455);arc(K,2.30,2.02,.365,.455);arc(W,2.02,1.62,.365,.455);arc(R,1.62,1.28,.365,.455);
    word('VELTRIX',.545,.462,.026,K);fill(W,[.660,.500],[.740,.500],[.700,.430]);fill(R,[.678,.490],[.722,.490],[.700,.452]);
   });
   top(()=>{
    fill(W,[-2.4,-.200],[.42,-.200],[.42,.200],[-2.4,.200]);fill(R,[-2.4,-.095],[.42,-.095],[.42,.095],[-2.4,.095]);
    sides(s=>{
     // nose: black tongues either side of the stripe, stripes over each front wing
     fill(K,...run([[-2.04,s*.225],[-1.72,s*.235],[-1.54,s*.270]]),...run([[-1.50,s*.430],[-1.66,s*.560],[-1.90,s*.545],[-2.06,s*.420]]));
     fill(W,...run([[-1.86,s*.560],[-1.50,s*.600],[-1.05,s*.640],[-.82,s*.700]]),...run([[-.82,s*.760],[-1.10,s*.740],[-1.50,s*.735],[-1.80,s*.720]]));
     fill(R,...run([[-1.74,s*.630],[-1.45,s*.660],[-1.05,s*.690],[-.76,s*.770]]),...run([[-.76,s*.800],[-1.05,s*.760],[-1.45,s*.735],[-1.72,s*.700]]));
     // tail: white between two black strokes along each haunch, red where they start
     fill(K,...run([[.46,s*.560],[.90,s*.520],[1.40,s*.500],[2.05,s*.560]]),...run([[2.05,s*.640],[1.40,s*.575],[.90,s*.590],[.46,s*.600]]));
     fill(W,...run([[.46,s*.600],[.90,s*.590],[1.40,s*.575],[2.05,s*.640]]),...run([[2.05,s*.740],[1.40,s*.700],[.90,s*.690],[.46,s*.650]]));
     fill(K,...run([[.60,s*.690],[.90,s*.690],[1.40,s*.700],[2.05,s*.740]]),...run([[2.05,s*.840],[1.40,s*.800],[.95,s*.780],[.60,s*.740]]));
     fill(R,...run([[.44,s*.640],[.70,s*.650],[.96,s*.700]]),...run([[.96,s*.760],[.70,s*.720],[.44,s*.700]]));
    });
   });
  },
  // 长夜黄灯 67: a yellow nose band and discs for a night race.
  ({fill,line,word,roundel,both,top})=>{
   const Y='#ffd23a',W='#f6f5f0',K='#121316';
   both(()=>{roundel(-.30,.440,.150,W,K,Y);line(Y,.012,[-1.0,.235],[.62,.235]);word('SILIQA',.545,.470,.034,Y,{slant:1});});
   top(()=>{fill(Y,[-2.4,-1.2],[-1.92,-1.2],[-1.92,1.2],[-2.4,1.2]);fill(Y,[-2.4,-.10],[.42,-.10],[.42,.10],[-2.4,.10]);for(const s of [-1,1])line(Y,.012,[-1.92,s*.140],[.42,s*.140]);roundel(-1.30,0,.190,W,K,Y);});
  },
 ],
 supra:[
  // 午夜高架 97: two ribbons of light drawn along the flank, a number board on the door.
  ({line,fill,word,roundel,both,top,sides})=>{
   const A='#7de8b0',B='#e8f7ee';
   both(()=>{
    fill(A,...run([[-2.2,.430],[-1.3,.500],[-.4,.520],[.6,.600],[1.4,.740],[2.2,.800]]),...run([[2.2,.770],[1.4,.690],[.6,.555],[-.4,.490],[-1.3,.478],[-2.2,.418]]));
    fill(B,...run([[-2.2,.395],[-1.3,.455],[-.4,.470],[.6,.520],[1.4,.640],[2.2,.720]]),...run([[2.2,.708],[1.4,.624],[.6,.506],[-.4,.458],[-1.3,.444],[-2.2,.388]]));
    roundel(-.10,.560,.150,B,INK,A);word('VELTRIX',.32,.330,.042,B,{slant:1});
   });
   top(()=>sides(s=>{line(A,.016,[-2.1,s*.36],[-1.3,s*.44],[-.75,s*.48]);line(B,.007,[-2.1,s*.32],[-1.3,s*.40],[-.75,s*.44]);}));
  },
 ],
 itr:[
  // 电镀钴蓝: a small word and a red initial low behind the doors, as on the casting.
  ({fill,line,word,both})=>{
   both(()=>{word('ROTOR',.660,.300,.034,'#f4f3ee',{slant:1});word('X',.815,.308,.070,'#d8281c',{slant:1});});
  },
  // 环道十二号: a white band down the flank with number boards.
  ({fill,line,word,roundel,both,top,sides})=>{
   const W='#f4f3ee';
   both(()=>{
    fill(W,[-2.3,.225],[-.10,.225],[1.30,.395],[2.3,.395],[2.3,.300],[1.45,.300],[.10,.110],[-2.3,.110]);
    line(W,.008,[-2.3,.245],[-.12,.245],[1.28,.418],[2.3,.418]);roundel(.02,.560,.150,W,INK,INK);word('MIKAN',.62,.560,.056,W,{slant:1});
   });
   top(()=>{sides(s=>line(W,.030,[-2.1,s*.20],[-.80,s*.30]));roundel(-1.32,0,.170,W,INK,INK);});
  },
 ],
 e36:[
  // 电镀雪山白: three slanted bars in blue, violet and red over the rear wing and along the sill.
  ({fill,line,word,roundel,both,top,sides})=>{
   const C=['#4aa3df','#2b2f86','#d8281c'];
   both(()=>{
    C.forEach((c,i)=>{fill(c,[.52+i*.17,.10],[.92+i*.17,1.1],[1.07+i*.17,1.1],[.67+i*.17,.10]);line(c,.012,[-2.2,.355-i*.032],[.60+i*.15,.355-i*.032]);});
    roundel(-.10,.690,.120,'#f4f3ee',INK,INK);
   });
   top(()=>C.forEach((c,i)=>fill(c,[-2.4,.12+i*.10],[2.4,.12+i*.10],[2.4,.21+i*.10],[-2.4,.21+i*.10])));
  },
 ],
 etype:[
  // 晨雾赛道 64: green over cream, as a club racer of its day: a nose band, number discs, one stripe.
  ({line,fill,word,roundel,both,top,sides})=>{
   const V='#0b4a30',W='#f7f3e8';
   both(()=>{fill(V,[-2.3,.1],[-1.86,.1],[-1.80,.9],[-2.3,.9]);line('#c8a24a',.010,[-1.835,.1],[-1.775,.9]);roundel(.36,.560,.165,W,INK,V);word('HELIOR',-.60,.300,.040,V,{slant:1});});
   top(()=>{fill(V,[-2.3,-.9],[-1.80,-.9],[-1.80,.9],[-2.3,.9]);sides(s=>line(V,.020,[-1.80,s*.075],[2.3,s*.075]));roundel(-1.30,0,.180,W,INK,V);});
  },
 ],
 e46:[
  // 电镀焰心红: three bars slanting back over the rear wing, the same three down the left of the bonnet,
  // number boards on the doors and the lid, small words along the sill.
  ({c,fill,line,word,both,top,X,Y,metre})=>{
   const C=['#e23a34','#1668c8','#a9d8ef'],W='#f6f5f0';
   const board=(x0,x1,y0,y1)=>{fill(INK,[x0,y0],[x1,y0],[x1,y1],[x0,y1]);fill(W,[x0+.010,y0+.010],[x1-.010,y0+.010],[x1-.010,y1-.010],[x0+.010,y1-.010]);};
   both(()=>{
    C.forEach((c,i)=>{const o=i*.195;fill(c,[.14+o,.05],[.335+o,.05],[.735+o,1.02],[.540+o,1.02]);});
    board(-.690,-.330,.385,.800);fill(INK,[-.680,.672],[-.340,.672],[-.340,.680],[-.680,.680]);word('3',-.510,.530,.225,INK);
    C.forEach((c,i)=>fill(c,[-.572+i*.030,.700],[-.545+i*.030,.700],[-.505+i*.030,.770],[-.532+i*.030,.770]));
    fill(W,[-.985,.215],[-.720,.215],[-.720,.285],[-.985,.285]);word('MIKAN',-.852,.250,.050,'#b0141c');word('VELTRIX',-.500,.250,.040,W,{slant:1});word('CHASE',-.180,.250,.040,W,{slant:1});
   });
   top(()=>{
    C.forEach((c,i)=>{const o=.330+.105*(2-i);fill(c,[-2.075+.10*(2-i)*.42,-o],[-.86,-o-.020],[-.86,-o-.125],[-2.045+.10*(2-i)*.42,-o-.105]);});
    const s=Math.sin(.16),k=Math.cos(.16),p=(a,b)=>[-1.560+a*k-b*s,.235+a*s+b*k],box=(q,...r)=>fill(q,...r.map(([a,b])=>p(a,b)));
    box(INK,[-.200,-.165],[.200,-.165],[.200,.165],[-.200,.165]);box(W,[-.190,-.155],[.190,-.155],[.190,.155],[-.190,.155]);box(INK,[.080,-.155],[.088,-.155],[.088,.155],[.080,.155]);
    word('3',...p(-.055,0),.215,INK,{turn:-Math.PI/2+.16});
   });
  },
  // 凤凰黄昏 46: evening bands across the gold, thin over thick, and a pair of peaks on the doors.
  ({fill,line,word,both,top,sides})=>{
   const D='#3a0f2c',R='#a82a1c';
   both(()=>{for(const [c,w,y] of [[D,.050,.330],[D,.026,.386],[R,.014,.424]])line(c,w,[-2.4,y],[2.4,y+.050]);fill(D,[-.70,.45],[-.42,.70],[-.30,.60],[-.12,.76],[.24,.47]);word('BAHN 46',.86,.660,.060,D,{slant:1});});
   top(()=>{line(D,.075,[-2.4,0],[2.4,0]);sides(s=>line(R,.014,[-2.4,s*.066],[2.4,s*.066]));});
  },
 ],
 gt40:[
  // 亮黑银双条: two silver stripes from nose to tail, white discs with a black two, a silver band low
  // along the sides with a word in it (made up).
  ({fill,line,disc,word,both,top,sides})=>{
   const S='#b9bcc0',W='#f7f6f2';
   both(()=>{
    fill(S,[-.80,.205],[.80,.205],[.80,.310],[-.80,.310]);line(INK,.005,[-.80,.294],[.80,.294]);line(INK,.005,[-.80,.222],[.80,.222]);word('CHASE',-.655,.258,.052,INK);
    disc(W,-.310,.445,.245);word('2',-.310,.445,.360,INK);
   });
   top(()=>{
    sides(s=>fill(S,[-2.4,s*.014],[2.4,s*.014],[2.4,s*.122],[-2.4,s*.122]));
    disc(W,-1.190,0,.205);word('2',-1.190,0,.300,INK,{turn:-Math.PI/2});
    disc(W,1.700,.560,.215);word('2',1.700,.560,.310,INK,{turn:Math.PI/2});
   });
  },
  // 湖光长夜 6: pale blue with one broad orange band, dark-edged, and white discs.
  ({fill,line,word,roundel,both,top,sides})=>{
   const O='#f07a18',N='#12294e',W='#f7f6f2';
   both(()=>{fill(O,[-.80,.205],[.80,.205],[.80,.310],[-.80,.310]);line(N,.008,[-.80,.314],[.80,.314]);roundel(-.310,.480,.190,W,INK,N);});
   top(()=>{fill(O,[-2.4,-.150],[2.4,-.150],[2.4,.150],[-2.4,.150]);sides(s=>line(N,.014,[-2.4,s*.160],[2.4,s*.160]));});
  },
 ],
 charger:[
  // 黑蜂尾带 69: a white band round the tail between two thin ones, a thin line along the flanks.
  ({fill,line,word,both,top})=>{
   const W='#f2efe6',P='#e8285c';
   both(()=>{fill(W,[1.98,.2],[2.18,.2],[2.18,1.1],[1.98,1.1]);line(P,.020,[1.930,.2],[1.930,1.1]);line(P,.020,[2.230,.2],[2.230,1.1]);line(W,.008,[-2.4,.745],[1.90,.745]);word('CHASER 440',.10,.500,.060,W,{slant:1});});
   top(()=>{fill(W,[1.98,-1.1],[2.18,-1.1],[2.18,1.1],[1.98,1.1]);line(P,.020,[1.930,-1.1],[1.930,1.1]);line(P,.020,[2.230,-1.1],[2.230,1.1]);});
  },
 ],
 cobrar:[
  // 电镀眼镜蛇红: plain, but for a black word across the rear bumper (made up).
  ({word,tail})=>{tail(()=>{word('CHASER',0,.572,.082,INK);});},
  // 公路雷暴 300: two broad blue stripes over the car, a bolt along each side, the figure on the doors.
  ({fill,line,word,both,top,tail,sides})=>{
   const B='#173f9e',R='#d8281c';
   both(()=>{fill(B,[-1.30,.330],[.10,.360],[-.02,.450],[1.70,.500],[1.95,.560],[.30,.560],[.42,.470],[-1.30,.390]);line(R,.010,[-1.30,.312],[.12,.342]);word('300',-.30,.640,.170,B,{slant:1});});
   top(()=>sides(s=>{fill(B,[-2.4,s*.060],[2.4,s*.060],[2.4,s*.260],[-2.4,s*.260]);line(R,.010,[-2.4,s*.285],[2.4,s*.285]);}));
   tail(()=>{word('CHASER',0,.572,.082,B);});
  },
 ],
 typhoon:[
  // 雪线救援 92: a slanting block of orange behind the doors, black edged, with the figure ahead of it.
  ({fill,line,word,both,top,tail,sides})=>{
   const O='#e8570c',K='#15171b';
   both(()=>{fill(O,[.33,.54],[.72,.54],[1.00,1.02],[.61,1.02]);fill(K,[.76,.54],[.82,.54],[1.10,1.02],[1.04,1.02]);word('92',-.30,.680,.190,K,{slant:1});word('REDLINE',-.390,.420,.048,K,{slant:1});});
   top(()=>{fill(O,[-1.72,-.30],[-1.06,-.44],[-1.06,.44],[-1.72,.30]);word('92',-1.360,0,.300,K,{turn:-Math.PI/2});sides(s=>line(K,.022,[-1.74,s*.33],[-1.05,s*.475]));});
   tail(()=>{word('REDLINE',-.34,.640,.070,K,{slant:1});word('92',.46,.640,.090,O,{slant:1});});
  },
 ],
 ss454:[
  // 加州青彩带: two violet lines and a blue one along the bed, the blue sweeping up over the front wheel
  // in a long ribbon with a second, shorter one under it.
  ({fill,line,word,both})=>{
   const V='#8b4fd6',B='#2f7fe0',L='#58c4ea';
   both(()=>{
    for(const y of [.612,.650])line(V,.017,[2.60,y],[-.02,y]);
    line(L,.034,[2.60,.520],[-.20,.520]);line(B,.012,[2.60,.502],[-.20,.502]);
    // the long ribbon
    fill(L,[-.10,.500],[-.30,.500],[-.46,.700,-.74,.830,-1.32,.836],[-2.05,.770],[-1.34,.856],[-.62,.858,-.28,.740,.02,.500]);
    line(B,.013,[-.30,.500],[-.46,.700,-.74,.826,-1.32,.834],[-2.05,.768]);line(B,.013,[.02,.500],[-.28,.740,-.62,.862,-1.34,.858],[-2.05,.776]);
    // the short one, with the violet lines cut off against it
    for(const y of [.612,.650])line(V,.017,[-.700,y],[-.930,y]);
    fill(B,[-.510,.500],[-.700,.500],[-.760,.640,-.900,.750,-1.22,.800],[-.760,.780,-.600,.660,-.510,.500]);
    line(L,.010,[-.700,.500],[-.760,.640,-.900,.750,-1.22,.800]);line(L,.010,[-.510,.500],[-.600,.660,-.760,.780,-1.22,.800]);
    word('454',2.250,.860,.070,B,{slant:1});word('RLC',2.010,.860,.070,V,{slant:1});
   });
  },
  // 电镀樱桃红: thin gold lines along the shoulder, and the figure on the bed side.
  ({line,word,both,top,sides})=>{
   const G='#d8b05a';
   both(()=>{line(G,.010,[-2.05,.720],[-.95,.760],[2.60,.760]);line(G,.005,[-2.05,.700],[-.95,.738],[2.60,.738]);word('454',2.05,.850,.080,G,{slant:1});});
   top(()=>sides(s=>line(G,.008,[-2.1,s*.20],[-1.02,s*.30])));
  },
 ],
 sr5:(()=>{
  // Two ribbons that come down behind the door's shut line, turn forward and run on to the nose.
  const ribbons=(A,B,K)=>({fill,line,word,both})=>both(()=>{
   const v=[[-.105,1.272],[-.277,.870,-.292,.826,-.350,.826],[-1.897,.826]],w=[[-.377,1.272],[-.503,.900,-.516,.866,-.575,.866],[-1.897,.866]],u=[[-.620,1.272],[-.641,.960,-.641,.905,-.700,.905],[-1.897,.905]];
   fill(A,...v,[-1.897,.859],[-.575,.859],[-.523,.859,-.510,.893,-.384,1.272]);
   fill(B,...w,[-1.897,.900],[-.700,.900],[-.648,.900,-.646,.950,-.626,1.272]);
   for(const p of [v,w,u])line(K,.010,...p);
   word('REDLINE',-.930,1.066,.026,K,{slant:1});word('4X4',-1.130,1.066,.046,K,{slant:1});
  });
  return [ribbons('#f2a81c','#f2a81c','#14161a'),ribbons('#ffc23a','#7c1206','#14161a'),
   // 深夜越野黑: three bands, yellow to red, along the whole flank and up over the bed.
   ({fill,both})=>both(()=>{['#ffc21c','#f0761a','#d02a18'].forEach((c,i)=>{const y=1.090-i*.050;fill(c,[-1.897,y],[.560,y],[.900,y+.150],[2.32,y+.150],[2.32,y+.108],[.915,y+.108],[.575,y-.042],[-1.897,y-.042]);});}),
  ];
 })(),
 brookwood:(()=>{
  // Scallops: broad ribbons with a drawn gold edge, along the flanks and in long frames on the lids.
  const scallops=(A,L,E)=>({fill,line,both,top,sides,word})=>{
   const D=x=>(1048-x)*.005081-2.1775,H=y=>(467-y)*.005081,q=p=>p.map((v,i)=>i%2?H(v):D(v));
   const ribbon=(w,...pts)=>{const P=pts.map(q);line(E,w+.022,...P);line(A,w,...P);};
   both(()=>{
    ribbon(.056,[1052,367],[900,366],[846,368,846,411,790,411],[440,411],[404,410,410,363,320,363],[252,363,240,402,122,405]);
    ribbon(.050,[500,352],[812,357],[826,358,818,370],[790,409]);
    fill(A,q([410,351]),q([512,347]),q([512,358]));fill(A,q([130,401]),q([60,412]),q([130,410]));
    fill(E,q([1036,338]),q([870,325,500,331]),q([250,342,100,343]),q([100,350]),q([250,354,500,346]),q([870,343,1036,338]));
    fill(A,q([1020,338]),q([870,328,500,334]),q([250,344,104,345]),q([104,348]),q([250,351,500,343]),q([870,340,1020,338]));
    line(L,.018,q([506,369]),q([796,372]),q([774,397]),q([530,400]));
    line(A,.026,q([132,362]),q([190,360,216,369]),q([196,392,128,398]));line(E,.007,q([132,358]),q([196,356,222,369]),q([200,396,128,402]));
   });
   top(()=>sides(s=>{
    const at=(d,x)=>[d-2.1775,s*x],rib=(c,w,...p)=>{if(c===A)line(E,w+.020,...p);line(c,w,...p);};
    // roof: a long frame each side of the middle, a hooked line between
    rib(A,.040,at(3.70,.215),at(2.18,.215),at(2.06,.545),at(4.18,.520),at(4.32,.235),at(3.80,.250));
    rib(L,.014,at(3.60,.330),at(2.32,.330),at(2.27,.440),at(3.40,.430));
    rib(A,.032,at(4.02,.085),at(1.97,.085),at(2.07,.250));fill(E,at(4.40,.075),at(3.70,.150),at(3.72,.128));
    // bonnet: one large frame, a thinner one inside it
    rib(A,.046,at(1.02,.560),at(.225,.540),at(.170,.110),at(1.02,.060));
    rib(L,.016,at(.96,.455),at(.345,.440),at(.300,.200),at(.90,.165));fill(E,at(1.04,.150),at(.62,.150),at(.62,.158));
   }));
  };
  return [scallops('#74e4fa','#e2f8fb','#d0a040'),scallops('#e58fe0','#fbe3f8','#d8b25a')];
 })(),
 impala:(()=>{
  // Gold pinstripe along the flank, framed bars above the sill, stepped bars between leaf outlines on both lids.
  const lines=(E,Y)=>({fill,line:draw,word,both,top,sides,disc})=>{
   const line=(c,w,...p)=>draw(c,w,...bend(p));
   const G='#dba82c',S=d=>d-2.2415;
   const frame=(a,b,y0,y1,bars,w=.0105)=>{const r=.034;line(E,w,[S(a+r),y0],[S(b-r),y0],[S(b),y0,S(b),y0+r],[S(b),y1-r],[S(b),y1,S(b-r),y1],[S(a+r),y1],[S(a),y1,S(a),y1-r],[S(a),y0+r],[S(a),y0,S(a+r),y0]);for(const [p,q] of bars)fill(Y,[S(p),y0+.036],[S(q),y0+.036],[S(q),y1-.036],[S(p),y1-.036]);};
   both(()=>{
    fill(G,[S(.012),.578],[S(1.6),.594],[S(3.6),.596],[S(5.16),.578],[S(5.16),.612],[S(3.6),.634],[S(1.6),.632],[S(.012),.612]);
    frame(1.255,3.340,.166,.284,[[1.305,1.520],[1.610,2.100],[2.190,2.735],[2.850,3.270]]);
    frame(4.220,5.060,.200,.290,[]);fill(Y,[S(4.275),.230],[S(5.005),.236],[S(5.005),.262],[S(4.275),.262]);
    line(E,.0105,[S(3.350),.176],[S(3.470),.314,S(3.753),.314],[S(4.036),.314,S(4.170),.200]);fill(Y,[S(3.520),.226],[S(3.940),.226],[S(3.900),.260],[S(3.560),.260]);
    disc(G,S(4.905),.462,.034);disc(E,S(4.905),.462,.020);word('CHASER',S(4.690),.462,.036,G);
   });
   top(()=>{
    // (from the point near the nose, or the tail, back to the glass: at(u, x), u from 0 to 1)
    for(const [d0,d1] of [[.42,1.33],[5.02,4.08]]){const at=(u,x)=>[S(d0+(d1-d0)*u),x];
     line(G,.012,at(0,0),at(1,0));
     // three fingers a side, each a rounded outline with bars in it, the outer ones shorter
     sides(s=>{for(const [x,u0,u1,b] of [[.082,.03,.97,[[.09,.30],[.35,.60],[.65,.90]]],[.196,.14,.90,[[.20,.40],[.45,.63],[.68,.84]]],[.306,.30,.80,[[.36,.54],[.59,.74]]]]){
      const h=.046,e=(u,v)=>at(u,s*(x+v-.050*((u-.55)/.45)**2)),r=.055;
      line(E,.0105,e(u0+r,-h),e((u0+u1)/2,-h),e(u1-r,-h),[...e(u1,-h),...e(u1,0)],[...e(u1,h),...e(u1-r,h)],e((u0+u1)/2,h),e(u0+r,h),[...e(u0,h),...e(u0,0)],[...e(u0,-h),...e(u0+r,-h)]);
      for(const [p,q] of b)fill(Y,e(p,-.017),e(q,-.017),e(q,.017),e(p,.017));}
     });}
   });
  };
  return [lines('#f0604c','#f8bc28'),lines('#7fb4f0','#f8d060')];
 })(),
 monte:(()=>{
  // Ribbons that follow the wings: over the front wheel and down across the door, over the rear one to the tail,
  // tapering to a point, with a framed wedge behind each wheel; the same bands run over lids and roof.
  const ribbons=(N,L,W)=>({fill:paint,line:draw,both,top,sides})=>{
   const line=(c,w,...p)=>draw(c,w,...bend(p)),fill=(c,...p)=>paint(c,...bend(p));
   const S=d=>d-2.373,q=p=>p.map((v,i)=>i%2?v:S(v)),P=pts=>pts.map(q);
   const fore=[[.215,.655],[.55,.672],[.95,.672],[1.45,.612],[2.10,.466],[2.70,.330],[3.02,.262]],aft=[[3.115,.330],[3.170,.460],[3.300,.560],[3.480,.622],[3.78,.652],[4.20,.640],[4.70,.600],[5.12,.560]];
   // (off: how far under the crest; both sets close up towards their point)
   const ribbon=(pts,o,w,col,keep)=>{const p=run(pts,8),m=p.length,at=(i,v)=>{const a=p[Math.max(0,i-1)],b=p[Math.min(m-1,i+1)],l=Math.hypot(b[0]-a[0],b[1]-a[1]),k=v*keep(i/(m-1))/l;return [S(p[i][0]+(b[1]-a[1])*k),p[i][1]-(b[0]-a[0])*k];};
    fill(col,...p.map((_,i)=>at(i,o)),...p.map((_,i)=>at(m-1-i,o+w)));};
   const f=t=>1-.86*smoothd((t-.42)/.58),a=t=>.62+.38*smoothd(t/.4);
   both(()=>{
    // front corner: the bands turn down ahead of the wheel
    for(const [o,w,col] of [[0,.013,W],[.018,.052,N],[.075,.013,W],[.092,.036,L],[.134,.022,N]]){
     ribbon(fore,o,w,col,f);
     const x=.215-.115+o,y=.655-o;fill(col,...P([[x+.115-o*0,y],[x,y,x,y-.100],[x+.012,.190],[x+.012+w,.190],[x+w,y-.100],[x+w,y-w,x+.115,y-w]]));
    }
    for(const [o,w,col] of [[0,.012,W],[.017,.046,N],[.068,.012,W],[.084,.030,L],[.119,.020,N]])ribbon(aft,o,w,col,a);
    const wedge=(p,k)=>{fill(N,...P(p));const cx=p.reduce((s,v)=>s+v[0],0)/p.length,cy=p.reduce((s,v)=>s+v[1],0)/p.length,sh=(v,m)=>[cx+(v[0]-cx)*(1-m*.22),cy+(v[1]-cy)*(1-m)];fill(W,...P(p.map(v=>sh(v,k))));fill(L,...P(p.map(v=>sh(v,k+.14))));};
    // the sail behind the small window: a framed wedge
    fill(W,...P([[3.145,.905],[3.160,1.130],[3.300,1.110],[3.620,.905]]));fill(N,...P([[3.160,.915],[3.174,1.118],[3.292,1.098],[3.590,.915]]));fill(L,...P([[3.200,.945],[3.208,1.085],[3.280,1.066],[3.480,.945]]));
    wedge([[1.315,.415],[1.60,.392],[2.10,.318],[2.62,.236],[1.360,.232]],.20);
    wedge([[4.300,.226],[4.440,.402],[4.80,.392],[5.060,.366],[5.060,.232]],.18);
   });
   top(()=>{
    fill(N,...P([[.16,0],[.16,.330],[.40,.395],[1.56,.560],[1.60,.400],[1.60,0]]));fill(N,...P([[.16,0],[.16,-.330],[.40,-.395],[1.56,-.560],[1.60,-.400],[1.60,0]]));
    fill(N,...P([[2.30,-.52],[3.36,-.52],[3.36,.52],[2.30,.52]]));fill(N,...P([[3.94,-.62],[5.02,-.60],[5.02,.60],[3.94,.62]]));
    line(W,.007,...P([[.18,0],[1.58,0]]));
    sides(s=>{
     line(W,.011,...P([[1.58,s*.535],[.42,s*.372],[.19,s*.335,.19,s*.270],[.19,s*.120],[.19,s*.045,.40,s*.045],[1.58,s*.050]]));
     line(L,.028,...P([[1.56,s*.440],[.56,s*.300],[.36,s*.265,.36,s*.200],[.36,s*.105,.56,s*.105],[1.56,s*.130]]));
     line(W,.007,...P([[1.56,s*.350],[.74,s*.235],[.60,s*.170,.78,s*.165],[1.56,s*.200]]));
     // roof: long narrow loops, open at the front
     for(const [x,w,e,col] of [[.470,.012,3.33,W],[.415,.026,3.24,L],[.350,.010,3.34,W],[.270,.024,3.12,L],[.205,.010,3.34,W],[.130,.022,3.20,L],[.060,.010,3.34,W]])line(col,w,...P([[2.32,s*(x-.03)],[2.60,s*x],[e,s*(x+.012)]]));
     // boot: a leaf in the middle, loops outside it
     line(W,.012,...P([[3.96,s*.560],[4.60,s*.545],[4.98,s*.530,4.98,s*.400],[4.98,s*.270,4.70,s*.300],[4.05,s*.420]]));line(L,.030,...P([[3.98,s*.490],[4.62,s*.470],[4.86,s*.450,4.86,s*.390],[4.86,s*.350,4.66,s*.375],[4.10,s*.460]]));
     line(W,.010,...P([[3.98,s*.055],[4.20,s*.060,4.36,s*.150],[4.52,s*.240,4.66,s*.120],[4.76,s*.040,4.92,s*.004]]));line(L,.020,...P([[4.00,s*.150],[4.22,s*.170,4.34,s*.235],[4.50,s*.300,4.66,s*.225]]));
     fill(L,...P([[4.40,0],[4.46,s*.075,4.60,s*.045],[4.68,s*.020,4.74,0]]));fill(W,...P([[4.90,s*.03],[4.82,s*.10,4.84,s*.19],[4.90,s*.12,4.96,s*.10]]));
    });
   });
  };
  return [ribbons('#124a6c','#7fdcd6','#dff6f4'),ribbons('#2c1258','#e08ad0','#f6dcf0'),
   // 糖果苹果红 75: fine gold lines over the crests, a number on the door.
   ({line,word,both,top,sides})=>{const G='#e6b84a',S=d=>d-2.373;both(()=>{for(const o of [.030,.052])line(G,o<.04?.012:.006,...run([[.12,.625],[.55,.660],[.95,.668],[1.45,.612],[2.10,.470],[2.75,.320]].map(([d,y])=>[S(d),y-o])));for(const o of [.030,.052])line(G,o<.04?.012:.006,...run([[3.20,.480],[3.38,.590],[3.62,.655],[3.95,.672],[4.50,.640],[5.12,.590]].map(([d,y])=>[S(d),y-o])));word('75',S(2.20),.640,.130,G,{slant:1});});
    top(()=>sides(s=>{line(G,.012,[S(.16),s*.330],[S(1.56),s*.500]);line(G,.006,[S(.16),s*.300],[S(1.56),s*.465]);line(G,.012,[S(3.96),s*.560],[S(5.05),s*.540]);}));}];
 })(),
 wagon:(()=>{
  // The door of a farm truck: a red disc with its number, the farm's name round and under it.
  const S=d=>d-2.105,R='#b3221c',W='#f4ead0';
  return [({both,disc,word,line})=>{both(()=>{const x=S(1.705),y=1.190;disc(R,x,y,.150);disc(W,x,y,.134);disc(R,x,y,.122);word('52',x,y+.004,.150,W);word('MULE CREEK',x,.985,.052,R);word('FARM & FEED',x,.915,.036,R);line(R,.008,[x-.26,1.045],[x+.26,1.045]);});}];
 })(),
 w200:(()=>{
  // The figure at the end of the bed and on one corner of the lid, a red band across it.
  const S=d=>d-2.514,K='#15171b',W='#eeeeea',R='#d01c20';
  const figure=({word,fill},x,y,h,turn=0)=>{for(const [k,c] of [[1.16,W],[1,K]])word('413',x,y,h*k,c,{turn});if(!turn){fill(R,[x-.020,y-h*.56],[x+.020,y-h*.56],[x+.020,y+h*.56],[x-.020,y+h*.56]);}else fill(R,[x-.018,y-h*.80],[x+.018,y-h*.80],[x+.018,y+h*.80],[x-.018,y+h*.80]);};
  return [d=>{d.both(()=>figure(d,S(5.220),1.330,.140));d.top(()=>figure(d,S(.430),.690,.150,-Math.PI/2));},
   // 山地白红线: a red band along the belt over a thin black one.
   d=>{d.both(()=>{d.fill(R,[S(.02),1.262],[S(5.60),1.262],[S(5.60),1.312],[S(.02),1.312]);d.line(K,.010,[S(.02),1.246],[S(5.60),1.246]);figure(d,S(5.220),1.410,.115);});}];
 })(),
 c10:(()=>{
  // The broad panel between the mouldings, and a small name on the front wing.
  const panel=W=>({fill,word,both})=>both(()=>{const S=d=>d-2.1775;fill(W,[S(.050),.333],[S(4.695),.333],[S(4.695),.731],[S(.050),.731]);word('CHASER',S(1.235),.655,.030,'#15171b',{slant:1});});
  return [panel('#eef0f1'),panel('#ece2c8')];
 })(),
 g63:[
  // 越野白彩带 44: three bands that run back along the doors and climb behind them, a number on the front door.
  ({line,word,both})=>{
   both(()=>{['#f0a81c','#e4601a','#b81c2a'].forEach((c,i)=>{const o=i*.062;line(c,.052,[-2.1,1.130-o],[.62,1.130-o],[1.05,1.130-o,1.16,1.360-o,1.46,1.420-o]);line(c,.052,[1.46,1.420-o],[2.4,1.420-o]);});word('44',-.300,.890,.150,'#17181b',{slant:1});});
  },
 ],
 boss302:[
  // 亮黄黑曲棍条: a black band along the flank that turns up behind the front wheel, thin lines beside it;
  // over the bonnet a black middle with its own ribbons, squared off across the cowl to the wings.
  ({fill,line,word,both,top,sides})=>{
   const K='#0e0f11';
   both(()=>{const S=d=>d-.985-1.3715;
    fill(K,[S(5),.356],[S(1.620),.356],[S(1.365),.735],[S(1.595),.735],[S(1.745),.424],[S(5),.424]);
    line(K,.009,[S(5),.336],[S(1.590),.336],[S(1.320),.735]);line(K,.009,[S(5),.442],[S(1.765),.442],[S(1.622),.735]);
    word('302',S(1.455),.785,.068,K,{slant:1});});
   top(()=>sides(s=>{const S=d=>d-.985-1.3715;fill(K,[S(.02),0],[S(.02),s*.165],[S(1.60),s*.165],[S(1.60),0]);
    for(const x of [.186,.212])line(K,.011,[S(.02),s*x],[S(1.60),s*x]);
    fill(K,[S(.02),s*.234],[S(.02),s*.318],[S(1.385),s*.318],[S(1.385),s*.90],[S(1.500),s*.90],[S(1.500),s*.234]);
    line(K,.009,[S(.02),s*.336],[S(1.362),s*.336],[S(1.362),s*.90]);line(K,.009,[S(1.523),s*.234],[S(1.523),s*.90]);}));
  },
  // 纯白赛车 302: bonnet and lower flank in dark blue, a black number on a white disc.
  ({fill,line,word,roundel,both,top,sides})=>{
   const B='#12295e',R='#d0201a';
   both(()=>{fill(B,[-2.5,.10],[2.5,.10],[2.5,.400],[-2.5,.400]);line(R,.020,[-2.5,.420],[2.5,.420]);roundel(-.020,.640,.190,'#f7f7f5',INK,INK);});
   top(()=>sides(s=>{fill(B,[-2.35,0],[-2.35,s*.42],[-.82,s*.62],[-.82,0]);line(R,.018,[-2.35,s*.445],[-.82,s*.645]);}));
  },
 ],
 ss69:[
  // 象牙白橙条 96: two broad orange bands over bonnet and tail, a thin line beside each, a number on the door.
  ({fill,line,word,both,top,sides})=>{
   const O='#e8500c',K='#17181b';
   both(()=>{word('96',-.120,.700,.200,K);line(O,.022,[-2.4,.300],[2.4,.300]);});
   top(()=>sides(s=>{fill(O,[-2.4,s*.085],[2.4,s*.085],[2.4,s*.330],[-2.4,s*.330]);line(O,.014,[-2.4,s*.362],[2.4,s*.362]);}));
  },
 ],
 mcf1:[
  // 石墨黑双橙条 98: two bands over the car, a line along the flank, a number on the door.
  ({fill,line,word,both,top,sides})=>{
   const O='#f07a12';
   both(()=>{word('98',-.300,.520,.190,O,{slant:1});line(O,.016,[-2.4,.205],[2.4,.205]);});
   top(()=>sides(s=>fill(O,[-2.5,s*.045],[2.5,s*.045],[2.5,s*.150],[-2.5,s*.150])));
  },
 ],
 jesko:[
  // 电镀灰钛橙线: one thread of orange from the beak to the tail, two more along the roof that turn back in the sails.
  ({line,word,both,top,sides})=>{
   const O='#f08a10';
   both(()=>word('VELTRIX',-.560,.735,.040,'#1a1b1e',{slant:1}));
   top(()=>{line(O,.020,[-2.45,0],[-1.10,0]);line(O,.020,[-.72,0],[-.24,0]);line(O,.018,[1.885,0],[2.60,0]);
    sides(s=>line(O,.017,[-.28,s*.205],[.10,s*.225],[.36,s*.258],[.70,s*.320],[.98,s*.385,1.10,s*.425],[1.06,s*.470,.92,s*.475],[.55,s*.520]));});
  },
  // 冰川白双橙线 106: two bands from beak to tail, a number on the door.
  ({fill,line,word,both,top,sides})=>{
   const O='#ee7a10',K='#17181b';
   both(()=>{word('106',-.330,.520,.190,K,{slant:1});line(O,.030,[-2.4,.205],[2.4,.205]);});
   top(()=>sides(s=>{fill(O,[-2.5,s*.050],[2.6,s*.050],[2.6,s*.190],[-2.5,s*.190]);line(K,.010,[-2.5,s*.210],[2.6,s*.210]);}));
  },
 ],
 tradesman:[
  // 电镀铜橙提基花纹: a yellow frieze of carved blocks along each flank (flowers, leaves, waves, teeth and
  // squared spirals, drawn for this car), a row of keys above it and another by the sill.
  ({c,fill,line,disc,both})=>{
   const Y='#f0b014',K='#4a1604',T='#34d8b4',D='#c04c0a';
   both(()=>{
    const box=(z,w,y0,y1)=>(u,v)=>[z+u*w,mixd(y0,y1,v)],poly=(p,c,...q)=>fill(c,...q.map(([u,v])=>p(u,v)));
    const key=(p,c,w,turn=0)=>line(c,w,...[[.08,.06],[.08,.92],[.92,.92],[.92,.22],[.32,.22],[.32,.66],[.66,.66],[.66,.44]].map(([u,v])=>turn?p(1-u,1-v):p(u,v)));
    for(const [y,h,n] of [[1.060,.080,46],[.480,.070,46]])for(let i=0;i<n;i++)key(box(-2.12+i*.0935,.080,y,y+h),D,.0095,i%2);
    fill(Y,[-2.15,.700],[2.13,.700],[2.13,.985],[-2.15,.985]);
    const flower=p=>{poly(p,K,[0,0],[1,0],[1,1],[0,1]);
     for(let i=0;i<5;i++){const a=i*Math.PI*.4+Math.PI/2,at=(r,o)=>p(.5+r*Math.cos(a)-o*Math.sin(a),.5+r*Math.sin(a)+o*Math.cos(a)),n=8,half=t=>.142*Math.sin(Math.PI*t**1.25)**.8;
      fill(Y,...Array.from({length:n+1},(_,k)=>at(.07+.42*k/n,half(k/n))),...Array.from({length:n},(_,k)=>at(.49-.42*k/n,-half(1-k/n))));line(K,.0055,at(.16,0),at(.38,0));}
     for(let i=0;i<5;i++){const a=i*Math.PI*.4+Math.PI/2;line(T,.010,p(.5,.5),p(.5+.10*Math.cos(a),.5+.10*Math.sin(a)));}};
    const leaf=p=>{poly(p,K,[0,0],[1,0],[1,1],[0,1]);fill(T,p(.06,.06),[...p(.02,.62),...p(.42,.98),...p(.95,.95)],[...p(.98,.45),...p(.62,.02),...p(.06,.06)]);line(K,.007,p(.06,.06),p(.92,.92));
     for(let i=0;i<5;i++){const t=.20+i*.15;line(K,.0075,p(t,t),p(t+.02,t+.34*(1-Math.abs(t-.5))));line(K,.0075,p(t,t),p(t+.34*(1-Math.abs(t-.5)),t+.02));}};
    const waves=p=>{for(const [v,c] of [[.88,T],[.70,K],[.52,D]])line(c,.026,...Array.from({length:9},(_,i)=>p(i/8,v+(i%2?.06:-.06))));for(let i=0;i<4;i++)poly(p,i%2?K:T,[i*.25+.01,.38],[i*.25+.24,.38],[i*.25+.125,.02]);};
    const keys=(p,c)=>{for(const [u,v,k] of [[0,0,0],[.52,0,1],[0,.52,1],[.52,.52,0]])key((a,b)=>p(u+a*.48,v+b*.48),c,.013,k);};
    const teeth=p=>{for(let i=0;i<4;i++)poly(p,i%2?T:K,[.04,i*.25+.02],[.04,i*.25+.23],[.94,i*.25+.125]);};
    const sun=p=>{for(let i=0;i<3;i++)line(i%2?K:T,.022,p(.02+i*.16,.02),[...p(.02+i*.16,.60-i*.08),...p(.50,.98-i*.16),...p(.98,.98-i*.16)]);poly(p,K,[.56,.04],[.96,.04],[.96,.44]);};
    const row=[[leaf,.27],[teeth,.10],[flower,.27],[waves,.28],[p=>keys(p,K),.27],[sun,.24],[teeth,.10],[leaf,.27],[p=>keys(p,T),.27],[flower,.27],[waves,.28],[leaf,.27],[p=>keys(p,K),.27],[teeth,.10],[flower,.27],[sun,.24],[waves,.28],[teeth,.10],[p=>keys(p,T),.12]];
    let z=-2.13;for(const [draw,w] of row){draw(box(z,w-.018,.716,.969));z+=w;}
    for(const y of [.700,.985])line(K,.007,[-2.15,y],[2.13,y]);
    // (the arches stay in the body's colour, right up to their rounded edge)
    c.globalCompositeOperation='destination-out';disc(K,-1.3845,.345,.505);disc(K,1.3845,.358,.518);c.globalCompositeOperation='source-over';
   });
  },
  // 日落公路 77: four bands from cream to red that run level, then climb behind the doors to the tail.
  ({line,word,both})=>{
   both(()=>{['#f4e2b0','#f6b52a','#ee7a1c','#c8301a'].forEach((c,i)=>{const o=i*.058;line(c,.050,[-2.3,.900-o],[.30,.900-o],[.80,.900-o,.90,1.20-o,1.40,1.30-o]);line(c,.050,[-2.3,.900-o],[2.3,.900-o]);});word('HELIOR 77',-.35,.560,.080,'#f4e2b0',{slant:1});});
  },
 ],
 cuda:[
  // 奶油白侧标 340: a black hockey stick along the flank that climbs over the hip, and a black bonnet.
  ({fill,line,word,both,top,sides})=>{
   const K='#101114';
   both(()=>{fill(K,[-1.02,.800],[.62,.800],[.90,.815,1.10,.880],[1.32,1.05],[1.50,1.05],[1.20,.845,1.00,.742],[.70,.742],[-1.02,.742]);line(K,.010,[-1.02,.722],[.74,.722]);word('340',-.66,.560,.090,K,{slant:1});});
   top(()=>sides(s=>fill(K,[-2.06,0],[-2.06,s*.62],[-.94,s*.65],[-.94,0])));
  },
 ],
 fox93:[
  // 暗夜双白条 107: two white bands from nose to wing, a number on the door, a made-up word along the strip.
  ({fill,line,word,both,top,sides})=>{
   const W='#f4f2ec';
   both(()=>{word('107',-.060,.690,.240,W,{slant:1});word('REDLINE',.600,.560,.052,W,{slant:1});line(W,.007,[-2.4,.835],[2.4,.835]);});
   top(()=>sides(s=>fill(W,[-2.4,s*.060],[2.4,s*.060],[2.4,s*.260],[-2.4,s*.260])));
  },
 ],
 miura:[
  // 米兰黑腰线 70: the flanks black below a thin white line, a white disc on the door, a word (made up) on the sill of the tail.
  ({fill,line,word,roundel,both,top,sides})=>{
   const W='#f7f6f2';
   both(()=>{fill(INK,[-2.4,.10],[2.4,.10],[2.4,.395],[-2.4,.395]);line(W,.010,[-2.4,.409],[2.4,.409]);roundel(-.060,.480,.180,W,INK,INK);word('HELIOR',.440,.300,.058,W);});
   top(()=>sides(s=>{line(INK,.050,[-1.75,s*.030],[-.90,s*.030]);line(INK,.050,[-.55,s*.030],[.62,s*.030]);}));
  },
 ],
 lincoln:[
  // 礼宾白金腰线 61: two fine gold lines along the flank and down the lids, a small number behind the front wheel.
  ({line,word,both,top,sides})=>{
   const G='#b8923a';
   both(()=>{line(G,.010,[-2.4,.700],[2.5,.700]);line(G,.004,[-2.4,.682],[2.5,.682]);word('61',-1.16,.590,.110,G,{slant:1});});
   top(()=>sides(s=>{line(G,.010,[-2.1,s*.30],[-.92,s*.42]);line(G,.004,[-2.1,s*.32],[-.92,s*.44]);line(G,.010,[1.25,s*.42],[2.6,s*.42]);}));
  },
 ],
 s964:[
  // 铜条: two copper stripes down the bonnet with a black field between them, a band of copper along the doors
  // and a small shield on each.
  ({fill,line,word,both,top,sides})=>{
   const Q='#6e3016',K='#07100c',R='#b01c14',W='#e8e4d8';
   both(()=>{fill(Q,[-.98,.362],[-.98,.282],[.92,.282],[.92,.362]);line(K,.0045,[-.98,.352],[.92,.352]);line(K,.0045,[-.98,.292],[.92,.292]);word('VELTRIX',-.02,.322,.046,K,{});
    fill(W,[-.055,.700],[.055,.700],[.055,.640],[0,.590],[-.055,.640]);fill(R,[-.044,.690],[.044,.690],[.044,.668],[-.044,.668]);fill(R,[-.044,.644],[.044,.644],[0,.604]);});
   top(()=>{fill(K,[-1.86,-.150],[-.72,-.235],[-.72,.235],[-1.86,.150]);sides(s=>fill(Q,[-1.86,s*.150],[-.72,s*.235],[-.72,s*.400],[-1.86,s*.300]));});
  },
 ],
 mangusta:[
  // 23: a black bonnet with a number plate and white bars, plates on the doors, a black sill with a made-up word.
  ({fill,line,word,both,top,sides})=>{
   const K='#0a0b0c',W='#f4f3ee',R='#c4231c';
   both(()=>{fill(K,[-1.02,.10],[1.02,.10],[1.02,.385],[-1.02,.385]);word('VELTRIX',.150,.312,.080,W,{slant:1});
    fill(W,[-.300,.400],[-.010,.400],[-.010,.690],[-.300,.690]);fill(R,[-.265,.632],[-.045,.632],[-.045,.678],[-.265,.678]);word('23',-.155,.515,.170,K,{});word('REDLINE',-.155,.655,.026,W,{});
    fill('#2f74b8',[-.560,.560],[-.480,.560],[-.480,.690],[-.560,.690]);word('S',-.520,.625,.070,W,{});
    word('REDLINE',.560,.625,.034,R,{});fill(W,[.470,.545],[.655,.545],[.655,.590],[.470,.590]);word('CHASER',.562,.567,.026,R,{});fill(K,[.480,.490],[.645,.490],[.645,.530],[.480,.530]);word('SLAB 61',.562,.510,.022,W,{});});
   top(()=>{fill(K,[-2.30,-.605],[-.72,-.614],[-.72,.614],[-2.30,.605]);
    fill(W,[-1.42,-.170],[-1.10,-.170],[-1.10,.170],[-1.42,.170]);fill(R,[-1.16,-.130],[-1.110,-.130],[-1.110,.130],[-1.16,.130]);word('23',-1.290,0,.175,K,{turn:-Math.PI/2});
    for(let j=0;j<13;j++)line(W,.0065,[-1.80+j*.0255,-.185],[-1.80+j*.0255,.185]);});
  },
 ],
 // 落日彩条: a thin line from the lamps to the doors that opens into three bands round the tail.
 willys:[
  // 白焰: white flames in a gold line round the wheels, stars, two words of our own on the door, a tree on the boot.
  ({fill,line,word,both,tail,sides})=>{
   const W='#f7f5ee',Y='#f2b41c',star=(x,y,r)=>{for(let k=0;k<4;k++){const a=k*Math.PI/4,q=k%2?r*.66:r;line('#f0eef0',.0065,[x-q*Math.cos(a),y-q*Math.sin(a)],[x+q*Math.cos(a),y+q*Math.sin(a)]);}};
   const flame=(c,o)=>{
    // over the front wheel, blown back to the door
    fill(c,[-1.690-o,.52],[-1.690-o,.700,-1.560,.845+o,-1.330,.868+o],[-1.100,.880+o,-1.000,.830+o,-.905,.752+o],[-.850,.710,-.760,.724,-.690+o,.760],[-.740,.700,-.800,.690-o,-.822,.668],[-.780,.640,-.700,.650,-.640+o,.680],[-.690,.610,-.760,.610-o,-.800,.578],[-.780,.545,-.700,.560,-.636+o,.590],[-.680,.500,-.800,.470,-.840,.400],[-1.05,.400],[-1.05,.52]);
    // and over the rear one, licking along the tail
    fill(c,[.700-o,.400],[.720-o,.700,.900,.905+o,1.180,.980+o],[1.390,1.020+o,1.530,.930,1.600+o,.965],[1.560,.880,1.500,.870-o,1.480,.840],[1.560,.800,1.680,.850,1.750+o,.830],[1.700,.760,1.610,.760-o,1.600,.715],[1.680,.670,1.790,.720,1.880+o,.660],[1.820,.610,1.740,.620-o,1.730,.575],[1.800,.530,1.900,.570,1.990+o,.500],[1.900,.480,1.850,.460,1.800,.400]);};
   both(()=>{flame(Y,.016);flame(W,0);
    word('MIDNIGHT',.060,.935,.074,'#c81420',{slant:1});word('MIDNIGHT',.054,.941,.074,W,{slant:1});
    word('SLEIGH',.120,.748,.170,'#7c0810',{squash:1.02});word('SLEIGH',.112,.757,.162,Y,{squash:1.04});
    for(const [x,y,r] of [[-.42,1.02,.050],[-.34,.86,.036],[-.42,.70,.044],[-.28,.58,.034],[-.06,.55,.040],[.18,.54,.034],[.42,.58,.044],[.55,.72,.036],[.50,.90,.052],[.66,1.00,.036],[.40,1.06,.034],[.86,1.06,.042],[-.50,.56,.030]])star(x,y,r);});
   tail(()=>{const T='#2fb8a0',O='#e89a20';line(O,.010,[0,.985],[0,.640]);
    for(let j=0;j<6;j++){const y=.950-j*.050,w=.060+j*.036;sides(x=>{line(j%2?O:T,.010,[0,y+.030],[x*w*.45,y+.004,x*w*.8,y-.020,x*w,y-.052]);line(T,.008,[x*w,y-.052],[x*w*.7,y-.060,x*w*.35,y-.040,x*.01,y-.034]);});}
    sides(x=>{line(O,.010,[x*.012,.690],[x*.080,.650,x*.120,.680,x*.070,.705]);});star(0,.990,.036);});
  },
 ],
 ford32:[
  // 扑克牌: a hand of four cards fanned out on the cowl, a word of our own on the plate.
  ({fill,line,word,both,tail})=>{
   both(()=>{const card=(x,y,a,red,n)=>{const c=Math.cos(a),s=Math.sin(a),p=(u,v)=>[x+u*c-v*s,y+u*s+v*c],q=(...l)=>l.flatMap((_,i)=>i%2?[]:p(l[i],l[i+1]));
     fill('#1a1a1c',q(-.043,-.060),q(.043,-.060),q(.043,.060),q(-.043,.060));fill('#f8f7f2',q(-.040,-.057),q(.040,-.057),q(.040,.057),q(-.040,.057));
     const k=red?'#d81e24':'#17171a',S=(u,v,r)=>{red?fill(k,q(u,v-r),q(u-r*1.5,v+r*.2,u-r*.9,v+r*1.3,u,v+r*.5),q(u+r*.9,v+r*1.3,u+r*1.5,v+r*.2,u,v-r)):fill(k,q(u,v+r*1.1),q(u-r*.6,v+r*.3,u-r*1.4,v-r*.2,u-r*.7,v-r*.6),q(u-r*.2,v-r*.7,u-r*.1,v-r*.4,u-r*.3,v-r*1.1),q(u+r*.3,v-r*1.1),q(u+r*.1,v-r*.4,u+r*.2,v-r*.7,u+r*.7,v-r*.6),q(u+r*1.4,v-r*.2,u+r*.6,v+r*.3,u,v+r*1.1));};
     S(.004,-.006,.020);S(-.027,.032,.007);line(k,.004,p(-.031,.042),p(-.027,.052),p(-.023,.042));void n;};
    card(-.452,.800,.20,0);card(-.412,.818,.10,1);card(-.366,.830,0,0);card(-.316,.834,-.12,1);});
   tail(()=>{fill('#1a5f9c',[-.134,.738],[.134,.738],[.134,.862],[-.134,.862]);word('LUCKY',0,.834,.026,'#f4f2ea');word('32 V8',0,.778,.066,'#f6d84a');});
  },
 ],
 // A pale panel along the flank between the wheels, a thin line over it, a script on the front wing.
 eldorado:['#f4f2ec','#d0a340'].map(W=>({fill,line,word,both})=>{const S=d=>d-2.544;both(()=>{
  fill(W,[S(1.425),.625],[S(3.640),.625],[S(3.560),.560,S(3.520),.500,S(3.505),.430],[S(1.560),.430],[S(1.550),.500,S(1.500),.560,S(1.425),.625]);
  line(W,.020,[S(1.390),.656],[S(3.690),.656]);word('Ruby Line',S(1.640),.778,.070,W,{slant:1});line(W,.007,[S(1.480),.728],[S(1.800),.728]);});}),
 // Two contour lines climbing along the tub.
 mb44:[({line,word,both})=>{both(()=>{for(const o of [0,.030])line('#f0ece0',.012,[-.20,.90+o],[.10,.90+o],[.28,1.02+o],[.46,.98+o],[.70,1.30+o],[1.46,1.30+o]);word('104',-.250,1.130,.075,'#f0ece0');});}],
 // Two cream lines round the shoulder of cab and sleeper, a broad one and a fine one.
 // A black band from the rear wheel that turns up behind the front one and runs back thin along the door; the scoop in black.
 // A band along the flank, broad from the tail to the door, then a step up to a thin line that runs on to the nose; two bands
 // 1: a white nose into which the body's colour licks forward in round-ended tongues edged with blue; a white roof; a made-up
 // 1: a black roof, a gold line along the flank, a row of gold bulbs low down with stars over it, black runs edged with the same
 // Flames licking back from the front wheels and over the bonnet, deep red in a white edge, a made-up name on a red shield on the
 // White over black with a band of colour between them, pale flames low on the flanks, two long panels of flame on the bonnet and
 // 1: a dark band that climbs from the bumper over the front wheel and thins to a point behind the door, a thin line low down; 2: the same,
 // 1: flames that start in yellow behind the front wheel and stream back along the flank in orange and red, a plain roundel over a strip of
 // 1: a red slab from the door to the tail, a flaming shield low on the doors, thin pale strokes that curl round the wheels; 2: the
 // 1: thin black licks that twist back from the lamp to the end of the door, yellow tongues and a round badge on the black cover; 2: one
 // Flames in one metal: they pour back from the nose over the bonnet and the wings, and forward again from the tail along the foot of the
 // A second colour over the wings, along the sills and in two hooks before the back wheel; skewed chequers on the door and the haunch, a
 // Red panels with a dark edge: arrows over the nose, a mark like an arrow cut in half on the hood, a long bent bar on the door that runs into
 // 1: a white roof, white over the bonnet and the tail with a pair of bands left in it, a red pennant along the doors, thin lines behind it
 // 1: a pair of yellow bands edged in blue whose ends break up into flames, a yellow line along the sill, a badge of our own on the tail;
 // 1: ghost flames, thin pale lines round darker tongues along the flanks, over the lid and the cover of the bed; 2: a broad dark band on
 // 1: flames a shade darker than the car with a pale edge, out of the front wheel and along the door; 2: two round eyes on the door with a word
 // 1: flames in fine lines over the hind half, a black sweep of flame from the nose to the middle; 2: broad ribbons that bend down behind the
 // 1: black flames in a silver line along the box, the high side and the roof; 2: two pairs of white stripes on the roof, broken by the light
 // 1: a heap of bones and skulls along the sill that climbs to the tail, one long fellow asleep on it with his arm over the front wheel;
 // 1: an orange front that breaks into black licks before the hind wheel, silver flames on the leaf, orange licks on the lid and on the roof;
 // 1: a white face that breaks into yellow-edged licks, a second burst under the sweep, a white roof with a badge of its own; 2: the house only; 3: the
 // Two broad stripes between thin red lines from the nose to the tail, a slanted white banner with a made-up name on the flank, a number on the
 // Flames drawn in a pale line over a darker ground along the doors: tongues that run back from the front wing, closed drops between them.
 // 1: grey above the wings, a green roof, a bed of yellow flames under the band, edged licks all over the bonnet; 2: the two tones only; 3: the same
 // 1: a dark wave down the flank with a pale crest, a word and a number in an oval, a silver patch with a ring on the roof; 2 and 3: the same in
 // A coloured nose that runs back to a point over the engine, pinstripes along its edge, a band down each flank; an arrow with a tail of sparks on the
 // The dinner car: a flat black back and foot with streaks of green, white and silver; then the first issue's stripe that rounds the haunch and
 // The painter's limousine: the dinner's pink and black brush strokes on the lid, a gold pin line, camouflage flames over roof and nose,
 // The hero's colours without his signs: a target of split rings round a bolt on the lid, stripes on the tail, a band along the flank. The club's
 // white car has blue along the waist and foot, panels of white edged in red round each wheel.
 patriot:(()=>{const S=d=>d-2.210,q=l=>l.map((v,i)=>i%2?v:S(v)),R='#c41c1c',W='#f2f1ec',B='#123c86';
  const target=({disc,fill,line},W2)=>{const c=S(.740);disc(R,c,0,.560);disc(W2,c,0,.440);disc(R,c,0,.320);disc(B,c,0,.205);
    for(let j=0;j<8;j++){const a=(j+.5)*Math.PI/4;line(B,.022,[c+.330*Math.cos(a),.330*Math.sin(a)],[c+.436*Math.cos(a),.436*Math.sin(a)]);}
    fill(W2,[c-.160,-.030],[c+.030,-.090],[c+.004,-.018],[c+.160,.030],[c-.030,.090],[c-.004,.018]);};
  const tail=({fill},l)=>{for(const [c,a,b] of l)for(const k of [-1,1])fill(c,[S(3.64),k*a],[S(3.64),k*b],[S(4.40),k*b*1.22],[S(4.40),k*a*1.22]);};
  return [d=>{const {both,top,fill,line}=d;
   top(()=>{target(d,W);tail(d,[[R,0,.070],[R,.190,.330],[R,.440,.540]]);fill(B,[S(2.42),-.22],[S(2.42),.22],[S(2.72),0]);for(const k of [-1,1])fill(B,...[[.16,k*.760],[.50,k*.800],[1.50,k*.770],[1.50,k*1.0],[.16,k*1.0]].map(q));});
   both(()=>{fill(B,...[[.44,.20],[.44,.880],[1.40,.940],[2.20,.915],[2.60,.975],[3.40,1.040],[4.44,1.110],[4.44,.20]].map(q));
    const f=[[.10,.440],[.08,.780],[.50,.850,1.10,.860,2.10,.836],[2.20,.780,2.16,.600,2.02,.520],[1.70,.450,1.30,.420,1.04,.300],[.90,.260],[.40,.280]].map(q),r=[[2.86,.480],[2.80,.700,2.84,.860,3.00,.900],[3.30,.990,3.80,1.020,4.26,1.010],[4.34,.900,4.34,.700,4.24,.520],[3.90,.440,3.40,.400,3.10,.300]].map(q);
    for(const p of [f,r]){fill(W,...p);line(R,.030,...p,p[0]);}});},
  d=>{const {both,top,fill,line}=d;
   top(()=>{target(d,'#c8ccd2');tail(d,[[R,0,.360],[W,.070,.230]]);});
   both(()=>{const f=[[.60,.840],[1.40,.850],[2.30,.846],[2.66,.900],[2.90,.960],[3.60,1.010],[4.36,1.020],[4.34,.800],[3.90,.790],[3.80,.850],[3.10,.850],[2.86,.740],[2.70,.690],[2.56,.690],[2.46,.770],[1.96,.790],[1.86,.740],[1.66,.740],[1.60,.800],[.60,.820]].map(q);fill(R,...f);line('#0a0c20',.010,...f,f[0]);});},
  d=>{const {both,top,fill}=d;
   top(()=>{target(d,W);tail(d,[[W,0,.080],[R,.080,.220],[W,.220,.350],[R,.350,.470]]);});
   both(()=>fill(W,...[[1.46,.780],[2.70,.760],[2.90,.860],[3.40,.960],[4.30,.970],[4.30,.930],[3.44,.920],[2.98,.830],[2.76,.720],[1.46,.750]].map(q)));},
  null];})(),
 // copper scrap along the flank.
 sentinel:[({both,fill,line,top,word})=>{const S=d=>d-3.000,q=l=>l.map((v,i)=>i%2?v:S(v)),K='#141316',P='#e0408c',W='#f4f2f0';
   top(()=>{for(const k of [-1,1]){fill(K,[S(.16),k*.10],[S(.50),k*.44,S(.86),k*.60,S(1.24),k*.66],[S(1.26),k*.44],[S(.90),k*.42,S(.60),k*.26,S(.16),k*.10]);fill(P,[S(.30),k*.06],[S(.62),k*.24,S(.92),k*.36,S(1.26),k*.38],[S(1.26),k*.24],[S(.90),k*.24,S(.62),k*.14,S(.30),k*.06]);line(W,.014,[S(.22),k*.09],[S(.60),k*.27,S(.92),k*.40,S(1.27),k*.41]);}
    for(const k of [-1,1])line(P,.016,[S(2.40),k*.565],[S(4.40),k*.565]);});
   both(()=>{line(K,.022,...[[1.42,.400],[2.6,.420,4.2,.470,5.66,.500]].map(q));line(P,.012,...[[1.42,.372],[2.6,.392,4.2,.440,5.66,.468]].map(q));word('DINNER RUN 2002',S(4.90),.615,.105,K,1.05);});},
  ({both,line,top})=>{const S=d=>d-3.000,q=l=>l.map((v,i)=>i%2?v:S(v));
   both(()=>line('#c8a040',.009,...[[1.42,.400],[2.6,.420,4.2,.470,5.66,.500]].map(q)));top(()=>{for(const k of [-1,1])line('#c8a040',.010,[S(.10),k*.40],[S(1.26),k*.56]);});},
  ({fill,top})=>{const S=d=>d-3.000;
   top(()=>{let z=5;const r=()=>(z=(z*16807)%2147483647)/2147483647;for(const c of ['#a8642c','#e8ece0','#0a3c18'])for(let i=0;i<20;i++){const d=.12+r()*4.9,x=(r()-.5)*1.10,l=.34+r()*.4,w=.030+r()*.035,k=(r()-.5)*.16;fill(c,[S(d),x],[S(d+l*.3),x-w*1.6,S(d+l*.6),x-w+k*.5,S(d+l),x+k],[S(d+l*.7),x+k*.6+w*.2,S(d+l*.5),x+w*1.8,S(d+l*.2),x+w*1.2],[S(d+l*.1),x+w,S(d),x+w*.6,S(d),x]);}});},
  ({both,fill,line,disc})=>{const S=d=>d-3.000,q=l=>l.map((v,i)=>i%2?v:S(v)),O='#b05c24',L='#e0a060';
   both(()=>{let z=11;const r=()=>(z=(z*16807)%2147483647)/2147483647;for(let i=0;i<34;i++){const d=1.50+r()*3.9,y=.27+r()*.24+.03*(d-1.5),w=.06+r()*.22,h=.012+r()*.022;fill(i%3?O:'#6c3414',[S(d),y],[S(d+w),y+h*.4],[S(d+w*.9),y+h+.010],[S(d+.02),y+h]);}
    fill(O,...[[4.30,.300],[4.60,.560],[4.90,.520],[5.20,.800],[5.30,.560],[5.66,.640],[5.50,.400],[5.10,.420],[4.80,.300]].map(q));line(L,.012,...[[4.30,.300],[4.60,.560],[4.90,.520],[5.20,.800],[5.30,.560],[5.66,.640]].map(q));
    for(const [d,y,R] of [[4.70,.420,.070],[5.24,.500,.090],[3.60,.400,.050]]){disc('#1a1410',S(d),y,R);disc(L,S(d),y,R*.62);disc('#1a1410',S(d),y,R*.28);}});}],
 // runs forward along the sill, a gold loop on the door, and flames of ice.
 goldenarrow:[({both,fill,line,top})=>{const S=d=>d-1.900,q=l=>l.map((v,i)=>i%2?v:S(v)),K='#141517',N='#20a048';
   both(()=>{fill(K,...[[1.36,1.20],[1.36,.86],[1.90,.850],[2.70,.880],[3.14,.930],[3.14,1.20]].map(q));fill(K,...[[.60,.100],[.90,.300],[1.60,.420,2.20,.460,2.74,.620],[3.00,.720,3.30,.740,3.80,.640],[3.80,.100]].map(q));
    fill(N,...[[.94,.330],[1.60,.460,2.20,.500,2.70,.660],[2.98,.760,3.30,.790,3.70,.720],[3.30,.760,2.98,.720,2.74,.620],[2.20,.450,1.60,.400,.94,.330]].map(q));
    line('#f2f2ee',.012,q([.96,.350]),q([1.60,.478,2.20,.520,2.70,.690]),q([2.98,.790,3.30,.820,3.66,.760]));line('#8c9096',.010,q([1.50,.300]),q([2.10,.320,2.50,.400,2.72,.540]));});
   top(()=>{for(const k of [-1,1])fill(K,[S(1.44),k*.40],[S(1.44),k*.63],[S(2.10),k*.63],[S(2.10),k*.30]);fill(K,[S(1.98),-.60],[S(1.98),.60],[S(3.20),.75],[S(3.20),-.75]);for(const k of [-1,1])line(N,.030,[S(.40),k*.16],[S(1.38),k*.34]);});},
  ({both,fill,line,top})=>{const S=d=>d-1.900,q=l=>l.map((v,i)=>i%2?v:S(v)),Y='#f0c020';
   both(()=>{fill('#b8bcc2',...[[1.36,1.20],[1.36,.86],[1.90,.850],[2.70,.880],[3.14,.930],[3.14,1.20]].map(q));const f=[[1.40,.235],[2.30,.235,2.66,.250,2.76,.330],[2.86,.560,2.94,.830,3.32,.830],[3.56,.830,3.70,.700,3.78,.560],[3.70,.640,3.56,.770,3.32,.770],[3.02,.770,2.96,.500,2.86,.280],[2.80,.190,2.40,.190,1.52,.190]].map(q);fill(Y,...f);line('#7c0a0a',.008,...f);line('#a0a4a8',.006,...f.slice(1,4));});
   top(()=>{for(const k of [-1,1])fill('#b8bcc2',[S(1.44),k*.40],[S(1.44),k*.63],[S(2.10),k*.63],[S(2.10),k*.30]);fill('#b8bcc2',[S(2.02),-.60],[S(2.02),.60],[S(3.20),.75],[S(3.20),-.75]);for(const k of [-1,1])line('#e08020',.014,[S(.30),k*.20],[S(.9),k*.42],[S(1.40),k*.58]);});},
  ({both,fill,line,top})=>{const S=d=>d-1.900,q=l=>l.map((v,i)=>i%2?v:S(v)),O='#a07c10',W='#f0f4e4',E='#1c4c10';
   both(()=>{const f=[[2.56,.700],[2.10,.700,1.70,.660,1.50,.500],[1.42,.400,1.50,.330,1.66,.330],[2.10,.330,2.44,.340,2.56,.400],[2.66,.480,2.66,.600,2.54,.620],[2.40,.620,2.20,.600,2.06,.560]].map(q);fill(O,...f.slice(0,4),q([2.70,.520,2.70,.700,2.56,.700]));line(E,.016,...f);line(W,.007,...f);
    line(O,.040,...[[2.80,.250],[2.86,.500,2.94,.800,3.32,.800],[3.54,.800,3.70,.690,3.78,.540]].map(q));line(W,.008,...[[1.20,.200],[2.40,.200,2.76,.200,2.84,.300],[2.90,.540,2.98,.768,3.32,.768]].map(q));
    fill(O,...[[0,.250],[.0,.480],[.30,.660],[.72,.790],[1.02,.760],[.72,.720,.44,.600,.30,.300]].map(q));});
   top(()=>fill(O,[S(0),-.60],[S(0),.60],[S(.50),.40],[S(1.42),.14],[S(1.42),-.14],[S(.50),-.40]));},
  ({both,fill,line})=>{const S=d=>d-1.900,q=l=>l.map((v,i)=>i%2?v:S(v)),T='#0c7068',B='#58b8d8';
   both(()=>{for(const [c,o] of [[T,0],[B,.060]])fill(c,...[[1.10+o,.180],[1.12+o,.620-o],[1.20+o,.520],[1.26+o,.600-o],[1.40+o,.440],[1.56+o,.560-o],[1.72+o,.400],[1.96+o,.500-o],[2.10+o,.340],[2.36+o,.420-o],[2.60+o,.250],[2.70+o,.180]].map(q));
    for(const [c,k] of [[T,.05],[B,.02]])fill(c,...[[2.96,.560],[3.00,.880,3.40,.930,3.72,.700],[3.50,.800-k*0,3.36,.830-k,3.20,.800-k],[3.08,.760-k,3.02,.660,2.96,.560]].map(q));});}],
 // The pickup is plain but for the last, whose flames come from the bonnet back over the door.
 pickup29:[null,null,null,({both,fill,line})=>{const S=d=>d-2.045,q=l=>l.map((v,i)=>i%2?v:S(v));
  const f=[[.60,1.12],[1.10,1.12,1.40,1.05,1.62,1.07],[1.90,1.10,2.05,1.13,2.26,1.10],[2.10,1.07,1.90,1.02,1.82,.97],[1.96,.95,2.20,.96,2.38,.92],[2.14,.90,1.92,.84,1.84,.80],[1.96,.78,2.12,.80,2.24,.76],[2.00,.72,1.86,.68,1.76,.64],[1.60,.58,1.30,.56,1.00,.56],[.60,.60]].map(q);
  both(()=>{fill('#f4c020',...f);line('#a01c10',.012,...f);});}],
 // The van: a badge of invented words behind the door, a gold line round the waist or flames on the flank, a black roof on the first.
 aok:[['#d8a838','#101014',0,'#f0d890'],['#6038b0',null,1,'#6038b0'],['#d8d8e8',null,0,'#f0f0f8'],['#2834a8',null,1,'#b01c1c']].map(([C,T,fire,W])=>({both,fill,line,top,word})=>{const S=d=>d-1.865,q=l=>l.map((v,i)=>i%2?v:S(v));
  both(()=>{line(C,.010,q([1.62,1.196]),q([3.36,1.196]));
   const wing=s=>fill(C,...[[2.835,1.400],[2.835+s*.10,1.440,2.835+s*.20,1.440,2.835+s*.30,1.410],[2.835+s*.22,1.395,2.835+s*.12,1.370,2.835,1.365]].map(q));wing(1);wing(-1);
   fill(C,...[[2.795,1.400],[2.795,1.455,2.875,1.455,2.875,1.400],[2.875,1.345,2.795,1.345,2.795,1.400]].map(q));
   word('DAWN PATROL',S(2.835),1.500,.082,W,.80);word('DELIVERY',S(2.835),1.318,.046,W,.40);
   if(fire){for(const [c,k] of [[C,0]])for(let j=0;j<5;j++){const y=1.080-j*.130,x=2.70+(j%2)*.34;line(c,.012,...[[1.66,y+.03],[1.90,y+.06,2.02,y-.05,2.16,y],[2.26,y+.05,2.40,y+.07,x,y+.045],[2.44,y+.02,2.34,y-.03,2.26,y-.055],[2.10,y-.10,1.92,y-.02,1.66,y-.05]].map(q));}}});
  if(T){top(()=>fill(T,[S(1.45),-.70],[S(1.45),.70],[S(3.45),.70],[S(3.45),-.70]));both(()=>fill(T,[S(1.45),1.692],[S(1.45),2.0],[S(3.45),2.0],[S(3.45),1.692]));}}),
 // The club's gold taxi with a feathered wing along the doors; the yellow one done up for a birthday, its number and shapes invented.
 londoncab:[({both,fill,line})=>{const S=d=>d-2.1450,q=l=>l.map((v,i)=>i%2?v:S(v)),K='#16120c',W='#f0e6c8',R='#a01c14';
   // (six feathers, each a curved blade that starts at the shield and ends higher and further back)
   both(()=>{const N=6;for(const [c,k] of [[K,.016],[W,0]])for(let j=N-1;j>=0;j--){const x0=1.66,y0=.715-j*.052,x1=3.10-j*.215,y1=.900-j*.090,h=.050+k;
     fill(c,...[[x0,y0+h*.7],[x0+(x1-x0)*.35,y0+h*.9,x0+(x1-x0)*.75,y0+(y1-y0)*.45+h,x1+k,y1+k],[x0+(x1-x0)*.8,y0+(y1-y0)*.35-h*.5,x0+(x1-x0)*.35,y0-h*.7,x0,y0-h*.6]].map(q));}
    const sh=[[1.56,.760],[1.62,.790,1.68,.790,1.74,.760],[1.75,.600,1.72,.480,1.65,.390],[1.58,.480,1.55,.600,1.56,.760]].map(q);fill(K,...sh);fill(R,...[[1.575,.748],[1.63,.772,1.67,.772,1.725,.748],[1.732,.600,1.705,.490,1.65,.415],[1.595,.490,1.568,.600,1.575,.748]].map(q));line(W,.012,q([1.65,.750]),q([1.65,.440]));line(W,.012,q([1.580,.640]),q([1.720,.640]));});},
  null,null,
  ({both,fill,line,text})=>{const S=d=>d-2.1450,q=l=>l.map((v,i)=>i%2?v:S(v)),B='#18a0b0',P='#e0207c',K='#141416';
   const dot=(x,y,r,c)=>{const k=.5523*r;fill(c,...[[x-r,y],[x-r,y+k,x-k,y+r,x,y+r],[x+k,y+r,x+r,y+k,x+r,y],[x+r,y-k,x+k,y-r,x,y-r],[x-k,y-r,x-r,y-k,x-r,y]].map(q));};
   both(()=>{dot(1.74,.600,.150,K);dot(1.74,.600,.138,B);dot(1.74,.600,.085,P);dot(1.74,.600,.040,'#f8f4e4');
    fill(K,...[[2.52,.420],[2.78,.900],[2.93,.420]].map(q));fill(P,...[[2.55,.435],[2.78,.860],[2.905,.435]].map(q));for(const [x,y] of [[2.70,.52],[2.82,.56],[2.77,.68]])dot(x,y,.032,B);
    line(B,.018,q([1.10,.860]),q([1.22,.800]),q([1.18,.740]),q([1.34,.690]));line(P,.018,q([2.02,.800]),q([2.14,.740]),q([2.10,.680]),q([2.28,.640]));line(B,.018,q([3.40,.900]),q([3.55,.840]),q([3.52,.780]),q([3.72,.740]));line(P,.016,q([2.02,.460]),q([2.16,.520]),q([2.24,.440]),q([2.38,.480]));});}],
 // The big wheels' car is plain in its club red; one with a champagne waist, one with a ribbon along the flank.
 escalade:[null,null,({both,fill,line})=>{const S=d=>d-2.3330,q=l=>l.map((v,i)=>i%2?v:S(v));
   both(()=>{fill('#c2a168',...[[.10,.640],[4.60,.640],[4.60,.100],[.10,.100]].map(q));line('#e8e2d2',.014,q([.10,.652]),q([4.60,.652]));});},
  ({both,fill,line})=>{const S=d=>d-2.2330,q=l=>l.map((v,i)=>i%2?v:S(v));
   both(()=>{fill('#6a30b0',...[[.10,1.060],[1.00,1.090,1.70,1.180,2.40,1.060],[3.10,.940,3.70,1.120,4.60,1.200],[4.60,1.080],[3.70,1.000,3.10,.760,2.40,.880],[1.70,1.000,1.00,.960,.10,.960]].map(q));
    fill('#1890c8',...[[.60,.930],[1.40,.960,1.90,.860,2.40,.780],[3.00,.700,3.50,.800,4.40,.960],[3.50,.740,3.00,.620,2.40,.700],[1.90,.780,1.40,.900,.60,.930]].map(q));});}],
 // The club's plain one; the stock car's yellow with a black waist and a silver wedge; two in two tones.
 regal87:[null,({both,fill,line,top,text})=>{const S=d=>d-2.2030,q=l=>l.map((v,i)=>i%2?v:S(v)),K='#121214',W='#c4c8cc';
   both(()=>{fill(K,...[[.55,.800],[2.40,.812],[4.80,.850],[4.80,.800],[3.60,.780],[2.40,.780]].map(q));
    fill(W,...[[1.20,.235],[1.44,.300],[3.20,.440],[3.60,.430],[1.60,.235]].map(q));fill(K,...[[1.60,.200],[1.70,.262],[3.60,.430],[4.80,.520],[4.80,.200]].map(q));});
   top(()=>{fill(K,[S(.30),-.20],[S(1.48),-.24],[S(1.48),.24],[S(.30),.20]);});},
  ({both,fill,line})=>{const S=d=>d-2.2030,q=l=>l.map((v,i)=>i%2?v:S(v));
   both(()=>{fill('#3a3d42',...[[.10,.560],[4.70,.560],[4.70,.200],[.10,.200]].map(q));line('#a81c20',.016,q([.10,.566]),q([4.70,.566]));});},
  ({both,fill,line})=>{const S=d=>d-2.2030,q=l=>l.map((v,i)=>i%2?v:S(v));
   both(()=>{fill('#101114',...[[.10,.540],[4.70,.540],[4.70,.200],[.10,.200]].map(q));line('#c0282a',.014,q([.10,.570]),q([4.70,.570]));});}],
 // The convention car's two tones, with the trim's kick in the flank; the striped black one; the one with long licks of white.
 chevy55:[({both,fill,line,top})=>{const S=d=>d-2.2505,q=l=>l.map((v,i)=>i%2?v:S(v)),W='#f1f1ec';
   both(()=>{fill(W,...[[1.30,1.70],[1.30,1.215],[1.64,1.150],[2.60,1.150],[2.60,1.06],[2.90,.830],[3.60,.870],[4.90,.900],[4.90,1.70]].map(q));
    line('#dfe3e6',.022,q([.10,.900]),q([1.4,.880]),q([2.80,.846]),q([2.90,.830]),q([3.60,.870]),q([4.80,.900]));line('#dfe3e6',.022,q([2.90,.830]),q([2.60,1.06]),q([2.58,1.14]));});
   top(()=>{fill(W,[S(1.50),-.80],[S(1.50),.80],[S(4.90),.95],[S(4.90),-.95]);});},
  ({both,fill,line})=>{const S=d=>d-2.2505,q=l=>l.map((v,i)=>i%2?v:S(v)),O='#e88418',B='#48b0cc';
   both(()=>{fill(O,...[[.18,.960],[1.50,.985],[4.70,1.080],[4.70,1.040],[1.52,.940],[1.58,.480],[3.20,.480],[3.20,.440],[1.50,.440],[1.44,.930],[.18,.880]].map(q));
    for(let j=0;j<7;j++){const y=.880-j*.052;line(B,.026,q([1.66,y]),q([3.40+.16*(6-j)*.9,y+.012+.010*(6-j)]));}});},
  ({both,fill,line,top})=>{const S=d=>d-2.2505,q=l=>l.map((v,i)=>i%2?v:S(v)),W='#f0efe9',E='#a85a3c';
   const f=[[4.90,1.20],[3.60,1.110],[3.10,1.090,2.60,1.070,2.02,1.050],[1.90,1.040,1.90,.955,2.02,.950],[2.50,.945,3.00,.950,3.46,.960],[3.10,.930,2.70,.880,2.20,.880],[2.08,.876,2.08,.790,2.20,.790],[2.60,.790,3.00,.790,3.26,.790],[3.00,.750,2.80,.700,2.38,.690],[2.28,.684,2.28,.610,2.38,.606],[2.70,.600,3.00,.590,3.40,.560],[4.90,.500]].map(q);
   both(()=>{fill(W,...f);line(E,.012,...f.slice(1,-1));fill(W,[S(1.30),1.70],[S(1.30),1.215],[S(1.64),1.150],[S(4.90),1.150],[S(4.90),1.70]);});
   top(()=>fill(W,[S(1.50),-.80],[S(1.50),.80],[S(4.90),.95],[S(4.90),-.95]));},
  null],
 // The wedge let into the hind flank between two bright lines that run on forward as one; a roof of its own colour.
 nomad57:['#c89a58',null,'#ecebe6'].map(T=>({both,fill,line,top})=>{const S=d=>d-2.2105,q=l=>l.map((v,i)=>i%2?v:S(v)),C='#e4e7ea';
  both(()=>{fill(C,...[[2.74,.800],[2.86,.905,3.10,.925,3.40,.930],[3.90,.940,4.50,.965,5.0,.985],[5.0,.570],[4.40,.700,3.80,.780,2.74,.800]].map(q));
   fill('#c4c8cc',...[[2.92,.812],[3.02,.880,3.20,.896,3.46,.902],[3.90,.910,4.50,.935,5.0,.955],[5.0,.605],[4.40,.730,3.80,.802,2.92,.812]].map(q));
   line(C,.024,q([.06,.830]),q([1.2,.822]),q([2.0,.812]),q([2.80,.800]));});
  if(T)top(()=>fill(T,[S(1.60),-.72],[S(1.60),.72],[S(4.16),.72],[S(4.16),-.72]));}),
 // 1-3: long licks of flame that run back from behind the front wheel, the roof of its own colour; 4: a dark lower wing that breaks into spears.
 deville63:[['#f6eef2','#ff9ccc','#c9ced6'],['#d8e8f4','#2478c8',null],['#f0a820','#5068a8',null],null].map((k,i)=>({both,fill,line,top,c,X})=>{const S=d=>d-2.5445,B=l=>l.map((v,j)=>j%2?v:S(v)),st=(col,q)=>{c.strokeStyle=col;c.lineWidth=Math.abs(X(q)-X(0));c.lineJoin='round';c.stroke();};
  if(i===3){const R='#7c0a34',W='#d8d4da';both(()=>{fill(R,...[[.02,.560],[.02,.760],[.90,.830,1.40,.830,2.00,.830],[2.70,.835],[1.98,.780],[3.40,.800],[2.04,.705],[4.30,.745],[2.10,.620],[3.90,.640],[2.16,.530],[3.40,.520],[2.20,.430],[1.60,.300],[1.40,.270],[.02,.270]].map(B));st(W,.009);});top(()=>fill(R,[S(2.06),-.66],[S(2.06),.66],[S(3.75),.66],[S(3.75),-.66]));return;}
  const [W,E,T]=k;
  both(()=>{   // one sheet over the front wing that breaks into tongues, bays between them round and narrow
   fill(W,...[[.0,.560],[.0,.880],[.60,.945,1.20,.945,1.60,.930],[1.95,.915,2.20,.850,2.60,.905],[2.80,.935,3.00,.940,3.20,.925],[2.80,.915,2.62,.850,2.30,.835],[2.05,.825,1.90,.875,1.84,.835],[1.80,.800,2.00,.780,2.20,.790],[2.70,.815,3.10,.780,3.50,.810],[3.90,.840,4.30,.870,4.90,.800],[4.40,.830,4.10,.800,3.80,.760],[3.40,.700,3.00,.760,2.60,.735],[2.30,.715,2.06,.720,1.96,.690],[1.90,.650,2.10,.630,2.30,.640],[2.70,.660,3.00,.690,3.60,.650],[3.20,.650,2.90,.590,2.60,.570],[2.30,.550,2.02,.600,1.92,.560],[1.88,.520,2.10,.490,2.40,.500],[2.60,.505,2.80,.520,3.00,.500],[2.60,.470,2.30,.420,2.00,.440],[1.75,.450,1.60,.420,1.40,.380],[1.0,.300],[.0,.300]].map(B));st(E,.014);
   const lick=(...P)=>{fill(E,...P.map(B));};
   lick([.55,.800],[.95,.880,1.30,.850,1.64,.850],[1.35,.830,1.10,.790,.95,.780],[.80,.770,.66,.780,.55,.800]);
   lick([1.42,.640],[1.55,.700,1.70,.700,1.86,.720],[1.72,.680,1.66,.620,1.56,.600],[1.48,.590,1.42,.600,1.42,.640]);
   for(const [a,b,e,y] of [[1.9,.900,2.9,.925],[3.0,.880,4.2,.900],[3.3,.610,3.9,.590]])line(E,.007,[S(a),b],[S(mixd(a,e,.4)),b+.03,S(mixd(a,e,.7)),y-.03,S(e),y]);
  });
  if(T)top(()=>fill(T,[S(2.04),-.66],[S(2.04),.66],[S(3.74),.66],[S(3.74),-.66]));}),
 // The haulier's invented name on the door in two lines, a rule under it; a pinstripe along the bonnet.
 turbinetime:['#f0681c','#e0b040','#dfe3e6'].map(K=>({line,word,both})=>{const S=d=>d-3.0085;
  both(()=>{word('IRON',S(2.120),1.325,.140,K,{});word('GALE',S(2.120),1.165,.140,K,{});word('JET FREIGHT',S(2.120),1.010,.060,K,{});line(K,.009,[S(1.800),1.066],[S(2.440),1.066]);
   line(K,.012,[S(.300),1.250],[S(1.460),1.330]);line(K,.006,[S(.300),1.222],[S(1.460),1.302]);});}),
 // Wood under the belt: planks with a grain, framed and braced in a paler one; over it a breaking wave, a pair of words, blossoms.
 koolkombi:[['#8c3c14','#c88030'],['#7c3c18','#c09048'],['#6c3414','#b87c38']].map(([W,B])=>({fill,line,disc,word,both})=>{const S=d=>d-1.461,q=(d,y)=>[S(d),y],K='#14100e';
  both(()=>{
   fill(W,q(.300,1.000),q(2.900,1.000),q(2.900,.10),q(.300,.10));
   for(let i=0;i<34;i++){const y=.985-i*.024,a=.30+((i*37)%23)*.09;line(i%3?'#6c2a0c':'#a4501c',.0035,q(a,y),q(a+.35,y+.005),q(a+.75,y-.004),q(a+1.10+((i*13)%7)*.05,y+.003));}
   for(const l of [[.300,.985,2.900,.985],[1.340,.985,1.340,.10],[1.420,.985,1.420,.10],[2.630,.985,2.630,.10],[2.840,.985,2.840,.10],[.300,.720,1.340,.720],[.420,.985,.420,.10],[1.420,.700,1.760,.700]])line(B,.034,q(l[0],l[1]),q(l[2],l[3]));
   line(B,.040,q(1.900,.985),q(1.520,.10));
   // the wave: a dark curl, pale water inside it, foam along its lip
   fill(K,q(2.560,1.240),q(2.545,1.330),q(2.480,1.420),q(2.370,1.480),q(2.250,1.480),q(2.160,1.430),q(2.130,1.360),q(2.200,1.400),q(2.270,1.390),q(2.310,1.340),q(2.300,1.280),q(2.200,1.250),q(2.080,1.240));
   fill('#7cb4d4',q(2.520,1.255),q(2.505,1.330),q(2.440,1.410),q(2.390,1.430),q(2.420,1.350),q(2.400,1.280),q(2.350,1.255));
   line('#f0f0e8',.014,q(2.500,1.390),q(2.420,1.452),q(2.320,1.476),q(2.230,1.460),q(2.170,1.410));line('#d8ecf4',.007,q(2.480,1.290),q(2.440,1.370),q(2.400,1.410));
   word('LOW TIDE',S(1.830),1.330,.120,K,{});word('SHORE CLUB',S(1.830),1.205,.046,K,{});line(K,.008,q(1.510,1.262),q(2.180,1.262));
   for(const [d,y,r] of [[1.500,1.500,.030],[2.640,1.300,.030],[.310,1.10,.020]]){for(let k=0;k<5;k++){const a=k*2*Math.PI/5;disc('#90b8d8',S(d)+r*Math.cos(a),y+r*Math.sin(a),r*.72);}disc('#f4f0d8',S(d),y,r*.42);}
  });}),
 // A numbered disc with a dark ring on each door, another on the bonnet, a pair of stripes over the roof.
 kafer:[['#e4541a','#14264c','18'],['#c42418','#14161a','27'],['#f0b020','#0a1430','41']].map(([W,K,N])=>({fill,line,disc,word,top,both,sides})=>{const S=d=>d-1.767;
  both(()=>{disc(K,S(1.640),.545,.142);disc(W,S(1.640),.545,.128);disc('#f4f4f0',S(1.640),.545,.092);word(N,S(1.640),.545,.115,K,{});});
  top(()=>{disc(K,S(.520),0,.150);disc(W,S(.520),0,.138);disc('#f4f4f0',S(.520),0,.098);word(N,S(.520),0,.120,K,{turn:Math.PI/2});sides(s=>{fill(W,[S(1.30),s*.070],[S(1.30),s*.190],[S(3.06),s*.190],[S(3.06),s*.070]);line('#f4f4f0',.010,[S(1.30),s*.060],[S(3.06),s*.060]);line('#f4f4f0',.010,[S(1.30),s*.200],[S(3.06),s*.200]);});});}),
 // The foot of the flank pale between the wheels under two fine lines, a line along the shoulder that ends in a flame behind, a badge and a row of slanted blocks along the bed.
 power70:[['#eceaf0','#58107c'],['#14110e','#e07818'],['#eceff2','#085078']].map(([W,K])=>({fill,line,top,both,word,sides})=>{const S=d=>d-2.325,q=(d,y)=>[S(d),y];
  const bz=(a,...c)=>{const o=[a];for(const [x1,y1,x2,y2,x,y] of c){const [x0,y0]=o.at(-1);for(let t=1;t<=8;t++){const k=t/8,m=1-k;o.push([m*m*m*x0+3*m*m*k*x1+3*m*k*k*x2+k*k*k*x,m*m*m*y0+3*m*m*k*y1+3*m*k*k*y2+k*k*k*y]);}}return o.map(([d,y])=>q(d,y));};
  both(()=>{
   fill(W,q(1.340,.80),q(1.300,1.000),q(3.340,1.000),q(3.300,.80));line(W,.010,q(1.270,1.030),q(3.370,1.030));
   fill(W,...bz([.70,1.352],[1.6,1.360,2.8,1.360,3.60,1.360],[4.10,1.36,4.16,1.345,4.260,1.300],[4.38,1.255,4.50,1.260,4.720,1.350],[4.62,1.265,4.60,1.250,4.560,1.240],[4.64,1.235,4.70,1.240,4.760,1.255],[4.60,1.160,4.40,1.190,4.260,1.250],[4.14,1.300,4.06,1.325,3.60,1.325],[2.8,1.330,1.6,1.335,.70,1.340]));
   fill(W,q(4.800,1.480),q(4.790,1.400),q(4.560,1.392),q(4.460,1.368),q(4.360,1.392),q(4.200,1.400),q(4.160,1.480));word('MULE',S(4.480),1.438,.066,'#121016',{});
   for(let j=0;j<11;j++){const d=4.080-j*.112;fill(W,q(d+.030,1.402),q(d-.030,1.480),q(d-.094+.030,1.480),q(d-.034,1.402));}});
  top(()=>sides(s=>{const p=(d,x)=>[S(d),s*x];fill(W,p(.14,.400),p(.14,.440),p(1.32,.460),p(1.32,.420));}));}),
 // Two folded bands that run up the front door and forward over the bonnet; or a second colour along the flank between dark ends, with a bar through it.
 wagon510:[['#f07414','#f0eee8','#0e0e12'],['#e8602a','#f0eee8','#2c9cd8'],['#c81c14','#c81c14','#ccc4ae']].map(([F,W,L],i)=>({fill,line,top,both,word,sides})=>{const S=d=>d-1.900,q=(d,y)=>[S(d),y];
  both(()=>{
   if(i===1){fill(L,q(.98,.20),q(1.16,.46),q(1.20,.700),q(1.42,.838),q(3.98,.846),q(4.12,.740),q(4.12,.38),q(3.60,.20));fill(W,q(1.62,.20),q(1.38,.845),q(1.66,.845),q(1.90,.20));fill(F,q(1.68,.20),q(1.44,.845),q(1.62,.845),q(1.86,.20));line(F,.010,q(1.42,.838),q(3.98,.846));word('TOFU',S(2.440),.470,.200,W,{});word('71',S(3.830),.560,.130,W,{});return;}
   fill(F,q(2.400,.690),q(2.250,.632),q(1.620,.632),q(2.060,.200),q(1.880,.200),q(1.300,.690));fill(F,q(1.240,.660),q(1.120,.770),q(1.00,.820),q(.90,.820),q(1.150,.600),q(1.800,.200),q(1.640,.200),q(1.200,.470));
   word('TOFU',S(3.780),.545,.075,W,{});});
  top(()=>sides(s=>{const p=(d,x)=>[S(d),s*x];if(i===1){fill(F,p(.10,.10),p(.10,.18),p(1.16,.20),p(1.16,.10));fill(W,p(.10,.20),p(.10,.225),p(1.16,.250),p(1.16,.222));return;}
   fill(F,p(1.06,.80),p(.92,.80),p(.42,.0),p(.60,0));fill(F,p(.84,.80),p(.74,.80),p(.24,0),p(.36,0));}));}),
 // One broad and two fine bars leaning across the door in a pale edge, a number at the door's front, an invented name over them, the same bars down the lid.
 svo84:[['#1c50b0','#f0eee8','#f0eee8'],['#e06818','#f0eee8','#101418'],['#30a050','#e8ece8','#f0eee8']].map(([B,W,T])=>({fill,line,top,both,word,sides})=>{const S=d=>d-2.255,q=(d,y)=>[S(d),y];
  both(()=>{const bar=(a,b,c)=>fill(c,q(a+.16,.300),q(a-.140,.905),q(b-.140,.905),q(b+.16,.300));
   bar(1.975,2.395,W);bar(2.075,2.375,B);bar(1.995,2.045,B);word('4',S(1.730),.690,.200,B,{});word('RALLY',S(2.350),.610,.150,T,{});});
  top(()=>{const p=(d,x)=>[S(d),x];for(const [a,b,c] of [[-.440,-.080,W],[-.420,-.200,B],[-.160,-.100,B]])fill(c,p(.10,a),p(.10,b),p(1.360,b),p(1.360,a));});}),
 // The tail end dark, breaking up into upright bars that thin out toward the door's front edge, a small dark plate with a number behind the front wheel.
 charger70:[['#0a0b0e','#e07818','#e8e4d8'],['#0e0b09','#f0c040','#f0e8d8'],['#0a0d08','#f0e060','#f0f0e0']].map(([D,F,W])=>({fill,line,top,both,word,sides})=>{const S=d=>d-2.456,q=(d,y)=>[S(d),y];
  both(()=>{const Y=d=>d<3?.800:.800+.050*Math.min(1,(d-3)/.5);
   fill(D,q(3.120,.05),q(3.120,Y(3.12)),q(3.40,Y(3.4)),q(3.60,Y(3.6)),q(4.40,.850),q(5.00,.836),q(5.30,.830),q(5.30,.05));
   for(let j=0;j<9;j++){const d=3.040-j*.128,w=.052-j*.0045;fill(D,q(d-w,.340),q(d-w,.800),q(d+w,.800),q(d+w,.340));}
   fill(D,q(1.510,.560),q(1.510,.780),q(1.655,.780),q(1.655,.560));word('70',S(1.583),.670,.090,F,{});word('BOLT',S(4.72),.690,.110,W,{});});
  top(()=>sides(s=>{const p=(d,x)=>[S(d),s*x];for(const [a,b,c] of [[.050,.120,F],[.150,.180,W]])fill(c,p(2.40,a),p(2.40,b),p(3.24,b),p(3.24,a));}));}),
 // The flank below the edge pale with a fine stripe over it, a tongue of flame with an invented name in it, a roof in a second colour, dark scoops on the lid.
 challenger70:[['#eceae4','#c81e18','#c81e18','#f4c028'],['#ece2c8','#14120f','#14120f','#f08020'],['#101210','#e8e8e0','#e0b428','#101210']].map(([L,R,F,W])=>({fill,line,top,both,word,sides})=>{const S=d=>d-2.327,q=(d,y)=>[S(d),y];
  const bz=(a,...c)=>{const o=[a];for(const [x1,y1,x2,y2,x,y] of c){const [x0,y0]=o.at(-1);for(let t=1;t<=8;t++){const k=t/8,m=1-k;o.push([m*m*m*x0+3*m*m*k*x1+3*m*k*k*x2+k*k*k*x,m*m*m*y0+3*m*m*k*y1+3*m*k*k*y2+k*k*k*y]);}}return o.map(([d,y])=>q(d,y));};
  both(()=>{const e=[[-.05,.640],[.60,.655],[1.20,.668],[1.80,.680],[2.40,.692],[2.70,.716],[2.95,.746],[3.30,.752],[3.80,.752],[4.30,.736],[4.90,.722]].map(([d,y])=>q(d,y));
   fill(L,...e,q(4.90,.05),q(-.05,.05));line(R,.018,...e);
   const g=bz([1.420,.310],[1.42,.52,1.56,.600,1.900,.590],[2.30,.58,2.60,.540,2.840,.590],[3.04,.63,3.16,.740,3.340,.860],[3.26,.74,3.26,.680,3.300,.640],[3.36,.70,3.46,.730,3.560,.735],[3.40,.66,3.40,.560,3.260,.500],[3.12,.44,2.98,.420,2.900,.460],[2.96,.38,2.80,.300,2.500,.290],[2.10,.28,1.70,.300,1.420,.310]);fill(F,...g);line(W,.009,...g);
   word('COMET',S(2.160),.440,.180,W,{});
   fill(R,q(1.70,1.40),q(4.05,1.40),q(4.05,.975),q(3.22,.975),q(3.14,1.12),q(3.00,1.180),q(2.30,1.180),q(2.06,1.080),q(1.86,.965));});
  top(()=>sides(s=>{const p=(d,x)=>[S(d),s*x];fill(R,p(2.04,-.02),p(2.04,.70),p(3.36,.70),p(3.50,.56),p(3.50,-.02));fill('#121214',p(.890,.075),p(.890,.240),p(1.400,.270),p(1.400,.075));}));}).concat((({both,top,fill,line})=>{const S=d=>d-2.327,q=l=>l.map((v,i)=>i%2?v:S(v));const K='#0e100c',Y='#f4cc18';
  // the convention car of 2007: light green plate, a black lid, a dark band down the flank with yellow licks out of it
  both(()=>{const f=[[.10,.690],[1.30,.710],[3.00,.760],[4.60,.740],[4.60,.700],[3.20,.710],[2.80,.700,2.60,.660,2.30,.660],[2.54,.640,2.70,.600,2.90,.600],[2.50,.570,2.20,.600,1.96,.620],[2.16,.560,2.36,.520,2.60,.500],[2.10,.480,1.70,.540,1.44,.600],[1.10,.610],[.10,.610]].map(q);fill(Y,...f.map(r=>r.map((v,i)=>i%2?v-.014:v+.050)));fill(K,...f);line(Y,.008,...f);});
  top(()=>{fill(K,[S(.06),-.60],[S(.06),.60],[S(1.44),.66],[S(1.44),-.66]);for(const k of [-1,1])line(Y,.012,[S(.10),k*.62],[S(1.42),k*.68]);});})),
 // The lower half dark from the tail to the front wheel under long licks of flame, the same trimmed in a fine pale line, an invented name on the door, a number on the quarter and the lid.
 chevelle69:[['#0c0b0d','#d8b070','#f0a010','#d02414'],['#0c0b0c','#f0e8d8','#f0b428','#e8e4d8'],['#0a0c14','#d8dce4','#e8ecf0','#c8d0dc']].map(([D,Y,W,N])=>({fill,line,top,both,word,sides})=>{const S=d=>d-2.3925,q=(d,y)=>[S(d),y];
  const bz=(a,...c)=>{const o=[a];for(const [x1,y1,x2,y2,x,y] of c){const [x0,y0]=o.at(-1);for(let t=1;t<=8;t++){const k=t/8,m=1-k;o.push([m*m*m*x0+3*m*m*k*x1+3*m*k*k*x2+k*k*k*x,m*m*m*y0+3*m*m*k*y1+3*m*k*k*y2+k*k*k*y]);}}return o.map(([d,y])=>q(d,y));};
  both(()=>{
   // the dark field: its upper edge is the flames, their points toward the tail
   const f=bz([.62,.05],[.62,.40,.70,.620,.980,.660],[1.20,.69,1.30,.760,1.620,.770],[1.44,.72,1.46,.670,1.580,.660],[1.84,.63,1.96,.760,2.320,.800],[2.12,.73,2.14,.690,2.260,.680],[2.56,.66,2.70,.800,3.120,.850],[2.88,.78,2.90,.730,3.020,.720],[3.36,.69,3.50,.840,3.980,.870],[3.72,.80,3.74,.750,3.860,.735],[4.20,.70,4.40,.760,4.800,.740],[4.62,.70,4.62,.660,4.700,.640],[4.86,.61,4.96,.620,5.060,.610]);
   fill(D,...f,q(5.06,.05));line(Y,.010,...f);
   // a red tongue under the name
   const g=bz([1.500,.300],[1.90,.270,2.20,.340,2.560,.330],[2.90,.32,3.14,.420,3.300,.620],[3.32,.38,3.10,.250,2.760,.240],[2.30,.22,1.90,.210,1.500,.300]);fill(N,...g);line(Y,.007,...g);
   word('WILDFIRE',S(2.180),.480,.170,W,{});word('8',S(4.500),.560,.190,N,{});});
  top(()=>{sides(s=>{const p=(d,x)=>[S(d),s*x],t=[[.34,.10],[.70,.16],[.56,.20],[1.00,.25],[.80,.29],[1.18,.34],[.60,.38],[.20,.36]];line(Y,.007,...t.map(([d,x])=>p(d,x)));});word('8',S(.420),0,.200,Y,{});});}),
 // Licks of flame off the front wheel and all along the flank, the same down the lid, a solid roof, fine pale lines at the edge, a number on the door, an invented name behind.
 challfc:[['#b01810','#c8a868','#f4f0e8'],['#e07010','#f0c040','#f4f0e8'],['#e8e6dc','#c89830','#0a2a24']].map(([F,Y,W])=>({fill,line,top,both,word,sides})=>{const S=d=>d-2.195,q=(d,y)=>[S(d),y];
  const bz=(a,...c)=>{const o=[a];for(const [x1,y1,x2,y2,x,y] of c){const [x0,y0]=o.at(-1);for(let t=1;t<=8;t++){const k=t/8,m=1-k;o.push([m*m*m*x0+3*m*m*k*x1+3*m*k*k*x2+k*k*k*x,m*m*m*y0+3*m*m*k*y1+3*m*k*k*y2+k*k*k*y]);}}return o.map(([d,y])=>q(d,y));};
  both(()=>{
   const f=bz([-.05,.40],[.00,.56,.10,.640,.260,.640],[.18,.58,.22,.540,.300,.550],[.42,.57,.50,.680,.760,.690],[.66,.64,.66,.590,.760,.580],[1.00,.58,1.10,.640,1.440,.640],[1.28,.60,1.26,.540,1.360,.520],[1.60,.49,1.74,.600,2.160,.600],[1.96,.55,1.94,.500,2.040,.480],[2.30,.44,2.46,.560,2.880,.570],[2.70,.52,2.66,.460,2.760,.430],[2.94,.40,3.06,.520,3.280,.560],[3.16,.42,2.96,.300,2.700,.260],[2.20,.20,1.70,.220,1.100,.140]);
   fill(F,...f,q(1.10,.05),q(-.05,.05));line(Y,.010,...f);
   const h=bz([1.700,.330],[2.00,.300,2.20,.440,2.560,.430],[2.36,.38,2.34,.330,2.420,.310],[2.10,.26,1.90,.300,1.700,.330]);fill('#0c0b0a',...h);
   for(const [k,c] of [[0,F],[.022,Y]])line(c,.008,q(.70,.800-k),q(1.80,.832-k),q(2.60,.846-k),q(3.10,.876-k),q(3.50,.906-k));
   word('3',S(2.440),.640,.380,W,{});word('3',S(2.440),.640,.310,F,{});word('EMBER',S(4.460),.800,.100,W,{});});
  top(()=>sides(s=>{const p=(d,x)=>[S(d),s*x],t=[[.06,.36],[.30,.40],[.80,.33],[.62,.29],[1.20,.27],[.96,.23],[1.42,.17],[1.10,.13],[1.36,.05],[1.30,-.02]];fill(F,p(.06,-.02),...t.map(([d,x])=>p(d,x)));line(Y,.008,...t.map(([d,x])=>p(d,x)));
   fill(F,p(2.04,-.02),p(2.04,.62),p(3.26,.62),p(3.26,-.02));}));
  both(()=>fill(F,q(2.0,1.245),q(2.0,1.40),q(3.98,1.40),q(3.98,.945),q(3.04,.945),q(3.00,1.10),q(2.90,1.245)));}),
 // A dark belly that climbs to the tail, a flame out of the front wheel with an invented name in it, a number over the hind wheel, a dark panel down the bonnet.
 caddyfc:[['#0c0c0d','#b8160c','#f0b41c'],['#0c0c0d','#c8ccd4','#e8b020'],['#081828','#e8e6dc','#d84018']].map(([K,F,Y],i)=>({fill,line,top,both,word,sides})=>{const S=d=>d-2.195,q=(d,y)=>[S(d),y];
  const bz=(a,...c)=>{const o=[a];for(const [x1,y1,x2,y2,x,y] of c){const [x0,y0]=o.at(-1);for(let t=1;t<=8;t++){const k=t/8,m=1-k;o.push([m*m*m*x0+3*m*m*k*x1+3*m*k*k*x2+k*k*k*x,m*m*m*y0+3*m*m*k*y1+3*m*k*k*y2+k*k*k*y]);}}return o.map(([d,y])=>q(d,y));};
  both(()=>{
   fill(K,...bz([1.10,.060],[1.30,.50,2.10,.24,2.70,.420],[3.00,.56,3.20,.760,3.70,.780],[4.20,.790,4.70,.780,5.10,.780]),q(5.10,.05));
   const f=bz([1.080,.130],[1.06,.40,1.14,.660,1.420,.760],[1.80,.84,2.30,.800,2.700,.830],[2.90,.86,2.98,.930,3.100,.990],[3.02,.86,2.94,.780,2.900,.750],[3.06,.76,3.26,.860,3.480,.900],[3.24,.78,3.10,.660,2.940,.590],[2.84,.56,2.80,.600,2.700,.560],[2.30,.32,1.90,.300,1.560,.360],[1.30,.40,1.16,.32,1.080,.130]);
   fill(F,...f);line(Y,.020,...f);word('NIGHT SHIFT',S(2.060),.580,.210,i?'#101114':Y,{});
   const h=bz([-.05,.36],[-.05,.52,.02,.600,.140,.610],[.10,.55,.16,.520,.240,.530],[.34,.55,.42,.670,.640,.690],[.54,.62,.58,.590,.660,.600],[.80,.62,.90,.740,1.140,.750],[1.02,.68,1.00,.60,.980,.500],[.60,.58,.30,.50,-.05,.36]);fill(F,...h);line(Y,.012,...h);
   const w=bz([3.10,.30],[3.14,.62,3.36,.740,3.72,.750],[4.10,.76,4.40,.700,4.60,.560],[4.40,.62,4.10,.660,3.80,.640],[3.50,.62,3.34,.50,3.30,.30]);fill(F,...w);line(Y,.012,...w);
   word('3',S(4.640),.850,.270,i===2?Y:'#d8300c',{});});
  top(()=>sides(s=>fill(K,[S(.16),-s*.02],[S(.16),s*.56],[S(1.90),s*.58],[S(1.90),-s*.02])));
  top(()=>word('3',S(2.900),0,.62,i===2?Y:'#d8300c',{}));}),
 // The bonnet, the doors and the bed in a second colour between dark wings, flames on the door and both wings, an invented name, a number on the roof.
 truck56:[['#a8480c','#b8160c','#f0c030'],['#146c90','#d8dcdc','#e8b028'],['#0c4428','#0c4428','#c89a30']].map(([B,F,Y],i)=>({fill,line,top,both,word,sides,tail})=>{const S=d=>d-2.197,q=(d,y)=>[S(d),y];
  const bz=(a,...c)=>{const o=[a];for(const [x1,y1,x2,y2,x,y] of c){const [x0,y0]=o.at(-1);for(let t=1;t<=8;t++){const k=t/8,m=1-k;o.push([m*m*m*x0+3*m*m*k*x1+3*m*k*k*x2+k*k*k*x,m*m*m*y0+3*m*m*k*y1+3*m*k*k*y2+k*k*k*y]);}}return o.map(([d,y])=>q(d,y));};
  both(()=>{
   fill(B,q(-.1,.880),q(.90,.880),q(1.230,.905),q(1.40,.700),q(1.42,.560),...bz([1.42,.560],[1.80,.50,2.10,.62,2.50,.640]).slice(1),q(2.80,.640),q(2.80,.900),q(4.70,.900),q(4.70,1.055),q(2.52,1.055),q(2.52,1.110),q(1.36,1.110),q(1.20,1.40),q(-.1,1.40));
   if(i<2){
    const d=bz([1.440,.760],[1.56,.90,1.70,.980,1.980,.970],[1.86,.94,1.86,.900,1.940,.890],[2.06,.88,2.10,.970,2.400,.950],[2.26,.92,2.24,.870,2.320,.850],[2.42,.83,2.46,.860,2.580,.840],[2.44,.80,2.40,.740,2.440,.690],[2.10,.56,1.70,.660,1.440,.560]);fill(F,...d);line(Y,.012,...d);
    word('COPPERLINE',S(1.905),.762,.090,i?'#146c90':Y,{});word('2',S(2.180),.460,.190,i?Y:'#e04014',{});
    const w=bz([.050,.300],[.04,.50,.10,.660,.300,.720],[.26,.66,.30,.630,.380,.640],[.50,.66,.56,.770,.860,.780],[.76,.73,.78,.700,.860,.700],[1.00,.70,1.04,.760,1.240,.740],[1.12,.70,1.16,.560,1.100,.480],[.80,.76,.50,.66,.360,.300]);fill(F,...w);line(Y,.010,...w);
    const h=bz([2.900,.300],[2.92,.60,3.02,.800,3.300,.810],[3.80,.82,4.00,.800,4.300,.790],[4.12,.76,4.02,.720,3.940,.700],[3.70,.74,3.34,.74,3.180,.300]);fill(F,...h);line(Y,.010,...h);}});
  top(()=>sides(s=>{fill(B,[S(.10),-s*.02],[S(.10),s*.62],[S(.40),s*.70],[S(1.24),s*.88],[S(1.40),s*.90],[S(1.52),s*.90],[S(1.46),-s*.02]);fill(B,[S(2.505),s*.40],[S(2.505),s*.745],[S(4.62),s*.745],[S(4.62),s*.40]);}));
  if(i<2)top(()=>word('2',S(1.990),0,.44,i?Y:'#d8380c',{}));
  tail(()=>fill(B,[-.70,.400],[-.70,1.06],[.70,1.06],[.70,.400]));}),
 // Flames over a dark lower half with an invented name in them, a broad stripe on the bonnet, a number on the hind corner and the gate. Or a pale middle band.
 blazer70:[['#0a0b10','#1c4ca8','#b8160c','#f0b41c'],['#0a0a0b','#0a0a0b','#b8160c','#f0d060'],['#e8e6dc','#e8e6dc','#0a2858','#c8ccd0']].map(([K,F,R,Y],i)=>({fill,line,top,both,word,sides,tail})=>{const S=d=>d-2.130,q=(d,y)=>[S(d),y];
  const bz=(a,...c)=>{const o=[a];for(const [x1,y1,x2,y2,x,y] of c){const [x0,y0]=o.at(-1);for(let t=1;t<=8;t++){const k=t/8,m=1-k;o.push([m*m*m*x0+3*m*m*k*x1+3*m*k*k*x2+k*k*k*x,m*m*m*y0+3*m*m*k*y1+3*m*k*k*y2+k*k*k*y]);}}return o.map(([d,y])=>q(d,y));};
  both(()=>{
   if(i===2){fill(K,q(-.1,.560),q(-.1,.868),q(4.7,.868),q(4.7,.560));for(const y of [.560,.868])line(Y,.012,q(-.1,y),q(4.7,y));return;}
   const f=bz([-.10,.640],[.14,.700,.20,.900,.300,1.000],[.32,.90,.38,.860,.470,.850],[.60,.88,.74,1.010,1.000,1.060],[.92,.99,.98,.950,1.080,.940],[1.28,.94,1.36,1.080,1.700,1.110],[1.58,1.05,1.62,.985,1.720,.970],[1.98,.95,2.06,1.090,2.420,1.110],[2.28,1.06,2.30,.990,2.400,.970],[2.64,.93,2.80,1.080,3.200,1.090],[3.02,1.05,2.98,.980,3.080,.950],[3.34,.88,3.60,.960,3.960,.930],[3.70,.91,3.64,.860,3.720,.840],[3.92,.80,4.10,.830,4.60,.760]);
   fill(K,q(-.1,.20),...f,q(4.7,.20));
   if(!i)fill(F,q(-.1,.20),...bz([-.10,.640],[.14,.700,.20,.900,.300,1.000],[.32,.90,.38,.860,.470,.850],[.60,.88,.74,1.010,1.000,1.060],[.92,.99,.98,.950,1.080,.940],[1.28,.94,1.36,1.080,1.700,1.110],[1.58,1.05,1.62,.985,1.720,.970],[1.60,.90,1.36,.84,1.240,.560]),q(1.24,.20));
   line(i?'#e8501c':'#dfe4ea',.010,...f);
   const g=bz([1.260,.560],[1.70,.86,2.20,.780,2.760,.900],[2.70,.84,2.78,.800,2.860,.790],[3.00,.78,3.10,.840,3.340,.900],[3.24,.80,3.10,.700,2.900,.660],[2.30,.54,1.80,.480,1.260,.560]);fill(R,...g);line(Y,.010,...g);
   word('DUNE CLUB',S(2.060),.664,.150,Y,{});word('1',S(4.200),1.000,.270,'#d8300c',{});});
  if(i<2){top(()=>sides(s=>fill(i?K:F,[S(.075),-s*.02],[S(.075),s*.34],[S(1.34),s*.38],[S(1.34),-s*.02])));top(()=>word('1',S(.76),0,.40,'#e8501c',{}));}}),
 // The roof and the middle of the bonnet in another colour, flames from the front wheel back over a dark lower half, an invented name in them, a number behind.
 wagoneer:[['#0c0c0d','#b8160c','#f0b41c','#0c0c0d'],['#e8e4d4','#e8e4d4','#c89a20','#0a2418'],['#0c0c0d','#c8ccd0','#e8501c','#08142c']].map(([R,F,Y,K],i)=>({fill,line,top,both,word,sides})=>{const S=d=>d-2.220,q=(d,y)=>[S(d),y];
  const bz=(a,...c)=>{const o=[a];for(const [x1,y1,x2,y2,x,y] of c){const [x0,y0]=o.at(-1);for(let t=1;t<=8;t++){const k=t/8,m=1-k;o.push([m*m*m*x0+3*m*m*k*x1+3*m*k*k*x2+k*k*k*x,m*m*m*y0+3*m*m*k*y1+3*m*k*k*y2+k*k*k*y]);}}return o.map(([d,y])=>q(d,y));};
  both(()=>{
   if(i===1){fill(F,q(-.1,.70),q(-.1,.985),q(4.8,.985),q(4.8,.70));line(Y,.014,q(-.1,1.005),q(4.8,1.005));word('RIDGELINE',S(2.340),1.130,.110,F,{});return;}
   fill(K,q(-.1,.60),q(-.1,1.020),...bz([1.40,1.020],[2.2,1.02,2.8,1.16,3.40,1.185],[3.9,1.20,4.2,1.20,4.80,1.200]),q(4.8,.60));
   const f=bz([-.10,1.150],[.10,1.165,.20,1.250,.560,1.235],[.42,1.215,.40,1.160,.480,1.135],[.70,1.13,.78,1.270,1.200,1.250],[1.03,1.225,1.00,1.165,1.090,1.130],[1.32,1.10,1.45,1.285,1.900,1.250],[1.72,1.225,1.68,1.165,1.780,1.125],[2.05,1.06,2.25,1.260,2.780,1.235],[2.56,1.20,2.52,1.140,2.640,1.095],[2.86,1.03,3.02,1.180,3.480,1.140],[3.10,1.10,2.90,.900,2.500,.845],[2.10,.80,1.70,.800,1.400,.760]);
   fill(F,q(-.1,.60),...f,q(1.40,.60));line(Y,.020,...f);
   word('RIDGELINE',S(2.080),.985,.150,Y,{});word('4',S(4.300),1.080,.250,i?'#e8501c':'#d8300c',{});});
  both(()=>fill(R,q(1.40,1.420),q(1.40,2.0),q(4.80,2.0),q(4.80,1.420)));
  top(()=>sides(s=>{fill(R,[S(1.555),-s*.02],[S(1.70),s*.90],[S(4.52),s*.90],[S(4.52),-s*.02]);if(i!==1)fill(K,[S(-.05),-s*.02],[S(-.05),s*.40],[S(1.46),s*.42],[S(1.46),-s*.02]);}));
  if(i===0)top(()=>word('4',S(.90),0,.40,'#d8300c',{}));}),
 // Two pale threads along the flank, over and under the crease.
 deora:[({line,both})=>{const S=d=>d-2.423;both(()=>{line('#eef0e4',.020,[S(.12),.720],[S(1.2),.700],[S(3.2),.700],[S(4.82),.715]);line('#eef0e4',.008,[S(.14),.690],[S(1.2),.672],[S(3.2),.672],[S(4.82),.690]);});}],
 // cover, gold numerals and an invented oil's name.
 watson:[['#c81414','#1c2c9c','#c89838','#101114','#1c2c9c','1'],['#e85c14','#0c2450','#f4f2ec','#0c2450','#0c2450','6'],['#0c5c38','#c81414','#c89838','#101114','#0c5c38','16']].map(([R,B,N,K,W,T])=>({fill,line,both,top,word})=>{const S=d=>d-1.800;
  both(()=>{fill(R,[S(-.02),.10],[S(-.02),1],[S(.70),1],[S(.74),.70],[S(.82),.56],[S(.80),.10]);line(B,.012,[S(.715),1],[S(.755),.70],[S(.835),.565]);
   fill(R,[S(.76),.500],[S(1.80),.480],[S(2.62),.500],[S(3.30),.520],[S(2.60),.440],[S(1.80),.425],[S(.76),.430]);line(B,.010,[S(.80),.515],[S(1.80),.496],[S(2.62),.516],[S(3.34),.536]);line(B,.010,[S(.80),.412],[S(1.80),.408],[S(2.60),.424],[S(3.30),.506]);
   word('SPEEDOIL',S(2.150),.610,.105,W,{});word('SPEEDOIL',S(1.250),.335,.060,W,{});word(T,S(3.420),.640,.200,K,{slant:-.1,stroke:0});word(T,S(3.426),.642,.176,N,{slant:-.1});});
  top(()=>{fill(R,[S(-.05),-.5],[S(.74),-.5],[S(.76),-.30],[S(.86),-.16,S(1.02),-.06,S(1.24),0],[S(1.02),.06,S(.86),.16,S(.76),.30],[S(.74),.5],[S(-.05),.5]);word(T,S(.400),0,.200,K,{});word(T,S(.404),0,.172,N,{});
   for(const s of [-1,1]){line(B,.012,[S(.785),s*.42],[S(.800),s*.30],[S(.900),s*.180],[S(1.050),s*.090],[S(1.330),s*.022]);
    fill(R,[S(1.18),s*.205],[S(1.27),s*.262],[S(1.262),s*.226],[S(1.44),s*.232],[S(1.56),s*.270],[S(1.50),s*.216],[S(1.60),s*.205],[S(1.50),s*.194],[S(1.56),s*.140],[S(1.44),s*.178],[S(1.262),s*.184],[S(1.27),s*.148]);}});}),
 // Ghost flames in a darker shade run back from the cowl; over them a lens on the door with an invented word and three licks behind it; a small flame on the bed's cover.
 tbucket:[['#083a98','#d8141c','#f8c818','#f4f2ec','#c01010'],['#b87c04','#c81810','#fff0c0','#101114','#101114'],['#780604','#f0a010','#f8dc50','#f4f2ec','#7a0a06']].map(([G,R,Y,E,W])=>({fill,line,both,top,word})=>{const S=d=>d-1.580;
  both(()=>{for(const [y,l] of [[.860,.62],[.800,.44],[.720,.30],[.480,.52],[.540,.34]])fill(G,[S(1.700),y+.024],[S(1.85),y+.050,S(1.70+l*.7),y+.020,S(1.70+l),y+.034],[S(1.70+l*.7),y-.006,S(1.85),y-.004,S(1.70),y-.024]);
   for(const [y,l] of [[.845,.42],[.690,.22],[.500,.26]])fill(R,[S(1.655),y+.040],[S(1.76),y+.046,S(1.68+l*.6),y+.014,S(1.68+l),y+.030],[S(1.68+l*.6),y-.020,S(1.76),y-.010,S(1.655),y-.044]);
   for(const [y,l] of [[.800,.20],[.690,.26],[.580,.17]])fill(R,[S(2.32),y+.050],[S(2.40),y+.052,S(2.34+l*.6),y+.010,S(2.34+l),y+.040],[S(2.34+l*.6),y-.026,S(2.40),y-.014,S(2.32),y-.050]);
   const lens=(k,c)=>fill(c,[S(2.120-.300*k),.672],[S(2.120-.180*k),.672+.110*k,S(2.120+.200*k),.672+.150*k,S(2.120+.300*k),.690],[S(2.120+.180*k),.690-.110*k,S(2.120-.200*k),.672-.150*k,S(2.120-.300*k),.672]);
   lens(1.10,E);lens(1.03,R);lens(.94,Y);word('BUCKET',S(2.120),.681,.084,W,{slant:-.16});});
  top(()=>{fill(R,[S(2.76),-.10],[S(2.86),-.14,S(2.94),-.10,S(3.02),-.13],[S(2.96),-.06,S(2.96),-.02,S(3.03),0],[S(2.96),.02,S(2.96),.06,S(3.02),.13],[S(2.94),.10,S(2.86),.14,S(2.76),.10]);fill(Y,[S(2.79),-.055],[S(2.86),-.08,S(2.90),-.05,S(2.96),-.07],[S(2.92),-.02,S(2.92),.02,S(2.96),.07],[S(2.90),.05,S(2.86),.08,S(2.79),.055]);});}),
 // A black hood with a thin frame on each side: a paw print that trails licks of flame; or a cream hood with an invented name.
 muttmobile:[['#0b0c0e','#c87828','#2c8cd8','#e8e2d4',0],['#eee8d6','#0a4c50','#0a4c50','#111214',1],['#0b0c0e','#e8b8d0','#e85c98','#f2ece0',0]].map(([K,L,F,W,N])=>({fill,line,disc,both,top,word})=>{const S=d=>d-2.055;
  both(()=>{fill(K,[S(2.05),1.00],[S(2.10),1.80],[S(4.00),1.80],[S(4.00),.950],[S(2.80),.950],[S(2.70),1.00]);
   line(L,.012,[S(2.880),1.415],[S(3.560),1.425],[S(3.700),1.020],[S(2.960),1.020],[S(2.870),1.415]);
   if(N){word('STRAY',S(3.300),1.300,.150,W,{slant:-.1});word('PATROL',S(3.310),1.130,.135,W,{slant:-.1});return;}
   for(const [y,l,h] of [[1.300,.42,.040],[1.215,.52,.046],[1.125,.40,.038]])fill(F,[S(3.16),y+h],[S(3.24),y+h*1.5,S(3.16+l*.5),y+h*.2,S(3.16+l),y+h*1.3],[S(3.16+l*.7),y-h*.4,S(3.16+l*.5),y+h*.4,S(3.16+l*.42),y-h*.3],[S(3.30),y-h*1.3,S(3.22),y-h*.9,S(3.16),y-h]);
   const pad=(d,y,a,b)=>fill(W,...Array.from({length:18},(_,k)=>[S(d+a*Math.cos(k*Math.PI/9)),y+b*Math.sin(k*Math.PI/9)]));
   pad(3.150,1.215,.085,.105);for(const [d,y] of [[3.075,1.335],[3.005,1.270],[2.990,1.180],[3.050,1.105]])pad(d,y,.036,.030);});
  top(()=>fill(K,[S(2.108),-.695],[S(3.76),-.695],[S(3.76),.695],[S(2.108),.695]));}),
 // Small lettering on the waist with a little chevron over it; or three pale bars across the nose as well.
 twinmill:[['#f4f2ec','#f07818',0],['#141a08','#f4f2ec','#e8f060']].map(([W,F,B])=>({fill,both,word,top})=>{const S=d=>d-2.270;
  both(()=>{word('DUO MILL',S(2.160),.610,.052,W,{});fill(F,[S(2.090),.680],[S(2.130),.700],[S(2.210),.692],[S(2.170),.680],[S(2.200),.664],[S(2.130),.666]);});
  if(B)top(()=>{for(let j=0;j<3;j++)fill(B,[S(.86+j*.052),.090],[S(.89+j*.052),.090],[S(.89+j*.052),.300],[S(.86+j*.052),.300]);});}),
 // Dark bands full of bright rivets round the door and along the foot, pale slats inside them, a small star on the cowl; thorny scratches on the roof.
 surfcrate:[['#08090b','#dfe4e8','#8fa6b8','#b01418'],['#041c40','#e8eef2','#8cc4e0','#f0b020'],['#5c1c04','#f8ead0','#f0c890','#1c1410']].map(([K,W,B,R])=>({fill,line,disc,both,top,sides})=>{const S=d=>d-2.130;
  const at=(l,d)=>{let i=0;while(i<l.length-2&&l[i+1][0]<d)i++;const [a,p]=l[i],[b,q]=l[i+1];return p+(q-p)*Math.min(1,Math.max(0,(d-a)/(b-a)));};
  const T=[[1.90,.682],[2.00,.705],[2.60,.790],[3.05,.846],[3.60,.890],[4.11,.908]],F=[[1.90,.222],[2.30,.242],[2.70,.322],[3.05,.388]];
  both(()=>{
   for(let j=0;j<5;j++){const a=d=>{const t=at(T,d)-.060,f=at(F,d)+.060;return [t-(t-f)*(j+.10)/5,t-(t-f)*(j+.72)/5];},D=[2.130+.030*j,2.45,2.72,2.985];fill(j%2?W:B,...D.map(d=>[S(d),a(d)[0]]),...D.reverse().map(d=>[S(d),a(d)[1]]));}
   line(K,.066,...[1.95,2.3,2.7,3.1,3.6,4.10].map(d=>[S(d),at(T,d)]));line(K,.060,[S(3.040),.86],[S(3.040),.39]);line(K,.060,...[1.98,2.3,2.7,3.05].map(d=>[S(d),at(F,d)]));line(K,.056,[S(2.060),.70],[S(2.010),.24]);
   const dots=(p,n)=>{for(let j=0;j<n;j++){const t=j/(n-1),i=Math.min(p.length-2,Math.floor(t*(p.length-1))),u=t*(p.length-1)-i;disc(W,S(p[i][0]+(p[i+1][0]-p[i][0])*u),p[i][1]+(p[i+1][1]-p[i][1])*u,.0095);}};
   dots([1.98,2.4,2.8,3.2,3.6,4.0].map(d=>[d,at(T,d)]),32);dots([[3.040,.800],[3.040,.430]],7);dots([2.02,2.35,2.70,3.04].map(d=>[d,at(F,d)]),17);dots([[2.052,.640],[2.020,.290]],6);
   for(let i=0;i<9;i++)for(let j=0;j<16;j++){const d=3.095+i*.022,y=.420+j*.026;if(Math.hypot(d-3.58,y-.37)>.485&&y<.835)disc(B,S(d),y,.0070);}
   {const c=[S(1.948),.520];fill(W,...Array.from({length:10},(_,k)=>{const a=k*Math.PI/5,r=k%2?.012:.030;return [c[0]+r*Math.sin(a),c[1]+r*Math.cos(a)];}));}});
  top(()=>sides(s=>{for(const [d,x,l,q] of [[2.26,.06,.60,1],[2.40,.22,.80,-1],[2.70,.05,.70,1],[2.95,.30,.62,1],[3.05,.12,.50,-1]]){
   fill(R,[S(d),s*x],[S(d+l*.30),s*(x+.030*q)],[S(d+l*.36),s*(x+.090*q)],[S(d+l*.42),s*(x+.034*q)],[S(d+l*.66),s*(x+.010*q)],[S(d+l*.70),s*(x-.050*q)],[S(d+l*.76),s*(x+.006*q)],[S(d+l),s*(x+.040*q)],[S(d+l*.72),s*(x-.010*q)],[S(d+l*.44),s*(x+.012*q)],[S(d+l*.24),s*(x+.004*q)]);}}));}),
 // Black above the edge of the flank; hollow black teardrops with long tails stream back over the colour from a black face.
 eviltwin:[['#8a880c','#0e0f10'],['#2c78b0','#080c14'],['#c04808','#140804']].map(([P,K])=>({fill,both,top,sides})=>{const S=d=>d-2.515;
  // (a round head, a neck, a long tail that swings once up and down: d and y of the head, length, half height, rise, swing)
  const flame=(d,y,l,h,rise,a)=>{const e=t=>Math.min(1,Math.max(0,t)),c=t=>y+rise*e(t)**2*(3-2*e(t))+a*Math.sin(t*6.6)*e(t*3),w=t=>h*(t<.10?Math.sqrt(1-((.10-t)/.10)**2):t<.46?1-.74*e((t-.10)/.36)**2*(3-2*e((t-.10)/.36)):.26*(1-((t-.46)/.54)**2)),
   loop=(p,q,k)=>{const T=Array.from({length:26},(_,j)=>p+(q-p)*j/25),n=t=>k===1?w(t):k*w(.10+(t-p)/(q-p)*.40)*Math.min(1,Math.sqrt(8*(t-p)/(q-p)));return [...T.map(t=>[S(d+l*t),c(t)+n(t)]),...T.reverse().map(t=>[S(d+l*t),c(t)-n(t)])];};
   fill(K,...loop(0,1,1));fill(P,...loop(.030,.36,.50));};
  both(()=>{for(const q of [[.130,.765,1.75,.068,-.02,.016],[.290,.600,1.50,.060,.05,.018],[.830,.672,1.85,.056,-.02,-.020],[1.810,.645,1.40,.054,.08,-.020],[2.540,.560,.80,.056,.20,.004],[2.850,.440,.72,.052,.20,.004],[2.230,.430,.95,.048,-.07,.012],[3.240,.700,1.50,.056,-.04,-.022],[4.290,.640,.88,.046,-.05,.010],[3.820,.300,1.20,.040,.02,.008]])flame(...q);
   fill(K,[S(-.2),.30],[S(-.2),.95],[S(.020),.95],[S(.060),.80],[S(.180),.62],[S(.230),.30]);
   fill(K,[S(.40),.938],[S(4.42),.938],[S(4.42),1.60],[S(.40),1.60]);});
  top(()=>sides(s=>fill(K,[S(.330),0],[S(.330),s*.500],[S(.700),s*.700],[S(2.100),s*.800],[S(3.700),s*.830],[S(4.300),s*.640],[S(4.780),s*.300],[S(4.900),0])));}).concat((({fill,both,line,word})=>{const S=d=>d-2.515,q=l=>l.map((v,i)=>i%2?v:S(v));const e=[[-.20,.800],[1.00,.815],[2.00,.815],[2.80,.850,3.40,.880,3.90,.860],[4.40,.820,4.80,.700,5.20,.520]].map(q);
  // the 2004 convention's two tones: silver below the belt from the nose to the point of the tail, a warm line between
  both(()=>{fill('#b0b3b8',...e,q([5.20,-.10]),q([-.20,-.10]));line('#b8280c',.026,...e);line('#f09028',.010,...e);
   fill('#e06018',...[[3.40,.590],[3.62,.590],[3.62,.700],[3.40,.700]].map(q));for(let i=0;i<4;i++)for(let j=0;j<2;j++)if((i+j)%2)fill('#141416',...[[3.40+i*.055,.590+j*.055],[3.455+i*.055,.590+j*.055],[3.455+i*.055,.645+j*.055],[3.40+i*.055,.645+j*.055]].map(q));word('MEET No.4',S(3.51),.525,.062,'#141416');});})),
 // A black roof over thin airbrushed flames: teardrops with long hooked tails, dark on the outside, warm within.
 shoebox:[['#0c0c0e','#8a4a0a','#e8940c'],['#0c1424','#0c3468','#e8f0f4'],['#3c1010','#7c1810','#e85c20']].map(([K,D,O])=>({fill,line,both,top})=>{const S=d=>d-2.095;
  const lick=(d,y,l,h,k=1,r=.9)=>[[S(d),y-h*r*k],[S(d+l*.16),y-h*1.5*k,S(d+l*.34),y-h*1.3*k,S(d+l*.52),y-h*.3*k],[S(d+l*.68),y+h*.55*k,S(d+l*.84),y+h*.9*k,S(d+l),y+h*.5*k],[S(d+l*.86),y+h*1.7*k,S(d+l*.66),y+h*1.7*k,S(d+l*.46),y+h*.9*k],[S(d+l*.30),y+h*.2*k,S(d+l*.16),y+h*(r-.4)*k,S(d),y+h*r*k]];
  // (a round head at the front, drawn back to a point)
  const drop=(d,y,l,h,k)=>[[S(d),y],[S(d),y+h*1.25,S(d+l*.22),y+h*1.2,S(d+l*.42),y+h*(.55+.5*k)],[S(d+l*.62),y+h*1.1*k,S(d+l*.80),y+h*2.3*k,S(d+l),y+h*1.9*k],[S(d+l*.78),y+h*1.7*k,S(d+l*.60),y+h*.2*k,S(d+l*.42),y+h*(-.5+.4*k)],[S(d+l*.22),y-h*1.2,S(d),y-h*1.25,S(d),y]];
  const flame=q=>{line(O,.028,...q);line(D,.012,...q);};
  both(()=>{for(const [d,y,l,h,k] of [[1.090,.590,1.02,.044,1],[1.760,.488,1.24,.036,1.2],[2.480,.800,.86,.044,.5],[2.690,.566,.52,.036,.6],[2.280,.276,.80,.026,1.4],[1.250,.300,1.06,.030,.7],[1.560,.720,.92,.034,-.4],[4.110,.800,.38,.034,.4],[4.150,.620,.36,.030,-.5],[.170,.700,.86,.030,.5]])flame(drop(d,y,l,h,k));
   for(const [d,y,l,h,k,q] of [[.980,.760,1.50,.022,1,.05],[1.100,.420,1.10,.022,-1,.05],[2.050,.640,1.10,.022,1,.05],[1.950,.390,1.20,.020,1,.05],[4.020,.710,.52,.018,-1,.05],[4.060,.480,.46,.018,1,.05]])flame(lick(d,y,l,h,k,q));
   fill(K,[S(1.26),.955],[S(3.66),.955],[S(3.66),1.60],[S(1.26),1.60]);});
  top(()=>{fill(K,[S(1.300),-1],[S(3.625),-1],[S(3.625),1],[S(1.300),1]);
   for(const s of [1,-1])for(const [d,x,l,h,k] of [[.16,.30,.86,.040,1],[.20,.52,.80,.036,-1],[.30,.66,.90,.030,1]])flame(drop(d,.5,l,h,k).map(p=>p.map((v,i)=>i%2?s*(x+(v-.5)):v)));});}),
 // White below the crease and on the two panels of the bed cover, a red bird on the door, an invented oil on the bed.
 apache58:[['#f2efe8','#a80c10','#1c3c9c'],['#f2efe8','#1c6c94','#123048'],['#f0ead4','#3c8468','#1c3c30']].map(([W,B,K])=>({fill,top,both,word,sides,tail})=>{const S=d=>d-2.228;
  both(()=>{fill(W,[S(-.12),.10],[S(-.12),.790],[S(.10),.786],[S(1.40),.762],[S(2.54),.744],[S(4.84),.738],[S(4.84),.10]);
   const p=(x,y)=>[S(1.905+x*1.22),.575+y*1.22];
   fill(B,...run([p(-.330,.020),p(-.200,.055),p(-.110,.020),p(-.020,.030)]),...run([p(-.020,.030),p(-.110,.130),p(-.190,.180),p(-.300,.205)]),...run([p(-.300,.205),p(-.130,.215),p(.010,.170),p(.085,.052)]),...run([p(.085,.052),p(.140,.092),p(.200,.096),p(.232,.060)]),p(.300,.040),p(.232,.026),...run([p(.232,.026),p(.200,-.050),p(.110,-.090),p(.010,-.070)]),...run([p(.010,-.070),p(-.110,-.040),p(-.200,-.030),p(-.330,-.080)]),p(-.250,-.018));
   fill(W,...run([p(.030,.045),p(-.010,.105),p(-.080,.145),p(-.190,.170)]),...run([p(-.190,.170),p(-.090,.128),p(-.030,.090),p(.006,.038)]));
   word('Larkoil',S(3.400),.664,.140,K,{});word('ROAD SERVICE',S(3.400),.560,.054,'#1a1a1c',{});});
  top(()=>sides(s=>fill(W,[S(2.640),s*.206],[S(4.554),s*.206],[S(4.554),s*.864],[S(2.640),s*.864])));
  tail(()=>{fill(W,[-1.1,.10],[-1.1,.738],[1.1,.738],[1.1,.10]);word('ROADSIDE',0,.654,.130,'#1a1a1c',{});});}),
 // 1: a big pale number leaning on the flank with invented small plates under it. 2: a flower of long petals round the lamp of the side window.
 hypermite:[({fill,both,word})=>{const S=d=>d-.9425,W='#bfe0ec',R='#c83038',K='#0c0c10';
  both(()=>{word('12',S(.520),.930,.330,W,{slant:-.08});word('MITY',S(.560),.700,.070,R,{slant:.2});fill('#3a78b8',[S(.44),.560],[S(.44),.606,S(.70),.606,S(.70),.560],[S(.70),.514,S(.44),.514,S(.44),.560]);word('DUO',S(.570),.560,.056,W);fill(R,[S(.42),.440],[S(.72),.455],[S(.72),.488],[S(.42),.473]);fill(W,[S(.44),.330],[S(.72),.345],[S(.72),.415],[S(.44),.400]);word('N 12',S(.580),.372,.044,K);});},
 ({fill,line,both})=>{const S=d=>d-.9425,M='#8ce8c8',G='#1c9c70',Y='#e8a860';
  both(()=>{const c=[.640,1.400];for(const [a,l,w] of [[-2.55,.46,.075],[-2.10,.62,.085],[-1.62,.72,.090],[-1.15,.62,.085],[-.68,.44,.075]]){const q=(u,v)=>[S(c[0]+Math.cos(a)*(.10+l*u)-Math.sin(a)*w*v),c[1]+Math.sin(a)*(.10+l*u)+Math.cos(a)*w*v],P=[q(0,0),[...q(.30,.35),...q(.55,1),...q(.80,1)],[...q(1.03,1),...q(1.03,-1),...q(.80,-1)],[...q(.55,-1),...q(.30,-.35),...q(0,0)]];fill(M,...P);line(G,.012,...P);}
   fill(Y,[S(.34),.560],[S(.46),.600,S(.60),.520,S(.72),.420],[S(.74),.24],[S(.36),.24]);line(G,.012,[S(.34),.560],[S(.46),.600,S(.60),.520,S(.72),.420],[S(.74),.24]);});}],
 // Curled licks in gold over a darker shade from the front wing along the doors, a pinstriped plume on the bonnet, a wreath of flame on the boot.
 swoop:[['#e6c468','#2838b0','#f0e6cc'],['#b8c4d8','#3c1070','#f0f0f0'],['#f0d0a0','#3a0c08','#f4e6c8']].map(([L,K,T])=>({fill,line,top,both,word,sides})=>{const S=d=>d-2.000;
  // (a lick: a curl that rolls back on itself, then runs out to a point behind)
  const lick=(d,y,l,h,v=1)=>{const q=(u,w)=>[S(d+l*u),y+v*h*w],P=[q(0,0),[...q(.10,.55),...q(.22,1.00),...q(.36,.92)],[...q(.50,.84),...q(.50,.42),...q(.38,.40)],[...q(.46,.30),...q(.60,.62),...q(.74,.44)],[...q(.84,.32),...q(.92,.30),...q(1,.40)],[...q(.86,.10),...q(.66,.02),...q(.50,.10)],[...q(.32,.20),...q(.14,.10),...q(0,0)]];fill(K,...P);line(L,.0115,...P);};
  both(()=>{for(const [d,y,l,h,v] of [[1.44,.880,.92,.150,1],[1.62,.790,1.10,.150,1],[1.40,.760,.86,.130,-1],[1.72,.600,1.02,.130,1],[1.90,.530,.86,.110,-1],[1.30,.930,.50,.080,1]])lick(d,y,l,h,v);});
  top(()=>{sides(s=>{const p=(d,x)=>[S(d),s*x],c=(...a)=>a.flatMap(([d,x])=>p(d,x));
    line(L,.0070,p(.20,.004),c([.40,.012],[.62,.030],[.86,.020]),c([.98,.012],[1.06,.040],[1.16,.050]));line(L,.0070,p(.34,.010),c([.50,.090],[.66,.150],[.88,.170]),c([.80,.120],[.78,.080],[.92,.070]));
    line(L,.0070,p(.50,.060),c([.60,.170],[.76,.230],[1.02,.250]),c([.92,.190],[.90,.150],[1.04,.130]));line(L,.0070,p(.66,.020),c([.78,.090],[.96,.110],[1.18,.100]));line(K,.0060,p(.44,.040),c([.56,.130],[.72,.190],[.95,.205]));
    // the wreath round the name on the boot
    for(let i=0;i<7;i++){const a=-1.25+i*.42,R=.30,o=(r,b)=>[3.800+r*Math.sin(b)*.95,Math.max(.01,.02+r*Math.cos(b))];const A=o(R,a),B=o(R+.12,a+.10),D=o(R+.05,a+.36),E=o(R-.02,a+.22);fill(L,p(...A),c(o(R+.04,a-.02),o(R+.08,a+.04),B),c(o(R+.05,a+.16),o(R+.02,a+.26),D),c(o(R+.0,a+.32),E,A));}
   });word('SWOOP',S(3.800),0,.150,T);});}),
 // Thin blue and yellow flames over the bonnet and the edges of the open roof, a sun with a number; an invented desert race on the doors.
 bajabug:[['#16205c','#e8b41c','#16205c'],['#0a3c50','#f0ece0','#f0ece0']].map(([L,K,T])=>({fill,line,top,both,word,sides,disc})=>{const S=d=>d-1.718;
  const tongue=(d,x,l,w,s)=>{const q=(u,v)=>[S(d+l*u),s*(x+w*v)],p=[...q(.45,-.55),...q(.62,.40),...q(1,.10)],b=[...q(.66,.95),...q(.50,.30),...q(.30,1.05)];
   fill(K,q(0,-.5),[...q(.16,-.42),...q(.28,-.05),...q(.42,-.02)],[...q(.30,.30),...q(.16,.52),...q(0,.5)]);line(L,.009,q(0,-.55),p,b,[...q(.16,1.10),...q(.06,.85),...q(0,.60)]);};
  top(()=>{sides(s=>{tongue(.62,.060,.50,.090,s);tongue(.56,.190,.46,.090,s);tongue(.46,.300,.38,.080,s);tongue(1.43,.500,.95,.040,s);});
   const r=.150,n=40,ring=q=>Array.from({length:n+1},(_,i)=>{const a=i*2*Math.PI/n;return [S(.440)+q*Math.cos(a)*.80,q*Math.sin(a)];});fill(L,...ring(r+.016));fill(K,...ring(r));word('21',S(.440),0,.150,L);});
  both(()=>{word('LONG DUNE',S(1.690),.962,.115,T);word('700 MILE NIGHT RUN',S(1.690),.866,.054,T);fill(K,[S(1.16),.826],[S(2.22),.826],[S(2.18),.804],[S(1.20),.804]);fill(T,[S(1.20),.786],[S(2.18),.786],[S(2.14),.774],[S(1.24),.774]);});}),
 // An invented mark on the brow of the roof: rings like the grain of a log, in gold on black.
 woody40:[({fill,line,top})=>{const S=d=>d-2.0425,K='#120a06',G='#c89038',R='#8c2c14';
  const ring=(a,b,k)=>{const n=72,p=[];for(let i=0;i<n;i++){const t=i*2*Math.PI/n,r=1+.09*Math.sin(t*3+k)+.05*Math.sin(t*7+k*2);p.push([S(2.000+a*r*Math.cos(t)),b*r*Math.sin(t)]);}return p;};
  top(()=>{const o=ring(.185,.330,0);fill(K,...o);[[.170,.308,G],[.138,.250,R],[.108,.196,G],[.078,.140,R],[.046,.082,G]].forEach(([a,b,c],i)=>{const q=ring(a,b,i*.4);line(c,.010,...q,q[0]);});fill(G,...ring(.018,.034,1));});}],
 // Tone on tone: licks along both wings, an invented name on the pressed panel, small squares down the sides of the roof.
 panel56:[['#2a4ccc','#071056'],['#d8483c','#4c0408'],['#8c3c18','#f4e6b8']].map(([L,K])=>({fill,top,both,word,sides})=>{const S=d=>d-2.257;
  const lick=(d,y,l,h,k=1)=>fill(L,...run([[S(d),y+h],[S(d+l*.34*k),y+h*.95],[S(d+l*.70*k),y+h*.52],[S(d+l*k),y+h*.62]]),...run([[S(d+l*k),y+h*.62],[S(d+l*.62*k),y+h*.20],[S(d+l*.30*k),y+h*.22],[S(d),y]]));
  both(()=>{for(const [d,y,l,h] of [[.03,.780,.52,.130],[.03,.660,.62,.110],[.03,.560,.44,.090],[.03,.460,.34,.080]])lick(d,y,l,h);
   fill(L,[S(4.76),.46],[S(4.76),.86],[S(4.46),.86],[S(4.46),.70]);for(const [d,y,l,h] of [[4.50,.780,.90,.080],[4.50,.700,.62,.080],[4.50,.620,.30,.070]])lick(d,y,l,h,-1);
   fill(L,...run([[S(2.66),1.470],[S(2.90),1.586],[S(3.40),1.622],[S(3.96),1.560]]),...run([[S(3.96),1.560],[S(3.40),1.400],[S(2.94),1.352],[S(2.66),1.470]]));word('NIGHT MILL',S(3.290),1.488,.128,K,{slant:.2});});
  top(()=>sides(s=>{for(let i=0;i<24;i++)for(let j=0;j<3;j++)if((i+j)%2)fill(L,[S(1.98+i*.088),s*(.400+j*.066)],[S(2.068+i*.088),s*(.400+j*.066)],[S(2.068+i*.088),s*(.466+j*.066)],[S(1.98+i*.088),s*(.466+j*.066)]);}));}).concat((({both,top,fill,line,disc,word,sides})=>{const S=d=>d-2.257,q=l=>l.map((v,i)=>i%2?v:S(v));const K='#160a1c',O='#f06a10',P='#5a1c88',N='#a8d828';
  // the charity car of 2005 for a Halloween party: a moon, bats, grinning gourds and a hill, all drawn for this game
  const bat=(d,y,w,F=S)=>fill(K,[F(d),y+w*.10],[F(d+w*.12),y+w*.24],[F(d+w*.18),y+w*.10],[F(d+w*.55),y+w*.34],[F(d+w),y+w*.05],[F(d+w*.72),y+w*.08],[F(d+w*.58),y-w*.12],[F(d+w*.36),y-w*.02],[F(d),y-w*.30],[F(d-w*.36),y-w*.02],[F(d-w*.58),y-w*.12],[F(d-w*.72),y+w*.08],[F(d-w),y+w*.05],[F(d-w*.55),y+w*.34],[F(d-w*.18),y+w*.10],[F(d-w*.12),y+w*.24]);
  const gourd=(d,y,r)=>{disc(O,S(d-r*.45),y,r*.72);disc(O,S(d+r*.45),y,r*.72);disc('#f88a28',S(d),y,r*.78);fill('#2c5a14',[S(d-r*.10),y+r*.7],[S(d+r*.12),y+r*.7],[S(d+r*.22),y+r*1.08],[S(d),y+r*1.02]);for(const k of [-1,1])fill(K,[S(d+k*r*.62),y+r*.12],[S(d+k*r*.16),y+r*.12],[S(d+k*r*.40),y+r*.46]);fill(K,[S(d-r*.76),y-r*.10],[S(d-r*.36),y-r*.24],[S(d-r*.20),y-r*.12],[S(d),y-r*.28],[S(d+r*.20),y-r*.12],[S(d+r*.36),y-r*.24],[S(d+r*.76),y-r*.10],[S(d+r*.40),y-r*.52],[S(d+r*.14),y-r*.36],[S(d),y-r*.56],[S(d-r*.14),y-r*.36],[S(d-r*.40),y-r*.52]);};
  both(()=>{fill(P,...[[2.56,1.32],[4.30,1.32],[4.24,1.80],[2.58,1.80]].map(q));disc('#f6e8a8',S(3.86),1.520,.150);bat(3.84,1.505,.150);bat(3.06,1.655,.085);bat(3.42,1.640,.060);word('MIDNIGHT RUN',S(3.17),1.440,.110,N,.80);
   fill(K,...[[1.98,.30],[2.02,.440],[2.12,.640,2.40,.780,2.70,.800],[3.10,.860,3.50,.980,3.96,.900],[4.20,.860,4.36,.900,4.60,.980],[4.60,.30]].map(q));gourd(2.36,.700,.130);gourd(2.78,.610,.100);for(const [d,y,w] of [[2.70,1.060,.120],[3.30,1.150,.090],[3.80,1.080,.110]])bat(d,y,w);
   for(const [d,h] of [[.10,.16],[.30,.22],[.52,.13],[.74,.18]])fill(N,...[[d-.12,1.02],[d+.14,1.02],[d+.06,1.02-h*.5],[d+.03,1.02-h],[d-.02,1.02-h*.5]].map(q));});
  top(()=>{for(const [d,x,w] of [[2.20,.10,.20],[2.90,-.24,.15],[3.40,.26,.17],[3.96,-.10,.21]])bat(d,x,w);});})),
 // A black panel under the slats of the bonnet, a small callout on the wing; or with a stripe that follows the hip as well.
 charger71:[['#e8601c',0],['#141416','#b01c14']].map(([O,B])=>({fill,top,both,word})=>{const S=d=>d-2.4705,K='#101113';
  top(()=>{fill(K,[S(.520),-.232],[S(1.260),-.262],[S(1.260),.262],[S(.520),.232]);for(const s of [-1,1])word('440 MAGNA',S(1.080),s*.305,.034,O);});
  both(()=>{word('C/T',S(1.440),.742,.052,O,{slant:.3});fill(O,[S(4.660),.700],[S(4.790),.700],[S(4.790),.712],[S(4.660),.712]);fill(O,[S(4.660),.676],[S(4.790),.676],[S(4.790),.688],[S(4.660),.688]);
   if(B)fill(B,...run([[S(1.95),.800],[S(2.60),.806],[S(3.10),.838],[S(3.60),.874],[S(4.30),.872],[S(5.10),.846]]),...run([[S(5.10),.786],[S(4.30),.802],[S(3.60),.800],[S(3.10),.784],[S(2.60),.776],[S(1.95),.788]]));});}),
 // Wings, boards, the spare's cover, the roof and the blind quarter in the lighter colour, an invented line of script on the quarter.
 packard:[['#3a78b0','#0a1030'],['#e4d4a8','#5c0c18'],['#a8b0b8','#101216']].map(([L,K])=>({fill,word,disc,line,both,top,tail,sides})=>{const S=d=>d-2.725,V=(l,o)=>l.map(([d,y])=>[S(d),y+o]);
  both(()=>{fill(L,[S(.10),0],[S(.10),.50],...V([[.205,.50],[.25,.65],[.30,.74],[.35,.80],[.42,.865],[.51,.92],[.60,.962],[.71,.985],[.91,.985],[1.01,.965],[1.11,.935],[1.33,.848],[1.56,.735],[1.75,.635],[1.90,.565],[2.09,.50],[2.32,.45]],.014),[S(2.48),.442],[S(4.00),.442],[S(4.00),0]);
   disc(L,S(1.830),.800,.350);
   fill(L,[S(3.90),0],[S(3.925),.436],...V([[3.947,.436],[4.004,.56],[4.05,.64],[4.11,.72],[4.19,.80],[4.273,.86],[4.37,.915],[4.484,.95],[4.57,.967],[4.653,.968],[4.72,.957],[4.793,.93],[4.87,.885],[4.933,.83],[5.045,.69],[5.136,.545],[5.185,.44]],.014),[S(5.24),0]);
   fill(L,[S(4.130),1.235],[S(5.10),1.235],[S(5.10),1.95],[S(2.30),1.95],[S(2.30),1.646],[S(4.130),1.646]);
   word('Regent Club',S(4.460),1.345,.068,K,{slant:.30});line(K,.006,[S(4.68),1.300],[S(4.24),1.300]);});
  top(()=>{fill(L,[S(.05),-.95],[S(.690),-.95],[S(.690),.95],[S(.05),.95]);fill(L,[S(2.470),-.66],[S(5.00),-.66],[S(5.00),.66],[S(2.470),.66]);
   sides(s=>fill(L,[S(.680),s*.250],[S(1.20),s*.350],[S(1.80),s*.477],[S(2.16),s*.575],[S(2.36),s*.640],[S(2.465),s*.660],[S(2.472),s*.560],[S(3.60),s*.560],[S(3.70),s*.690],[S(5.30),s*.640],[S(5.30),s*.95],[S(.680),s*.95]));});
  tail(()=>{fill(L,[-.90,1.235],[.90,1.235],[.90,1.95],[-.90,1.95]);sides(s=>fill(L,[s*.618,0],[s*1.0,0],[s*1.0,1.02],[s*.618,1.02]));});}).concat((({both,top,line})=>{const S=d=>d-2.725,q=l=>l.map((v,i)=>i%2?v:S(v));const G='#c89a38',V='#dfe4ea';
  // the dinner car of 2008: thin lines of gold and silver along the lid, the doors, the roof and the wings
  both(()=>{for(const [c,o] of [[G,0],[V,-.022]]){line(c,.007,...[[.62,1.205+o],[2.20,1.225+o],[4.70,1.235+o]].map(q));line(c,.007,...[[2.56,.560-o],[4.02,.560-o],[4.02,1.130+o],[2.56,1.130+o],[2.56,.560-o]].map(q));line(c,.006,...[[2.56,1.640+o],[4.60,1.640+o],[4.92,1.560+o]].map(q));}
   for(const [c,o] of [[G,.050],[V,.072]])line(c,.007,...[[.24,.500],[.34,.730],[.56,.900],[.82,.945],[1.10,.900],[1.50,.720],[1.90,.530],[2.30,.440]].map(([d,y])=>q([d,y-o+.02])));});
  top(()=>{for(const k of [-1,1])for(const [c,o] of [[G,0],[V,.020]]){line(c,.006,[S(.62),k*(.090+o)],[S(2.20),k*(.300+o)]);line(c,.006,[S(2.60),k*(.520-o)],[S(4.60),k*(.520-o)]);}});})),
 // 1: three warm bands right round the flank under big outlined words of its own; 2: the same in cream and brown.
 bajavan:(()=>{const S=d=>d-2.375,van=(A,B,D,W,E,K)=>({both,fill,line,word})=>both(()=>{
   fill(A,[S(-.1),1.290],[S(4.9),1.290],[S(4.9),1.352],[S(-.1),1.352]);fill(B,[S(-.1),1.224],[S(4.9),1.224],[S(4.9),1.292],[S(-.1),1.292]);fill(D,[S(-.1),1.096],[S(4.9),1.096],[S(4.9),1.226],[S(-.1),1.226]);
   for(const [u,v] of [[1,1],[1,-1],[-1,1],[-1,-1],[1.4,0],[-1.4,0],[0,1.4],[0,-1.4]])word('WILD DUNES',S(3.35)+u*.011,1.580+v*.011,.268,E,{slant:.18});word('WILD DUNES',S(3.35),1.580,.268,W,{slant:.18});
   word('Tall tyres for the long way home',S(1.66),1.452,.042,K);
   const c=S(3.36),y=1.980;fill(A,[c-.32,y],[c-.12,y+.085,c+.10,y+.070,c+.34,y+.020],[c+.14,y-.080,c-.10,y-.085,c-.32,y]);word('SAND PILOT',c,y+.004,.070,K);
   fill(D,[S(3.80),y+.02],[S(3.70),y+.10,S(3.60),y+.09,c+.10,y+.090],[S(3.60),y+.05,S(3.70),y+.02,S(3.80),y+.02]);});
  return [van('#e0401c','#f08a1c','#f8e018','#f8d818','#d8401c','#f4f2ec'),van('#6c2c0c','#a8541c','#f0dcae','#f4e8cc','#4c1c08','#f8f4ea')];})(),
 // 1 to 3: rows of short curling licks in a paler shade of the paint, each with a fine tail, from the cowl over the door to the hind wing.
 coupe40:(()=>{const S=d=>d-2.1375,
  // one lick: a hooked head at (d,y) whose two horns run back to fine points
  lick=(d,y,k)=>{const X=u=>S(d+u*k),Y=v=>y+v*k;return [[X(0),Y(0)],[X(.02),Y(.12),X(.12),Y(.19),X(.26),Y(.17)],[X(.46),Y(.14),X(.62),Y(.20),X(.98),Y(.25)],[X(.72),Y(.11),X(.52),Y(.07),X(.36),Y(.055)],[X(.27),Y(.045),X(.27),Y(-.02),X(.36),Y(-.035)],[X(.58),Y(-.06),X(.84),Y(-.02),X(1.22),Y(.06)],[X(.88),Y(-.11),X(.60),Y(-.17),X(.36),Y(-.155)],[X(.18),Y(-.145),X(.05),Y(-.10),X(0),Y(0)]];};
  const L=[[1.50,.905,.50],[1.54,.715,.50],[1.52,.525,.48],[1.80,.820,.50],[1.86,.625,.50],[1.82,.430,.42],[2.12,.930,.48],[2.18,.735,.50],[2.16,.535,.48],[2.48,.850,.42],[2.52,.650,.36],[2.76,.955,.34],[2.46,.420,.30]];
  const row=(A,E)=>({both,fill,line})=>both(()=>{
   fill(A,[S(1.36),.44],[S(1.345),.97],[S(1.48),.98,S(1.54),.93,S(1.46),.84],[S(1.42),.78,S(1.46),.74,S(1.54),.70],[S(1.46),.68,S(1.42),.60,S(1.48),.55],[S(1.52),.50,S(1.46),.46,S(1.44),.44]);
   for(const q of L)line(E,.010,...lick(...q));for(const q of L)fill(A,...lick(...q));});
  return [row('#9a6ae0','#1c0438'),row('#f0788c','#480410'),row('#8cd4f0','#04283c')];})(),
 // 1 and 2: a front end in another colour that breaks into long outlined licks over the doors, and licks back over the roof from the screen.
 blown34:(()=>{const S=d=>d-1.646;
  const edge=(tips,tongues)=>{const p=[];tongues.forEach(([d,y,r],i)=>{const a=tips[i],b=tips[i+1],n=14;
     for(let j=0;j<=n;j++){const t=j/n;p.push([a[0]+(d+r-a[0])*t,a[1]+(y+r*.55-a[1])*t**.7+r*.45*t**6-.026*Math.sin(t*Math.PI*2)*(1-t*.5)]);}
     for(let j=1;j<10;j++){const q=Math.PI*(.5+j/10);p.push([d+r+r*1.3*Math.cos(q),y+r*Math.sin(q)]);}
     for(let j=0;j<=n;j++){const t=1-j/n;p.push([b[0]+(d+r-b[0])*t,b[1]+(y-r*.55-b[1])*t**.7-r*.45*t**6-.026*Math.sin(t*Math.PI*2)*(1-t*.5)]);}});return p;};
  const T=[[1.80,1.078],[2.70,.950],[2.34,.775],[2.62,.625],[1.86,.450]],R=[[1.33,1.000,.036],[1.46,.850,.044],[1.35,.690,.044],[1.46,.535,.032]];
  const V=[[1.46,.50],[2.06,.40],[2.30,.22],[1.96,0]],Q=[[1.50,.440,.026],[1.56,.300,.036],[1.52,.110,.036]];
  const blaze=(A,O,Y)=>({both,top,fill,line})=>{
   both(()=>{const e=edge(T,R).map(([d,y])=>[S(d),y]);line(Y,.030,...e);fill(O,[S(.2),.30],[S(.2),1.12],[S(1.46),1.12],...e,[S(1.40),.30]);
    fill(A,[S(.2),.30],[S(.2),1.12],[S(1.14),1.12],[S(1.20),1.0,S(1.14),.92,S(1.24),.84],[S(1.30),.76,S(1.16),.68,S(1.22),.58],[S(1.24),.50,S(1.16),.44,S(1.18),.30]);
    for(const [d,y,e2,z,h] of [[1.24,1.050,1.62,1.068,.014],[1.20,.920,2.36,.934,.030],[1.20,.765,2.04,.768,.030],[1.20,.610,2.30,.618,.028]])fill(A,[S(d),y-h],[S(d+(e2-d)*.4),y-h,S(d+(e2-d)*.8),z-.004,S(e2),z],[S(d+(e2-d)*.8),z+.010,S(d+(e2-d)*.4),y+h*1.6,S(d),y+h]);});
   top(()=>{fill(A,[S(.1),-.60],[S(1.42),-.60],[S(1.42),.60],[S(.1),.60]);
    for(const s of [1,-1]){const e=edge(V,Q).map(([d,x])=>[S(d),s*x]);line(Y,.026,...e);fill(O,[S(1.43),s*.50],...e,[S(1.43),0]);}});};
  return [blaze('#c01410','#e86414','#f0c030'),blaze('#e88a14','#d84010','#3c0c06')];})(),
 // 1 to 3: a solid panel at the cowl that breaks into long licks along the door and the hind quarter, edged in a darker line.
 window34:(()=>{const S=d=>d-1.8225;
  const edge=(tips,tongues)=>{const p=[];tongues.forEach(([d,y,r],i)=>{const a=tips[i],b=tips[i+1],n=14;
     for(let j=0;j<=n;j++){const t=j/n;p.push([a[0]+(d+r-a[0])*t,a[1]+(y+r*.55-a[1])*t**.7+r*.45*t**6-.034*Math.sin(t*Math.PI*2)*(1-t*.5)]);}
     for(let j=1;j<10;j++){const q=Math.PI*(.5+j/10);p.push([d+r+r*1.3*Math.cos(q),y+r*Math.sin(q)]);}
     for(let j=0;j<=n;j++){const t=1-j/n;p.push([b[0]+(d+r-b[0])*t,b[1]+(y-r*.55-b[1])*t**.7-r*.45*t**6-.034*Math.sin(t*Math.PI*2)*(1-t*.5)]);}});return p;};
  const T=[[1.98,1.120],[2.98,1.120],[2.62,1.000],[2.78,.930],[2.60,.830],[2.70,.730],[2.44,.650],[2.70,.575],[1.92,.520]],R=[[1.60,1.072,.018],[2.02,.990,.026],[1.62,.900,.024],[2.10,.840,.024],[1.64,.755,.026],[2.00,.670,.024],[1.62,.602,.020],[1.86,.545,.014]];
  const blaze=(Y,O,L)=>({both,fill,line})=>both(()=>{const e=edge(T,R).map(([d,y])=>[S(d),y]),shape=k=>[[S(1.225),.505],[S(1.225),1.100],...e.map(([d,y])=>[S(1.225)+(d-S(1.225))*k,y]),[S(1.225)+.4*k,.505]];
   line(Y,.034,...e);line(L,.020,...e);fill(Y,...shape(1));
   for(const [d,y,w,h] of [[1.40,1.000,.16,.020],[1.44,.820,.20,.024],[1.40,.600,.18,.020]])fill(O,[S(d),y],[S(d)+w*.3,y+h*1.6,S(d)+w*.7,y+h,S(d)+w,y+h*.2],[S(d)+w*.6,y+h*.1,S(d)+w*.3,y-h*.8,S(d),y]);
   fill(O,[S(1.225),.505],[S(1.225),1.100],[S(1.30),1.090],[S(1.33),.96,S(1.29),.80,S(1.33),.66],[S(1.34),.58,S(1.30),.50,S(1.32),.505]);});
  return [blaze('#e8b418','#e08818','#74081a'),blaze('#c8d2de','#8fa4c0','#0c2478'),blaze('#f08a1c','#c83c10','#0c0d10')];})(),
 // 1: a small script of its own and two pennants on the wing; 2: that and a pair of dark bands from nose to tail.
 vette63:(()=>{const S=d=>d-2.200,wing=({both,fill,line,word},K)=>both(()=>{word('Ridgeline',S(1.47),.722,.040,K,{slant:.2});for(const s of [1,-1]){line(K,.004,[S(1.47),.752],[S(1.47)+s*.040,.790]);fill(K,[S(1.47)+s*.022,.772],[S(1.47)+s*.040,.792],[S(1.47)+s*.064,.780],[S(1.47)+s*.044,.760]);}});
  return [o=>wing(o,'#eef0f2'),o=>{const K='#14161a';wing(o,K);o.top(()=>{for(const s of [1,-1])o.fill(K,[S(-.05),s*.030],[S(4.5),s*.030],[S(4.5),s*.125],[S(-.05),s*.125]);});}];})().concat((({both,fill,line,disc,word})=>{const S=d=>d-2.2,q=l=>l.map((v,i)=>i%2?v:S(v));const Y='#f0c008',e=[[-.10,.600],[.70,.606],[1.60,.616],[2.10,.620],[2.60,.640,3.00,.670,3.50,.676],[3.90,.680],[4.60,.660]].map(q);
  // the convention racer of 2006: black above, yellow below, red and white between them, a number on the door
  both(()=>{fill(Y,...e,q([4.60,-.10]),q([-.10,-.10]));line('#f2f0ea',.030,...e);line('#c81c18',.018,...e);disc('#0c0c0f',S(2.080),.545,.172);disc('#f4f3ee',S(2.080),.545,.156);word('6',S(2.080),.545,.215,'#0c0c0f');
   fill('#f4f3ee',...[[1.66,.500],[1.86,.500],[1.86,.580],[1.66,.580]].map(q));word('MEET',S(1.76),.540,.052,'#0c0c0f',.17);for(let j=0;j<3;j++)fill('#0c0c0f',...[[1.30,.420+j*.055],[1.52,.420+j*.055],[1.50,.446+j*.055],[1.28,.446+j*.055]].map(q));});})),
 // 1 to 3: one broad band from the nose to the tail with a fine line under it, a badge of its own on each door, words behind.
 charger67:(()=>{const S=d=>d-2.365,band=(R,K,W,L,Q)=>({both,top,fill,line,word})=>{
   // (chequers over the bonnet and the roof that thin out towards their ends)
   if(Q)top(()=>{for(const [a,b,h] of [[.34,1.44,.60],[2.20,3.30,.54]]){const n=8,m=8,u=(b-a)/n,v=2*h/m;for(let i=0;i<n;i++)for(let j=0;j<m;j++)if((i+j)%2){const x=S(a+i*u),z=-h+j*v;fill(Q[Math.min(i,n-1-i,2)],[x,z],[x+u,z],[x+u,z+v],[x,z+v]);}}});
   both(()=>{
   fill(R,[S(-.05),.628],[S(1.6),.616],[S(3.2),.606],[S(5.20),.592],[S(5.20),.842],[S(4.6),.872],[S(3.6),.892],[S(2.6),.872],[S(1.6),.862],[S(-.05),.846]);
   line(L,.007,[S(-.05),.612],[S(1.6),.600],[S(3.2),.590],[S(5.20),.576]);line(K,.005,[S(-.05),.856],[S(1.6),.872],[S(2.6),.882],[S(3.6),.902],[S(4.6),.882],[S(5.20),.852]);
   word('TEN SUMMERS',S(4.50),.742,.086,K,{slant:.16});
   // the badge: two chequered flags behind a dark shield
   const c=S(2.26),y=.700;for(const s of [1,-1]){for(let i=0;i<5;i++)for(let j=0;j<3;j++){const u=.060+i*.046,v=.060+j*.036-i*.006,q=[[u,v],[u+.046,v-.006],[u+.046,v+.030],[u,v+.036]].map(([a,b])=>[c+s*a,y+b]);fill((i+j)%2?K:W,...q);}line(K,.006,[c+s*.06,y+.166],[c+s*.02,y-.02]);}
   fill(W,[c-.170,y+.060],[c-.10,y+.085,c+.10,y+.085,c+.170,y+.060],[c+.165,y-.06,c+.10,y-.140,c,y-.170],[c-.10,y-.140,c-.165,y-.06,c-.170,y+.060]);fill(K,[c-.156,y+.050],[c-.10,y+.070,c+.10,y+.070,c+.156,y+.050],[c+.150,y-.055,c+.09,y-.128,c,y-.155],[c-.09,y-.128,c-.150,y-.055,c-.156,y+.050]);
   word('LONG LINE',c,y+.018,.038,W);word('67',c,y-.062,.072,R);});};
  return [band('#c81c14','#141518','#f0eee8','#8a8e94',['#a2a6ab','#82868b','#5c5f64']),band('#b81810','#050506','#e8e6de','#c8a040'),band('#ece6d6','#2a1604','#f4f0e6','#ece6d6')];})(),
 // 1 to 3: a dark band along the foot of the flank, a number in a disc on each door and on the lid, small words of its own ahead of it.
 vette65:(()=>{const S=d=>d-2.200,race=(K,W,N,no,R)=>({both,top,fill,line,word})=>{
   const disc=(c,y,r)=>{const k=r*.5523,q=[[c-r,y],[c-r,y+k,c-k,y+r,c,y+r],[c+k,y+r,c+r,y+k,c+r,y],[c+r,y-k,c+k,y-r,c,y-r],[c-k,y-r,c-r,y-k,c-r,y]];fill(W,...q);line(K,.014,...q);};
   both(()=>{fill(K,[S(1.24),.440],[S(1.24),.492],[S(2.82),.512],[S(2.90),.440]);line(R,.007,[S(1.24),.506],[S(2.83),.526]);disc(S(2.16),.640,.170);word(no,S(2.16),.640,.215,N);
    word('DRY LAKE',S(1.54),.750,.034,W);fill(W,[S(1.62),.462],[S(1.68),.486],[S(1.78),.486],[S(1.84),.462],[S(1.78),.446],[S(1.68),.446]);word('OCTO',S(1.73),.466,.026,K);fill(R,[S(1.30),.452],[S(1.30),.488],[S(1.52),.490],[S(1.52),.453]);word('SPARK',S(1.41),.471,.026,W);
    word('Club',S(3.24),.800,.060,K,{slant:1});});
   top(()=>{const c=S(.86);disc(c,0,.185);word(no,c,0,.230,N);});};
  return [race('#111315','#eef0ea','#101214','8','#d8e060'),race('#0c1838','#eef0f2','#0c1838','27','#e8a020'),o=>{race('#c8201c','#f0eee6','#101114','65','#f0eee6')(o);}];})(),
 // 1: a black top, a white blaze from the grille that breaks into orange flames with dark edges along the bonnet and the box; 2: the black top only.
 deliv34:(()=>{const S=d=>d-2.045,K='#0b0c0f';
  const cap=({both,top,tail,fill})=>{tail(()=>fill(K,[-.85,1.012],[.85,1.012],[.85,1.80],[-.85,1.80]));both(()=>fill(K,[S(.36),1.012],[S(4.10),1.012],[S(4.10),1.75],[S(.36),1.75]));top(()=>fill(K,[S(.38),-.80],[S(4.10),-.80],[S(4.10),.80],[S(.38),.80]));};
  // one long lick: a round root at (d,y), its body falling back and up to a point at (e,z)
  const lick=(d,y,h,e,z)=>[[S(d),y-h],[S(d+.18),y-h*1.2,S(d+(e-d)*.40),y-h*.6+(z-y)*.1,S(d+(e-d)*.60),y+(z-y)*.55-h*.5],[S(d+(e-d)*.78),z-.012,S(d+(e-d)*.92),z-.004,S(e),z],[S(d+(e-d)*.88),z+.020,S(d+(e-d)*.72),z+.020,S(d+(e-d)*.54),y+(z-y)*.62+h*.45],[S(d+(e-d)*.36),y+h*.9+(z-y)*.1,S(d+.16),y+h*1.1,S(d),y+h]];
  const blaze=(W,Y,O,E,mark,ink)=>({both,fill,line,word})=>{both(()=>{
    const L=[[1.00,.900,.030,2.10,.985],[1.16,.800,.038,2.70,.975],[1.30,.700,.042,3.10,.968],[1.60,.600,.044,3.50,.930],[1.90,.500,.044,3.00,.720],[2.20,.420,.040,3.70,.880]];
    for(const q of L)line(E,.026,...lick(...q));line(E,.026,[S(.40),.965],[S(.80),.970,S(1.10),.930,S(1.20),.860],[S(1.50),.700,S(1.80),.560,S(2.30),.380],[S(2.60),.34,S(2.8),.33,S(2.9),.33]);
    for(const q of L)fill(O,...lick(...q));
    fill(O,[S(.36),.30],[S(.36),.965],[S(.80),.970,S(1.10),.930,S(1.20),.860],[S(1.50),.700,S(1.80),.560,S(2.30),.380],[S(2.60),.34,S(2.8),.33,S(2.9),.30]);
    for(const [d,y,h,e,z] of L)fill(Y,...lick(d,y,h*.45,d+(e-d)*.62,y+(z-y)*.35));
    fill(Y,[S(.36),.30],[S(.36),.930],[S(.76),.930,S(1.02),.890,S(1.12),.820],[S(1.40),.660,S(1.70),.520,S(2.16),.350],[S(2.3),.32,S(2.4),.31,S(2.5),.30]);
    fill(W,[S(.36),.30],[S(.36),.880],[S(.70),.880,S(.94),.840,S(1.04),.770],[S(1.30),.600,S(1.50),.470,S(1.90),.340],[S(2.0),.32,S(2.1),.31,S(2.2),.30]);
    const c=S(3.27);fill(mark,[c-.40,1.300],[c-.20,1.355,c+.20,1.355,c+.44,1.290],[c+.30,1.235,c+.10,1.215,c-.16,1.225],[c-.26,1.232,c-.34,1.260,c-.40,1.300]);word('FAST FREIGHT',c+.01,1.288,.074,'#f2f0ea');word('PARTS BY SUNDOWN',c,1.165,.044,ink);});};
  return [o=>{cap(o);blaze('#eef0ea','#f0a81c','#d8581a','#2a0c10','#b81c14','#d8dade')(o);},cap,o=>{blaze('#f0c020','#ec7018','#c01c10','#3c0808','#b81c14','#d8dade')(o);}];})(),
 // other colours.
 deora2:(()=>{const S=d=>d-2.210;
  const wave=(K,W,E,R,O)=>({both,top,fill,line,word})=>{
   both(()=>{
    // the pale crest: up over the hind wheel, two tongues that break forward, a long back over the front wheel
    const crest=[[S(1.10),.870],[S(1.24),.892,S(1.42),.880,S(1.62),.840],[S(1.9),.800,S(2.3),.820,S(2.64),.800],[S(2.82),.790,S(2.94),.850,S(3.10),.910],[S(3.02),.840,S(2.98),.800,S(2.96),.780],[S(3.10),.790,S(3.24),.850,S(3.46),.860],[S(3.70),.866,S(3.92),.830,S(4.06),.740],[S(3.90),.780,S(3.60),.790,S(3.44),.700],[S(3.34),.620,S(3.36),.440,S(3.30),.18],[S(1.16),.18],[S(1.30),.40,S(1.30),.62,S(1.10),.870]];
    fill(W,...crest);line(E,.016,...crest);
    fill(K,[S(1.20),.832],[S(1.36),.850,S(1.52),.820,S(1.66),.790],[S(1.95),.760,S(2.4),.780,S(2.66),.756],[S(2.80),.748,S(2.86),.740,S(2.90),.720],[S(3.00),.670,S(3.06),.560,S(3.02),.480],[S(2.96),.420,S(2.80),.400,S(2.66),.330],[S(2.30),.290,S(1.80),.300,S(1.30),.290],[S(1.38),.44,S(1.38),.66,S(1.20),.832]);
    word('SURFLINE',S(1.94),.570,.172,R);
    const o=S(1.62),q=.345;fill(O,[o-.17,q],[o-.17,q+.10,o-.08,q+.105,o,q+.105],[o+.08,q+.105,o+.17,q+.10,o+.17,q],[o+.17,q-.10,o+.08,q-.105,o,q-.105],[o-.08,q-.105,o-.17,q-.10,o-.17,q]);line(E,.012,[o-.17,q],[o-.17,q+.10,o-.08,q+.105,o,q+.105],[o+.08,q+.105,o+.17,q+.10,o+.17,q],[o+.17,q-.10,o+.08,q-.105,o,q-.105],[o-.08,q-.105,o-.17,q-.10,o-.17,q]);word('10',o,q,.150,R);});
   top(()=>{fill(W,[S(.94),-.44],[S(1.50),-.44],[S(1.50),.44],[S(.94),.44]);
    const c=S(1.22),r=.21,k=.116;for(const [z,col] of [[1,E],[.86,K],[.40,R]])fill(col,[c-r*z,0],[c-r*z,k*z*1.0,c-k*z,r*z,c,r*z],[c+k*z,r*z,c+r*z,k*z,c+r*z,0],[c+r*z,-k*z,c+k*z,-r*z,c,-r*z],[c-k*z,-r*z,c-r*z,-k*z,c-r*z,0]);
    fill(K,[S(.40),-.50],[S(.90),-.50],[S(.84),-.20,S(.84),.20,S(.90),.50],[S(.40),.50]);word('SURF',S(.70),0,.082,W);});};
  return [wave('#101114','#d8dadb','#4a86c8','#c83010','#ecebe6'),wave('#0c0d12','#e2e4e6','#e8901c','#e8b01c','#ecebe6'),wave('#b81810','#1a1b1e','#8a8d90','#f0eee8','#101114')];})(),
 // bed in oranges.
 sofine51:(()=>{const S=d=>d-2.655,L=(d,y,l,h,k=1,r=.9)=>[[S(d),y-h*r*k],[S(d+l*.16),y-h*1.5*k,S(d+l*.34),y-h*1.3*k,S(d+l*.52),y-h*.3*k],[S(d+l*.68),y+h*.55*k,S(d+l*.84),y+h*.9*k,S(d+l),y+h*.5*k],[S(d+l*.86),y+h*1.7*k,S(d+l*.66),y+h*1.7*k,S(d+l*.46),y+h*.9*k],[S(d+l*.30),y+h*.2*k,S(d+l*.16),y+h*(r-.4)*k,S(d),y+h*r*k]];
  const drop=(d,y,l,h,k=1)=>[[S(d),y],[S(d),y+h*1.2,S(d+l*.20),y+h*1.3,S(d+l*.36),y+h*.8],[S(d+l*.56),y+h*.2,S(d+l*.76),y+h*.2*k,S(d+l),y+h*1.3*k],[S(d+l*.80),y-h*.5+h*.5*k,S(d+l*.60),y-h*.9,S(d+l*.40),y-h*.95],[S(d+l*.20),y-h*1.3,S(d),y-h*1.2,S(d),y]];
  const flip=(q,s,x0)=>q.map(p=>p.map((v,i)=>i%2?s*(x0+(v-.5)):v));
  // everything above the wings, and the band's own bed; the roof keeps the paint
  const tones=G=>({both,top,fill,line})=>{
   both(()=>{fill(G,[S(.10),.895],[S(1.0),.862],[S(1.90),.800],[S(3.10),.768],[S(3.36),.760],[S(3.50),.870,S(3.66),.905,S(3.90),.912],[S(4.90),.880],[S(5.30),.840],[S(5.36),1.60],[S(.10),1.60]);});
   top(()=>{fill(G,[S(-.05),-.62],[S(1.3),-.755],[S(1.9),-.92],[S(3.3),-.94],[S(3.7),-.76],[S(4.2),-.70],[S(5.36),-.640],[S(5.36),.640],[S(4.2),.70],[S(3.7),.76],[S(3.3),.94],[S(1.9),.92],[S(1.3),.755],[S(-.05),.62]);});};
  const roof=P=>({top,fill})=>{top(()=>{fill(P,[S(2.14),-.52],[S(2.18),-.585,S(2.26),-.60,S(2.36),-.60],[S(3.80),-.585],[S(3.96),-.57,S(4.02),-.54,S(4.04),-.46],[S(4.04),.46],[S(4.02),.54,S(3.96),.57,S(3.80),.585],[S(2.36),.60],[S(2.26),.60,S(2.18),.585,S(2.14),.52]);});};
  const flames=(G,Y,D,M)=>({both,top,fill,line,word})=>{
   both(()=>{fill(Y,[S(1.24),.18],[S(1.24),.606],[S(1.9),.566],[S(2.4),.530],[S(2.84),.482],[S(3.16),.420],[S(3.42),.340],[S(3.58),.268],[S(3.64),.18]);
    for(const q of [[1.26,.515,.62,.030,1],[1.24,.415,.56,.032,-1],[1.28,.310,.62,.030,1],[1.26,.225,.54,.024,-1],[1.78,.450,.60,.032,1],[1.74,.345,.60,.030,-1],[1.80,.250,.60,.026,1],[2.28,.420,.58,.030,1],[2.26,.315,.58,.028,-1],[2.32,.232,.54,.022,1],[2.76,.375,.50,.026,1],[2.76,.285,.52,.024,-1],[3.16,.300,.34,.020,1],[3.14,.222,.36,.018,1]]){fill(D,...drop(...q));line(M,.010,...drop(...q));}});
   top(()=>{for(const s of [1,-1])for(const [d,x,l,h,k] of [[.10,.05,.74,.036,1],[.08,.21,.78,.038,1],[.10,.38,.76,.036,-1],[.14,.54,.70,.032,1],[.46,.13,.76,.036,-1],[.48,.30,.76,.036,1],[.50,.46,.70,.034,1],[.58,.61,.60,.026,-1],[.86,.05,.66,.032,1],[.90,.22,.62,.034,-1],[.92,.39,.56,.032,1],[.98,.54,.46,.026,1]]){const q=flip(drop(d,.5,l,h,k),s,x);fill(D,...q);line(Y,.013,...q);}
    const c=S(4.88);fill('#101214',[c-.02,-.24],[c+.12,-.24,c+.20,-.12,c+.20,0],[c+.20,.12,c+.12,.24,c-.02,.24],[c-.14,.24,c-.20,.12,c-.20,0],[c-.20,-.12,c-.14,-.24,c-.02,-.24]);line(Y,.014,[c-.02,-.24],[c+.12,-.24,c+.20,-.12,c+.20,0],[c+.20,.12,c+.12,.24,c-.02,.24],[c-.14,.24,c-.20,.12,c-.20,0],[c-.20,-.12,c-.14,-.24,c-.02,-.24]);word('LIMELITE',c,0,.072,Y);});};
  return [o=>{tones('#4c4f51')(o);roof('#5ca31a')(o);flames('#4c4f51','#d8dc28','#123c10','#4c5a48')(o);},o=>{tones('#a8abae')(o);roof('#a8abae')(o);},o=>{tones('#33363a')(o);roof('#0c0d10')(o);flames('#33363a','#f08a18','#5a0c08','#c02a10')(o);}];})().concat((({both,top,fill,line,word})=>{const S=d=>d-2.655,q=l=>l.map((v,i)=>i%2?v:S(v));const B='#1c4c9c',V='#a8b0ba';
  // the dinner car of 2006: pearl white with long licks of blue edged in silver over the lid, the roof and the flanks
  const lick=(F,d,y,l,h,k)=>[[F(d),y],[F(d+l*.10),y-h*1.2,F(d+l*.45),y-h*.9+k*.3,F(d+l*.60),y+k*.7],[F(d+l*.75),y+k*1.2,F(d+l*.88),y+k*1.1,F(d+l),y+k],[F(d+l*.86),y+k*1.3+h*.3,F(d+l*.70),y+k*1.3+h*.4,F(d+l*.52),y+k+h*.7],[F(d+l*.36),y+h*1.2,F(d+l*.08),y+h*1.2,F(d),y]];
  both(()=>{for(const [d,y,l,h,k] of [[.10,.800,2.30,.050,.070],[.10,.660,1.90,.050,-.050],[1.40,.560,1.60,.040,.060],[2.70,.860,1.90,.045,-.060],[3.00,.700,1.70,.045,.060],[3.50,.520,1.40,.040,.050]]){const f=lick(S,d,y,l,h,k);fill(B,...f);line(V,.014,...f);}word('DINNER 2006',S(2.30),.420,.072,B,.9);});
  top(()=>{for(const s of [-1,1])for(const [d,x,l,h,k] of [[.16,.12,1.50,.046,.060],[.20,.36,1.40,.046,-.050],[2.10,.14,1.50,.044,.080],[2.20,.38,1.20,.036,-.060],[3.90,.18,1.10,.040,.060]]){const f=lick(S,d,x,l,h,k).map(r=>r.map((v,i)=>i%2?v*s:v));fill(B,...f);line(V,.012,...f);}});})),
 // (ground, line, core)
 bugopen:[['#5c0428','#f078b0','#78062e'],['#04304c','#80d0f0','#063c5c'],['#f0ece0','#3c7c5c','#5c9c7c'],['#6c2802','#ffc070','#803004']].map(([K,Y,M])=>({both,top,fill,line})=>{const S=d=>d-1.767;
  const L=(d,y,l,h,k=1,r=.9)=>[[S(d),y-h*r*k],[S(d+l*.16),y-h*1.5*k,S(d+l*.34),y-h*1.3*k,S(d+l*.52),y-h*.3*k],[S(d+l*.68),y+h*.55*k,S(d+l*.84),y+h*.9*k,S(d+l),y+h*.5*k],[S(d+l*.86),y+h*1.7*k,S(d+l*.66),y+h*1.7*k,S(d+l*.46),y+h*.9*k],[S(d+l*.30),y+h*.2*k,S(d+l*.16),y+h*(r-.4)*k,S(d),y+h*r*k]];
  // a drop: a round head towards the front, a hooked tail behind
  const drop=(d,y,l,h,k=1)=>[[S(d),y],[S(d),y+h*1.2,S(d+l*.16),y+h*1.3,S(d+l*.32),y+h*.7],[S(d+l*.54),y+h*.1,S(d+l*.76),y+h*.1*k,S(d+l),y+h*1.2*k],[S(d+l*.80),y-h*.6+h*.5*k,S(d+l*.58),y-h*.9,S(d+l*.36),y-h],[S(d+l*.18),y-h*1.3,S(d),y-h*1.2,S(d),y]];
  both(()=>{
   for(const q of [[1.02,.672,.74,.034,1],[1.74,.664,.70,.030,1],[1.18,.560,.80,.036,1],[1.92,.552,.62,.028,1],[1.02,.440,.80,.036,-1],[1.78,.436,.66,.030,-1],[1.18,.322,.74,.032,1],[1.88,.318,.54,.024,1]]){fill(K,...drop(...q));line(Y,.0125,...drop(...q));}});
  top(()=>{for(const s of [1,-1])for(const [d,x,l,h,k] of [[.24,.06,.62,.020,1],[.30,.17,.60,.022,-1],[.40,.29,.52,.020,1]]){const q=L(d,.5,l,h,k,.1).map(p=>p.map((v,i)=>i%2?s*(x+(v-.5)):v));fill(K,...q);line(Y,.009,...q);}});
 }),
 // 1: flames in three colours over the roof round a horned mask and a fork, more on the wings, the flank and the prow; 2: a small signature only.
 imp70:(()=>{const S=d=>d-2.085;
  // a lick: [distance, across] in local lengths, round-ended ribbons that curl back to a point
  const L=(d,y,l,h,k=1,r=.9)=>[[S(d),y-h*r*k],[S(d+l*.16),y-h*1.5*k,S(d+l*.34),y-h*1.3*k,S(d+l*.52),y-h*.3*k],[S(d+l*.68),y+h*.55*k,S(d+l*.84),y+h*.9*k,S(d+l),y+h*.5*k],[S(d+l*.86),y+h*1.7*k,S(d+l*.66),y+h*1.7*k,S(d+l*.46),y+h*.9*k],[S(d+l*.30),y+h*.2*k,S(d+l*.16),y+h*(r-.4)*k,S(d),y+h*r*k]];
  const flip=(q,s,x0)=>q.map(p=>p.map((v,i)=>i%2?s*(x0+(v-.5)):v)),R='#c02418',Y='#f0a028',W='#fbeccc';
  const burn=(fill,mk,list)=>{for(const [c,g,k0] of [[R,1.45,1],[Y,1.0,.92],[W,.52,.70]])for(const [d,y,l,h,k] of list)fill(c,...mk([d+.012*(1.45-g),y,l*k0,h*g,k,.12]));};
  return [({both,top,fill,line,word})=>{
   both(()=>{burn(fill,q=>L(...q),[[1.50,.860,.95,.026,1],[1.52,.770,1.15,.030,1],[1.54,.690,.85,.024,-1],[2.62,.900,.70,.018,1]]);});
   top(()=>{for(const s of [1,-1]){
     // the wings and the prow
     burn(fill,q=>flip(L(q[0],.5,q[2],q[3],q[4],q[5]),s,q[1]),[[.26,.82,.80,.030,-1],[.28,.68,.95,.034,1],[.30,.54,.85,.030,1],[.16,.28,.42,.020,1]]);
     // the roof: a burst from the front corners, long ribbons, a second burst behind the mask
     burn(fill,q=>flip(L(q[0],.5,q[2],q[3],q[4],q[5]),s,q[1]),[[2.02,.46,.70,.030,-1],[2.02,.33,.78,.032,1],[2.02,.20,.52,.022,1],[3.46,.08,.38,.024,1],[3.12,.21,.68,.030,-1],[3.02,.34,.74,.032,1],[2.92,.47,.72,.024,-1]]);
     fill(R,...flip(L(2.30,.5,.85,.016,1,.1),s,.13));
     // half of the mask: a horn, a brow, a pointed chin; the fork in front of it
     fill(R,[S(2.56),0],[S(2.60),s*.05,S(2.68),s*.115,S(2.78),s*.125],[S(2.86),s*.130,S(2.93),s*.165,S(3.03),s*.205],[S(3.00),s*.130,S(2.98),s*.085,S(2.955),s*.050],[S(2.97),s*.030,S(2.97),s*.010,S(2.965),0]);
     fill('#1a0806',[S(2.79),s*.026],[S(2.845),s*.092],[S(2.80),s*.086],[S(2.765),s*.050]);fill('#1a0806',[S(2.665),0],[S(2.690),s*.050],[S(2.650),s*.026],[S(2.638),0]);
     fill(R,[S(2.04),s*.088],[S(2.16),s*.080],[S(2.22),s*.076,S(2.25),s*.050,S(2.25),s*.012],[S(2.50),s*.012],[S(2.50),0],[S(2.02),0],[S(2.02),s*.010],[S(2.21),s*.014],[S(2.21),s*.040,S(2.19),s*.056,S(2.16),s*.058]);}
    word('DEMON',S(3.23),0,.125,W);});},
   ({both,word})=>both(()=>word('imp',S(2.840),.850,.070,'#f1efea',{slant:.3}))];})(),
 // rear pillar, a red line along the foot with small words on it. (stripe, pinstripe, lettering)
 barracudafc:[['#d8dade','#c01c28','#2a0c60'],['#e8e8e4','#e07818','#0a2460'],['#c89838','#8a1c1c','#16100a'],['#101114','#e8e8e0','#1c3404']].map(([A,R,L],q)=>({both,top,fill,line,word})=>{const S=d=>d-2.195,W=q===2?'#e8dcc0':'#eceae4';
  both(()=>{fill(W,[S(1.140),.590],[S(3.060),.625],[S(2.985),.520],[S(3.060),.425],[S(1.260),.390]);line(R,.012,[S(1.140),.590],[S(3.060),.625],[S(2.985),.520],[S(3.060),.425],[S(1.260),.390],[S(1.140),.590]);
   word('PLUM RIOT',S(1.930),.502,.150,L,{slant:1,squash:.92});
   fill('#b81820',[S(2.620),.600],[S(2.72),.625,S(2.90),.615,S(3.02),.600],[S(2.95),.520],[S(2.99),.450],[S(2.86),.430,S(2.72),.430,S(2.62),.455],[S(2.585),.500,S(2.585),.555,S(2.620),.600]);word('FUEL',S(2.79),.522,.095,'#f0e8d8',{slant:1});
   line(R,.014,[S(1.10),.335],[S(3.20),.350]);word('RED LINES',S(2.86),.270,.052,'#e8c020',{slant:1});word('NEO',S(2.34),.268,.052,'#d8dade',{slant:1});word('STICKY RUBBER',S(1.86),.266,.046,'#e8c020',{slant:1});word('MAGS',S(1.34),.264,.052,'#d8dade',{slant:1});
   word('6',S(3.47),1.010,.130,W,{slant:1});word('CLUB',S(4.52),.700,.070,W,{slant:1});word('70',S(.30),.640,.075,W,{slant:1});});
  top(()=>{for(const [a,b] of [[.02,1.80],[2.16,3.22],[3.86,4.86]])for(const s of [1,-1]){const k=a>2&&a<3?.92:1;fill(A,[S(a),s*.055*k],[S(a),s*.375*k],[S(b),s*.375*k],[S(b),s*.055*k]);line(R,.016,[S(a),s*.402*k],[S(b),s*.402*k]);line(R,.009,[S(a),s*.034*k],[S(b),s*.034*k]);}
   for(const s of [1,-1]){const c=S(.92);word('PLUM RIOT',c,s*.545,.120,W,{slant:1});}});
 }),
 // same burst in blues.
 buick50:(()=>{const S=d=>d-2.443,L=(d,y,l,h,k=1,r=.9)=>[[S(d),y-h*r*k],[S(d+l*.16),y-h*1.5*k,S(d+l*.34),y-h*1.3*k,S(d+l*.52),y-h*.3*k],[S(d+l*.68),y+h*.55*k,S(d+l*.84),y+h*.9*k,S(d+l),y+h*.5*k],[S(d+l*.86),y+h*1.7*k,S(d+l*.66),y+h*1.7*k,S(d+l*.46),y+h*.9*k],[S(d+l*.30),y+h*.2*k,S(d+l*.16),y+h*(r-.4)*k,S(d),y+h*r*k]];
  // a drop: round towards the front, its tail drawn out behind
  const drop=(d,y,l,h,k=1)=>[[S(d),y],[S(d),y+h*1.2,S(d+l*.20),y+h*1.3,S(d+l*.36),y+h*.8],[S(d+l*.56),y+h*.2,S(d+l*.76),y+h*.2*k,S(d+l),y+h*1.3*k],[S(d+l*.80),y-h*.5+h*.5*k,S(d+l*.60),y-h*.9,S(d+l*.40),y-h*.95],[S(d+l*.20),y-h*1.3,S(d),y-h*1.2,S(d),y]];
  const flip=(q,s,x0)=>q.map(p=>p.map((v,i)=>i%2?s*(x0+(v-.5)):v));
  const house=(roof,mark)=>({both,top,fill,line,word})=>{const W='#dcc078';
   both(()=>{fill(W,[S(1.62),1.030],[S(3.06),1.036],[S(3.40),1.040],[S(4.78),1.046],[S(4.78),1.60],[S(1.50),1.60]);});
   top(()=>{fill(W,[S(1.90),-.80],[S(4.80),-.80],[S(4.80),.80],[S(1.90),.80]);fill(roof,[S(2.06),-.55],[S(2.10),-.60,S(2.20),-.62,S(2.30),-.62],[S(4.02),-.60],[S(4.12),-.60,S(4.16),-.55,S(4.16),-.50],[S(4.16),.50],[S(4.16),.55,S(4.12),.60,S(4.02),.60],[S(2.30),.62],[S(2.20),.62,S(2.10),.60,S(2.06),.55]);
    if(mark){const c=S(2.72),R='#a01818',K='#101114';for(const s of [1,-1])for(const [y,l] of [[.10,.52],[.20,.44],[.30,.34]])fill(R,...flip(L(2.62,.5,l,.028,1),s,y));fill(K,[c-.12,-.30],[c-.04,-.35,c+.04,-.35,c+.12,-.30],[c+.15,-.10,c+.15,.10,c+.12,.30],[c+.04,.35,c-.04,.35,c-.12,.30],[c-.15,.10,c-.15,-.10,c-.12,-.30]);fill('#e8e6de',[c-.09,-.26],[c+.09,-.26],[c+.09,.26],[c-.09,.26]);word('SURF 50',c,.0,.090,R);}});};
  const burst=(P,W,Y,E)=>({both,top,fill,line})=>{
   both(()=>{const tongues=[[.62,.880,1.30,.026,1],[.80,.815,1.55,.030,1],[1.05,.640,1.60,.040,1],[1.20,.500,1.55,.042,-1],[1.25,.380,1.70,.040,1],[1.25,.270,1.40,.034,-1]];
    fill(Y,[S(0),.18],[S(0),.92],[S(.55),.935,S(1.0),.905,S(1.28),.830],[S(1.42),.700,S(1.44),.500,S(1.46),.18]);for(const q of tongues)fill(Y,...L(...q));
    fill(W,[S(0),.18],[S(0),.90],[S(.40),.912,S(.72),.880,S(.96),.810],[S(1.14),.700,S(1.18),.450,S(1.20),.18]);for(const [d,y,l,h,k] of tongues)fill(W,...L(d,y,l*.66,h*.50,k));
    for(const q of [[.44,.865,.72,.022,1],[.56,.790,.70,.022,-1],[1.06,.725,.66,.026,1],[1.12,.575,.66,.030,-1],[1.16,.440,.70,.030,1],[1.20,.322,.66,.026,1],[1.24,.232,.60,.020,-1],[1.72,.560,.62,.026,1],[1.86,.330,.60,.026,-1]]){fill(P,...drop(...q));line(Y,.009,...drop(...q));}
    // under the sweep and behind it
    const low=[[3.44,.560,1.35,.044,1],[3.42,.440,1.60,.048,1],[3.46,.330,1.45,.044,-1],[3.50,.250,1.30,.032,1]];
    fill(Y,[S(3.20),.18],[S(3.24),.40],[S(3.34),.52,S(3.40),.60,S(3.52),.610],[S(3.78),.560,S(3.90),.40,S(3.92),.18]);for(const q of low)fill(Y,...L(...q));
    fill(W,[S(3.40),.18],[S(3.40),.46],[S(3.46),.54,S(3.56),.52,S(3.66),.44],[S(3.70),.36,S(3.72),.28,S(3.72),.18]);
    for(const q of [[3.64,.500,.70,.030,1],[3.62,.385,.74,.032,-1],[3.70,.285,.66,.024,1],[4.30,.470,.56,.022,1]]){fill(P,...drop(...q));line(E,.007,...drop(...q));}});
   top(()=>{fill(Y,[S(-.05),-.99],[S(.34),-.99],[S(.52),-.50,S(.52),.50,S(.34),.99],[S(-.05),.99]);for(const s of [1,-1])for(const [d,x,l,h,k] of [[.30,.10,1.05,.046,1],[.32,.26,1.20,.046,-1],[.32,.43,1.05,.046,1],[.30,.60,1.10,.044,-1],[.30,.76,1.00,.036,1]])fill(Y,...flip(L(d,.5,l,h,k),s,x));
    fill(W,[S(-.05),-.99],[S(.24),-.99],[S(.38),-.50,S(.38),.50,S(.24),.99],[S(-.05),.99]);for(const s of [1,-1]){for(const [d,x,l,h,k] of [[.26,.10,.66,.022,1],[.26,.26,.74,.022,-1],[.26,.43,.66,.022,1],[.26,.60,.68,.020,-1]])fill(W,...flip(L(d,.5,l,h,k),s,x));for(const [d,x,l,h] of [[.36,.02,.5,.018],[.36,.18,.55,.022],[.36,.345,.55,.022],[.36,.515,.55,.022],[.36,.68,.5,.020]])fill(P,...flip(drop(d,.5,l,h),s,x));}});};
  return [o=>{burst('#6a0a10','#ece6d6','#e8b820','#c02020')(o);house('#ece8dc',true)(o);},house('#ece8dc',false),o=>{burst('#0c0d10','#b8d0ee','#2050c0','#4c80e0')(o);house('#ece8dc',true)(o);}];})(),
 // 1: black over the grey, a checked line between red pinstripes, two red stripes over lid and boot; 2 and 3: two stripes only.
 nova68:(()=>{const S=d=>d-2.2495,EDGE=[[0,.752],[.5,.790],[1.4,.822],[2.5,.822],[2.8,.842],[3.15,.880],[3.5,.884],[3.95,.846],[4.66,.778]],Y=d=>{let i=0;while(i<EDGE.length-2&&EDGE[i+1][0]<d)i++;const [a,b]=[EDGE[i],EDGE[i+1]],t=(d-a[0])/(b[0]-a[0]);return a[1]+(b[1]-a[1])*t*t*(3-2*t);};
  const pair=(c,l,D0=[-.02,1.44],D1=[3.88,4.70])=>({top,fill,line})=>top(()=>{for(const [a,b] of [D0,D1])for(const s of [1,-1]){fill(c,[S(a),s*.150],[S(a),s*.420],[S(b),s*.420],[S(b),s*.150]);if(l)for(const x of [.142,.428])line(l,.010,[S(a),s*x],[S(b),s*x]);}});
  return [o=>{const {both,top,fill,line,word}=o,K='#0c0d10',W='#e8e8e4',R='#c02028',D=[];for(let d=0;d<=4.66;d+=.0466)D.push(d);
   both(()=>{fill(K,...D.map(d=>[S(d),Y(d)]),[S(4.70),1.60],[S(-.05),1.60]);
    fill(W,...D.map(d=>[S(d),Y(d)-.004]),...[...D].reverse().map(d=>[S(d),Y(d)-.044]));
    for(let k=0;k<2;k++)for(let i=k;i<194;i+=2){const a=i*.024,b=a+.024,q=(d,j)=>[S(d),Y(Math.min(d,4.66))-.004-j*.020];fill(K,q(a,k),q(b,k),q(b,k+1),q(a,k+1));}
    line(R,.010,...D.map(d=>[S(d),Y(d)+.004]));line(K,.008,...D.map(d=>[S(d),Y(d)-.048]));});
   top(()=>{fill(K,[S(-.05),-.99],[S(4.7),-.99],[S(4.7),.99],[S(-.05),.99]);});pair('#c82028','#a8adb2')(o);
   top(()=>{const c=S(4.22);fill('#d8dadc',[c-.16,-.17],[c-.05,-.20,c+.05,-.20,c+.16,-.17],[c+.18,-.06,c+.18,.06,c+.16,.17],[c+.05,.20,c-.05,.20,c-.16,.17],[c-.18,.06,c-.18,-.06,c-.16,-.17]);fill('#101114',[c-.13,-.14],[c+.13,-.14],[c+.13,.14],[c-.13,.14]);});},
   pair('#e8e4da',null),pair('#c4c8cc','#101114')];})(),
 // 2: a silver leaf with a fine second line; 3: a green one.
 merc51:(()=>{const S=d=>d-2.4285,LEAF=[[1.170,.700],[1.80,.690],[2.60,.668],[3.05,.625],[3.36,.520],[3.560,.380],[3.590,.310],[3.540,.282],[3.00,.276],[2.20,.274],[1.560,.276],[1.470,.330],[1.420,.420],[1.350,.560],[1.260,.640],[1.170,.700]].map(([d,y])=>[S(d),y]);
  // a teardrop with a long hooked tail: root at the front, k tells which way it curls
  const lick=(d,y,l,h,k=1,r=.9)=>[[S(d),y-h*r*k],[S(d+l*.16),y-h*1.5*k,S(d+l*.34),y-h*1.3*k,S(d+l*.52),y-h*.3*k],[S(d+l*.68),y+h*.55*k,S(d+l*.84),y+h*.9*k,S(d+l),y+h*.5*k],[S(d+l*.86),y+h*1.7*k,S(d+l*.66),y+h*1.7*k,S(d+l*.46),y+h*.9*k],[S(d+l*.30),y+h*.2*k,S(d+l*.16),y+h*(r-.4)*k,S(d),y+h*r*k]];
  const silver=(c1,c2)=>({both,fill,line})=>both(()=>{fill(c1,...LEAF);line(c2,.010,...LEAF.slice(0,-1).map(([x,y])=>[x*.93+S(2.35)*.07,y*.80+.480*.20]));});
  return [({both,top,fill,line})=>{const O='#e0761c',K='#0c0c0e',R='#a83c0c',W='#d8dadc';
   both(()=>{fill(O,[S(0),.18],[S(0),.70],[S(.50),.775,S(1.2),.770,S(1.9),.730],[S(2.4),.700,S(2.9),.690,S(3.40),.610],[S(3.52),.500,S(3.60),.380,S(3.62),.18]);
    // the orange breaks up: tongues of it into the black, black licks back into it
    for(const [d,y,l,h,k,q] of [[1.55,.692,1.35,.040,1],[2.45,.656,1.35,.042,1],[2.95,.606,1.50,.046,1],[3.40,.490,1.10,.046,-1],[3.45,.370,1.30,.046,1],[3.50,.255,1.05,.036,-1],[4.02,.700,.95,.030,1,.05],[4.15,.555,.90,.032,1,.05],[4.30,.300,.72,.026,-1,.05]]){fill(O,...lick(d,y,l,h,k,q));line('#f4b060',.010,...lick(d,y,l,h,k,q));}
    for(const [d,y,l,h,k] of [[.55,.735,.90,.026,1],[3.12,.535,.62,.030,1],[3.10,.300,.62,.030,-1]])fill(K,...lick(d,y,l,h,k,.05));
    fill(O,...LEAF);for(const [d,y,l,h,k] of [[1.52,.590,1.15,.034,1],[1.55,.470,1.35,.040,1],[1.62,.350,1.30,.038,-1],[2.42,.560,.85,.034,1],[2.62,.430,.80,.036,1],[2.72,.330,.70,.024,-1]]){fill(W,...lick(d,y,l,h,k,.05));line('#7c2c08',.009,...lick(d,y,l,h,k,.05));}});
   top(()=>{const flip=(q,s,x0)=>q.map(p=>p.map((v,i)=>i%2?s*(x0+(v-.5)):v));
    for(const s of [1,-1]){for(const [d,x,l,h,k] of [[.40,.11,.90,.044,1],[.44,.28,.80,.044,-1],[2.06,.09,1.15,.040,1],[2.04,.25,1.30,.044,-1],[2.06,.42,1.10,.044,1]]){const q=flip(lick(d,.5,l,h,k,d<1?.05:.9),s,x);fill(O,...q);line('#f4b060',.010,...q);}
     fill(O,[S(1.96),0],[S(1.96),s*.54],[S(2.12),s*.53],[S(2.12),0]);}});},
  o=>{silver('#c4c8d0','#5a3aa8')(o);},o=>{silver('#1f7a50','#e8e2d0')(o);}];})(),
 // 1: blue flames in red lines that run back over the roof, round a badge of its own; a thin line along each wing.
 woody37:[({both,top,fill,line,word})=>{const S=d=>d-2.0625,B='#1c3c9c',R='#b83030',L='#7aa0f0';
  top(()=>{for(const s of [1,-1])for(const [d,x,a] of [[1.92,.10,1],[1.90,.26,1.15],[1.92,.42,1],[1.96,.56,.85]]){const P=v=>v.map((n,i)=>i%2?s*(x+n):S(d+n*a)),q=[[0,-.050],[.24,-.040,.40,-.070,.62,-.030],[.80,.000,1.00,-.030,1.30,.010],[1.02,.030,.82,.050,.66,.030],[.60,.060,.80,.070,.96,.060],[.70,.110,.40,.080,.26,.040],[.16,.030,.06,.040,0,.050]].map(P);fill(B,...q);line(R,.008,...q);}
   fill('#d8dce4',[S(2.72),-.19],[S(2.66),-.08,S(2.66),.08,S(2.72),.19],[S(3.20),.19],[S(3.26),.08,S(3.26),-.08,S(3.20),-.19]);fill('#101218',[S(2.75),-.165],[S(2.70),-.07,S(2.70),.07,S(2.75),.165],[S(3.17),.165],[S(3.22),.07,S(3.22),-.07,S(3.17),-.165]);word('TIMBER',S(2.96),.045,.080,L);word('20 SUMMERS',S(2.96),-.065,.052,R);});
  both(()=>{line(R,.007,[S(.42),.800],[S(.62),.825,S(.86),.80,S(1.08),.66]);line(L,.006,[S(.44),.782],[S(.64),.806,S(.86),.78,S(1.06),.645]);});}],
 // 2: thin silver scrolls along the flank.
 coach63:[({both,fill,line})=>{const S=d=>d-2.881,W='#e9e6dc',G2='#a9a59c',K='#0c0b10',V='#9a2a8c';
  const oval=(d,y,a,b,c)=>{const x=S(d),k=.5523;fill(c,[x-a,y],[x-a,y+b*k,x-a*k,y+b,x,y+b],[x+a*k,y+b,x+a,y+b*k,x+a,y],[x+a,y-b*k,x+a*k,y-b,x,y-b],[x-a*k,y-b,x-a,y-b*k,x-a,y]);};
  // a skull seen a little from the side: brow, jaw, two hollows, a nose, teeth
  const skull=(d,y,r,s=1)=>{oval(d,y,r*1.10,r*1.06,K);oval(d,y,r,r*.96,W);oval(d-s*r*.10,y-r*.78,r*.58,r*.42,K);oval(d-s*r*.10,y-r*.76,r*.50,r*.36,W);
   oval(d-s*r*.48,y-r*.10,r*.24,r*.28,K);oval(d+s*r*.22,y-r*.12,r*.28,r*.30,K);const x=S(d-s*r*.16);fill(K,[x,y-r*.32],[x-r*.10,y-r*.56],[x+r*.10,y-r*.56]);
   if(r>.075)for(const q of [-.24,-.08,.08])line(K,.007,[S(d+q*r),y-r*.72],[S(d+q*r),y-r*1.02]);};
  const bone=(a,b,w=.016)=>{line(K,w*1.9,[S(a[0]),a[1]],[S(b[0]),b[1]]);line(W,w,[S(a[0]),a[1]],[S(b[0]),b[1]]);const l=Math.hypot(b[0]-a[0],b[1]-a[1]),n=[-(b[1]-a[1])/l*w*.8,(b[0]-a[0])/l*w*.8];for(const p of [a,b])for(const s of [-1,1])oval(p[0]+s*n[0],p[1]+s*n[1],w*.95,w*.95,W);};
  both(()=>{
   // the heap: grey behind, then rows of small skulls, higher toward the tail
   const up=d=>d<4.0?.395+.03*Math.sin(d*5):d<5.0?.40+(d-4)*.34:.74+.03*Math.sin(d*7);
   fill(G2,[S(1.42),.27],...Array.from({length:40},(_,i)=>{const d=1.42+i*.123;return [S(d),up(d)-.02];}),[S(6.22),.27]);
   for(let y=.80,j=0;y>.29;y-=.070,j++)for(let d=1.48+(j%2)*.055;d<6.2;d+=.112)if(y<up(d))skull(d+.012*Math.sin(d*37+j*5),y+.008*Math.sin(d*23+j),.046+.012*Math.abs(Math.sin(d*11+j*3)),Math.sin(d*17+j*7)>0?1:-1);
   // the sleeper: skull, ribs, hips, an arm stretched forward over the wheel, a leg along the heap
   for(let j=0;j<6;j++){const d=2.34-j*.072;bone([d,.480],[d-.020,.690-j*.010],.0105);}bone([1.92,.575],[2.42,.590],.012);skull(2.660,.600,.150);
   bone([1.900,.640],[1.560,.770],.015);bone([1.540,.775],[1.080,.835],.014);for(const [a,b] of [[.95,.800],[.93,.835],[.94,.868],[.98,.893]])bone([1.060,.840],[a,b],.007);
   // two more big ones, a bone that stands in the heap
   skull(3.280,.555,.128,-1);oval(2.690,.695,.020,.030,V);oval(3.260,.640,.017,.026,V);bone([3.700,.420],[3.750,.800],.021);skull(3.980,.500,.090);skull(5.300,.860,.090,-1);skull(5.640,.845,.082);skull(4.620,.665,.088);});},
 ({both,line})=>{const S=d=>d-2.881,A='#c8ccd6',B='#8a6ad0';
  both(()=>{line(A,.010,[S(.40),.860],[S(1.20),.895,S(2.60),.900,S(4.20),.870],[S(5.00),.850,S(5.60),.860,S(6.00),.910]);line(B,.006,[S(.50),.835],[S(1.30),.865,S(2.60),.868,S(4.20),.838],[S(4.90),.820,S(5.40),.822,S(5.90),.860]);
   for(const [d,k] of [[1.62,1],[2.75,1],[3.70,-1],[4.24,-1]])for(const s of [1,-1]){const f=(a,b)=>[S(d+k*a),.700+s*b];const q=(...p)=>p.flat();line(A,.009,f(0,0),q(f(.12,.09),f(.30,.12),f(.38,.03)),q(f(.42,-.03),f(.34,-.07),f(.29,-.03)),q(f(.26,.0),f(.29,.03),f(.32,.015)));line(A,.007,f(.06,.04),q(f(.02,.10),f(.08,.14),f(.14,.11)),q(f(.17,.09),f(.14,.06),f(.12,.08)));}});}],
 // in it, and a word of the garage's own under a wave on the box.
 beachtoo:[({both,top,fill,line})=>{const S=d=>d-1.990,K='#07090a',W='#cfe8c4';
  const lick=(p,w=.008)=>{const q=p.map(v=>v.map((n,i)=>i%2?n:S(n)));fill(K,...q);line(W,w,...q);};
  // a flame that starts at its root and runs back in four tongues: [d, y] of the root, scale along and up
  const fire=(d,y,a,b)=>{const P=v=>v.map((n,i)=>i%2?y+n*b:d+n*a);lick([[0,.02],[.12,.16,.26,.20,.42,.14],[.52,.10,.60,.12,.70,.20],[.80,.27,.98,.28,1.16,.24],[.98,.24,.86,.18,.84,.12],[.82,.04,.92,.03,1.02,.08],[1.16,.15,1.34,.16,1.56,.11],[1.34,.12,1.18,.05,1.10,-.01],[1.02,-.07,.88,-.08,.78,-.05],[.74,-.12,.86,-.14,.96,-.11],[1.12,-.05,1.24,-.06,1.40,-.12],[1.20,-.12,1.10,-.20,.92,-.22],[.74,-.24,.60,-.18,.50,-.12],[.36,-.05,.24,-.10,.14,-.14],[.06,-.12,.02,-.06,0,.02]].map(P));};
  both(()=>{fire(1.400,.660,1.24,.98);fire(2.360,.905,.98,.50);
   for(const [d,y,a,b] of [[1.30,1.36,.62,.62],[2.02,1.30,.60,.55],[2.62,1.45,.66,.55]])fire(d,y,a,b);
   line('#0a0c0c',.012,[S(1.34),1.035],[S(3.98),1.035]);line('#0a0c0c',.012,[S(.36),1.035],[S(1.32),1.035]);});
  top(()=>{for(const s of [1,-1]){const q=(d,x,a,b)=>{const P=v=>v.map((n,i)=>i%2?s*(x+n*b):S(d+n*a));const L=[[0,0],[.20,.12,.40,.13,.62,.06],[.80,.02,.96,.06,1.20,.10],[1.0,-.02,.84,-.06,.66,-.06],[.80,-.12,.96,-.12,1.10,-.10],[.90,-.20,.60,-.20,.40,-.11],[.26,-.06,.10,-.08,0,0]].map(P);fill(K,...L);line(W,.008,...L);};
   for(const [d,x,a,b] of [[.50,.18,.90,1.0],[.60,.46,1.0,.8],[1.70,.50,.95,.8],[2.64,.16,.90,1.0],[2.70,.46,.85,.8]])q(d,x,a,b);}});},
 ({both,top,fill,line,word})=>{const S=d=>d-1.990,W='#eef0f0',K='#08090c',R='#d8301c',O='#f09018';
  top(()=>{for(const s of [1,-1])for(const [x0,x1] of [[.060,.190],[.225,.300]])for(const [a,b] of [[.30,1.600],[2.600,3.78]])fill(W,[S(a),s*x0],[S(b),s*x0],[S(b),s*x1],[S(a),s*x1]);});
  both(()=>{// a wave with a flame for its crest, the word, a small sun
   fill(R,[S(1.62),.985],[S(1.80),1.035,S(2.10),1.030,S(2.36),.985],[S(2.56),.955,S(2.72),.975,S(2.86),1.010],[S(2.76),.930,S(2.62),.900,S(2.44),.905],[S(2.52),.880,S(2.60),.880,S(2.68),.890],[S(2.52),.840,S(2.36),.850,S(2.20),.900],[S(2.02),.955,S(1.84),.985,S(1.62),.985]);
   line(O,.010,[S(1.62),.985],[S(1.80),1.035,S(2.10),1.030,S(2.36),.985],[S(2.56),.955,S(2.72),.975,S(2.86),1.010]);
   word('LOWTIDE',S(2.120),.850,.140,W,{slant:.22});word('SURF CO',S(1.960),.660,.080,R,{slant:.22});
   word('No.2',S(.760),1.000,.075,W,{slant:.2});fill(O,[S(.560),.935],[S(.66),.965,S(.76),.965,S(.86),.935],[S(.76),.920,S(.66),.920,S(.560),.935]);});}],
 // cab; 3: three stripes of the seventies along the belt.
 motorhome:[({both,fill,line})=>{const S=d=>d-3.160,Y='#f8c838',O='#f07c18',K='#120a08',R='#7c1206';
  const lick=(p,f,l,w)=>{const q=p.map(v=>v.map((n,i)=>i%2?n:S(n)));if(f)fill(f,...q);line(l,w,...q);};
  both(()=>{
   // the black sweep with a yellow edge
   const Q=[[.42,1.235],[.60,1.22,.80,1.16,1.00,1.13],[1.60,1.10,2.10,1.36,2.70,1.22],[2.40,1.24,2.16,1.14,2.02,1.10],[2.50,1.02,2.90,1.30,3.60,1.24],[3.20,1.18,2.90,1.02,2.62,.98],[2.90,.90,3.30,1.02,3.86,.90],[3.40,.88,3.04,.76,2.70,.80],[2.40,.82,2.30,.72,2.44,.66],[2.80,.56,3.10,.72,3.50,.60],[3.00,.52,2.60,.50,2.20,.60],[1.80,.72,1.60,.92,1.46,1.00],[1.20,1.06,.80,1.10,.42,1.235]];
   lick(Q,K,Y,.020);
   // fine flames that run to the tail
   for(const [d,y,s,h] of [[2.30,1.30,1,.10],[2.80,1.08,1.1,.12],[3.30,1.36,1.15,.09],[3.70,.98,1,.11],[4.10,1.22,1.05,.12],[4.40,.92,.9,.08],[4.60,1.48,.95,.10],[4.90,1.30,.8,.09],[3.95,1.72,1.1,.11],[4.40,1.96,1.0,.10],[4.95,1.74,.75,.09],[5.10,2.14,.7,.07],[2.10,2.24,1.2,.05],[3.20,2.24,1.3,.05],[1.50,1.30,.62,.05],[3.05,.74,.6,.08],[5.50,1.36,.62,.08],[5.66,1.10,.7,.09],[5.44,.98,.9,.07],[5.60,2.26,.7,.05],[4.20,1.60,.9,.06]])
    lick([[d,y+h*.6],[d+.30*s,y+h*1.5,d+.62*s,y+h*.9,d+.90*s,y+h*.2],[d+1.12*s,y-h*.2,d+1.30*s,y+h*.1,d+1.62*s,y+h*.8],[d+1.24*s,y-h*.7,d+.96*s,y-h*.7,d+.70*s,y-h*.2],[d+.46*s,y+h*.2,d+.26*s,y+h*.2,d+.22*s,y-h*.2],[d+.14*s,y-h*.7,d+.36*s,y-h*1.2,d+.72*s,y-h*1.4],[d+.34*s,y-h*1.9,d+.02*s,y-h*1.2,d,y+h*.6]],R,O,.012);
   // a tongue that curls up over the front wheel
   lick([[.52,.62],[.50,.90,.72,1.10,1.10,1.08],[1.50,1.06,1.72,.96,2.10,.98],[1.86,.86,1.76,.82,1.80,.66],[1.66,.84,1.50,.94,1.20,.95],[.86,.96,.66,.84,.52,.62]],O,Y,.016);
   for(const [d,y] of [[2.42,1.40],[3.62,1.12],[4.30,1.42],[5.05,1.10],[4.16,.72]])fill(Y,[S(d),y],[S(d+.08),y+.045,S(d+.16),y+.015,S(d+.30),y+.01],[S(d+.14),y-.03,S(d+.06),y-.03,S(d),y]);});},
 ({both,fill,line})=>{const S=d=>d-3.160,W='#a8dcf0',N='#0a2050',R='#c03424';
  both(()=>{const rib=(o,w,c)=>fill(c,[S(.10),1.06+o],[S(1.4),1.06+o,S(1.7),1.10+o,S(2.2),.92+o],[S(2.8),.70+o,S(3.4),.62+o,S(4.4),.66+o],[S(5.4),.72+o,S(6.1),1.02+o,S(6.92),1.10+o],[S(6.92),1.10+o-w],[S(6.1),1.02+o-w,S(5.4),.72+o-w,S(4.4),.66+o-w],[S(3.4),.62+o-w,S(2.8),.70+o-w,S(2.2),.92+o-w],[S(1.7),1.10+o-w,S(1.4),1.06+o-w,S(.10),1.06+o-w]);
   rib(.22,.17,W);rib(.025,.030,R);rib(-.030,.10,N);fill(W,[S(4.00),1.36],[S(5.00),1.38,S(5.60),1.60,S(5.84),2.24],[S(5.30),2.24],[S(5.20),1.80,S(4.80),1.62,S(4.08),1.60]);fill(R,[S(4.10),1.65],[S(4.80),1.67,S(5.12),1.84,S(5.22),2.24],[S(5.16),2.24],[S(5.06),1.88,S(4.78),1.71,S(4.10),1.69]);
   line(N,.016,[S(3.30),.500],[S(4.10),.500]);});},
 ({both,fill})=>{const S=d=>d-3.160;both(()=>{for(const [c,o] of [['#5c2c10',0],['#b4521c',.085],['#e09c34',.170]])fill(c,[S(.02),1.00+o],[S(4.3),1.00+o],[S(5.0),1.00+o,S(5.1),1.30+o,S(5.76+o*.3),1.66+o],[S(5.76+o*.3),2.27],[S(5.70+o*.3),2.27],[S(5.70+o*.3),1.72+o],[S(5.05),1.36+o,S(4.95),1.07+o,S(4.3),1.07+o],[S(.02),1.07+o]);});}],
 // on each side, in a frame that follows the sill.
 byefocal:[({both,top,fill,line,word})=>{const S=d=>d-2.297,K='rgba(4,16,60,.50)',L='rgba(210,235,255,.80)';
  const lick=(p)=>{const q=p.map(v=>v.map((n,i)=>i%2?n:S(n)));fill(K,...q);line(L,.0075,...q,q[0]);};
  both(()=>{lick([[1.300,.640],[1.40,.700,1.52,.760,1.74,.760],[2.04,.760,2.30,.690,2.62,.720],[2.34,.700,2.14,.640,1.94,.660],[1.84,.670,1.84,.620,1.94,.610],[2.30,.590,2.64,.660,3.02,.610],[2.68,.590,2.40,.510,2.12,.540],[2.02,.555,2.00,.500,2.10,.490],[2.44,.460,2.72,.530,3.10,.470],[2.72,.430,2.40,.380,2.08,.420],[1.96,.430,1.94,.390,2.02,.370],[2.24,.330,2.44,.350,2.66,.310],[2.10,.270,1.60,.290,1.300,.300]]);
   lick([[4.02,.700],[4.12,.760,4.24,.770,4.34,.745],[4.26,.735,4.22,.715,4.30,.700],[4.40,.690,4.50,.720,4.62,.700],[4.48,.660,4.34,.640,4.20,.640],[4.10,.640,4.04,.660,4.02,.700]]);word('CLUB',S(4.40),.480,.050,'#eef4fa',{slant:.12});});},
 ({both,fill,line,word,c,X,Y})=>{const S=d=>d-2.297,W='#f0efe8',K='#121318',O='#e07018';
  both(()=>{const F=[[1.42,.300],[1.42,.420],[1.56,.560],[1.66,.560],[1.66,.700],[2.96,.700],[2.96,.560],[3.06,.560],[3.20,.420],[3.20,.300]].map(([d,y])=>[S(d),y]);fill(K,...F);line(W,.014,...F,F[0]);
   for(const [d,k] of [[2.14,1],[2.48,-1]]){const o=(r,col,q=0)=>fill(col,...Array.from({length:28},(_,i)=>[S(d+q)+r*Math.cos(i*Math.PI/14),.500+r*Math.sin(i*Math.PI/14)]));o(.150,W);o(.138,O);o(.090,'#f0a040');o(.050,K,.050*k);o(.016,W,.036*k);}
   word('TWO',S(1.82),.500,.110,W);word('LENS',S(2.82),.500,.110,W);});}],
 // Long scallops that start behind the front wheel and end in points on the door, and one over the hind wheel, a fine pale line round each.
 sled49:[['#7a48c8','#b49cf0'],['#f0b428','#fbe4a0'],['#b81830','#d8a848']].map(([W,L])=>({both,top,fill,line})=>{const S=d=>d-2.2585,B=l=>l.map((v,i)=>i%2?v:S(v)),go=(...p)=>{const q=p.map(B);fill(W,...q);line(L,.011,...q,q[0]);};
  both(()=>{const F=1.240,R=1.320;
   go([F,.830],[R+.10,.860],[1.90,.850,2.30,.780,2.86,.770],[2.40,.745,1.90,.720,1.56,.726],[R+.04,.735,R+.04,.690,1.56,.682],[1.90,.670,2.20,.590,2.62,.572],[2.20,.555,1.90,.560,1.56,.580],[R+.04,.592,R+.04,.545,1.56,.534],[1.90,.510,2.10,.440,2.42,.412],[2.10,.405,1.80,.420,1.56,.440],[R+.04,.450,R+.02,.400,1.50,.384],[1.80,.350,2.00,.310,2.24,.296],[F,.290],[1.215,.40,1.205,.70,F,.830]);
   go([2.88,.660],[3.40,.690,4.10,.690,4.62,.600],[4.90,.550,5.10,.480,5.26,.400],[4.90,.430,4.40,.560,3.90,.600],[3.50,.630,3.20,.560,3.10,.440],[3.06,.560,2.98,.630,2.88,.660]);});
  top(()=>{for(const s of [-1,1]){const m=p=>p.map((v,i)=>i%2?s*v:v);go(...[[.16,.060],[.60,.130,1.00,.170,1.30,.180],[1.00,.230,.70,.250,.44,.250],[.26,.245,.18,.180,.16,.060]].map(m));go(...[[4.18,.08],[4.60,.10],[4.90,.14],[4.70,.30,4.40,.40,4.18,.44]].map(m));}});}),
 // each swelling of the lid and a thin line along the flank.
 camino68:[({both,top,fill,line,c})=>{const S=d=>d-2.353,L='#f0dca8',K='rgba(20,8,2,.60)';
  // (licks: tips [d, y, sway] with a round notch [d, y, radius] between each two, drawn as one run from the root and back)
  const licks=(at,root,tips,notch)=>{const p=[at(...root[0])];let q=root[0];tips.forEach(([d,y,v],i)=>{const l=d-q[0],w=v*1.9;p.push([...at(q[0]+l*.40,q[1]-w),...at(d-l*.35,y+w*1.4),...at(d,y)]);const n=notch[i];
    if(n){const [a,b,o]=n,r=o*1.35,k=d-a;p.push([...at(d-k*.35,y+w*.9),...at(a+k*.30,b+r-w*.5),...at(a,b+r)],[...at(a-r*1.35,b+r),...at(a-r*1.35,b-r),...at(a,b-r)]);q=[a,b-r];}
    else p.push([...at(d-l*.35,y+w*.8),...at(root[1][0]+l*.40,root[1][1]-w*.6),...at(...root[1])]);});
   fill(K,...p);line(L,.0110,...p);};
  both(()=>{licks((d,y)=>[S(d),y],[[.10,.790],[.10,.560]],[[2.30,.845,.020],[1.95,.765,.034],[2.55,.690,.040],[1.90,.610,.030]],[[.62,.752,.022],[.95,.700,.022],[.56,.640,.020]]);
   licks((d,y)=>[S(d),y],[[1.36,.560],[1.36,.330]],[[3.02,.560,.050],[2.62,.440,.034],[3.20,.360,.030]],[[1.78,.500,.024],[1.96,.400,.022]]);
   licks((d,y)=>[S(d),y],[[2.62,.660],[2.62,.560]],[[4.55,.850,.030],[4.05,.780,.034],[4.95,.735,.036],[3.60,.640,.024]],[[3.02,.700,.020],[3.50,.745,.018],[3.10,.640,.018]]);
   licks((d,y)=>[S(d),y],[[4.36,.640],[4.36,.500]],[[5.06,.700,.026],[4.96,.600,.022],[5.08,.520,.018]],[[4.62,.630,.018],[4.66,.560,.016]]);});
  top(()=>{const f=(d,x)=>[S(d),x],g=(d,x)=>[S(8.84-d),x];licks(f,[[.08,.62],[.08,-.62]],[[1.10,.54,.02],[1.36,.34,.03],[1.20,.16,.02],[1.46,0,.03],[1.20,-.16,.02],[1.36,-.34,.03],[1.10,-.54,.02]],[[.42,.45,.026],[.30,.25,.026],[.46,.08,.026],[.46,-.08,.026],[.30,-.25,.026],[.42,-.45,.026]]);
   licks(g,[[3.76,.64],[3.76,-.64]],[[4.70,.56,.02],[5.00,.34,.03],[4.76,.17,.02],[5.06,0,.03],[4.76,-.17,.02],[5.00,-.34,.03],[4.70,-.56,.02]],[[4.06,.45,.026],[3.98,.25,.026],[4.12,.08,.026],[4.12,-.08,.026],[3.98,-.25,.026],[4.06,-.45,.026]]);});},
 ({both,top,fill,line})=>{const S=d=>d-2.353,K='#15120c';
  top(()=>{for(const s of [-1,1]){fill(K,[S(.30),s*.160],[S(1.49),s*.160],[S(1.49),s*.390],[S(.30),s*.360]);}});
  both(()=>{fill(K,[S(.10),.690],[S(1.0),.712],[S(3.0),.724],[S(5.08),.752],[S(5.08),.730],[S(3.0),.690],[S(1.0),.684],[S(.10),.672]);line(K,.008,[S(.10),.655],[S(1.0),.668],[S(3.0),.674],[S(5.08),.712]);});}],
 // 2 and 3: two plain broad bands from end to end and the same line, blue or gold.
 gt350:[({both,top,fill,line,word})=>{const S=d=>d-2.1915,Y='#f0c81c',B='#2c54b0';
  top(()=>{for(const s of [-1,1]){const y=v=>s*v;
    for(const [k,col] of [[.016,B],[0,Y]]){const a=.060-k,b=.215+k;
     fill(col,[S(.08-k),y(.075-k)],[S(.42),y(a)],[S(1.500),y(a)],[S(1.500),y(b)],[S(.90),y(b)],[S(.70),y(b),S(.60),y(b+.035),S(.38-k),y(b+.045)],[S(.52),y(b+.005),S(.56),y(b-.02),S(.50),y(b-.03)],[S(.38),y(b-.045),S(.30),y(b-.01),S(.14-k),y(b+.010)],[S(.30),y(b-.05),S(.30),y(b-.09),S(.08-k),y(.075-k)]);
     fill(col,[S(1.90),y(a)],[S(2.62),y(a)],[S(2.72),y(a),S(2.80),y(a+.01),S(2.98+k),y(a+.03)],[S(2.84),y(a+.045),S(2.76),y(a+.055),S(2.80),y(a+.075)],[S(2.86),y(a+.10),S(3.00),y(a+.09),S(3.14+k),y(b+.01)],[S(2.96),y(b),S(2.86),y(b-.01),S(2.74),y(b)],[S(1.90),y(b)]);}}
   fill('#e8e6de',[S(4.20),-.30],[S(4.44),-.24],[S(4.44),.24],[S(4.20),.30]);fill('#c02418',[S(4.215),-.275],[S(4.425),-.220],[S(4.425),.220],[S(4.215),.275]);fill(Y,[S(4.28),-.20],[S(4.36),-.18],[S(4.36),.18],[S(4.28),.20]);});
  both(()=>{fill(Y,[S(1.22),.300],[S(3.16),.300],[S(3.16),.258],[S(1.22),.258]);line('#ecebe4',.007,[S(1.22),.312],[S(3.16),.312]);word('CLUB 350',S(1.52),.279,.028,'#101218');});},
 ...[['#1c3a88','#ecebe4'],['#c8a24c','#15161a']].map(([k,w])=>({both,top,fill,word})=>{const S=d=>d-2.1915;
  top(()=>{for(const s of [-1,1])for(const [a,b] of [[.02,1.500],[1.900,2.960],[4.060,4.540]])fill(k,[S(a),s*.045],[S(b),s*.045],[S(b),s*.250],[S(a),s*.250]);});
  both(()=>{fill(k,[S(1.22),.320],[S(3.16),.320],[S(3.16),.254],[S(1.22),.254]);word('CLUB 350',S(1.56),.287,.040,w);});})],
 // 1: a black roof, a word along the hind quarter, a ring on each fin; 2: that roof, a numeral on the doors, a white dart along the flank.
 superbird:[({both,top,fill,line,word,c})=>{const S=d=>d-2.863,K='#101114';
  top(()=>fill(K,[S(2.37),-.80],[S(4.78),-.80],[S(4.78),.80],[S(2.37),.80]));
  both(()=>{fill(K,[S(2.14),.935],[S(2.30),1.40],[S(4.30),1.40],[S(4.74),.930],[S(4.06),.925]);word('LONGNOSE',S(4.97),.752,.088,K,{slant:.10});
   const o=(r,w)=>{const p=Array.from({length:33},(_,i)=>[S(5.29)+r*Math.cos(i*Math.PI/16),1.190+r*Math.sin(i*Math.PI/16)]);line(K,w,...p);};o(.095,.009);o(.070,.005);fill(K,[S(5.23),1.180],[S(5.29),1.245],[S(5.35),1.180],[S(5.29),1.200]);});},
 ({both,top,fill,line,word})=>{const S=d=>d-2.863,K='#101114',W='#f2f1ec';
  top(()=>fill(K,[S(2.37),-.80],[S(4.78),-.80],[S(4.78),.80],[S(2.37),.80]));
  both(()=>{fill(K,[S(2.14),.935],[S(2.30),1.40],[S(4.30),1.40],[S(4.74),.930],[S(4.06),.925]);fill(W,[S(.30),.560],[S(1.2),.700,S(2.0),.700,S(2.30),.690],[S(2.30),.640],[S(1.8),.640,S(1.0),.610,S(.30),.530]);fill(W,[S(3.20),.690],[S(4.0),.700,S(4.8),.730,S(5.50),.800],[S(5.50),.690],[S(4.8),.660,S(4.0),.640,S(3.20),.640]);
   word('70',S(2.76),.620,.330,W,{slant:.08});word('LONGNOSE',S(5.00),.735,.060,K,{slant:.10});});}],
 // and a numeral; 2: a black roof, a black swelling on the bonnet, a dusty streak from the nose to the tail.
 runner70:[({both,top,fill,line,word})=>{const S=d=>d-2.423,W='#f2f1ec',R='#c8141c',K='#14161c';
  top(()=>{fill(W,[S(1.93),-.80],[S(4.34),-.80],[S(4.34),.80],[S(1.93),.80]);
   for(const [a,b,w] of [[.03,1.67,.690],[4.30,5.14,.680]]){fill(W,[S(a),-.075],[S(b),-.075],[S(b),.075],[S(a),.075]);for(const s of [-1,1]){fill(W,[S(a),s*.150],[S(b),s*.150],[S(b),s*.180],[S(a),s*.180]);fill(W,[S(a),s*.330],[S(b),s*.330],[S(b),s*w],[S(a),s*(w-.05)]);}}});
  both(()=>{fill(W,[S(1.70),.935],[S(1.86),1.40],[S(4.0),1.40],[S(4.30),.930],[S(3.62),.925]);
   fill(W,[S(1.36),.420],[S(3.42),.420],[S(3.42),.200],[S(1.30),.200]);fill(W,[S(4.34),.470],[S(5.16),.520],[S(5.16),.200],[S(4.30),.200]);
   const p=[[S(1.40),.770],[S(1.52),.790,S(1.64),.748,S(1.84),.728],[S(2.4),.690,S(2.9),.790,S(3.30),.800],[S(3.42),.804,S(3.52),.790,S(3.60),.830],[S(3.58),.750,S(3.48),.716,S(3.36),.712],[S(3.44),.690,S(3.50),.668,S(3.54),.622],[S(3.40),.660,S(3.28),.630,S(3.10),.560],[S(2.7),.440,S(2.0),.470,S(1.42),.430],[S(1.38),.54,S(1.38),.66,S(1.40),.770]];
   line(W,.055,...p);fill(R,...p);word('CLUB ROD',S(2.30),.612,.150,W,{slant:.10});
   for(const y of [.700,.752])line(W,.016,[S(3.74),y],[S(5.08),y]);
   fill(R,[S(4.66),.800],[S(4.80),.800],[S(4.72),.560],[S(4.58),.560]);fill(W,[S(4.685),.785],[S(4.765),.785],[S(4.695),.575],[S(4.615),.575]);
   word('426 CLUB',S(.34),.700,.028,W);});},
 ({both,top,fill,line,word})=>{const S=d=>d-2.423,K='#101114';
  top(()=>{fill(K,[S(1.93),-.80],[S(4.34),-.80],[S(4.34),.80],[S(1.93),.80]);fill(K,[S(.12),-.055],[S(1.2),-.27],[S(1.62),-.31],[S(1.62),.31],[S(1.2),.27],[S(.12),.055]);});
  both(()=>{fill(K,[S(1.70),.935],[S(1.86),1.40],[S(4.0),1.40],[S(4.30),.930],[S(3.62),.925]);
   fill('#c89820',[S(.12),.690],[S(1.4),.716,S(2.6),.716,S(4.9),.770],[S(4.9),.740],[S(2.6),.680,S(1.4),.680,S(.12),.664]);for(let j=0;j<5;j++)fill('#c89820',[S(4.0-j*.34),.690],[S(4.12-j*.34),.697],[S(4.04-j*.34),.655]);word('BEEP',S(4.62),.690,.060,K,{slant:.12});});}],
 // a wedge before the front wheel. 1 red, 2 grey, 3 pale blue.
 whip2:[['#c82c2c','#2c0c08','#f4f0e6'],['#aeb4ba','#3c4046','#f4f0e6'],['#58a8d0','#0c1430','#e8f0a0']].map(([col,rim,w])=>({both,top,fill,line,word})=>{const S=d=>d-2.206;
  const patch=P=>{const q=P.map(([d,v])=>[S(d),v]);fill(col,...q);line(rim,.0075,...q,q[0]);};
  both(()=>{patch([[1.02,.690],[1.20,.690],[1.20,.745],[1.02,.745]]);patch([[2.94,.690],[3.14,.690],[3.14,.830],[2.94,.830]]);patch([[2.82,.690],[2.88,.690],[2.88,.830],[2.82,.830]]);
   patch([[1.06,.300],[1.34,.560],[1.46,.572],[2.90,.590],[2.90,.572],[1.70,.540],[1.56,.470],[1.40,.300],[1.18,.140]]);
   line(rim,.0065,[S(1.22),.700],[S(1.56),.705],[S(1.86),.800]);fill(rim,[S(1.850),.768],[S(2.420),.776],[S(2.420),.842],[S(1.850),.834]);word('TURBINA',S(2.135),.805,.046,w,{});
   const o=Array.from({length:30},(_,i)=>[S(1.62)+.135*Math.cos(i*Math.PI/15),.655+.068*Math.sin(i*Math.PI/15)]);fill(w,...o);line(rim,.006,...o,o[0]);word('08',S(1.62),.655,.080,col,{slant:.2});});
  top(()=>{for(const s of [-1,1]){const p=P=>patch(P.map(([d,x])=>[d,s*x]));
    p([[.115,.030],[.235,.030],[.420,.470],[.560,.560],[.500,.600],[.290,.560]]);p([[.360,.300],[.700,.500],[.980,.560],[.980,.600],[.560,.590]]);
    p([[.62,.060],[.70,.060],[.70,.200],[.86,.200],[.86,.110],[.94,.110],[.94,.200],[1.06,.270],[1.06,.370],[.98,.370],[.92,.290],[.80,.290],[.80,.420],[.72,.420],[.72,.290],[.62,.200]]);}
   line(rim,.006,[S(.62),0],[S(1.36),0]);});}),
 // figure on the riveted panel, names nobody owns. 1 lime, 2 white, 3 yellow.
 amazoom:[['#c4ce14','#0c0d0c'],['#e6e9ec','#101216'],['#f0b818','#120c0a']].map(([L,K])=>({both,top,fill,word,line})=>{const S=d=>d-2.185,W='#f2f1ec',B=l=>l.map((v,i)=>i%2?v:S(v)),q=(col,p)=>fill(col,...p.map(B));
  // chequers in a sheared lattice: o the corner, a and b its two steps
  const cheq=(o,a,b,cells)=>cells.forEach(([i,j])=>q(K,[[0,0],[1,0],[1,1],[0,1]].map(([u,v])=>[o[0]+(i+u)*a[0]+(j+v)*b[0],o[1]+(i+u)*a[1]+(j+v)*b[1]])));
  both(()=>{
   q(L,[[-.10,.700],[.30,.735],[.70,.800,1.00,.815,1.22,.790],[1.34,.770,1.38,.660,1.30,.430],[1.30,.380],[1.86,.380],[1.66,.520,1.62,.640,1.74,.780],[1.84,.860,2.05,.905,2.40,.925],[2.40,1.03],[1.0,1.03],[-.10,.800]]);
   q(L,[[-.2,.06],[.36,.06],[.42,.260,.36,.340,.20,.420],[-.2,.400]]);
   for(const [d,k] of [[2.16,1],[2.52,.80]])q(L,[[d,.430],[d+.10,.600,d+.34*k,.760,d+.86*k,.880],[d+.60*k,.740,d+.40*k,.600,d+.30,.430]]);
   q(L,[[3.24,1.08],[3.36,.960,3.60,.850,4.00,.700],[4.5,.640],[4.5,.800],[4.10,.960,3.70,1.00,3.44,1.08]]);q(L,[[4.02,.150],[4.5,.200],[4.5,.420],[4.20,.440,4.06,.330,4.02,.150]]);
   q(L,[[1.24,.05],[1.66,.05],[1.74,.300],[1.24,.340]]);q(L,[[2.30,.300],[2.96,.330],[3.05,.05],[2.86,.05],[2.80,.250],[2.30,.250]]);
   cheq([1.200,.735],[.150,.014],[.052,.066],[[0,0],[2,0],[4,0],[1,1],[3,1],[5,1],[0,2],[2,2],[4,2],[1,-1],[1,-3],[0,-2],[2,-2]]);
   cheq([3.560,.800],[.125,-.002],[.040,.062],[[0,0],[2,0],[1,1],[3,1],[4,0]]);
   word('1',S(3.050),1.100,.185,K,{slant:.12});word('1',S(3.040),1.106,.165,W,{slant:.12});
   q('#b8281c',[[2.080,.700],[2.440,.712],[2.440,.782],[2.080,.770]]);word('ZOOMA',S(2.260),.741,.046,W,{});word('VINTE',S(1.940),.580,.060,K,{slant:.3});
   q(W,[[1.700,.190],[2.040,.190],[2.040,.265],[1.700,.265]]);word('RIO 8',S(1.870),.228,.048,K,{});q(K,[[2.110,.190],[2.380,.190],[2.380,.265],[2.110,.265]]);word('PISTA',S(2.245),.228,.042,W,{});});
  top(()=>{for(const s of [-1,1]){fill(L,...[[-.1,.30],[.30,.400],[1.20,.560],[1.20,1.0],[-.1,1.0]].map(([d,x])=>[S(d),s*x]));line(K,.008,[S(.10),s*.345],[S(1.10),s*.535]);line(L,.016,[S(.24),s*.350],[S(1.08),s*.500]);
    for(let i=0;i<3;i++)for(let j=0;j<2;j++)if((i+j)%2===0)fill(L,...[[.075+j*.075,i*.105],[.075+j*.075,i*.105+.105],[.150+j*.075,i*.105+.105],[.150+j*.075,i*.105]].map(([d,x])=>[S(d),s*x]));}
   fill(L,...[[1.60,-.70],[1.835,-.70],[1.835,.70],[1.60,.70]].map(([d,x])=>[S(d),x]));});}),
 // doors, each with a fine dark edge; a round badge on the falling deck. 1 silver, 2 pale, 3 gold.
 purple:[['#aeb3ba','#4a060c'],['#b9b0c8','#1c0830'],['#c89a3c','#3a2408']].map(([W,edge])=>({both,top,fill,word,c,X,Y})=>{const S=d=>d-2.2585,B=l=>l.map((v,i)=>i%2?v:S(v)),st=q=>{c.strokeStyle=edge;c.lineWidth=Math.abs(X(q)-X(0));c.lineJoin='round';c.stroke();};
  // The licking edge of a flame: from tip to tip through round hollows. Tips and hollows are [distance, across].
  const lick=(tips,holes,k)=>tips.flatMap((p,i)=>{if(!i)return [p];const [d1,y1]=tips[i-1],[d2,y2]=p,[h,m]=holes[i-1],w=(y2-y1)*.40;return [[mix(d1,h,.45),y1+k*.012,h,m-w,h,m],[h,m+w,mix(d2,h,.45),y2+k*.012,d2,y2]];}),mix=(a,b,t)=>a+(b-a)*t;
  const teardrop=(d,y,l,r)=>[[d,y],[d,y+r*1.3,d+l*.34,y+r,d+l*.55,y+r*.3],[d+l*.72,y-r*.1,d+l*.86,y+r*.1,d+l,y],[d+l*.80,y-r*.5,d+l*.72,y-r*.4,d+l*.55,y-r*.5],[d+l*.34,y-r*1.1,d,y-r*1.2,d,y]];
  both(()=>{
   fill(W,...[[-.2,1.2],[-.2,.52],...lick([[.40,.640],[1.72,.755],[2.66,.850],[3.62,.900],[3.60,1.12]],[[.20,.700],[.98,.810],[1.62,.890],[2.66,.975]],-1),[3.10,1.2]].map(B));st(.014);
   fill(W,...[[5.2,.10],[5.2,.660],[4.60,.660,4.10,.640,3.70,.650],...lick([[3.00,.700],[2.10,.560],[1.74,.420],[1.62,.215]],[[3.44,.610],[3.02,.480],[2.80,.310]],1),[1.62,.10]].map(B));st(.014);
   for(const [d,y,l,r] of [[1.46,.560,.86,.050],[1.36,.330,.90,.046],[3.40,.420,.72,.036]]){fill(d>3?edge:W,...teardrop(d,y,l,r).map(B));if(d<3)st(.008);}});
  top(()=>{for(const s of [-1,1]){fill(W,...[[-.3,0],...lick([[1.22,.000],[1.00,.230],[1.34,.440],[1.10,.660],[1.46,.900]],[[.34,.110],[.50,.330],[.40,.540],[.56,.780]],1),[1.30,1.05],[-.3,1.05]].map(p=>B(p.map((v,i)=>i%2?s*v:v))));st(.010);}
   const O=[4.44,0],ring=(r,col)=>fill(col,...[[O[0]+r,0],[O[0]+r,r*.552,O[0]+r*.552,r,O[0],r],[O[0]-r*.552,r,O[0]-r,r*.552,O[0]-r,0],[O[0]-r,-r*.552,O[0]-r*.552,-r,O[0],-r],[O[0]+r*.552,-r,O[0]+r,-r*.552,O[0]+r,0]].map(B));
   ring(.230,'#f0ece2');ring(.212,edge);ring(.150,W);ring(.136,edge);for(let k=0;k<20;k++){const a=k*Math.PI/10,p=(q,o)=>[S(O[0]+q*Math.cos(a+o)),q*Math.sin(a+o)];fill('#f0ece2',p(.160,-.05),p(.202,-.04),p(.202,.04),p(.160,.05));}
   {const x=X(S(O[0])),y=Y(0);c.save();c.translate(x,y);c.rotate(-Math.PI/2);c.translate(-x,-y);word('49',S(O[0]),0,.150,'#f0ece2',{});c.restore();}});}),
 // pale line that parts into two licks on the door, the same cover with a plain ring.
 flashsider:[({both,top,fill,word,line,c,X})=>{const S=d=>d-2.001,K='#0b0b0d',B=l=>l.map((v,i)=>i%2?v:S(v)),st=(col,q)=>{c.strokeStyle=col;c.lineWidth=Math.abs(X(q)-X(0));c.lineJoin='round';c.stroke();};
  both(()=>{for(const [a,o,k] of [[.12,.004,1],[.62,-.006,-1],[1.10,.004,1],[1.58,-.004,-1]]){const y=1.042+o;
    // each lick: a belly near its root, a long hooked tip that crosses the next one
    fill(K,...[[a,y-.010*k],[a+.14,y+.044*k,a+.26,y+.052*k,a+.40,y+.012*k],[a+.52,y-.024*k,a+.62,y-.020*k,a+.76,y+.020*k],[a+.60,y+.006*k,a+.52,y+.004*k,a+.42,y+.036*k],[a+.28,y+.080*k,a+.12,y+.066*k,a,y-.010*k]].map(B));
    fill(K,...[[a+.06,y-.034*k],[a+.22,y-.064*k,a+.34,y-.018*k,a+.50,y-.036*k],[a+.34,y+.012*k,a+.22,y-.030*k,a+.06,y-.034*k]].map(B));}
   line(K,.010,[S(.12),1.036],[S(.70),1.044],[S(1.30),1.034],[S(2.24),1.046]);});
  top(()=>{fill(K,...[[2.40,-.72],[4.40,-.72],[4.40,.72],[2.40,.72]].map(B));
   for(const s of [-1,1])for(const [x,l,w] of [[.60,.62,.050],[.46,.40,.044],[.33,.74,.050],[.19,.36,.044],[.065,.56,.040]])fill('#e0a800',...[[2.50,s*(x-w)],[2.62,s*(x-w*.9),2.50+l*.6,s*(x-w*.2),2.50+l,s*(x+w*.6)],[2.50+l*.6,s*(x+w*.5),2.64,s*(x+w*1.1),2.50,s*(x+w)]].map(B));
   const ring=(r,col)=>fill(col,...[[3.72+r,0],[3.72+r,r*.552,3.72+r*.552,r,3.72,r],[3.72-r*.552,r,3.72-r,r*.552,3.72-r,0],[3.72-r,-r*.552,3.72-r*.552,-r,3.72,-r],[3.72+r*.552,-r,3.72+r,-r*.552,3.72+r,0]].map(B));
   ring(.250,'#e8e4da');ring(.232,'#b01c18');ring(.150,'#0b0b0d');for(const s of [-1,1])fill('#e8e4da',...[[3.40,s*.050],[4.04,s*.050],[4.04,s*.064],[3.40,s*.064]].map(B));fill('#0b0b0d',...[[3.38,-.050],[4.06,-.050],[4.06,.050],[3.38,.050]].map(B));});
  top(()=>word('STEP 56',S(3.72),0,.070,'#e8e4da',{}));},
 ({both,top,fill,line})=>{const S=d=>d-2.001,K='#0b0b0d',w='#e4e0d6',B=l=>l.map((v,i)=>i%2?v:S(v));
  both(()=>{line(w,.012,[S(.10),1.040],[S(1.20),1.048]);fill(w,...[[1.18,1.042],[1.50,1.046,1.80,1.090,2.22,1.076],[1.86,1.068,1.62,1.030,1.40,1.030],[1.66,1.010,1.90,1.024,2.10,1.006],[1.80,.996,1.50,1.004,1.18,1.042]].map(B));});
  top(()=>{fill(K,...[[2.40,-.72],[4.40,-.72],[4.40,.72],[2.40,.72]].map(B));for(const s of [-1,1])fill(w,...[[2.60,s*.560],[4.18,s*.560],[4.18,s*.572],[2.60,s*.572]].map(B));});}],
 // factory's sweep, a white wedge behind the door between two bright lines.
 nomad56:[({both,fill,word,line,c,X})=>{const S=d=>d-2.2105,B=l=>l.map((v,i)=>i%2?v:S(v)),R='#c82a18',w='#e4e0d8',st=(col,q)=>{c.strokeStyle=col;c.lineWidth=Math.abs(X(q)-X(0));c.lineJoin='round';c.stroke();};
  both(()=>{fill(R,...[[2.99,.965],[3.03,1.06],[5.0,1.06],[5.0,.420],[4.66,.380],[4.50,.500,4.30,.610,4.05,.680],[3.70,.745,3.40,.775,3.01,.790]].map(B));line(R,.022,[S(.30),.922],[S(2.99),.815]);
   for(const [col,o,q] of [[w,0,.018],[R,-.034,.014],[w,-.064,.008]]){fill('rgba(0,0,0,0)',...[[2.86,.700+o],[3.30,.735+o,3.80,.690+o,4.16,.580+o],[4.40,.500+o,4.52,.430+o,4.60,.340+o],[4.40,.500+o,4.16,.580+o,4.16,.580+o],[3.80,.690+o,3.30,.735+o,2.86,.700+o]].map(B));st(col,q);
    fill('rgba(0,0,0,0)',...[[.16,.790+o*.7],[.60,.900+o*.6,.95,.850+o*.7,1.22,.750+o],[1.34,.700+o,1.44,.720+o,1.52,.690+o],[1.44,.720+o,1.34,.700+o,1.22,.750+o],[.95,.850+o*.7,.60,.900+o*.6,.16,.790+o*.7]].map(B));st(col,q);}
   const P=[[1.52,.640],[1.70,.735,1.95,.755,2.20,.735],[2.45,.715,2.62,.660,2.98,.740],[2.86,.660,2.78,.620,2.80,.580],[2.90,.560,3.02,.580,3.12,.560],[2.96,.520,2.86,.470,2.84,.400],[2.70,.440,2.60,.420,2.48,.390],[2.20,.330,1.90,.360,1.62,.400],[1.54,.470,1.50,.560,1.52,.640]].map(B);fill(w,...P);st(w,.044);fill(R,...P);st('#1a1010',.007);
   word('ROAM ON',S(2.12),.535,.150,w,{slant:.4});});},
 ({both,fill,line})=>{const S=d=>d-2.2105,B=l=>l.map((v,i)=>i%2?v:S(v));both(()=>{fill('#e8e4da',...[[2.88,.770],[2.98,.940],[3.02,1.06],[5.0,1.06],[5.0,.610],[4.40,.690,3.60,.752,2.88,.770]].map(B));
   line('#cfd2d6',.018,[S(.10),.800],[S(1.5),.796],[S(2.88),.772],[S(3.7),.738],[S(4.3),.690],[S(4.95),.610]);line('#cfd2d6',.015,[S(2.88),.775],[S(2.98),.940],[S(3.02),1.04]);});}],
 // gold bands edged in white that run up the hood and along each flank, a square knot of bars on the hood's middle; 2: the same in red.
 whipcream:[...[['#c89a40','#f0dcb0'],['#b41410','#f4d070']].map(([col,rim])=>({both,top,fill,line})=>{const S=d=>d-2.327;
  both(()=>{const P=[[.52,.640],[2.30,.690],[2.52,.780],[2.70,.780],[2.58,.640],[2.70,.600],[1.30,.560],[.52,.612]].map(([d,y])=>[S(d),y]);fill(col,...P);line(rim,.0065,...P,P[0]);const Q=[[3.22,.980],[3.60,.960],[4.10,.860],[4.24,.790],[3.90,.850],[3.40,.880],[3.24,.860]].map(([d,y])=>[S(d),y]);fill(col,...Q);line(rim,.0065,...Q,Q[0]);});
  top(()=>{for(const s of [-1,1]){const P=[[.15,.330],[1.20,.470],[1.40,.470],[1.40,.420],[1.18,.400],[.44,.250],[.34,.290],[.15,.270]].map(([d,x])=>[S(d),s*x]);fill(col,...P);line(rim,.0065,...P,P[0]);}
   for(const [a,b,x0,x1] of [[.50,.545,-.150,.150],[.62,.665,-.110,.110],[.50,1.02,-.022,.022],[.78,.825,-.170,.170],[.78,1.02,-.170,-.128],[.78,1.02,.128,.170],[.96,1.005,-.080,.080]])fill(col,[S(a),x0],[S(b),x0],[S(b),x1],[S(a),x1]);});})],
 // chequers on the lid; 2: three bands along the flank and the lid.
 ghia:[({c,X,both,top,fill})=>{const S=d=>d-1.900,B=l=>l.map((v,i)=>i%2?v:S(v));
  both(()=>{const G=c.createLinearGradient(X(S(1.25)),0,X(S(3.0)),0);for(const [t,col] of [[0,'#f4ea30'],[.12,'#f8c820'],[.42,'#f07814'],[.75,'#d03410'],[1,'#b01c0c']])G.addColorStop(t,col);
   fill(G,...[[.98,.775],[1.5,.80,2.2,.70,2.75,.745],[3.1,.78,3.5,.72,3.90,.715],[3.45,.685,3.05,.715,2.75,.685],[2.45,.655,2.2,.630,1.95,.665],[1.72,.700,1.46,.700,1.46,.640],[1.46,.585,1.75,.600,2.05,.585],[2.3,.572,2.5,.600,2.72,.600],[2.4,.565,2.2,.530,1.95,.535],[1.65,.545,1.40,.560,1.40,.490],[1.40,.430,1.7,.455,1.95,.440],[2.2,.425,2.35,.470,2.58,.475],[2.3,.420,2.15,.385,1.9,.390],[1.6,.400,1.36,.415,1.36,.350],[1.36,.290,1.65,.320,1.9,.300],[2.15,.285,2.3,.325,2.50,.320],[2.2,.270,2.0,.240,1.75,.245],[1.5,.250,1.30,.265,1.28,.170],[1.02,.160]].map(B));c.strokeStyle='#c42c10';c.lineWidth=Math.abs(X(.012)-X(0));c.lineJoin='round';c.stroke();});
  top(()=>{const O=(a,b,col)=>fill(col,...Array.from({length:36},(_,i)=>[S(.640)+a*Math.cos(i*Math.PI/18),b*Math.sin(i*Math.PI/18)]));O(.150,.270,'#c84014');O(.118,.225,'#e8b428');O(.092,.185,'#141416');O(.060,.130,'#c84014');O(.036,.085,'#f0e4c0');
   for(let i=0;i<2;i++)for(let j=0;j<8;j++)fill((i+j)%2?'#e8e8e4':'#141416',[S(.450+i*.034),-.160+j*.040],[S(.484+i*.034),-.160+j*.040],[S(.484+i*.034),-.120+j*.040],[S(.450+i*.034),-.120+j*.040]);});},
 ({both,top,fill})=>{const S=d=>d-1.900;both(()=>{for(const [y,h,col] of [[.640,.050,'#a81c18'],[.575,.030,'#d87818'],[.525,.018,'#1c3c64']])fill(col,[S(.32),y-.01],[S(1.4),y+.010,S(2.6),y+.010,S(3.98),y-.02],[S(3.98),y-.02-h],[S(2.6),y+.010-h,S(1.4),y+.010-h,S(.32),y-.01-h]);});
  top(()=>{for(const [x,w,col] of [[.05,.060,'#a81c18'],[.13,.036,'#d87818'],[.185,.020,'#1c3c64']])for(const s of [-1,1])fill(col,[S(.02),s*x],[S(1.24),s*x],[S(1.24),s*(x+w)],[S(.02),s*(x+w)]);});}],
 // 1: fine pale scrolls that fan out over the nose and the deck; 2: five-coloured daisies on the flanks, the nose and the deck.
 sandcrab:[({top,line})=>{const S=d=>d-1.365,w='#ffdcec';top(()=>{for(const s of [-1,1]){const q=(col,wd,...p)=>line(col,wd,...p.map(l=>{const o=[];for(let i=0;i<l.length;i+=2)o.push(S(l[i]),s*l[i+1]);return o;}));
   for(const [a,b,c,e] of [[.94,.020,.46,.090],[.96,.090,.52,.200],[.92,.180,.50,.320],[.84,.270,.44,.420],[.72,.360,.36,.500]])q(w,.0075,[a,b],[a-.14,b+.010,c+.24,e+.070,c+.10,e+.050],[c+.02,e+.030,c+.03,e-.040,c+.11,e-.030],[c+.17,e-.020,c+.16,e+.020,c+.10,e+.014]);
   q(w,.0065,[.30,.030],[.42,.050,.52,.040,.66,.010]);q(w,.0065,[.22,.060],[.34,.130,.46,.150,.62,.110]);q(w,.0065,[.16,.160],[.26,.250,.40,.290,.56,.250]);q(w,.0065,[.14,.280],[.22,.360,.32,.400,.46,.400]);
   for(const [x,h] of [[.24,.10],[.34,.12],[.44,.09]])q(w,.0055,[.09,x],[.12,x+.020,.15,x+.030,.10+h,x+.010]);
   for(const [a,b,c,e] of [[2.90,.030,2.52,.110],[2.88,.120,2.54,.230],[2.84,.210,2.58,.350]])q(w,.0070,[a,b],[a-.10,b+.080,c+.12,e+.040,c,e],[c+.10,e-.030,a-.14,b-.010,a,b]);
   q(w,.0060,[2.92,.020],[2.80,.040,2.66,.030,2.50,.010]);q(w,.0060,[2.90,.300],[2.82,.380,2.74,.420,2.66,.430]);}});},
 ({both,top,fill})=>{const S=d=>d-1.365,f=(u,v,r,a,b)=>{const n=8,p=[];for(let i=0;i<48;i++){const t=i*Math.PI/24,k=r*(.80+.20*Math.abs(Math.cos(t*n/2))**.55);p.push([u+k*Math.cos(t),v+k*Math.sin(t)]);}fill(a,...p);fill(b,...Array.from({length:24},(_,i)=>[u+r*.44*Math.cos(i*Math.PI/12),v+r*.44*Math.sin(i*Math.PI/12)]));};
  both(()=>{f(S(1.560),.425,.128,'#d8e040','#5c98c8');f(S(.930),.420,.106,'#f088a8','#f0a820');});
  top(()=>{f(S(.700),0,.150,'#f4f4f0','#58a0d8');f(S(.330),.330,.110,'#f090a8','#58a0d8');f(S(.330),-.330,.110,'#e0e048','#f090a8');f(S(2.680),.240,.120,'#d8e040','#f0a820');f(S(2.680),-.240,.120,'#f4f4f0','#f0a820');});}],
 // fading from yellow through red to black.
 torino70:[({both,fill})=>{const S=d=>d-2.406;both(()=>{fill('#17140c',[S(.02),.500],[S(.10),.690],[S(.22),.742],[S(.18),.750,S(.7),.768,S(1.3),.750],[S(2.2),.728,S(2.9),.690,S(3.72),.632],[S(2.9),.668,S(2.2),.690,S(1.4),.688],[S(.95),.690,S(.62),.674,S(.44),.610],[S(.34),.560],[S(.24),.420],[S(.05),.330]);
   fill('#17140c',[S(.05),.330],[S(.30),.330],[S(.56),.300],[S(.56),.272],[S(.05),.262]);fill('#17140c',[S(1.32),.322],[S(2.36),.334],[S(1.32),.300]);});},
 ({both,fill})=>{const S=d=>d-2.406;both(()=>{for(const [col,o,l] of [['#f0c818',.030,.0],['#c81c10',.010,.10],['#17140c',-.012,.22]])fill(col,[S(.02+l*.3),.640+o],[S(.22),.722+o],[S(.7),.752+o,S(1.0),.748+o,S(1.3),.734+o],[S(2.2),.712+o*.8,S(2.9),.682+o*.5,S(3.72-l),.636+o*.3],[S(2.9),.664+o*.4,S(2.2),.688+o*.6,S(1.3),.706+o],[S(.7),.724+o,S(.5),.716+o,S(.22),.690+o]);});}],
 // 1: a pair of silver bands from end to end with a fine line beside them, a chequered hem at the front of the roof; 2: the same in blue.
 bird69:[...['#d4d2da','#1c4a9c'].map(col=>({top,fill,line})=>{const S=d=>d-2.314;top(()=>{for(const s of [-1,1])for(const [a,b] of [[.090,1.555],[2.200,3.070],[3.800,4.690]]){fill(col,[S(a),s*.100],[S(b),s*.100],[S(b),s*.215],[S(a),s*.215]);line(col,.0055,[S(a),s*.236],[S(b),s*.236]);}
  for(let i=0;i<2;i++)for(let j=0;j<17;j++)if((i+j)%2){const x=-.2125+j*.025,a=2.215+i*.025;fill('rgba(40,30,60,.35)',[S(a),x],[S(a+.025),x],[S(a+.025),x+.025],[S(a),x+.025]);}});})],
 // 1: the hollow in the flank a shade lighter in a silver line, three small flames on the lid; 2: two broad stripes from end to end.
 mustang65:[({both,top,fill,line,word})=>{const S=d=>d-2.1915;
  both(()=>{const P=[[1.300,.722],[2.960,.722],[3.008,.704],[3.020,.660],[3.010,.530],[2.992,.480],[2.940,.462],[1.235,.462]].map(([d,y])=>[S(d),y]);fill('rgba(120,140,210,.30)',...P);line('#c4c8d4',.0070,...P,P[0]);});
  top(()=>{for(const [y,s] of [[-.150,.78],[0,1.05],[.150,.78]]){const f=(d,x)=>[S(1.020-d*s),y+x*s],P=[[0,-.030],[.040,-.064],[.110,-.070],[.180,-.046],[.240,-.052],[.330,-.016],[.270,-.010],[.300,.012],[.400,.022],[.300,.052],[.200,.046],[.140,.070],[.060,.066],[0,.030]].map(([d,x])=>f(d,x));fill('#c8ccd6',...P);fill('#a01018',...P.map(([d,x])=>[S(.990)+(d-S(.990))*.62,y+(x-y)*.55]));}
   line('#c8ccd6',.010,[S(1.090),-.230],[S(1.090),.230]);});},
 ({top,fill})=>{const S=d=>d-2.1915;top(()=>{for(const s of [-1,1])for(const [a,b] of [[.02,1.500],[1.980,3.060],[3.560,4.520]])fill('#20356c',[S(a),s*.050],[S(b),s*.050],[S(b),s*.230],[S(a),s*.230]);});}],
 // 1: a sheet of flame in outline that runs back from the front wheel along both flanks.
 samba:[({both,line})=>{const S=d=>d-2.120,K='rgba(255,226,236,.86)';
  // tongues [height at the root, tip d, tip y, half width, phase of the wave] and the round hollows between them [d]; one line round them all
  const T=[[1.022,3.260,1.040,.030,0],[.915,2.760,.985,.036,1.0],[.800,3.200,.870,.038,.3],[.685,2.640,.745,.036,1.3],[.570,2.960,.640,.036,.5],[.462,2.380,.500,.028,1.1]],H=[.420,1.980,1.560,1.940,1.500,1.840,1.420],p=[];
  T.forEach(([y,d,z,w,f],i)=>{const edge=(from,s,n)=>Array.from({length:n+1},(_,k)=>{const t=k/n,u=1-t,q=from+(d-from)*t;return [q,y+(z-y)*t+.030*(Math.sin(f+t*7.2)-Math.sin(f)*u-Math.sin(f+7.2)*t)*(1-.35*t)+s*w*u**.72];});
   const up=edge(H[i],1,26),lo=edge(H[i+1],-1,26).reverse();p.push(...up,...lo);
   if(T[i+1]){const a=lo.at(-1)[1],b=T[i+1][0]+T[i+1][3],r=(a-b)/2,x=H[i+1];for(let k=1;k<9;k++){const g=k/9*Math.PI;p.push([x-r*1.5*Math.sin(g),(a+b)/2+r*Math.cos(g)]);}}});
  both(()=>line(K,.0085,...p.map(([d,y])=>[S(d),y])));}],
 // 1: dark panels in the roof; a red line back along the waist and up over the roof, two more that part round the scoop; 2: the same in gold.
 hotbird:[...['#d8301c','#dca63a'].map(R=>({both,top,line,fill})=>{const S=d=>d-2.373,K='#08090b';
  top(()=>{for(const s of [-1,1]){fill(K,[S(2.360),s*.105],[S(2.985),s*.105],[S(2.985),s*.640],[S(2.360),s*.640]);line('#8a8378',.0040,[S(2.360),s*.640],[S(2.360),s*.105],[S(2.985),s*.105],[S(2.985),s*.640]);
    line(R,.021,[S(1.640),s*.262],[S(1.180),s*.262],[S(1.040),s*.240],[S(.860),s*.170],[S(.640),s*.060],[S(.300),s*.026]);}
   fill(R,[S(3.196),-.660],[S(3.252),-.660],[S(3.252),.660],[S(3.196),.660]);});
  both(()=>{const p=[[1.180,.764],[1.700,.782],[2.300,.792],[2.900,.798],[3.060,.812],[3.160,.850],[3.214,.920],[3.232,1.020],[3.226,1.210]];line(R,.026,...p.map(([d,y])=>[S(d),y]));
   line(R,.006,[S(1.480),.712],[S(1.700),.706],[S(1.600),.574],[S(1.480),.544],[S(1.480),.712]);});})],
 // 1: a chequered band down the roof and the lid, a shade lighter than the paint; 2: a three-coloured stripe over the hip of each flank.
 goat69:[({c,X,Y,top,line})=>{const S=d=>d-2.3925;
  top(()=>{for(const [a,b] of [[.420,1.520],[2.420,3.180]]){const n=Math.round((b-a)/.0475),M=i=>a+(b-a)*i/n;for(let i=0;i<n;i++)for(let j=0;j<6;j++){c.fillStyle=(i+j)%2?'rgba(255,224,150,.26)':'rgba(60,10,0,.14)';const u=M(i),v=M(i+1);c.fillRect(X(S(u)),Y(-.150+j*.050),X(S(v))-X(S(u)),Y(.050)-Y(0));}}
   for(const s of [-1,1])for(const [a,b] of [[.120,1.520],[2.420,3.180]])line('rgba(255,226,160,.55)',.0045,[S(a),s*.158],[S(b),s*.158]);});},
 ({both,line})=>{const S=d=>d-2.3925,P=[[.760,.800],[1.500,.842],[2.300,.846],[2.900,.850],[3.300,.872],[3.640,.892],[4.000,.884],[4.400,.860]].map(([d,y])=>[S(d),y]);
  both(()=>{for(const [o,col,w] of [[.018,'#e8a21a',.018],[0,'#1c1c20',.012],[-.018,'#c8261c',.018]])line(col,w,...P.map(([d,y],i)=>[d,y+o*(i===0||i===P.length-1?.25:1)]));});}],
 // 1: a line along the crease of the hull.
 signtruck:[({both,line})=>{const S=d=>d-2.120;
  both(()=>{const p=[[.300,.834]];for(const c of [.960,3.280])for(let i=0;i<=16;i++){const q=-.300+i*.0375;p.push([c+q,Math.max(.834,.379+Math.sqrt(.545*.545-q*q))]);}p.push([4.150,.834]);line('#ece8e0',.0070,...p.map(([d,y])=>[S(d),y]));line('#ece8e0',.0050,[S(2.700),1.010],[S(4.120),1.010]);});}],
 // 1: a line along the crease of the hull.
 vendtruck:[({both,line})=>{const S=d=>d-2.120;
  both(()=>{const p=[[.300,.834]];for(const c of [.960,3.280])for(let i=0;i<=16;i++){const q=-.300+i*.0375;p.push([c+q,Math.max(.834,.379+Math.sqrt(.545*.545-q*q))]);}p.push([4.150,.834]);line('#e04030',.0070,...p.map(([d,y])=>[S(d),y]));line('#e04030',.0050,[S(2.700),1.010],[S(4.120),1.010]);});}],
 // 1: a pale line along the crease of the hull.
 ramptruck:[({both,line})=>{const S=d=>d-2.120;
  both(()=>{const p=[[.300,.834]];for(const c of [.960,3.280])for(let i=0;i<=16;i++){const q=-.300+i*.0375;p.push([c+q,Math.max(.834,.379+Math.sqrt(.545*.545-q*q))]);}p.push([4.150,.834]);line('#ece8ee',.0070,...p.map(([d,y])=>[S(d),y]));line('#ece8ee',.0050,[S(2.600),1.010],[S(4.120),1.010]);});}],
 // 1: a yellow line along the crease of the hull.
 racetruck:[({both,line})=>{const S=d=>d-2.120;
  both(()=>{const p=[[.300,.834]];for(const c of [.960,3.280])for(let i=0;i<=16;i++){const q=-.300+i*.0375;p.push([c+q,Math.max(.834,.379+Math.sqrt(.545*.545-q*q))]);}p.push([4.150,.834]);line('#f0d020',.0070,...p.map(([d,y])=>[S(d),y]));line('#f0d020',.0060,[S(2.600),1.010],[S(4.150),1.010],[S(4.150),.834]);line('#f0d020',.0060,[S(.300),.834],[S(.180),1.004],[S(1.640),1.004]);});}],
 // 1: a pair of red pinstripes along the crease of the hull that fork behind the front wheel.
 towtruck:[({both,line,fill})=>{const S=d=>d-2.120;
  both(()=>{const run=(k,a,b)=>{const p=[[a,.830+k]];for(const c of [.960,3.280])for(let i=0;i<=16;i++){const q=-.300+i*.0375;p.push([c+q,Math.max(.830,.375+Math.sqrt(.545*.545-q*q))+k]);}p.push([b,.830+k]);return p.map(([d,y])=>[S(d),y]);};
   line('#e02418',.0085,...run(.004,.300,4.150));line('#e02418',.0055,...run(.034,.340,4.120));
   fill('#e02418',[S(1.62),.906],[S(2.10),.914],[S(2.66),.900],[S(2.95),.930],[S(2.62),.886],[S(2.10),.888]);});}],
 // 1: two words in gold with an eight-pointed badge between them, a number by the tail, gold panels on the bonnet.
 chief:[({word,disc,both,top,fill,flipped})=>{const S=d=>d-2.4075;
  both(()=>{const f=flipped();word(f?'DEPT':'FIRE',S(1.900),.640,.150,'#f0c41c',{squash:1.12});word(f?'FIRE':'DEPT',S(2.900),.640,.150,'#f0c41c',{squash:1.12});word('11',S(4.690),.690,.110,'#f0c41c',{squash:1.1});
   const o=[S(2.400),.640],arm=q=>{const c=Math.cos(q),s=Math.sin(q),f=(u,v)=>[o[0]+u*c-v*s,o[1]+u*s+v*c];return [f(.020,-.036),f(.066,-.062),f(.104,-.074),f(.116,0),f(.104,.074),f(.066,.062),f(.020,.036)];};
   for(let i=0;i<4;i++)fill('#f2efe6',...arm(i*Math.PI/2));disc('#8a0812',...o,.056);disc('#f2efe6',...o,.048);word('1',...o,.066,'#1a1a1e',{squash:1.1});});
  top(()=>{for(const s of [-1,1])fill('#efb818',[S(.420),s*.125],[S(1.470),s*.110],[S(1.470),s*.400],[S(.420),s*.385]);});}],
 // 1: a fire behind the front wheels that licks back over the doors, orange with a yellow heart and dark gaps in it.
 openfire:[({both,fill})=>{const S=d=>d-2.389;
  // a tongue of fire: a line through points, how broad it is at its root, one colour inside the other
  const lick=(P,w,L)=>{const n=P.length-1,at=t=>{const i=Math.min(n-1,Math.floor(t)),u=t-i,[a,b,c,d]=[P[Math.max(0,i-1)],P[i],P[i+1],P[Math.min(n,i+2)]];return [0,1].map(j=>.5*(2*b[j]+(c[j]-a[j])*u+(2*a[j]-5*b[j]+4*c[j]-d[j])*u*u+(3*b[j]-a[j]-3*c[j]+d[j])*u**3));},m=n*7,c=Array.from({length:m+1},(_,k)=>at(k/m*n));
   for(const [ink,k,e] of L){const q=c.slice(0,Math.round(m*e)+1),z=q.length-1,o=q.map((p,i)=>{const a=q[Math.max(0,i-1)],b=q[Math.min(z,i+1)],s=Math.hypot(b[0]-a[0],b[1]-a[1])||1,h=w*k*Math.min(1,(i+.15)/(z*.09))**.5*(1-i/z)**.8*(1+.45*Math.sin(i/z*Math.PI*1.7));return [p,-(b[1]-a[1])/s*h,(b[0]-a[0])/s*h];});
    fill(ink,...o.map(([p,x,y])=>[S(p[0]+x),p[1]+y]),...o.reverse().map(([p,x,y])=>[S(p[0]-x),p[1]-y]));}};
  both(()=>{const F=[[[[2.125,.812],[2.34,.838],[2.60,.806],[2.88,.846],[3.18,.822],[3.42,.862]],.030],[[[2.130,.752],[2.36,.738],[2.56,.768],[2.76,.744],[2.96,.772],[3.10,.806]],.027],[[[2.125,.688],[2.38,.700],[2.66,.652],[2.94,.698],[3.20,.682],[3.40,.738]],.030],[[[2.140,.622],[2.38,.628],[2.58,.592],[2.78,.618],[2.92,.652]],.026],[[[2.150,.556],[2.44,.538],[2.72,.560],[2.98,.532],[3.20,.560],[3.38,.622]],.027],
     [[[2.50,.716],[2.70,.700],[2.84,.712],[2.872,.738],[2.830,.752],[2.795,.738]],.015],[[[2.74,.628],[2.96,.606],[3.12,.622],[3.160,.650],[3.115,.668],[3.075,.652]],.016],[[[2.40,.866],[2.62,.862],[2.76,.880],[2.92,.876]],.012],[[[2.42,.500],[2.62,.506],[2.80,.496],[2.96,.504]],.011],[[[3.00,.800],[3.14,.776],[3.26,.786],[3.34,.806]],.013],[[[3.02,.560],[3.16,.590],[3.30,.592],[3.40,.640]],.012]];
   for(const [P,w] of F)lick(P,w,[['#c84a08',1.28,1]]);for(const [P,w] of F)lick(P,w,[['#f08a10',1,.97],['#fcc824',.58,.86]]);});}],
 // 1: a number in a cream disc on each door, a pair of white bands over the left of the car, on the roof and both ends.
 nitty:[({word,disc,both,top,fill})=>{const S=d=>d-2.2695;
  both(()=>{disc('#f0ead8',S(2.340),.610,.195);word('1',S(2.340),.610,.250,'#1c1a24',{squash:1.2});});
  top(()=>{for(const [a,b] of [[.070,.205],[.222,.357]])fill('#f4f3ee',[S(1.350),a],[S(4.780),a],[S(4.780),b],[S(1.350),b]);});}],
 // 1: a number in a pale disc on the door, flames in a fine silver line that run back from the front wings.
 weevil:[({fill,line,word,disc,both})=>{const S=d=>d-1.718,G='#dcd4e4',F=(a,b)=>[S(a),b];
  both(()=>{
   const B=(a,b,c,d,e,f)=>[S(a),b,S(c),d,S(e),f],p=[F(.98,.985),B(1.45,1.00,1.95,.985,2.40,.945),B(2.05,.940,1.80,.930,1.80,.885),B(1.80,.850,2.20,.850,2.52,.775),B(2.20,.785,1.86,.785,1.85,.715),B(1.85,.665,2.10,.650,2.32,.560),B(2.05,.590,1.80,.590,1.62,.500),B(1.45,.440,1.25,.470,1.06,.480)];
   fill('rgba(60,8,60,.35)',...p);line(G,.016,...p);
   disc('#efe6ea',S(1.550),.690,.172);word('4',S(1.550),.690,.200,'#101014',{squash:1.1});
  });}],
 // 1: a black band under the name; the flames over it and the two rules are cut out in road09r.js.
 coe38:[({both,fill,line})=>{const S=d=>d-3.420,F=(a,b)=>[S(a),b];
  both(()=>{fill('#0a0a0c',F(2.20,1.330),F(8.70,1.330),F(8.70,2.090),F(2.20,2.090));});}], // 1: black scallops along the flank with a spear of the body colour between them, a black wedge under each fin, black panels on both lids.
 eldo59:[({both,top,fill})=>{const S=d=>d-2.511,K='#0b0b0d',F=(a,b)=>[S(a),b];
  both(()=>{
   fill(K,F(.16,.700),[S(.30),.760,S(.90),.775,S(1.70),.782],[S(2.40),.788,S(2.90),.780,S(3.30),.758],[S(3.90),.726,S(4.60),.630,S(5.34),.500],[S(5.44),.470,S(5.46),.400,S(5.30),.352],F(4.60,.352),[S(4.54),.352,S(4.60),.500,S(4.50),.512],F(3.64,.512),[S(3.54),.512,S(3.60),.345,S(3.50),.345],F(1.66,.345),[S(1.50),.345,S(1.34),.470,S(1.315),.555],[S(1.75),.545,S(2.40),.590,S(2.96),.700],[S(2.20),.690,S(1.40),.690,S(.80),.672],[S(.56),.664,S(.36),.670,S(.16),.700]);
   fill(K,F(3.50,.885),[S(3.90),.905,S(4.20),.940,S(4.62),.955],[S(4.50),.925,S(4.52),.890,S(4.66),.868],[S(4.30),.880,S(3.90),.868,S(3.50),.885]);});
  top(()=>{for(const m of [-1,1]){const T=(d,x)=>[S(d),m*x];
   // the bonnet: two lobes a side, drawn to points at the front corners and split by a spear from the cowl
   fill(K,T(1.27,.045),T(.24,.045),[S(.20),m*.045,S(.19),m*.060,S(.21),m*.090],[S(.34),m*.24,S(.60),m*.320,S(1.27),m*.330]);
   fill(K,T(1.27,.360),[S(.80),m*.360,S(.44),m*.330,S(.22),m*.250],T(.20,.500),[S(.24),m*.590,S(.40),m*.630,S(1.27),m*.655]);
   // the boot: two panels a side
   fill(K,T(4.42,.050),T(5.44,.050),[S(5.50),m*.050,S(5.50),m*.110,S(5.46),m*.170],[S(5.44),m*.290,S(5.36),m*.300,S(5.24),m*.310],[S(4.90),m*.320,S(4.64),m*.290,S(4.42),m*.220]);
   fill(K,T(4.42,.300),[S(4.70),m*.345,S(4.95),m*.360,S(5.24),m*.350],[S(5.38),m*.350,S(5.46),m*.380,S(5.44),m*.460],[S(5.44),m*.560,S(5.38),m*.580,S(5.24),m*.585],T(4.50,.600),[S(4.42),m*.600,S(4.42),m*.560,S(4.42),m*.520]);
   // a thin blade on each front wing
   fill(K,T(.30,.900),[S(.70),m*.900,S(1.20),m*.915,S(1.70),m*.930],[S(1.20),m*.880,S(.70),m*.850,S(.30),m*.900]);}});}],
 // 1: red over the back half of the flank, drawn forward in tongues with a silver edge; a red panel above the belt with made-up lettering; a red strip along the roof.
 decovan:[({both,top,fill,line,word})=>{const S=d=>d-2.250,R='#c01424',G='#c4c8ce',W='#eef0f2',F=(a,b)=>[S(a),b];
  both(()=>{
   // (a tongue: from (a, y) forward to a round drop at (b, z), thin just behind it)
   const drop=(a,y,b,z,w,q)=>{const n=26,mid=t=>[mixd(a,b,t),mixd(y,z,smoothd(t))+.020*Math.sin(t*Math.PI*2)],wide=t=>t<.55?mixd(w,q*.50,smoothd(t/.55)):q*(.50+.50*smoothd((t-.55)/.30))*Math.sqrt(Math.max(0,1-Math.max(0,(t-.84)/.16)**2)),e=k=>Array.from({length:n+1},(_,i)=>{const t=i/n,[d,v]=mid(t);return F(d,v+k*wide(t)/2);});return [...e(1),...e(-1).reverse()];};
   const body=run([F(5.10,1.200),F(2.60,1.196),[S(2.44),1.190,S(2.66),1.120,S(2.62),1.060],[S(2.60),1.000,S(2.90),.960,S(2.94),.880],[S(2.98),.800,S(3.00),.700,S(3.00),.470],[S(3.30),.420,S(3.60),.360,S(3.90),.420],[S(4.04),.450,S(4.10),.440,S(4.30),.390],F(5.10,.335)]);
   const all=[body,drop(2.86,1.150,1.44,1.150,.150,.084),drop(2.80,1.120,2.02,1.075,.140,.074),drop(2.96,1.050,1.74,.985,.160,.090),drop(3.00,.930,2.10,.850,.150,.092),drop(3.02,.830,2.40,.750,.130,.080)];
   for(const q of all)line(G,.030,...q,q[0]);for(const q of all)fill(R,...q);
   {const q=drop(5.10,.330,4.02,.395,.060,.060);line(G,.024,...q);fill(R,...q);}
   line(G,.012,F(5.05,1.262),F(1.45,1.262),F(1.10,1.235));
   const P=[F(2.300,1.690),F(4.060,1.690),F(4.140,1.640),F(4.270,1.440),F(2.480,1.440),F(2.380,1.500)];fill(R,...P);line(G,.009,...P,P[0]);
   word('NIGHT FREIGHT',S(3.300),1.590,.120,W,{slant:.2});fill(W,F(2.720,1.505),F(3.880,1.505),F(3.850,1.462),F(2.750,1.462));word('coast to coast 09',S(3.300),1.484,.038,'#14161a');});
  top(()=>{fill(R,[S(1.50),-.34],[S(4.06),-.34],[S(4.06),.34],[S(1.50),.34]);});}],
 // 1: cream below a line that dips at the door, a dark and a pale thread along it; two white bands down the lid and the boot, each in a thin frame; a made-up sun on the roof.
 camaro70:[({both,top,fill,line,word})=>{const S=d=>d-2.2015,W='#e9e4d2',K='#1a2030',L=run([[S(-.05),.752],[S(.60),.790],[S(1.60),.800],[S(2.40),.800,S(2.90),.796,S(3.10),.812],[S(3.50),.836,S(4.10),.838,S(4.70),.796]]);
  both(()=>{fill(W,...L,[S(4.70),.10],[S(-.05),.10]);line(K,.010,...L.map(([a,b])=>[a,b+.004]));line(W,.007,...L.map(([a,b])=>[a,b+.022]));
   word('coast',S(1.390),.560,.056,'#c02818',{slant:.3});});
  top(()=>{for(const s of [1,-1])for(const [a,b,p,q] of [[.16,1.46,.105,.330],[3.99,4.50,.105,.330]]){fill('#f4f4f1',[S(a),s*p],[S(a),s*q],[S(b),s*(q+.02)],[S(b),s*p]);line('#f4f4f1',.010,[S(a-.022),s*(p-.024)],[S(a-.022),s*(q+.024)],[S(b+.0),s*(q+.044)]);line('#f4f4f1',.010,[S(a-.022),s*(p-.024)],[S(b),s*(p-.024)]);}
   const c=2.520,ray=(r0,r1,n)=>{for(let j=0;j<n;j++){const a=j/n*2*Math.PI,h=Math.PI/n*.8;fill('#f08020',[S(c+r0*Math.cos(a-h)),r0*Math.sin(a-h)],[S(c+r1*Math.cos(a)),r1*Math.sin(a)],[S(c+r0*Math.cos(a+h)),r0*Math.sin(a+h)]);}},disk=(r,q)=>fill(q,...Array.from({length:40},(_,i)=>[S(c+r*Math.cos(i*Math.PI/20)),r*Math.sin(i*Math.PI/20)]));
   ray(.200,.300,18);disk(.225,'#16181c');disk(.200,'#f4f4f1');disk(.186,'#d8481c');disk(.120,'#f8c030');});}],
 // 1: bone from the cowl to the door's front edge, with flames that lick back over the door from it; a small made-up word.
 bonerod:[({both,fill,line,word})=>{const S=d=>d-1.790,W='#eeeae0',K='#17130c',F=(a,b)=>[S(a),b];
  // (a tongue from the root (d, y): l long, w thick, wandering by h, thin at its end)
  const tongue=(d,y,l,w,h)=>{const n=16,r=k=>Array.from({length:n+1},(_,i)=>{const t=i/n;return F(d+l*t,y+h*Math.sin(t*4.6)*(.3+.7*t)+k*w*.5*(1-t)**.8*(1+.35*Math.sin(t*6)));});return [...r(1),...r(-1).reverse()];};
  both(()=>{fill(W,F(1.50,.985),F(1.760,.985),F(1.800,.93),F(1.790,.62),F(1.800,.29),F(1.50,.29));
   for(const q of [[1.770,.905,.40,.130,.030],[1.770,.775,.26,.120,.026],[1.770,.640,.46,.140,.034],[1.770,.500,.28,.120,.026],[1.770,.370,.44,.130,.028]]){const p=tongue(...q);fill(W,...p);line(K,.005,...p.slice(3,-3));}
   word('rattle',S(2.400),.640,.060,W,{slant:.3});});}],
 // 1: a black bonnet with two grey stripes along it, that stop short of the nose.
 camino80:[({top,fill})=>{const S=d=>d-2.510;top(()=>{for(const s of [1,-1]){fill('#08090b',[S(.10),0],[S(.10),s*.640],[S(.80),s*.690],[S(1.43),s*.700],[S(1.43),0]);fill('#5a5e66',[S(.10),s*.070],[S(.10),s*.190],[S(1.43),s*.210],[S(1.43),s*.070]);}});}],
 // 1: white below a line along the flank and round both wheels, a black bonnet, small made-up words. 2: the same with black for white.
 duster:[a=>dusty(a,'#eef0f2','#8c9098'),a=>dusty(a,'#0c0d10','#c8ccd2')],
 // 1: brown and gold stripes over the engine cover, spikes in gold on the nose, a dark panel along the door with a gold line, three cups and a wisp of steam. 2: the cups alone.
 tribaby:[({both,top,fill,line})=>{const S=d=>d-2.020,Y='#e8b050',B='#5a2a08';
  both(()=>{fill(B,[S(1.10),.810],[S(1.22),.700],[S(1.60),.690],[S(2.30),.756],[S(2.37),.500],[S(1.26),.500]);line(Y,.009,[S(1.10),.810],[S(1.22),.700],[S(1.60),.690],[S(2.30),.756],[S(2.37),.500],[S(1.26),.500],[S(1.10),.810]);
   fill(B,[S(2.42),.560],[S(2.32),.985],[S(2.98),.965],[S(2.80),.840],[S(2.70),.680]);line(Y,.009,[S(2.42),.560],[S(2.32),.985],[S(2.98),.965],[S(2.80),.840],[S(2.70),.680],[S(2.42),.560]);cups({fill,line},S,Y);});
  top(()=>{for(const s of [1,-1]){for(const [a,b] of [[0,.100],[.190,.300]])fill(B,[S(2.36),s*a],[S(2.36),s*b],[S(3.50),s*b*.92],[S(3.50),s*a*.92]);for(const x of [.120,.170,.320])line(Y,.010,[S(2.36),s*x],[S(3.50),s*x*.92]);
   for(const [x,a,b] of [[.060,.42,1.02],[.180,.44,.94],[.300,.48,.84]]){fill(Y,[S(a),s*(x-.006)],[S(a),s*(x+.006)],[S(b),s*x*1.12]);line(Y,.007,[S(a+.10),s*x],[S(a+.02),s*(x+.045)],[S(a-.06),s*(x+.055)]);}}});
 },({both,fill,line})=>{const S=d=>d-2.020;both(()=>cups({fill,line},S,'#f2e2b8'));}],
 // 1: a coach line in two blues along the flank, the crew's name over it, a blue band with white squares down the middle of the roof and the hatch. 2: the same in cream.
 pitcrew:['#1c3ea8','#f0ead6'].map((K,i)=>({both,top,line,fill,word})=>{const S=d=>d-2.149,P=i?'#e0b040':'#8fb4f0',U=i?'#1a1c22':'#f4f4f0';
  both(()=>{for(const [c,w,o] of [[P,.030,0],[K,.014,0]])line(c,w,[S(.06),.620+o],[S(.34),.742],[S(.62),.790],[S(1.20),.780],[S(1.36),.600],[S(2.86),.600],[S(3.02),.780],[S(3.70),.800],[S(4.02),.760],[S(4.24),.620]);
   word('PIT CREW',S(2.020),.735,.142,K);word('box 71',S(3.840),.700,.050,K,{slant:.3});});
  top(()=>{for(const s of [1,-1]){for(const [a,b] of [[1.40,2.88],[2.94,4.10],[.02,.40]]){fill(K,[S(a),0],[S(a),s*.066],[S(b),s*.066],[S(b),0]);line(P,.010,[S(a),s*.076],[S(b),s*.076]);}
   for(let d=1.50;d<4.05;d+=.128)if(d<2.80||d>3.00)fill(U,[S(d),0],[S(d),s*.024],[S(d+.048),s*.024],[S(d+.048),0]);}});}).concat((({both,top,line,fill,disc})=>{const S=d=>d-2.149,q=l=>l.map((v,i)=>i%2?v:S(v));const K='#120c18',R='#d01c1c',B='#2050d0',a=[200,124,16],b=[92,28,152];
  // the charity car of 2009: plate that turns from gold to purple, a web over its roof with a red and a blue spider
  const shade=t=>'#'+a.map((v,i)=>Math.round(v+(b[i]-v)*t).toString(16).padStart(2,'0')).join('');
  both(()=>{for(let j=0;j<16;j++){const y=.30+j*.042;fill(shade(j/16),...[[-.1,y],[4.40,y],[4.40,y+.044],[-.1,y+.044]].map(q));}
   const c=[2.02,.700];for(let j=0;j<10;j++){const t=j*Math.PI/5+.2;line(K,.008,q(c),q([c[0]+.80*Math.cos(t),c[1]+.42*Math.sin(t)]));}for(const r of [.25,.50,.75,1])line(K,.007,...Array.from({length:21},(_,j)=>{const t=j*Math.PI/10+.2,w=r*(j%2?.90:1);return q([c[0]+.80*w*Math.cos(t),c[1]+.42*w*Math.sin(t)]);}));});
  const spider=(d,x,r,C)=>{for(const k of [-1,1])for(let j=0;j<4;j++){const u=(j-1.5)*.55;line(K,r*.16,[S(d),x],[S(d+r*u*1.5),x+k*r*1.3],[S(d+r*u*2.6),x+k*r*2.2]);}disc(C,S(d+r*.5),x,r);disc(C,S(d-r*.75),x,r*.56);line('#f4e8c0',r*.14,[S(d+r*.1),x],[S(d+r*.95),x]);};
  top(()=>{fill(shade(.15),[S(-.1),-.95],[S(-.1),.95],[S(.10),.95],[S(.10),-.95]);for(let j=0;j<24;j++){const t=.10+j*.06;fill(shade(.10+j*.036),[S(t),-.95],[S(t),.95],[S(t+.062),.95],[S(t+.062),-.95]);}
   for(let j=0;j<12;j++){const t=j*Math.PI/6;line(K,.009,[S(2.35),0],[S(2.35+1.5*Math.cos(t)),.75*Math.sin(t)]);}for(const r of [.2,.4,.6,.8,1])line(K,.008,...Array.from({length:25},(_,j)=>{const t=j*Math.PI/12,w=r*(j%2?.90:1);return [S(2.35+1.5*w*Math.cos(t)),.75*w*Math.sin(t)];}));spider(1.86,-.12,.105,R);spider(2.72,.14,.105,B);});})),
 // 1: a small made-up signature on the wing ahead of the door.
 sugarcad:[({both,word})=>{const S=d=>d-2.485;both(()=>{word('two lumps',S(1.560),.900,.066,'#f1efea',{slant:.3});});}],
 // 1: a small made-up signature low on the tub.
 redbaron:[({both,word})=>{const S=d=>d-1.45;both(()=>{word('triplane',S(1.660),.520,.062,'#f1efea',{slant:.3});});}],
 // 1: flames in cream with a yellow edge, in two rows along the flank, over the bonnet, the roof and the deck, each from a squared root. 2: a small made-up signature.
 goat67:[({both,top,fill,line,word})=>{const S=d=>d-2.2505,Y='#eca41c',K='#f0dfa4';
  const cubic=(a,b,c,e,n=9)=>Array.from({length:n},(_,i)=>{const t=i/n,u=1-t;return [0,1].map(k=>u*u*u*a[k]+3*u*u*t*b[k]+3*u*t*t*c[k]+t*t*t*e[k]);});
  // One sheet of flame: its root at d0 from y1 down to y0, the tips of its tongues and, between them, the round hollows [d, y, radius]; x maps it to the flank or to a lid.
  const sheet=(d0,y1,y0,tips,hollows,x=(d,y)=>[d,y],curl=.03)=>{const H=[[d0,y1,0],...hollows,[d0,y0,0]],p=[];
   tips.forEach(([d,y],i)=>{const [a,b,r]=H[i],[e,f,q]=H[i+1],L=d-a,M=d-e,A=[a,b-r*(i?1:0)],E=[e,f+q];
    p.push(...cubic(A,[a+L*.40,A[1]-curl*(i?.8:0)],[d-L*.42,y+curl*1.3],[d,y]),...cubic([d,y],[d-M*.38,y+curl*.2],[e+M*.36,E[1]+curl*.7],E));
    if(q)for(let k=0;k<7;k++){const t=k/7*Math.PI;p.push([e-q*1.25*Math.sin(t),f+q*Math.cos(t)]);}});
   p.push([d0,y0]);const m=p.map(([a,b])=>{const z=x(a,b);return [S(z[0]),z[1]];});fill(K,...m);line(Y,.015,...m,m[0]);};
  both(()=>{
   // (a lone lick: pointed at both ends, full near the front, with a wave in it)
   const lick=(a,b,c,e,w)=>{const n=22,at=(t,k)=>[S(a+(c-a)*t),b+(e-b)*t+.022*Math.sin(t*6.6)*(1-t*.4)+k*w*Math.min(1,t*5)**.7*(1-t)**.8],m=[1,-1].flatMap(k=>{const r=Array.from({length:n+1},(_,q)=>at(q/n,k));return k>0?r:r.reverse();});fill(K,...m);line(Y,.014,...m,m[0]);};
   sheet(1.330,.706,.402,[[2.56,.716],[3.06,.630],[2.80,.520],[2.34,.410]],[[1.50,.636,.022],[1.66,.548,.024],[1.46,.456,.020]],undefined,.040);
   lick(2.02,.668,3.10,.716,.030);lick(2.16,.470,3.02,.446,.026);lick(1.86,.566,2.62,.590,.018);
   line(Y,.018,[S(1.02),.752],[S(1.200),.724],[S(1.250),.690],[S(1.250),.420],[S(1.215),.352],[S(1.42),.350]);
   lick(.400,.750,1.16,.838,.046);lick(.98,.796,2.02,.826,.034);lick(1.72,.784,2.86,.838,.036);lick(2.52,.786,3.66,.900,.036);lick(3.34,.870,4.36,.872,.030);
   word('2',S(4.260),.640,.130,Y,{slant:.1});});
  top(()=>{
   const lid=(d0,w,s,box,tips,hol)=>{const x=(d,y)=>[d0+s*(d-d0),y];line(Y,.030,...box.map(([d,y])=>[S(d),y]));line(Y,.030,...box.map(([d,y])=>[S(d),-y]));
    sheet(d0,w,-w,[...tips,...tips.slice(0,-1).reverse().map(([d,y])=>[d,-y])],[...hol,...hol.slice().reverse().map(([d,y,r])=>[d,-y,r])],x,.022);};
   lid(.170,.480,1,[[.105,0],[.105,.520],[.160,.575],[1.10,.640]],[[.98,.500],[1.26,.330],[1.12,.170],[1.34,0]],[[.32,.390,.026],[.44,.245,.026],[.36,.085,.026]]);
   lid(2.020,.420,1,[[1.965,0],[1.965,.450],[2.020,.500],[3.04,.470]],[[2.84,.440],[3.06,.290],[2.90,.150],[3.12,0]],[[2.16,.340,.024],[2.26,.215,.024],[2.19,.075,.024]]);
   lid(4.010,.480,1,[[4.930,0],[4.930,.560],[4.870,.610],[4.16,.640]],[[4.50,.500],[4.72,.330],[4.56,.170],[4.76,0]],[[4.16,.390,.028],[4.22,.245,.028],[4.18,.085,.028]]);});
 },({both,word})=>{const S=d=>d-2.2505;both(()=>{word('goat 67',S(4.340),.640,.060,'#f4f4f0',{slant:.3});});}],
 // An invented firm on the doors, in black with a pale edge, under a small purple flash.
 funnymoney:[({both,word,line,fill})=>{const S=d=>d-2.539,K='#17121c',W='#e6d8f0',V='#8c5cc0';both(()=>{for(const [t,y,h] of [['SAFE',1.200,.165],['BET',1.010,.165]]){word(t,S(2.300),y-.004,h*1.10,W);word(t,S(2.300),y,h,K);}
  fill(V,[S(1.96),1.385],[S(2.20),1.420],[S(2.62),1.365],[S(2.30),1.385],[S(2.10),1.350]);line(W,.008,[S(1.96),1.385],[S(2.20),1.420],[S(2.62),1.365]);});}],
 // Fine outlines of flame along the flank above and below the moulding, over the bonnet and the roof, a chequered patch ahead of the hatch.
 scoolbus:['#c4a0e4','#1c1a18','#a8c8f4','#e4c860'].map(L=>({both,top,line,fill})=>{const S=d=>d-2.859;
  // one lick from (d, y): out along its back, round its hollow and home again, k times as long as it is made
  const lick=(d,y,k,h,x=(a,b)=>[a,b])=>line(L,.013,...[[0,0],[.10,.055],[.24,.070],[.40,.045],[.56,.030],[.74,.050],[.92,.095],[.76,.020],[.58,-.012],[.42,-.004],[.30,.018],[.20,.016],[.14,-.010],[.18,-.040],[.30,-.052],[.46,-.040]].map(([a,b])=>x(S(d+a*k),y+b*h)));
  both(()=>{for(const [d,y,k,h] of [[1.72,1.120,.90,1.0],[2.36,1.130,.95,1.05],[3.06,1.110,.95,1.0],[3.72,1.150,.80,.8],[4.40,1.165,.85,.7],[2.30,.780,.90,1.1],[2.96,.800,.80,1.1],[2.58,.660,.70,.9],[3.24,.650,.52,.8],[1.90,.905,.70,.9],[2.66,.905,.80,.9],[3.44,1.010,.60,.8],[2.02,1.030,.80,.7],[2.84,1.030,.70,.7],[.62,1.085,.80,.5],[4.86,1.060,.66,.8],[5.10,.930,.50,.8],[5.06,.800,.55,1.0],[5.04,.660,.52,.8],[.12,1.060,.50,.6],[1.42,.900,.20,.8]])lick(d,y,k,h);});
  top(()=>{for(const s of [1,-1])for(const [d,x,k,h] of [[.16,.16,.90,1.1],[.20,.42,1.05,1.1],[.24,.66,.90,.9],[1.86,.12,1.05,1.2],[1.90,.36,1.20,1.2],[1.88,.60,1.05,1.1],[4.66,.20,.75,1.0],[4.64,.50,.75,1.1]])lick(d,x,k,h,(a,b)=>[a,s*b]);
   for(let i=0;i<3;i++)for(let j=0;j<8;j++)if((i+j)%2===0){const d=3.10+i*.120,x=-.48+j*.120;fill('#f2f0ea',[S(d),x],[S(d+.120),x],[S(d+.120),x+.120],[S(d),x+.120]);}});
 }),
 // 1: a small made-up signature on the flank ahead of the rear wheel.
 dbldemon:[({both,word})=>{const S=d=>d-2.085;both(()=>{word('two imps',S(2.840),.830,.060,'#f1efea',{slant:.3});});}],
 // 1: a small made-up signature on the wing behind the front wheel.
 nomad:[({both,word})=>{const S=d=>d-2.2605;both(()=>{word('roam',S(1.480),.800,.080,'#f1efea',{slant:.35});});}],
 // 1: a white spear down the whole flank, thin at the headlamp and full at the tail, a dark line round it; a made-up word on the wing.
 falcon64:[({both,fill,line,word})=>{const S=d=>d-2.1405;both(()=>{const top=[[.150,.655],[.300,.690],[1.000,.704],[2.400,.722],[4.440,.738]],low=[[4.440,.570],[2.400,.566],[1.000,.566],[.480,.574],[.260,.604]].map(p=>p);
   const all=[...top,...low].map(([d,y])=>[S(d),y]);line('#16171a',.010,...all,all[0]);fill('#f1efea',...all);word('Sprint 9',S(1.330),.335,.066,'#f1efea',{slant:.3});});}],
 // 1: a made-up word at the foot of each door, underlined.
 gremlin:[({both,word,line})=>{const S=d=>d-1.909;both(()=>{word('Grind',S(2.255),.545,.090,'#f0ece0',{slant:.35});line('#f0ece0',.005,[S(2.420),.512],[S(2.080),.512]);});}],
 // two on the roof with a white line down the middle.
 vwfast:[['#c8141a','#f0b414','#e85a14'],['#1c68b8','#8fd0f0','#2c90d8']].map(([band,hot,edge])=>({both,top,fill,line,sides})=>{const S=d=>d-1.98,K='#101114',W='#efece6',G='#26282c';
   const soft=(l,n=5)=>l.flatMap((_,i)=>{const L=l.length,[a,b,q,e]=[l[(i+L-1)%L],l[i],l[(i+1)%L],l[(i+2)%L]];return Array.from({length:n},(_,k)=>{const u=k/n;return [0,1].map(j=>.5*(2*b[j]+(q[j]-a[j])*u+(2*a[j]-5*b[j]+4*q[j]-e[j])*u*u+(3*b[j]-a[j]-3*q[j]+e[j])*u**3));});});
   const belt=[[-.1,.590],[.18,.628],[.50,.672],[.95,.712],[1.50,.752],[2.20,.782],[3.00,.800],[4.4,.800]],down=k=>belt.map(([d,y])=>[S(d),y-k]).reverse();
   const lick=(c,p)=>fill(c,...soft(p).map(([d,y])=>[S(d),y]));
   both(()=>{fill(K,[S(-.1),-.1],[S(4.4),-.1],...down(.036));fill(band,...belt.map(([d,y])=>[S(d),y+.036]),...down(.036));line('#f4f2ee',.006,...belt.map(([d,y])=>[S(d),y+.040]));
    for(const [d,y,l,h] of [[1.24,.560,1.00,.060],[1.30,.470,1.25,-.050],[1.26,.385,.95,.055],[1.34,.300,1.20,-.040],[.42,.500,.30,.030],[3.56,.600,.36,.045],[3.58,.480,.34,-.035]]){
     const w=t=>h*Math.sin(t*5.4)*(1-.3*t),a=[],b=[];for(let k=0;k<=14;k++){const t=k/14,q=.026*(1-t)**.7;a.push([S(d+l*t),y+w(t)+q]);b.push([S(d+l*t),y+w(t)-q]);}
     line('#6a6c72',.0065,...a);line('#6a6c72',.0065,...b);}});
   top(()=>{sides(s=>{const put=(c,p,n)=>fill(c,...soft(p,n).map(([d,x])=>[S(d),s*x]));
    const pod=k=>[[.235+k,.200],[.270+k,.110+k*.6],[.360+k,.052+k],[.700,.050+k],[1.215,.050+k],[1.215,.225],[1.215,.415-k],[.700,.392-k],[.380+k,.335-k],[.270+k,.280-k*.6]];
    put(K,pod(0));put('#f4f2ee',pod(.016));put(K,pod(.024));put(hot,pod(.036));
    // (the dark comes in from the screen in long drops)
    for(const [a,x,w] of [[.560,.110,.030],[.700,.170,.026],[.480,.225,.032],[.660,.285,.028],[.780,.340,.024]]){put(edge,[[a-.030,x],[a+.060,x+w+.010],[a+.200,x+w*.55+.010],[1.10,x+w*.75+.008],[1.10,x-w*.75-.008],[a+.200,x-w*.55-.010],[a+.060,x-w-.010]]);put(G,[[a,x],[a+.065,x+w],[a+.200,x+w*.45],[1.12,x+w*.75],[1.12,x-w*.75],[a+.200,x-w*.45],[a+.065,x-w]]);}
    fill(K,[S(1.10),s*.074],[S(1.10),s*.392],[S(1.19),s*.392],[S(1.19),s*.074]);for(let k=0;k<5;k++)fill([hot,W,band][k%3],[S(1.115),s*(.090+k*.060)],[S(1.115),s*(.128+k*.060)],[S(1.172),s*(.128+k*.060)],[S(1.172),s*(.090+k*.060)]);
    fill(K,...[[1.54,.045],[1.54,.470],[3.30,.430],[3.46,.400],[3.46,.045]].map(([d,x])=>[S(d),s*x]));fill('#f4f2ee',...[[1.54,.452],[1.54,.460],[3.30,.420],[3.30,.412]].map(([d,x])=>[S(d),s*x]));fill(G,...[[1.56,.062],[1.56,.438],[3.30,.398],[3.44,.372],[3.44,.062]].map(([d,x])=>[S(d),s*x]));
    for(const [c,q,z] of [[edge,.012,.05],[hot,0,0]])for(const [x,l,w,b] of [[.110,.72,.014,.018],[.180,1.36,.024,.026],[.262,.98,.018,.026],[.335,1.45,.024,.024],[.405,.60,.013,.014]]){const a=[],e=[];for(let k=0;k<=16;k++){const t=k/16,v=x+b*Math.sin(t*6.6),r=(w+q)*(1-t)**.8*(1+.55*Math.sin(t*9+.6));a.push([S(1.57+(l+z)*t),s*(v+r)]);e.unshift([S(1.57+(l+z)*t),s*(v-r)]);}fill(c,...a,...e);}
   });});}),
 // Frost that has settled on the nose and thins out over the bonnet, the doors and the roof, with a few whole flakes in it.
 gangster:['#f2f1ee','#e4eef6'].map(W=>({both,top,fill,line,disc,sides})=>{const S=d=>d-2.273;let seed=7;
  const rnd=()=>(seed=seed*16807%2147483647)/2147483647,dust=(n,far,put)=>{for(let k=0;k<n;k++){const t=rnd()**1.7;put(t*far,rnd(),(.005+.013*rnd()*(1-t*.6)));}};
  const flake=(x,y,r)=>{for(let k=0;k<3;k++){const a=Math.PI*k/3+.26,c=Math.cos(a)*r,s=Math.sin(a)*r;line(W,r*.16,[x-c,y-s],[x+c,y+s]);}};
  // a field of white whose edge runs out into tongues of different lengths
  const tongues=(lo,hi,n,base,reach)=>{const p=[];for(let k=0;k<n;k++){const a=lo+(hi-lo)*k/n,b=lo+(hi-lo)*(k+1)/n,l=reach*(.35+.65*rnd());p.push([S(base),a],[S(base+l*.45),a+(b-a)*.30],[S(base+l),a+(b-a)*(.4+.2*rnd())],[S(base+l*.40),a+(b-a)*.72]);}p.push([S(base),hi]);return p;};
  both(()=>{fill(W,[S(-.1),1.1],[S(-.1),.1],...tongues(.10,1.06,6,1.26,.20),[S(1.26),1.1]);dust(300,.45,(l,v,r)=>disc(W,S(1.28+l),.18+.84*v,r*1.5));
   fill(W,[S(1.2),.14],[S(3.4),.14],[S(3.0),.200],[S(2.5),.215],[S(2.0),.235],[S(1.2),.30]);
   dust(520,1.85,(l,v,r)=>disc(W,S(1.34+l),.20+.74*v,r));
   for(const [x,y,n] of [[2.05,.700,34],[2.34,.660,46],[2.62,.740,30],[2.92,.690,36],[1.86,.420,26],[2.20,.330,30]])for(let k=0;k<n;k++){const a=rnd()*6.283,q=.115*rnd();disc(W,S(x+q*1.5*Math.cos(a)),y+q*.62*Math.sin(a),.006+.012*rnd());}
   flake(S(2.22),.345,.050);flake(S(2.78),.560,.034);flake(S(1.90),.560,.030);});
  top(()=>{sides(s=>{fill(W,[S(-.2),0],...tongues(0,1.02,9,.80,.62).map(([x,y])=>[x+.44*y*y,s*y]),[S(-.2),s*1.02]);
   dust(520,1.35,(l,v,r)=>disc(W,S(.92+l),s*(.98*v),r));dust(130,1.3,(l,v,r)=>disc(W,S(1.95+l),s*(.35+.33*v),r));
   flake(S(1.36),s*.42,.040);flake(S(2.5),s*.44,.030);});});}),
 // Ribbons in a second colour that curl over the wheels, a number in a white disc, two broad stripes along the top.
 monte70:[['#1a78d0','#58b8f0'],['#38b070','#90e0b0']].map(([c,rim])=>({both,top,fill,word,disc,sides})=>{const S=d=>d-2.378,W='#f2f1ee';
   const soft=(l,n=5)=>l.flatMap((_,i)=>{const L=l.length,[a,b,q,e]=[l[(i+L-1)%L],l[i],l[(i+1)%L],l[(i+2)%L]];return Array.from({length:n},(_,k)=>{const u=k/n;return [0,1].map(j=>.5*(2*b[j]+(q[j]-a[j])*u+(2*a[j]-5*b[j]+4*q[j]-e[j])*u*u+(3*b[j]-a[j]-3*q[j]+e[j])*u**3));});});
   const RIBBONS=[[[0.013,0.830],[0.472,0.867],[0.924,0.867],[1.300,0.830],[1.469,0.792],[1.432,0.733],[1.564,0.658],[1.940,0.606],[2.391,0.569],[2.692,0.521],[2.783,0.446],[2.711,0.391],[2.391,0.353],[2.053,0.346],[1.676,0.346],[1.469,0.428],[1.564,0.532],[1.789,0.547],[1.865,0.577],[1.488,0.599],[1.357,0.554],[1.375,0.391],[1.564,0.279],[1.977,0.272],[2.768,0.309],[2.542,0.257],[1.375,0.249],[1.262,0.465],[1.074,0.606],[0.811,0.644],[0.510,0.569],[0.378,0.391],[0.171,0.353],[0.013,0.391],[0.284,0.465],[0.397,0.629],[0.322,0.744],[0.013,0.688]],
    [[4.800,0.830],[4.311,0.889],[3.821,0.897],[3.407,0.837],[3.182,0.718],[3.114,0.539],[3.182,0.391],[3.340,0.346],[3.302,0.465],[3.407,0.599],[3.671,0.651],[4.047,0.651],[4.292,0.569],[4.367,0.428],[4.687,0.420],[4.781,0.539],[4.499,0.569],[4.367,0.670],[4.499,0.733],[4.770,0.718]]];
   both(()=>{for(const l of RIBBONS){const p=soft(l).map(([d,y])=>[S(d),y]),n=p.length;fill(rim,...p);
     // (the same ribbon drawn in a little, so that its rim shows)
     let area=0;for(let i=0;i<n;i++)area+=p[i][0]*p[(i+1)%n][1]-p[(i+1)%n][0]*p[i][1];const T=area>0?-1:1;
     fill(c,...p.map(([d,y],i)=>{const a=p[(i+n-2)%n],b=p[(i+2)%n],s=Math.hypot(b[0]-a[0],b[1]-a[1])||1;return [d+(b[1]-a[1])/s*.011*T,y-(b[0]-a[0])/s*.011*T];}));}
    disc('#0c0d10',S(2.330),.640,.180);disc(W,S(2.330),.640,.168);word('2',S(2.330),.640,.270,'#0c0d10');word('RAPID',S(2.820),.690,.075,W,{slant:.3});});
   top(()=>{sides(s=>{for(const [a,b] of [[-.10,1.90],[2.24,3.52],[4.20,5.3]])fill(W,...[[a,.060],[a,.230],[b,.230],[b,.060]].map(([d,x])=>[S(d),s*x]));});});}),
 // A black band round the tail between two hairlines; a plain disc in it with a made-up word.
 superbee:[({both,top,fill,line,disc,word})=>{const S=d=>d-2.4895,K='#0b0c0e';
   const band=(a,b)=>{fill(K,[S(4.800),a],[S(4.800),b],[S(5.010),b],[S(5.010),a]);for(const d of [4.782,5.028])line(K,.006,[S(d),a],[S(d),b]);};
   top(()=>band(-1.1,1.1));both(()=>{band(.1,1.1);disc('#f2f1ee',S(4.905),.780,.076);disc(K,S(4.905),.780,.068);word('BZZ',S(4.905),.780,.050,'#f2f1ee');});}],
 // Ribbons in a second colour that curl over the wheels and round the hollow, a number in a white disc, two broad stripes along the top.
 vette62:[['#1a78d0','#58b8f0'],['#e08820','#f8c860']].map(([c,rim])=>({both,top,fill,word,disc,sides})=>{const S=d=>d-1.9555,W='#f2f1ee';
   const soft=(l,n=5)=>l.flatMap((_,i)=>{const L=l.length,[a,b,q,e]=[l[(i+L-1)%L],l[i],l[(i+1)%L],l[(i+2)%L]];return Array.from({length:n},(_,k)=>{const u=k/n;return [0,1].map(j=>.5*(2*b[j]+(q[j]-a[j])*u+(2*a[j]-5*b[j]+4*q[j]-e[j])*u*u+(3*b[j]-a[j]-3*q[j]+e[j])*u**3));});});
   const RIBBONS=[[[0.123,0.686],[0.384,0.736],[0.844,0.766],[1.304,0.792],[1.733,0.805],[1.932,0.785],[1.902,0.719],[1.978,0.653],[2.224,0.630],[2.500,0.597],[2.638,0.505],[2.668,0.406],[2.592,0.330],[2.423,0.317],[2.515,0.383],[2.536,0.472],[2.438,0.548],[2.224,0.581],[1.917,0.604],[1.610,0.630],[1.319,0.660],[1.197,0.627],[1.218,0.521],[1.335,0.389],[1.457,0.290],[1.764,0.251],[1.764,0.224],[1.273,0.218],[1.120,0.422],[0.997,0.548],[0.813,0.630],[0.568,0.637],[0.384,0.521],[0.323,0.416],[0.123,0.422]],
    [[3.910,0.719],[3.665,0.802],[3.358,0.835],[3.051,0.802],[2.837,0.670],[2.745,0.488],[2.760,0.323],[2.868,0.218],[2.837,0.422],[2.929,0.604],[3.143,0.670],[3.450,0.653],[3.634,0.554],[3.757,0.323],[3.864,0.290],[3.873,0.455],[3.787,0.620],[3.941,0.571],[4.017,0.620]]];
   both(()=>{for(const l of RIBBONS){const p=soft(l).map(([d,y])=>[S(d),y]),n=p.length;fill(rim,...p);
     // (the same ribbon drawn in a little, so that its rim shows)
     let area=0;for(let i=0;i<n;i++)area+=p[i][0]*p[(i+1)%n][1]-p[(i+1)%n][0]*p[i][1];const T=area>0?-1:1;
     fill(c,...p.map(([d,y],i)=>{const a=p[(i+n-2)%n],b=p[(i+2)%n],s=Math.hypot(b[0]-a[0],b[1]-a[1])||1;return [d+(b[1]-a[1])/s*.011*T,y-(b[0]-a[0])/s*.011*T];}));}
    disc('#0c0d10',S(1.590),.462,.128);disc(W,S(1.590),.462,.120);word('1',S(1.590),.462,.190,'#0c0d10');word('RAPID',S(2.080),.430,.080,W,{slant:.3});});
   top(()=>{sides(s=>{for(const [a,b] of [[-.10,1.60],[1.90,2.86],[3.06,4.5]])fill(W,...[[a,.045],[a,.185],[b,.185],[b,.045]].map(([d,x])=>[S(d),s*x]));});disc('#0c0d10',S(.780),0,.188);disc(W,S(.780),0,.176);});}),
 // Plain spectraflame, as the casting is. 1: silver arrows down its back, a finish of our own.
 rocketbye:[({top,fill})=>{const S=d=>d-2.3315,C='#d4d8de';top(()=>{for(const s of [-1,1])for(const o of [0,.090])fill(C,...[[2.02,s*(.10+o)],[4.10,s*(.30+o)],[4.10,s*(.345+o)],[2.02,s*(.135+o)]].map(([d,x])=>[S(d),x]));});}],
 // White from the drop of the bright line back: over the tail and the roof, and forward under the line in long licks.
 chevy56:[({both,top,fill,word})=>{const S=d=>d-2.2105,W='#f2f1ee';
   // (a tongue: a line through [distance, height, half its thickness], round at its front end)
   const lick=(P,l)=>{const at=(t,j)=>{const n=l.length-1,x=Math.min(n-1e-6,t*n),i=Math.floor(x),u=x-i,[a,b,c,d]=[l[Math.max(0,i-1)],l[i],l[i+1],l[Math.min(n,i+2)]].map(q=>q[j]);return .5*(2*b+(c-a)*u+(2*a-5*b+4*c-d)*u*u+(3*b-a-3*c+d)*u**3);},N=36,up=[],lo=[];
    for(let i=0;i<=N;i++){const t=i/N,d=at(t,0),y=at(t,1),h=Math.max(0,at(t,2));up.push(P(d,y+h));lo.unshift(P(d,y-h));}return [...up,...lo];};
   both(()=>{const P=(d,y)=>[S(d),y],L=[[[3.40,.668,.060],[2.90,.690,.042],[2.40,.700,.022],[1.96,.672,.026],[1.62,.648,.048],[1.40,.656,.046],[1.30,.676,.018],[1.27,.690,.001]],
     [[3.30,.560,.052],[2.80,.572,.038],[2.42,.548,.030],[2.12,.520,.040],[1.92,.524,.036],[1.80,.550,.014],[1.76,.566,.001]],
     [[3.20,.430,.060],[2.70,.440,.040],[2.20,.424,.020],[1.80,.404,.022],[1.52,.402,.042],[1.36,.420,.034],[1.27,.450,.012],[1.24,.466,.001]],
     [[3.12,.310,.050],[2.70,.318,.036],[2.40,.306,.026],[2.14,.312,.024],[2.00,.336,.010],[1.96,.350,.001]]];
    fill(W,[S(1.50),1.085],[S(1.62),1.7],[S(3.72),1.7],[S(3.72),1.052],[S(3.40),1.052],[S(1.80),1.062]);
    fill(W,...[[2.720,.772],[2.752,.880],[2.800,.980],[2.850,1.120],[5.10,1.120],[5.10,.590],[4.920,.604],[4.600,.646],[4.200,.688],[3.700,.728],[3.200,.756]].map(q=>P(...q)));
    for(const l of L)fill(W,...lick(P,l));fill(W,...[[3.30,.735],[3.70,.722],[4.20,.682],[4.60,.640],[5.10,.580],[5.10,.10],[3.00,.10],[3.04,.400],[3.12,.560]].map(q=>P(...q)));
    word('River City',S(4.360),.900,.085,'#4a4a52',{slant:.3});});
   top(()=>fill(W,[S(1.52),-1],[S(1.52),1],[S(5.2),1],[S(5.2),-1]));}],
 // Silver below the bright line that runs from wheel to wheel.
 cougar68:[({both,fill})=>{const S=d=>d-2.2695;both(()=>fill('#c4cacf',...[[.050,.432],[.300,.402],[4.560,.432],[4.780,.432],[4.780,.100],[.050,.100]].map(([d,y])=>[S(d),y])));}],
 // Plain spectraflame, as the casting is. 1: a cream coach line, a finish of our own, drawn out along the flank to a point.
 cord:[({both,fill})=>{const S=d=>d-2.2875,C='#efe6cc';both(()=>{fill(C,...[[1.722,.952],[2.60,.958],[3.40,.952],[3.80,.930],[4.20,.835],[3.80,.968],[3.40,.998],[2.60,1.004],[1.722,.996]].map(([d,y])=>[S(d),y]));fill(C,...[[1.722,.924],[2.60,.930],[3.40,.924],[3.40,.932],[2.60,.938],[1.722,.932]].map(([d,y])=>[S(d),y]));});}],
 // Pale silver below the sweeping line.
 buick57:[({both,fill})=>{const S=d=>d-2.3995;both(()=>fill('#c4cacf',...[[.060,.780],[.600,.752],[1.200,.722],[1.800,.690],[2.400,.638],[2.900,.588],[3.250,.556],[3.450,.546],[3.540,.566],[3.640,.640],[3.760,.706],[3.920,.738],[4.100,.746],[4.500,.738],[5.120,.722],[5.120,.100],[1.260,.100],[1.180,.500],[1.060,.660],[.900,.725],[.500,.735],[.060,.760]].map(([d,y])=>[S(d),y])));}],
 // A small made-up word ahead of the front wheel.
 larger:[({both,word})=>{both(()=>word('BIG PLUG',.480-2.506,.745,.046,'#f2f0e8',{slant:.2}));}],
 // 1: a black band between two white lines along the sill with a made-up word in it, a number in a white disc on flanks and nose.
 jcar:[({both,sides,top,fill,line,word,disc})=>{const S=d=>d-2.2065;both(()=>{fill('#0c0d0f',[S(.72),.320],[S(4.158),.320],[S(4.158),.395],[S(.72),.395]);line('#eef0ee',.012,[S(.72),.318],[S(4.158),.318]);line('#eef0ee',.012,[S(.72),.398],[S(4.158),.398]);
   fill('#eef0ee',[S(1.70),.322],[S(1.96),.322],[S(1.96),.394],[S(1.70),.394]);word('J-FOUR',S(1.83),.358,.050,'#0c0d0f');disc('#f0f1ee',S(2.92),.590,.138);word('1',S(2.92),.590,.200,'#0c0d0f');});
  top(()=>{disc('#f0f1ee',S(.225),0,.135);word('1',S(.225),0,.190,'#0c0d0f');});}],
 // 1: the light that catches the edges of the four pressings in the skirt.
 mixer:[({both,line})=>{const S=d=>d-3.4;both(()=>{for(let j=0;j<4;j++){const d=2.480+j*.245;line('#b87040',.016,[S(d-.092),1.000],[S(d-.092),.625],[S(d-.070),.604],[S(d+.070),.604],[S(d+.092),.625],[S(d+.092),1.000]);}});}],
 // 1: swept bands from the quarter forward along the flank in bronze, a fine pale edge to each; a made-up word by the sill.
 supervan:[({both,line,word,fill})=>{const S=d=>d-2.139,o='#8c4e08',y='#ffe08a';both(()=>{const p=(w,...q)=>{for(const [c,k] of [[y,w+.012],[o,w]])line(c,k,...q.map(([d,h])=>[S(d),h]));};
  p(.024,[4.000,1.640],[3.860,1.560],[3.640,1.040],[3.520,.965],[1.800,.940]);
  p(.018,[3.620,1.650],[3.520,1.600],[3.330,1.300],[3.180,1.220],[1.800,1.140]);
  p(.018,[3.340,1.650],[3.240,1.590],[3.080,1.360],[2.940,1.290],[1.800,1.210]);
  p(.016,[3.020,.480],[1.780,.480],[1.300,.640],[1.700,.760],[2.880,.790]);
  word('GOLD RUSH',S(2.360),.600,.090,'#fff4d0',{slant:.25});});}],
 // 1: a dark sign on the side of the cab, a made-up word in it, drips hanging from its foot.
 icet:[({both,fill,word,disc})=>{const S=d=>d-1.865,c='#2a1420';both(()=>{fill(c,...[[2.725,1.015],[3.190,1.015],[3.190,1.250],[2.725,1.250]].map(([d,y])=>[S(d),y]));
  word('BRRR',S(2.957),1.190,.105,'#b8c418');fill('#b8c418',...[[2.750,1.115],[3.165,1.115],[3.165,1.095],[3.140,1.040],[3.112,1.092],[3.070,1.092],[3.040,1.028],[3.005,1.092],[2.955,1.092],[2.925,1.050],[2.895,1.092],[2.850,1.092],[2.815,1.030],[2.782,1.095],[2.750,1.095]].map(([d,y])=>[S(d),y]));});}],
 // 1: two fine silver lines up the side of the cab, made-up words between them.
 turbine:[({both,line,word})=>{const S=d=>d-1.725,c='#c8d0dc';both(()=>{for(const o of [0,.030])line(c,.006,...[[2.560+o,.850],[2.560+o,1.280],[2.480+o,1.420]].map(([d,y])=>[S(d),y]));line(c,.006,[S(2.660),.850],[S(3.260),.850]);
  word('HOT AIR',S(2.930),1.040,.090,c,{slant:.2});});}],
 // 1: orange bands with a fine yellow edge: a hook along the belt, a long tongue on the door, a dash over the back wheel, round the field.
 pinto:[({both,line,word})=>{const S=d=>d-2.0175,o='#a8480a',y='#ffd060';both(()=>{const p=(...q)=>{for(const [c,w] of [[y,.034],[o,.022]])line(c,w,...q.map(([d,h])=>[S(d),h]));};
  p([3.900,1.010],[2.400,.985],[1.560,.930],[1.440,.880],[1.420,.800],[1.500,.690],[1.640,.655],[2.760,.690],[2.660,.470],[1.250,.450]);
  p([.260,.830],[.860,.900],[1.080,.880],[1.180,.800],[1.240,.660],[1.330,.610]);
  p([4.120,.790],[3.720,.790],[3.800,.690],[4.100,.690]);
  p([2.640,1.100],[2.600,1.140],[2.600,1.320],[2.640,1.350],[3.540,1.350],[3.620,1.325],[3.720,1.180],[3.700,1.140],[3.640,1.125],[2.640,1.100]);
  word('ANTIDOTE',S(1.950),.560,.070,'#f4f0e4',{slant:.25});});}],
 // 1: a red line round each end of the scallop, a made-up word on the quarter.
 rodger:[({both,line,word})=>{const S=d=>d-2.395,c='#a01810';both(()=>{line(c,.014,...[[1.780,.850],[1.600,.845],[1.560,.810],[1.570,.740],[1.640,.620],[1.780,.560]].map(([d,y])=>[S(d),y]));line(c,.014,...[[3.120,.880],[2.960,.830],[2.660,.780],[2.900,.770],[3.040,.700],[3.080,.600]].map(([d,y])=>[S(d),y]));
  word('SLIPPERY',S(4.560),.945,.070,'#f0ece0',{slant:.3});});}],
 // 1: a dark line that climbs the flank from the sill, made-up words along it.
 goat73:[({both,line,word})=>{const S=d=>d-1.595,c='#1e3406';both(()=>{line(c,.010,...[[1.270,.905],[1.420,.780],[1.600,.560],[1.760,.430],[2.060,.400]].map(([d,y])=>[S(d),y]));line(c,.006,...[[1.310,.940],[1.460,.810],[1.640,.590]].map(([d,y])=>[S(d),y]));
  word('UPHILL',S(1.900),.520,.085,c,{slant:.2});word('ALL DAY',S(2.900),.865,.060,c,{slant:.2});});}],
 // 1: a small made-up signature ahead of the engine.
 noodlist:[({both,word})=>{const S=d=>d-2.185;both(()=>{word('al dente',S(1.780),.625,.060,'#f6ead0',{slant:.3});});}],
 // 1: a silver line that follows the foot of the paint over both wheels.
 ambulance:[({both,line,word})=>{const S=d=>d-2.120,run=k=>{const p=[[.30,.830+k]];for(const a of [.960,3.280]){for(let i=0;i<=16;i++){const q=-.300+i*.0375,y=.375+Math.sqrt(.545*.545-q*q);p.push([a+q,Math.max(.830,y)+k]);}}p.push([4.150,.830+k],[4.150,.950]);return p.map(([d,y])=>[S(d),y]);};both(()=>{line('#e8e4ec',.0075,...run(0));word('HAPPY TO HELP',S(3.36),.957,.030,'#f4f0f4',{slant:.2});});}],
 // 1: a tea merchant's board on each flank of the box, its names made up.
 ttotaller:[({both,word,fill,line})=>{const S=d=>d-1.570,box=(a,b,c,d,k)=>[[S(a+k),c],[S(b-k),c],[S(b),c+k],[S(b),d-k],[S(b-k),d],[S(a+k),d],[S(a),d-k],[S(a),c+k]];both(()=>{
  fill('#d8b468',...box(1.835,2.885,1.035,1.540,.03));fill('#6a4a24',...box(1.850,2.870,1.050,1.525,.03));fill('#d8b468',...box(1.858,2.862,1.058,1.517,.03));
  fill('#1c2c48',...box(1.900,2.820,1.115,1.460,.09));fill('#d8b468',...box(1.914,2.806,1.129,1.446,.085));fill('#1c2c48',...box(1.922,2.798,1.137,1.438,.082));
  word('TEA TIME',S(2.360),1.332,.128,'#6a4a24',{squash:.92});word('TEA TIME',S(2.360),1.338,.128,'#f0d088',{squash:.92});
  word('LEAF & KETTLE',S(2.360),1.195,.058,'#f0d088',{});
  for(const d of [1.880,2.840])for(const y of [1.085,1.490])fill('#6a4a24',...box(d-.014,d+.014,y-.014,y+.014,.012));});}],
 // Two pale blue bands with a dark one between, leaning back from the bonnet to the sill behind the front wheels.
 bajabruiser:[({both,top,sides,fill,word})=>{const S=d=>d-1.98,L='#78b8d8',D='#1c3470',W='#f0ece4';
   both(()=>{const at=(a,b,c)=>fill(c,[S(1.128+a),1.152],[S(1.128+b),1.152],[S(1.300+b),.84],[S(1.390+b),.69],[S(1.390+a),.69],[S(1.300+a),.84]);
    at(0,.066,L);at(.078,.170,D);at(.182,.248,L);word('Good Club',S(3.795),.790,.028,W,{slant:1});});}],
 // Flowers of five petals strung along the sill, large by the front wheel and dwindling to the back one.
 surfpickup:[({both,fill,line,disc})=>{const S=d=>d-2.08,O='#f0581c',P='#e83c78',Y='#ffc83c';
   const flower=(d,y,r,c,a0=0)=>{for(let i=0;i<5;i++){const a=a0+i*2*Math.PI/5,at=(q,b)=>[S(d)+q*Math.sin(a+b),y+q*Math.cos(a+b)];
     fill(c,at(r*.10,0),at(r*.52,-.44),at(r*.84,-.50),at(r*1.00,-.30),at(r*.95,-.10),at(r*1.02,.10),at(r*.98,.32),at(r*.78,.50),at(r*.48,.40));
     if(r>.05)line(c===O?P:O,r*.045,at(r*.16,0),at(r*.72,.03));}
    disc(c===O?P:O,S(d),y,r*.17);if(r>.05)line(Y,r*.085,[S(d),y],[S(d)+r*.36*Math.cos(a0+.6),y+r*.46],[S(d)+r*.52*Math.cos(a0+.6),y+r*.56]);};
   both(()=>{for(const [d,y,r,c,a] of [[1.480,.650,.050,P,.3],[1.470,.500,.040,O,0],[1.640,.590,.140,O,.2],[1.810,.470,.055,P,.5],[1.860,.655,.110,P,.6],[2.000,.500,.058,O,0],[2.090,.610,.100,O,.4],[2.220,.480,.048,P,.2],[2.270,.620,.078,P,0],[2.400,.545,.070,O,.7],[2.520,.480,.036,P,.1],[2.540,.610,.050,O,.3],[2.640,.540,.040,P,.5]])flower(d,y,r,c,a);});}],
 // An orange band over a blue line from the lamps to the tail, filling the box ahead of the bed; made-up names on the door and flank.
 wrecker:[({both,line,word,fill})=>{const S=d=>d-2.23,O='#f07018',B='#4a90d0';
   both(()=>{line(O,.024,[S(.03),.985],[S(.30),1.010],[S(2.44),1.030]);
    fill(O,[S(2.440),1.020],[S(2.440),1.262],[S(2.965),1.262],[S(3.120),1.052],[S(4.64),1.040],[S(4.64),1.012],[S(3.02),1.018]);
    line(B,.010,[S(.03),.952],[S(.30),.976],[S(2.44),.994],[S(4.64),.988]);
    word('Hank & Son',S(1.830),.835,.128,O,{slant:1});word('BACKROAD TOWING',S(1.830),.735,.044,B);
    word('GOOD HANDS',S(2.735),1.140,.050,'#1a1412',{slant:1});word('DAY AND NIGHT SERVICE',S(3.900),.915,.046,O);word('Good Club',S(4.470),.700,.046,'#e8e8e4',{slant:1});});}],
 // One white line that runs level to the door and steps up over the hip.
 showoff:[({both,line,word})=>{const S=d=>d-2.25,W='#f6f2e6';
   both(()=>{const p=[[.03,.700],[.40,.728],[.90,.738],[2.00,.742],[2.60,.742],[2.72,.748],[2.84,.772],[2.98,.812],[3.10,.830],[3.30,.836],[3.80,.834],[4.30,.812],[4.59,.782]];line(W,.017,...p.map(([d,y])=>[S(d),y]));
    word('Good Club',S(1.560),.400,.050,W,{slant:1});});}],
 // door, licks round a number on the quarter.
 chargerfc:[({both,top,sides,fill,line,word})=>{const S=d=>d-2.195,M='#4c0c12',R='#c41c1c',W='#f6eedc',Y='#ffd03c',O='#7a3c10';
   // a closed outline drawn smooth through its points
   const flow=(l,n=7)=>l.flatMap((_,i)=>Array.from({length:n},(_,k)=>{const t=k/n,m=l.length,[a,b,c,d]=[-1,0,1,2].map(j=>l[(i+j+m)%m]);return [0,1].map(j=>.5*(2*b[j]+(c[j]-a[j])*t+(2*a[j]-5*b[j]+4*c[j]-d[j])*t*t+(3*b[j]-a[j]-3*c[j]+d[j])*t**3));}));
   const flame=(c,l,s=1,e=W,w=.016)=>{const p=flow(l).map(([d,y])=>[S(d),y*s]);fill(c,...p);line(e,w,...p,p[0]);};
   both(()=>{
    flame(M,[[.99,.12],[.985,.34],[1.02,.54],[1.13,.665],[1.36,.735],[1.80,.752],[2.30,.752],[2.80,.775],[3.22,.850],[3.66,.905],[3.24,.815],[3.02,.752],[2.92,.712],[2.92,.672],[3.02,.652],[3.18,.668],[3.36,.735],[3.24,.600],[3.08,.500],[2.88,.440],[2.79,.400],[2.79,.355],[2.88,.330],[3.04,.340],[3.29,.410],[3.12,.265],[2.96,.190],[2.80,.12]]);
    // the shield and the name
    flame(R,[[1.14,.560],[1.30,.640],[1.70,.668],[2.20,.650],[2.58,.610],[2.74,.540],[2.60,.430],[2.20,.345],[1.75,.300],[1.36,.300],[1.16,.400]],1,W,.018);
    word('GOLD RUSH',S(1.925)+.014,.462,.215,'#1a0c0c',{slant:1,squash:.86});word('GOLD RUSH',S(1.915),.476,.215,Y,{slant:1,squash:.86});
    // licks behind the back wheel, the number among them
    flame(M,[[4.235,.480],[4.225,.640],[4.150,.780],[4.02,.875],[4.24,.862],[4.50,.850],[4.72,.875],[4.56,.800],[4.44,.768],[4.42,.735],[4.52,.722],[4.70,.760],[4.56,.655],[4.44,.610],[4.42,.572],[4.54,.560],[4.72,.600],[4.56,.490],[4.38,.440]]);
    word('2',S(4.345)+.012,.628,.170,W,{slant:1});word('2',S(4.335),.638,.170,R,{slant:1});
    // a short lick on the front wing
    flame(M,[[.03,.640],[.10,.745],[.30,.790],[.60,.815],[.94,.812],[.62,.768],[.42,.735],[.30,.700],[.16,.655]],1,W,.012);
   });
   top(()=>{
    // half a field about the middle line: only its outer edge is drawn
    const half=(c,l,s,w)=>{const p=[];for(let i=0;i<l.length-1;i++)for(let k=0;k<8;k++){const t=k/8,[a,b,c,d]=[-1,0,1,2].map(j=>l[Math.min(l.length-1,Math.max(0,i+j))]);p.push([0,1].map(j=>.5*(2*b[j]+(c[j]-a[j])*t+(2*a[j]-5*b[j]+4*c[j]-d[j])*t*t+(3*b[j]-a[j]-3*c[j]+d[j])*t**3)));}
     const q=[...p,l.at(-1)].map(([d,x])=>[S(d),Math.max(0,x)*s]);fill(c,...q,[q.at(-1)[0],0],[q[0][0],0]);line(W,w,...q);};
    sides(s=>{half(O,[[.03,.30],[.10,.44],[.24,.530],[.50,.590],[.90,.640],[1.46,.690],[1.10,.590],[.86,.535],[.76,.490],[.80,.450],[.94,.438],[1.20,.468],[1.70,.560],[1.36,.420],[1.14,.345],[1.06,.300],[1.10,.262],[1.22,.250],[1.38,.262],[1.56,.290],[1.36,.190],[1.24,.135],[1.22,.095],[1.30,.070],[1.44,.055],[1.72,0]],s,.018);
     // the roof and the deck behind the glass
     half(M,[[2.21,.44],[2.40,.500],[2.70,.530],[3.14,.560],[2.88,.450],[2.72,.395],[2.68,.350],[2.76,.318],[2.92,.330],[3.18,.380],[2.98,.240],[2.86,.175],[2.84,.130],[2.92,.095],[3.02,.075],[3.20,0]],s,.014);
     half(M,[[4.34,.600],[4.46,.680],[4.77,.740],[4.60,.590],[4.54,.520],[4.60,.460],[4.77,.450],[4.64,.330],[4.58,.250],[4.64,.180],[4.78,.140]],s,.012);});});}],
 // bulbs on the bonnet. 2: the black roof and the line alone.
 olds67:[({both,top,sides,fill,line,disc})=>{const S=d=>d-2.3405,K='#0c0d0f',G='#e0b850',W='#fbf4dc';
   const star=(d,y,r)=>{for(let i=0;i<5;i++){const a=i*2*Math.PI/5,p=(q,b)=>[S(d)+q*Math.sin(b),y+q*Math.cos(b)];fill(G,p(r*1.16,a),p(r*.50,a+Math.PI/5),p(0,0),p(r*.50,a-Math.PI/5));fill(W,p(r*.94,a),p(r*.38,a+Math.PI/5),p(0,0));fill('#a8802c',p(r*.94,a),p(0,0),p(r*.38,a-Math.PI/5));}};
   both(()=>{fill(K,[S(1.70),.985],[S(2.05),1.7],[S(3.40),1.7],[S(4.13),1.7],[S(4.13),.978],[S(3.60),.976],[S(3.22),.968],[S(2.90),.950]);
    line(G,.0065,...Array.from({length:21},(_,i)=>{const d=.06+i*.244;return [S(d),(d<2.8?.850+.006*Math.sin(d):.856+.040*Math.min(1,(d-2.8)/.5))-(d<.3?(.3-d)*.16:0)];}));
    for(let d=.10;d<4.95;d+=.090){if(Math.abs(d-.88)<.44||Math.abs(d-3.801)<.46)continue;disc(G,S(d),.500,.0165);disc(W,S(d),.503,.0095);}
    for(const [d,y,q] of [[2.46,.505,.066],[2.97,.665,.088],[3.22,.800,.040],[3.24,.640,.046],[3.44,.800,.028],[4.30,.750,.078],[4.62,.690,.052],[4.82,.770,.036]])star(d,y,q);});
   top(()=>sides(s=>{fill(K,[S(2.02),0],[S(2.02),s*.80],[S(4.13),s*.90],[S(4.13),0]);fill(K,[S(.13),s*.420],[S(.13),s*.560],[S(1.48),s*.590],[S(1.48),s*.450]);for(let d=.17;d<1.46;d+=.090){const x=.600+.030*(d-.13)/1.35;disc(G,S(d),s*x,.0165);disc(W,S(d),s*x,.0095);}}));},
  ({both,top,sides,fill,line})=>{const S=d=>d-2.3405,K='#0c0d0f',G='#e0b850';
   both(()=>{fill(K,[S(1.70),.985],[S(2.05),1.7],[S(3.40),1.7],[S(4.13),1.7],[S(4.13),.978],[S(3.60),.976],[S(3.22),.968],[S(2.90),.950]);line(G,.0065,...Array.from({length:21},(_,i)=>{const d=.06+i*.244;return [S(d),(d<2.8?.850+.006*Math.sin(d):.856+.040*Math.min(1,(d-2.8)/.5))-(d<.3?(.3-d)*.16:0)];}));});
   top(()=>sides(s=>fill(K,[S(2.02),0],[S(2.02),s*.80],[S(4.13),s*.90],[S(4.13),0])));}],
 // 1: a black nose and bonnet into which the body's colour licks forward in round-ended tongues with a pale outline.
 coupe36:[({both,top,fill,line,word})=>{const S=d=>d-1.8225,K='#0a0b0e',L='#a8d0f4';
   const edge=(tips,tongues)=>{const p=[];tongues.forEach(([d,y,r],i)=>{const a=tips[i],b=tips[i+1],n=14;
     for(let j=0;j<=n;j++){const t=j/n;p.push([a[0]+(d+r-a[0])*t,a[1]+(y+r*.55-a[1])*t**.7+r*.45*t**6-.034*Math.sin(t*Math.PI*2)*(1-t*.5)]);}
     for(let j=1;j<10;j++){const q=Math.PI*(.5+j/10);p.push([d+r+r*1.3*Math.cos(q),y+r*Math.sin(q)]);}
     for(let j=0;j<=n;j++){const t=1-j/n;p.push([b[0]+(d+r-b[0])*t,b[1]+(y-r*.55-b[1])*t**.7-r*.45*t**6-.034*Math.sin(t*Math.PI*2)*(1-t*.5)]);}});return p;};
   both(()=>{const e=edge([[1.24,1.215],[2.26,1.090],[2.92,1.020],[2.40,.915],[2.74,.830],[2.26,.720],[2.50,.630],[2.02,.530]],[[.72,1.130,.026],[1.10,1.045,.024],[.94,.955,.028],[1.42,.865,.024],[1.20,.770,.028],[1.64,.680,.024],[1.46,.585,.026]]).map(([d,y])=>[S(d),y]);
    fill(K,[S(-.1),1.6],[S(1.20),1.6],...e,[S(1.9),.3],[S(-.1),.3]);line(L,.0075,...e);});
   top(()=>{const e=edge([[1.24,.50],[1.18,.270],[1.23,.090],[1.23,-.090],[1.18,-.270],[1.24,-.50]],[[.64,.345,.034],[.50,.180,.034],[.70,0,.030],[.50,-.180,.034],[.64,-.345,.034]]).map(([d,x])=>[S(d),x]);
    fill(K,[S(-.1),1],[S(1.24),1],...e,[S(1.24),-1],[S(-.1),-1]);line(L,.0085,...e);});}],
 // 1: a small made-up signature low on each side of the cowl.
 vicky32:[({both,word,disc})=>{const S=d=>d-1.713;both(()=>{word('vicky',S(1.250),.640,.070,'#f4f4f0',{slant:.3});disc('#e8c040',S(1.110),.640,.012);});}],
 // signature on the rear wings with four plain dots before the wheel.
 chevy57:[({both,top,fill,line,word,disc})=>{const S=d=>d-2.2105,W='#f2f1ee',B='#4a80dc';
   // (the edge of the white: back to a sliver's tip, forward along a tongue, round its end and back to the next tip)
   const edge=(tips,tongues)=>{const p=[];tongues.forEach(([d,y,r],i)=>{const a=tips[i],b=tips[i+1],n=14;
     for(let j=0;j<=n;j++){const t=j/n;p.push([a[0]+(d+r-a[0])*t,a[1]+(y+r*.62-a[1])*t**.62+r*.38*t**6-.016*Math.sin(t*Math.PI*2)*(1-t)]);}
     for(let j=1;j<10;j++){const q=Math.PI*(.5+j/10);p.push([d+r+r*1.25*Math.cos(q),y+r*Math.sin(q)]);}
     for(let j=0;j<=n;j++){const t=1-j/n;p.push([b[0]+(d+r-b[0])*t,b[1]+(y-r*.62-b[1])*t**.62-r*.38*t**6-.016*Math.sin(t*Math.PI*2)*(1-t)]);}});return p;};
   both(()=>{const e=edge([[1.36,1.090],[1.66,.950],[2.06,.832],[2.20,.700],[2.56,.572],[2.44,.440],[2.72,.330]],[[.50,1.005,.034],[.80,.895,.034],[1.06,.770,.036],[1.20,.640,.036],[1.36,.510,.036],[1.50,.385,.034]]).map(([d,y])=>[S(d),y]);
    fill(W,[S(1.50),1.085],[S(1.62),1.7],[S(3.72),1.7],[S(3.72),1.052],[S(3.40),1.052],[S(1.80),1.062]);
    fill(W,[S(-.1),1.2],[S(1.36),1.2],...e,[S(1.9),.2],[S(-.1),.2]);line(B,.0085,...e);
    word('special',S(4.420),.770,.130,B,{slant:.3});word('special',S(4.426),.776,.130,W,{slant:.3});word('RIVERTOWN',S(4.500),.906,.052,W,{slant:.2});
    [['#f2f1ee',.700],['#d82020',.620],['#f2f1ee',.540],['#e8c020',.460]].forEach(([c,y])=>disc(c,S(2.960),y,.028));});
   top(()=>{const e=edge([[1.02,.86],[1.28,.555],[1.34,.290],[1.22,0],[1.34,-.290],[1.28,-.555],[1.02,-.86]],[[.60,.700,.050],[.50,.425,.050],[.62,.150,.050],[.62,-.150,.050],[.50,-.425,.050],[.60,-.700,.050]]).map(([d,x])=>[S(d),x]);
    fill(W,[S(-.1),1],[S(1.02),1],...e,[S(1.02),-1],[S(-.1),-1]);line(B,.0085,...e);
    fill(W,[S(1.52),-.82],[S(1.52),.82],[S(3.74),.82],[S(3.74),-.82]);});}],
 // 1: a small made-up signature behind the rear wheel. 2: the same with a black roof and bonnet, as on the card.
 gtowagon:[({both,word})=>{const S=d=>d-2.3205;both(()=>{word('haul club',S(4.660),.640,.046,'#f4f4f0',{slant:.3});});},
  ({both,top,fill,word})=>{const S=d=>d-2.3205,K='#08080a';both(()=>{word('haul club',S(4.660),.640,.046,'#f4f4f0',{slant:.3});});top(()=>{fill(K,[S(.02),-.660],[S(.02),.660],[S(1.46),.720],[S(1.46),-.720]);fill(K,[S(1.96),-.74],[S(1.96),.74],[S(4.66),.74],[S(4.66),-.74]);});}],
 // 1: a small made-up signature with a dot on each front wing. 2: the same and two broad white stripes over bonnet and boot.
 ssexpress:[({both,word,disc})=>{const S=d=>d-2.3525;both(()=>{word('xprs',S(1.560),.640,.066,'#f4f4f0',{slant:.3});disc('#e8c040',S(1.430),.642,.014);});},
  ({both,top,sides,word,disc,fill,line})=>{const S=d=>d-2.3525,W='#f0eee8';both(()=>{word('xprs',S(1.560),.640,.066,W,{slant:.3});disc('#d81818',S(1.430),.642,.014);});top(()=>sides(s=>{for(const [a,b] of [[.06,1.62],[4.300,5.0]]){fill(W,[S(a),s*.170],[S(a),s*.400],[S(b),s*.430],[S(b),s*.170]);line(W,.012,[S(a),s*.430],[S(b),s*.460]);}}));}],
 // 1: a small made-up signature with a red dot high on each front wing. 2: the same and a black band with white edges round the tail.
 dart68:[({both,word,disc})=>{const S=d=>d-2.2795;both(()=>{word('slab',S(.360),.725,.066,'#f4f4f0',{slant:.3});disc('#d81818',S(.235),.728,.014);});},
  ({both,top,word,disc,fill,line})=>{const S=d=>d-2.2795,K='#0c0d10',W='#f2f0ea';both(()=>{word('slab',S(.360),.725,.066,W,{slant:.3});disc('#f4f4f0',S(.235),.728,.014);fill(K,[S(4.520),.20],[S(4.460),1.05],[S(4.660),1.05],[S(4.720),.20]);line(W,.012,[S(4.500),.20],[S(4.440),1.05]);line(W,.012,[S(4.740),.20],[S(4.680),1.05]);});top(()=>{fill(K,[S(4.468),-1],[S(4.468),1],[S(4.668),1],[S(4.668),-1]);line(W,.012,[S(4.448),-1],[S(4.448),1]);line(W,.012,[S(4.688),-1],[S(4.688),1]);});}],
 // 1: two white panels edged in black on the bonnet, a white line that climbs over each wheel. 2: a staff car, star and stencils.
 olds442:[({top,both,sides,fill,line})=>{const S=d=>d-2.4075,W='#f2f0ea',K='#121316';
  top(()=>sides(s=>{fill(W,[S(.480),s*.110],[S(1.480),s*.110],[S(1.480),s*.395],[S(.480),s*.375]);line(K,.026,[S(.330),s*.440],[S(1.560),s*.520],[S(1.610),s*.480],[S(1.610),0]);line(K,.012,[S(.480),s*.110],[S(1.480),s*.110],[S(1.480),s*.395],[S(.480),s*.375],[S(.480),s*.110]);}));
  both(()=>{const arc=(h,r)=>Array.from({length:13},(_,i)=>{const a=(-80+i*160/12)*Math.PI/180;return [S(h+r*Math.sin(a)),.345+(r-.125)*Math.cos(a)];});for(const [r,w] of [[.500,.016],[.530,.007]])line(W,w,[S(.10),.400],[S(.34),.430],...arc(.985,r),[S(1.62),.400+(r-.5)],[S(3.18),.400+(r-.5)],...arc(3.830,r),[S(4.50),.440],[S(5.05),.430]);});},
  ({both,word,fill,line})=>{const S=d=>d-2.4075,W='#eef0ea';both(()=>{word('STAFF CAR',S(2.300),.735,.085,W);const p=[];for(let i=0;i<10;i++){const a=i*Math.PI/5,r=i%2?.052:.130;p.push([S(2.300)+r*Math.sin(a),.560+r*Math.cos(a)]);}fill(W,...p);word('UNIT 71',S(2.300),.375,.060,W);word('No. 20106',S(4.640),.690,.070,W);for(let i=0;i<4;i++)line(W,.018,[S(1.480),.640+i*.036],[S(1.640),.640+i*.036]);});}],
 // Two yellow words, made up, on each door.
 bigf1:[({both,word})=>{const S=d=>d-2.387;both(()=>{word('MUDDY',S(2.305),2.690,.122,'#f0d428');word('SHOVEL',S(2.305),2.505,.122,'#f0d428');});}],
 // A pink lower half with a white edge that curls over the front wheel, a white pinstripe, invented words, a pink bonnet.
 camarofc:[({fill,line,word,both,top,sides})=>{const S=d=>d-2.195,W='#f4f0f2',M='#e0287c',V='#2c0c58',O='#f08020';
  const flow=(l,n=8)=>l.slice(0,-1).flatMap((_,i)=>Array.from({length:n},(_,k)=>{const t=k/n,[a,b,c,d]=[l[Math.max(0,i-1)],l[i],l[i+1],l[Math.min(l.length-1,i+2)]];return [0,1].map(j=>.5*(2*b[j]+(c[j]-a[j])*t+(2*a[j]-5*b[j]+4*c[j]-d[j])*t*t+(3*b[j]-a[j]-3*c[j]+d[j])*t**3));})).concat([l.at(-1)]).map(([d,y])=>[S(d),y]);
  const word2=(t,d,y,h,a,b,o)=>{word(t,S(d)+.014,y-.012,h,b,o);word(t,S(d),y,h,a,o);};
  both(()=>{
   const edge=flow([[.24,.150],[.27,.330],[.36,.490],[.52,.588],[.72,.610],[.98,.605],[1.30,.612],[2.20,.640],[3.10,.655],[3.80,.660],[4.90,.640]]);
   fill(M,[S(1.03),.0],[S(1.03),.600],...edge.filter(([d])=>d>S(1.03)),[S(4.90),0]);line(W,.018,...edge);
   word2('SUNDAY',1.700,.500,.150,W,V,{slant:1});word2('MIRACLE',1.830,.335,.165,'#ffd23c',V,{slant:1});
   word2('GOOD WISHES',2.300,.735,.090,W,V,{slant:1});
   for(const [t,d,y] of [['NO. 26',2.480,.480],['PLUG CO',2.760,.340],['ACE OIL',4.490,.480]]){fill(W,[S(d-.200),y-.045],[S(d+.200),y-.045],[S(d+.200),y+.045],[S(d-.200),y+.045]);word(t,S(d),y-.004,.056,M);}
  });
  top(()=>{sides(s=>{fill(M,[S(.02),0],[S(.02),s*.17],[S(1.74),s*.295],[S(1.74),0]);line(W,.014,[S(.02),s*.17],[S(1.74),s*.295]);fill(V,[S(.30),s*.060],[S(1.70),s*.110],[S(1.70),s*.170],[S(.30),s*.100]);fill(M,[S(4.10),s*.08],[S(4.78),s*.08],[S(4.78),s*.36],[S(4.10),s*.36]);});
   // a sunburst on the roof
   for(let k=0;k<12;k++){const a=k*Math.PI/6,p=(r,b)=>[S(2.72)+r*Math.cos(a+b),r*Math.sin(a+b)];fill(k%2?O:'#ffd23c',p(.10,-.10),p(.27,0),p(.10,.10));}});}],
 // Green wings with orange panels edged in white, berries and a made-up name on the doors of a white cab.
 coe50:[({fill,line,disc,both,top,sides,word})=>{const S=d=>d-2.37,G='#4c9c1c',O='#e0581c',W='#f4f2ea',R='#b81c34';
  const bow=l=>l.map(([d,y])=>[S(d),y]),soft=l=>l.flatMap((p,i)=>i&&i<l.length-1?[-1,1].map(s=>[p[0]*.75+l[i+s][0]*.25,p[1]*.75+l[i+s][1]*.25]):[p]);
  both(()=>{
   fill(G,...soft(bow([[.08,.25],[.08,.86],[.26,1.02],[.42,1.04],[1.08,1.03],[1.30,.90],[1.41,.74],[1.46,.54],[3.30,.54],[3.36,.54]])),[S(3.36),1.05],[S(4.95),1.05],[S(4.95),.25]);
   for(const p of [[[.36,.30],[.30,.50],[.34,.70],[.46,.84],[.66,.905],[.92,.90],[1.08,.85],[1.20,.76],[1.30,.60],[1.36,.44],[1.38,.30]],[[3.52,.30],[3.53,.50],[3.60,.68],[3.74,.83],[3.92,.90],[4.10,.895],[4.28,.85],[4.42,.77],[4.40,.62],[4.46,.46],[4.58,.38],[4.58,.30]]]){const q=soft(soft(bow(p)));fill(O,...q);line(W,.022,...q);}
   for(const [d,y,r] of [[1.46,1.02,.060],[1.55,1.075,.052],[1.56,.965,.056]]){disc(R,S(d),y,r);disc('#f08a98',S(d)-.018,y+.018,r*.22);}line('#2c6c10',.016,[S(1.46),1.08],[S(1.50),1.17],[S(1.58),1.18]);line('#2c6c10',.016,[S(1.55),1.12],[S(1.50),1.17]);
   word('ORCHARD',S(2.12),1.060,.105,O);word('MORNINGS',S(2.12),.915,.088,G);
  });

  top(()=>{fill(G,[S(.08),-1.1],[S(.08),1.1],[S(.255),1.1],[S(.255),-1.1]);sides(s=>{fill(G,[S(.25),0],[S(.262),s*.17],[S(.29),s*.31],[S(.36),s*.43],[S(.50),s*.53],[S(.72),s*.625],[S(.95),s*.715],[S(1.10),s*.83],[S(4.80),s*.83],[S(4.80),s*1.1],[S(.08),s*1.1],[S(.08),0]);fill(G,[S(3.38),s*.775],[S(4.80),s*.775],[S(4.80),s*.90],[S(3.38),s*.90]);});});}],
 // Hand-drawn pinstripes on pearl violet; the pattern is our own.
 hotheap:[({line,both,top,sides})=>{const S=d=>d-1.69,W='#f4ecd8',G='#c89838';
  // a small diamond, long tapering strokes either side of it
  const spear=(c,x,y,l,h,k)=>{line(G,.006,[c(x-.07),y],[c(x),y+h],[c(x+.07),y],[c(x),y-h],[c(x-.07),y]);for(const s of [-1,1]){line(W,.008,[c(x+s*.10),y],[c(x+s*l),y]);line(W,.006,[c(x+s*.08),y+h*.55],[c(x+s*l*.62),y+h*k]);line(W,.006,[c(x+s*.08),y-h*.55],[c(x+s*l*.62),y-h*k]);}};
  both(()=>{line(W,.009,[S(1.10),1.055],[S(1.52),1.062],[S(1.76),1.100],[S(1.98),1.170],[S(2.12),1.215],[S(2.13),1.06],[S(2.10),.90],[S(2.06),.83],[S(1.12),.83],[S(1.09),.87],[S(1.10),1.055]);
   line(G,.006,[S(1.13),1.030],[S(1.52),1.037],[S(1.76),1.075],[S(1.98),1.143],[S(2.10),1.185],[S(2.108),1.06],[S(2.08),.91],[S(2.045),.855],[S(1.14),.855],[S(1.115),.885],[S(1.13),1.030]);spear(S,1.60,.945,.38,.040,1);});
  top(()=>sides(s=>{line(W,.009,[S(2.38),s*.02],[S(2.38),s*.19],[S(2.90),s*.19],[S(2.90),0]);line(W,.009,[S(2.38),0],[S(2.38),s*.03]);line(G,.006,[S(2.41),0],[S(2.41),s*.165],[S(2.87),s*.165],[S(2.87),0]);line(W,.007,[S(2.46),0],[S(2.60),s*.10],[S(2.64),s*.10],[S(2.78),0]);line(G,.006,[S(2.53),0],[S(2.62),s*.065],[S(2.71),0]);line(W,.009,[S(2.96),s*.80],[S(2.96),s*.57],[S(3.16),s*.57],[S(3.16),s*.80]);line(W,.009,[S(.18),s*.80],[S(.18),s*.71],[S(.46),s*.71],[S(.46),s*.80]);}));}],
 // Copper panels edged in a darker line on pearl white, after the way the car itself was painted; the shapes are our own.
 bandit:[({fill,line,both,top,sides})=>{const S=d=>d-1.86,R='#8a3c16',D='#4a1a06';
  const soft=a=>a.flatMap((p,i)=>{const q=a[(i+1)%a.length];return [[p[0]*.78+q[0]*.22,p[1]*.78+q[1]*.22],[p[0]*.22+q[0]*.78,p[1]*.22+q[1]*.78]];}),put=(...a)=>{const b=soft(soft(a));fill(R,...b);line(D,.012,...b,b[0]);};
  both(()=>{put([S(1.42),.560],[S(2.36),.600],[S(2.44),.520],[S(2.36),.460],[S(1.60),.440],[S(1.36),.480]);put([S(1.60),.360],[S(2.30),.380],[S(2.36),.310],[S(2.30),.262],[S(1.72),.255],[S(1.56),.300]);});
  top(()=>sides(s=>{put([S(.44),s*.62],[S(.80),s*.70],[S(1.40),s*.655],[S(1.40),s*.610],[S(.86),s*.590],[S(.50),s*.540]);put([S(3.02),s*.060],[S(3.52),s*.060],[S(3.52),s*.400],[S(3.10),s*.400],[S(3.02),s*.300]);put([S(2.80),s*.70],[S(3.10),s*.775],[S(3.46),s*.745],[S(3.46),s*.700],[S(3.10),s*.715],[S(2.84),s*.665]);put([S(.12),s*.050],[S(.56),s*.040],[S(.56),s*.150],[S(.34),s*.150],[S(.14),s*.230]);}));}],
 // A racing team's stripes, two colours with flames, a pale plain bus, a yellow one: all the words are invented or plain signs.
 busted:(()=>{const S=d=>d-2.4425,P=(k,c,a)=>k.fill(c,...a.map(([d,y])=>[S(d),y])),W='#f2f2ee',K='#101114';
  const lower=(k,c)=>{P(k,c,[[0,0],[1.60,0],[1.60,1.10],[.10,1.10]]);P(k,c,[[1.55,.10],[4.00,.10],[4.00,.425],[1.55,.425]]);k.disc(c,S(4.045),.411,.576);P(k,c,[[4.00,.10],[5.20,.10],[5.20,.425],[4.00,.425]]);},
   sign=(k,bg,ink,t)=>k.tail(()=>{k.fill(bg,[-.690,1.245],[.690,1.245],[.690,1.385],[-.690,1.385]);k.word(t,0,1.315,.100,ink);}),
   // licks of flame trailing back from one root: [length, thickness, how far it wanders, start height]
   flame=(k,c,d,y,s)=>{for(const [L,h,w,o] of [[1.15,.046,.045,.075],[.78,.040,-.040,.015],[1.05,.044,-.048,-.050]]){const n=14,at=(t,e)=>[d+L*s*t,y+o*(.25+1.5*t)+w*Math.sin(t*5.2)+e*h*Math.sin(Math.PI*Math.min(1,.10+t*.9))**.8*(1-t*.55)];P(k,c,[...Array.from({length:n+1},(_,i)=>at(i/n,1)),...Array.from({length:n+1},(_,i)=>at(1-i/n,-1))]);}};
  return [
   k=>{k.both(()=>{P(k,'#c81420',[[0,0],[1.62,0],[1.62,1.12],[.05,1.12]]);P(k,'#c81420',[[1.55,.10],[2.60,.10],[2.10,.70],[1.55,1.05]]);P(k,W,[[1.55,.98],[2.10,.70],[2.64,.10],[2.86,.10],[2.24,.84],[1.55,1.12]]);P(k,W,[[2.30,.62],[3.30,1.02],[5.10,1.12],[5.10,1.02],[3.40,.90],[2.50,.40]]);P(k,'#f0a010',[[2.60,.44],[3.40,.84],[5.10,.96],[5.10,.90],[3.46,.74],[2.74,.30]]);
     k.word('RACE SCHOOL',S(3.250),1.240,.170,W,{squash:.92});k.word('TEAM 26',S(3.180),.280,.120,'#ffd020',{slant:-.2});});
    k.top(()=>{k.fill(W,[S(1.70),-.62],[S(5.0),-.62],[S(5.0),.62],[S(1.70),.62]);k.fill('#c81420',[S(1.70),-.18],[S(5.0),-.18],[S(5.0),.18],[S(1.70),.18]);k.fill('#c81420',[S(0),-1.2],[S(.36),-1.2],[S(.36),1.2],[S(0),1.2]);k.sides(s=>k.fill('#c81420',[S(.30),s*.30],[S(.60),s*.46],[S(1.20),s*.70],[S(1.62),s*.86],[S(1.62),s*1.2],[S(.30),s*1.2]));});sign(k,W,'#c81420','RACE SCHOOL');},
   k=>{const M='#b0106c';k.both(()=>{lower(k,M);k.line(W,.022,[S(1.800),.520],[S(3.180),.520],[S(3.440),.860],[S(3.80),1.080],[S(4.30),1.080],[S(4.66),.86],[S(4.98),.60],[S(4.98),1.330],[S(1.800),1.330],[S(1.800),.520]);for(const [d,y,s] of [[1.92,1.22,.9],[2.02,.62,.9],[2.90,1.24,.9],[3.95,1.22,.9]])flame(k,K,d,y,s);
     k.word('BUSTED',S(2.660),.920,.330,'#d01828',{slant:-.16});k.line(W,.014,[S(1.80),.180],[S(3.44),.180],[S(3.44),.360],[S(1.80),.360],[S(1.80),.180]);});
    k.top(()=>{k.fill(K,[S(1.96),-.72],[S(4.86),-.72],[S(4.86),.72],[S(1.96),.72]);k.fill('#c4c8cc',[S(1.90),-.15],[S(4.90),-.15],[S(4.90),.15],[S(1.90),.15]);k.sides(s=>{k.line(W,.018,[S(2.10),s*.24],[S(4.70),s*.24],[S(4.70),s*.64],[S(2.10),s*.64],[S(2.10),s*.24]);for(const d of [2.20,3.44])flame({fill:(c,...a)=>k.fill(c,...a.map(([x,y])=>[x,s*y]))},'#b8bcc0',d,.44,1.15);
      k.fill(M,[S(0),s*0],[S(.33),0],[S(.36),s*.20],[S(.50),s*.36],[S(.76),s*.50],[S(1.18),s*.66],[S(1.60),s*.82],[S(1.60),s*1.2],[S(0),s*1.2]);});});
    k.tail(()=>k.fill(M,[-1.2,.10],[1.2,.10],[1.2,.425],[-1.2,.425]));sign(k,K,'#d8dadc','SCHOOL BUS');},
   k=>{k.both(()=>{const G='#e8f2fa';for(const [d,y] of [[2.05,1.20],[2.25,1.08],[2.15,.96]])k.line(G,.024,[S(1.80),y],[S(d+.5),y]);
     P(k,G,[[2.62,.62],[2.64,1.10],[2.74,1.26],[2.90,1.31],[3.06,1.26],[3.16,1.10],[3.20,.62],[3.10,.70],[3.01,.61],[2.91,.70],[2.81,.61],[2.72,.70]]);for(const d of [2.82,2.98])k.disc('#3c5ca0',S(d),1.12,.040);k.word('MOON BUS',S(3.950),1.225,.170,'#3c5ca0',{squash:.92});});
    k.top(()=>k.sides(s=>k.fill('#e8f2fa',[S(1.95),s*.30],[S(4.80),s*.30],[S(4.80),s*.42],[S(1.95),s*.42])));sign(k,'#e8f2fa','#3c5ca0','MOON BUS');},
   k=>{k.both(()=>{for(const y of [.50,.74,1.330])k.line(K,.040,[S(1.60),y],[S(5.10),y]);k.word('SCHOOL BUS',S(3.050),1.030,.240,K,{squash:.95});});k.top(()=>k.fill('#f0efe8',[S(2.0),-.70],[S(4.80),-.70],[S(4.80),.70],[S(2.0),.70]));sign(k,K,'#f0b020','SCHOOL BUS');},
  ];})(),
 // The roof over the cab in its own colour, down to the belt behind the doors; an invented line of gold script across its front.
 towncar:['#cc0e58','#e6dab6'].map(R=>({fill,line,word,both,top,tail})=>{const S=d=>d-2.855,A='#c89a3c';
  top(()=>{fill(R,[S(3.380),-.690],[S(5.480),-.690],[S(5.480),.690],[S(3.380),.690]);word('HOLIDAY 12',S(3.640),0,.120,A,{turn:-Math.PI/2,slant:-.2});
   for(const s of [-1,1]){line(A,.014,[S(3.500),s*.08],[S(3.520),s*.20],[S(3.490),s*.32],[S(3.530),s*.42]);line(A,.014,[S(3.800),s*.06],[S(3.790),s*.24],[S(3.830),s*.40]);}});
  both(()=>fill(R,[S(3.380),1.650],[S(4.180),1.650],[S(4.370),1.600],[S(4.480),1.500],[S(4.540),1.380],[S(4.560),1.225],[S(5.480),1.225],[S(5.480),2.02],[S(3.380),2.02]));
  tail(()=>fill(R,[-.90,1.225],[.90,1.225],[.90,1.93],[-.90,1.93]));}),
 // A white roof with red stripes and a blue corner, two white stripes on the bonnet, an invented team's word on the doors.
 mini01:[({fill,line,word,disc,both,top,sides,tail})=>{const S=d=>d-1.8985,K='#0a0b0d',W='#eef0f0',R='#b8202c',B='#20409a';
  top(()=>{fill(K,[S(.985),-.72],[S(3.500),-.72],[S(3.500),.72],[S(.985),.72]);fill(W,[S(1.500),-.610],[S(3.220),-.610],[S(3.220),.610],[S(1.500),.610]);
   for(let j=0;j<7;j++){const x=-.455+j*.1400;fill(R,[S(1.700),x],[S(3.120),x],[S(3.120),x+.070],[S(1.700),x+.070]);}
   fill(B,[S(2.480),-.455],[S(3.120),-.455],[S(3.120),.035],[S(2.480),.035]);for(let i=0;i<5;i++)for(let j=0;j<4;j++)disc(W,S(2.560+i*.120),-.390+j*.120,.022);
   sides(s=>{fill(W,[S(.150),s*.170],[S(.965),s*.200],[S(.965),s*.330],[S(.150),s*.275]);});});
  tail(()=>{fill(K,[-.80,.965],[.80,.965],[.80,1.315],[-.80,1.315]);fill(W,[-.80,1.310],[.80,1.310],[.80,1.5],[-.80,1.5]);});
  both(()=>{word('TEAM 12',S(1.700),.640,.125,W,{squash:.95});line(W,.014,[S(1.440),.560],[S(1.960),.560]);for(const d of [1.55,1.70,1.85])disc(W,S(d),.490,.036);
   fill(K,[S(.960),.962],[S(3.480),1.004],[S(3.480),1.50],[S(.960),1.50]);fill(W,[S(1.560),1.318],[S(3.260),1.306],[S(3.260),1.500],[S(1.500),1.500]);});}],
 // The box: a night sky with a swirl of cloud, bats and a moon over an invented haulier's name; or a loop of road beside the sea at dusk.
 hiway:[({fill,line,word,disc,both})=>{const S=d=>d-2.930,K='#0c0808',T='#9a6238',M='#3a1e12',W='#f0e2b8';
  both(()=>{const P=(c,a)=>fill(c,...a.map(([d,y])=>[S(d),y]));
   P(K,[[2.340,1.245],[6.620,1.245],[6.620,2.910],[2.340,2.910]]);
   for(const [d,y,r] of [[3.30,2.42,.40],[3.72,2.62,.27],[4.12,2.30,.44],[4.62,2.52,.34],[5.02,2.20,.30],[3.05,1.92,.36],[3.60,1.80,.48],[4.40,1.74,.44],[5.00,1.70,.30],[2.78,1.62,.30]])disc(T,S(d),y,r);
   P(T,[[2.60,1.300],[5.10,1.300],[5.20,1.70],[2.60,1.80]]);
   disc(W,S(3.300),2.420,.255);disc(T,S(3.215),2.470,.225);
   const bat=(d,y,k)=>P(M,[[0,.05],[.05,.14],[.09,.05],[.24,.16],[.52,.13],[.44,.03],[.40,-.08],[.29,-.02],[.21,-.11],[.11,-.05],[0,-.17],[-.11,-.05],[-.21,-.11],[-.29,-.02],[-.40,-.08],[-.44,.03],[-.52,.13],[-.24,.16],[-.09,.05],[-.05,.14]].map(([a,b])=>[d+a*k,y+b*k]));
   bat(4.05,2.440,.95);bat(4.80,2.630,.42);bat(5.42,2.500,.34);bat(3.62,2.720,.30);
   P(M,[[2.60,1.300],[2.60,1.44],[2.80,1.60],[2.95,1.50],[3.15,1.68],[3.35,1.52],[3.60,1.58],[3.80,1.44],[4.10,1.50],[4.40,1.40],[5.10,1.380],[5.10,1.300]]);
   word('MIDNIGHT',S(5.330),2.080,.360,W,{squash:.92,slant:-.10});word('FREIGHT CO.',S(5.330),1.700,.270,W,{squash:.92,slant:-.10});
   P(M,[[.420,1.280],[.500,1.760],[.620,1.560],[.760,1.740],[.860,1.500],[1.180,1.420],[.900,1.300]]);});},
 ({fill,line,word,disc,both})=>{const S=d=>d-2.930;
  both(()=>{const P=(c,a)=>fill(c,...a.map(([d,y])=>[S(d),y]));
   P('#40548c',[[2.340,1.245],[6.620,1.245],[6.620,2.910],[2.340,2.910]]);P('#7088b4',[[2.340,1.245],[6.620,1.245],[6.620,2.42],[2.340,2.42]]);P('#e8a05c',[[2.340,1.245],[6.620,1.245],[6.620,1.90],[2.340,1.90]]);
   for(const [d,y,r] of [[5.9,2.45,.17],[5.7,2.50,.22],[5.45,2.44,.18],[3.35,2.62,.15],[3.15,2.66,.19],[2.95,2.60,.14]])disc('#e8eef4',S(d),y,r);
   disc('#f8dc88',S(4.60),1.900,.300);
   P('#4a3c64',[[2.340,1.50],[2.340,1.82],[2.70,1.98],[3.00,1.80],[3.40,1.94],[3.80,1.72],[4.30,1.80],[4.80,1.70],[5.30,1.90],[5.70,1.76],[6.10,1.96],[6.620,1.80],[6.620,1.50]]);
   P('#1c4a6c',[[2.340,1.245],[6.620,1.245],[6.620,1.56],[2.340,1.56]]);
   const arc=(d,y,r,a,b,n=20)=>Array.from({length:n+1},(_,i)=>{const t=a+(b-a)*i/n;return [S(d+r*Math.cos(t)),y+r*Math.sin(t)];});
   for(const [c,w] of [['#7c1c08',.085],['#f06a1c',.056]]){line(c,w,...arc(5.720,1.900,.400,0,Math.PI*2,30));line(c,w,[S(6.600),1.400],[S(6.10),1.420],[S(5.72),1.490],[S(5.30),1.560],[S(4.90),1.900],[S(4.60),2.340],[S(4.30),2.600],[S(4.05),2.480],[S(3.80),2.060],[S(3.45),1.720],[S(2.95),1.560],[S(2.36),1.520]);}
   for(const d of [4.90,4.60,4.30,4.05,3.80])line('#e8c020',.022,[S(d),1.300],[S(d),d===4.30?2.56:d===4.60?2.30:d===4.05?2.44:d===4.90?1.86:2.02]);
   for(const [d,h] of [[6.44,.62],[6.20,.46],[2.52,.60],[2.74,.44]]){line('#101418',.026,[S(d),1.260],[S(d+.02),1.260+h]);for(let k=0;k<6;k++){const t=k*Math.PI/5;line('#101418',.022,[S(d+.02),1.260+h],[S(d+.02+.15*Math.cos(t)),1.260+h+.11*Math.sin(t)+.01],[S(d+.02+.20*Math.cos(t)),1.250+h+.03*Math.sin(t)]);}}
   P('#c81c14',[[2.90,1.36],[4.36,1.36],[4.46,1.80],[2.80,1.80]]);line('#f4d020',.034,[S(2.90),1.36],[S(4.36),1.36],[S(4.46),1.80],[S(2.80),1.80],[S(2.90),1.36]);word('COAST ROAD',S(3.630),1.580,.185,'#ffffff',{squash:.92});
   for(const [c,o] of [['#d86a20',0],['#5a58b0',.080]])for(const [a,b] of [[1.32,1.62],[1.24,1.46]])line(c,.026,[S(.460+o),a],[S(.80+o),b-.10],[S(1.10+o),b+.04],[S(1.36+o),b-.05],[S(1.66),b+.06]);});}],
 // A dark band along the box with a lime-framed panel in it, long-pointed scallops on the doors and behind the wheel, more on the roof and the tail.
 milkvan:[({fill,line,word,both,top,tail,sides})=>{const S=d=>d-1.850,L='#8cc020',D='#0a5c28',K='#04120c',W='#e4f2e6';
  both(()=>{const P=(c,a)=>fill(c,...a.map(([d,y])=>[S(d),y]));
   P(K,[[1.840,1.580],[2.120,1.130],[3.960,1.130],[3.960,1.590]]);
   P(L,[[2.020,1.520],[2.200,1.215],[3.930,1.205],[3.930,1.222],[2.300,1.236],[2.200,1.460],[2.260,1.500],[3.930,1.500],[3.930,1.520]]);
   P(D,[[2.060,1.505],[2.215,1.232],[2.268,1.232],[2.150,1.490]]);
   line(L,.009,[S(2.300),1.370],[S(3.900),1.366]);for(const d of [2.380,3.820])P(L,[[d-.080,1.369],[d,1.392],[d+.080,1.369],[d,1.346]]);
   P(K,[[2.520,1.290],[3.660,1.290],[3.660,1.450],[2.520,1.450]]);word('FRESH MILK',S(3.090),1.370,.140,W,{squash:1.0,slant:-.14});
   line(L,.012,[S(1.050),.965],[S(3.930),.965]);
   const F=(a,b)=>{P(L,a);P(D,b);};
   F([[.760,.870],[1.880,.835],[1.330,.812],[1.215,.780],[1.180,.720],[1.215,.660],[1.330,.630],[1.880,.600],[1.180,.590],[1.040,.640],[.930,.760]],[[.850,.850],[1.320,.830],[1.200,.800],[1.150,.720],[1.185,.650],[1.260,.620],[1.180,.612],[1.060,.655],[.960,.770]]);
   F([[2.930,.850],[2.100,.835],[2.560,.805],[2.640,.760],[2.660,.690],[2.620,.620],[2.500,.575],[1.300,.560],[1.250,.470],[1.300,.330],[1.420,.290],[2.660,.310],[1.500,.345],[1.420,.380],[1.390,.450],[1.430,.505],[2.560,.520],[2.690,.570],[2.760,.690]],[[2.880,.835],[2.580,.825],[2.670,.780],[2.690,.690],[2.650,.605],[2.520,.555],[1.320,.542],[1.275,.470],[1.320,.345],[1.420,.310],[1.480,.325],[1.400,.365],[1.365,.450],[1.415,.525],[2.550,.540],[2.665,.585],[2.735,.690]]);
   F([[3.420,.870],[3.960,.850],[3.940,.660],[3.760,.690],[3.640,.780]],[[3.490,.856],[3.930,.836],[3.915,.685],[3.775,.710],[3.655,.798]]);
   word('2',S(3.790),.460,.260,W,{slant:-.20});});
  top(()=>sides(s=>{
   fill(L,[S(1.120),0],[S(3.780),0],[S(3.780),s*.150],[S(1.120),s*.130]);fill(K,[S(1.260),0],[S(3.700),0],[S(3.700),s*.056],[S(1.260),s*.056]);line(W,.008,[S(1.300),s*.034],[S(3.660),s*.034]);
   fill(L,[S(1.120),s*.190],[S(3.780),s*.210],[S(3.780),s*.560],[S(1.120),s*.500]);fill(D,[S(1.300),s*.260],[S(3.740),s*.300],[S(3.740),s*.360],[S(1.340),s*.330]);fill(D,[S(1.300),s*.400],[S(3.740),s*.430],[S(3.740),s*.500],[S(1.300),s*.440]);}));
  tail(()=>{for(const s of [-1,1]){fill(K,[0,1.090],[s*.760,1.090],[s*.700,1.600],[0,1.600]);fill(L,[s*.050,1.040],[s*.620,1.040],[s*.600,.640],[s*.520,.700],[s*.520,.960],[s*.150,.960],[s*.150,.700],[s*.300,.700],[s*.300,.600],[s*.050,.600]);}});}],
 // Two fine cream lines down the bonnet and the boot, one along each flank.
 bird57:[({line,both,top,sides})=>{const S=d=>d-1.936,W='#efe6cc';
  both(()=>line(W,.010,[S(1.10),.700],[S(1.90),.716],[S(2.68),.740]));
  top(()=>sides(s=>{line(W,.012,[S(.20),s*.230],[S(1.34),s*.260]);line(W,.012,[S(3.34),s*.260],[S(4.32),s*.210]);}));}],
 // A red swoosh with licks of flame at its tail, edged in white; a slanted red panel with a number in a white frame over the rear wheel.
 dragtruck:[({fill,line,word,both})=>{const S=d=>d-1.910,R='#c02414',W='#eef0f2',B='#1c2c9c',K='#0a1030';
  both(()=>{const P=(c,a)=>fill(c,...a.map(([d,y])=>[S(d),y])),L=(c,w,a)=>line(c,w,...a.map(([d,y])=>[S(d),y]));
   const top=[[2.485,.985],[2.400,.880],[2.300,.835],[2.200,.838],[2.175,.880],[2.160,.985],[2.090,.880],[1.980,.838],[1.700,.835],[1.300,.856],[.900,.890],[.620,.908],[.420,.890],[.260,.830],[.170,.740],[.135,.620],[.140,.500],[.170,.370]],low=[[.990,.395],[1.250,.372],[1.560,.372],[1.800,.400],[2.000,.455],[2.180,.530],[2.330,.625],[2.420,.735],[2.300,.680],[2.180,.650],[2.060,.650],[1.990,.690],[2.000,.735],[2.080,.750],[2.220,.752],[2.360,.800]];
   P(W,[[.110,.330],[.095,.560],[.130,.760],[.240,.880],[.420,.950],[.640,.968],[1.000,.950],[1.240,.905],[.900,.935],[.620,.940],[.400,.912],[.225,.840],[.150,.700],[.120,.560],[.150,.360]]);
   P(R,[...top,...low]);L(W,.018,[...top,...low,top[0]]);
   P(W,[[.985,.340],[1.300,.318],[1.650,.330],[1.900,.378],[1.700,.288],[1.400,.246],[1.000,.246]]);
   word('RAPID',S(1.430),.605,.290,W,{slant:-.16,squash:1.10});
   P(R,[[3.345,1.052],[2.640,1.052],[2.885,.325],[3.640,.325]]);
   L(W,.028,[[3.980,1.046],[3.560,1.046],[3.430,1.020],[3.370,.950],[3.655,.325]]);L(W,.028,[[1.040,1.046],[2.470,1.046],[2.590,1.020],[2.650,.940],[2.870,.325]]);
   P(W,[[3.010,1.052],[2.950,1.052],[3.225,.325],[3.285,.325]]);
   P(W,[[3.310,.935],[2.870,.935],[2.800,.915],[2.780,.870],[2.850,.590],[2.890,.548],[2.940,.533],[3.370,.533],[3.430,.550],[3.445,.600],[3.390,.880],[3.360,.920]]);
   word('11',S(3.115),.735,.270,R,{slant:-.20});word('11',S(3.115),.735,.245,B,{slant:-.20});void K;});}],
 // Two words in plated letters over a dark red oval on the doors, a line in pink along the roof, holes shot round them.
 mobster:[({fill,line,word,both})=>{const S=d=>d-1.774,R='#7c0c1c',N='#f090c0',W='#f4e8f0',Y='#d8cc70',K='#050508';
  both(()=>{const oval=(d,y,a,b,c)=>fill(c,...Array.from({length:28},(_,i)=>[S(d+a*Math.cos(i*Math.PI/14)),y+b*Math.sin(i*Math.PI/14)]));
   oval(2.200,.622,.300,.105,N);oval(2.200,.622,.290,.095,R);
   for(const [t,d,y] of [['NIGHT',2.175,.770],['OWL',2.090,.500]]){for(const [a,b] of [[-.010,0],[.010,0],[0,-.010],[0,.010],[-.007,-.007],[.007,.007],[-.007,.007],[.007,-.007]])word(t,S(d+a),y+b,.158,N,{slant:-.18,squash:1.06});word(t,S(d),y,.158,'#20222c',{slant:-.18,squash:1.06});}
   fill(R,[S(2.440),.655],[S(2.030),.640],[S(1.930),.612],[S(1.930),.596],[S(2.030),.606],[S(2.440),.600]);
   word('AFTER MIDNIGHT ONLY',S(3.225),1.262,.056,N,{squash:1.02});
   for(const [d,y] of [[3.560,1.150],[3.450,1.075],[2.900,1.185],[2.830,1.150],[2.780,1.030],[2.520,.830],[1.600,.760],[1.560,.700],[1.450,.820]]){const p=(r,c,n,e=0)=>fill(c,...Array.from({length:n},(_,i)=>{const q=r*(1+(i%2?e:-e));return [S(d+q*Math.cos(i*2*Math.PI/n)),y+q*Math.sin(i*2*Math.PI/n)];}));p(.034,Y,14,.12);p(.021,W,10);p(.016,K,10);}
   line(N,.006,[S(3.400),1.150],[S(3.180),1.176],[S(2.990),1.150]);});}],
 // Chartreuse scallops the length of the van: a dark panel with a word up on the side, forks and darts below it, stripes along the roof.
 dodgevan:[({fill,line,word,both,top,sides})=>{const S=d=>d-2.028,L='#a8cc1c',Y='#d8e040',K='#04140c',W='#dff2e4';
  both(()=>{const P=(c,a)=>fill(c,...a.map(([d,y])=>[S(d),y])),dart=(d,y,w,h)=>P(Y,[[d-w,y],[d,y+h],[d+w,y],[d,y-h]]);
   P(K,[[1.310,1.710],[1.310,1.092],[3.820,1.092],[3.640,1.710]]);
   P(L,[[1.431,1.530],[1.551,1.095],[1.640,1.095],[2.875,1.180],[1.751,1.175],[1.670,1.205],[1.640,1.250],[1.612,1.410],[1.640,1.455],[1.700,1.478],[2.200,1.508],[2.980,1.590]]);
   line(L,.010,[S(1.700),1.330],[S(3.740),1.440]);for(const [d,y] of [[1.760,1.333],[3.680,1.437]])dart(d,y,.095,.028);
   P(K,[[2.010,1.250],[3.540,1.250],[3.540,1.494],[2.010,1.494]]);word('GREENLINE',S(2.775),1.395,.178,W,{squash:1.02,slant:-.14});
   line(Y,.012,[S(1.180),.896],[S(3.840),1.036]);dart(1.250,.900,.080,.022);dart(3.770,1.032,.080,.020);
   P(L,[[3.650,.908],[.560,.772],[.174,.756],[.254,.360],[.468,.374],[.520,.430],[.575,.494],[.700,.500],[3.877,.600],[3.890,.640],[.420,.524],[.360,.548],[.345,.574],[.350,.660],[.380,.690],[.450,.713],[3.650,.881]]);
   P(L,[[3.890,.574],[1.123,.436],[1.324,.180],[1.420,.170],[2.554,.200],[1.500,.206],[1.468,.222],[1.404,.350],[1.430,.380],[1.537,.396],[3.440,.500],[3.516,.490],[3.560,.460],[3.620,.390],[3.717,.227],[3.890,.236],[3.760,.276],[3.730,.300],[3.660,.440],[3.670,.480],[3.720,.500]]);
   dart(3.176,.716,.300,.040);
   word('4',S(3.750),.775,.230,W,{slant:-.16});});
  top(()=>sides(s=>{
   fill(L,[S(.640),0],[S(3.560),0],[S(3.560),s*.120],[S(.640),s*.150]);fill(K,[S(.800),0],[S(3.570),0],[S(3.570),s*.045],[S(.800),s*.055]);
   fill(L,[S(.640),s*.210],[S(3.560),s*.180],[S(3.400),s*.230],[S(.790),s*.270],[S(.790),s*.360],[S(3.400),s*.380],[S(3.560),s*.430],[S(.640),s*.430]);
   fill(L,[S(.660),s*.500],[S(3.560),s*.490],[S(3.560),s*.520],[S(.660),s*.560]);}));}],
 // Chartreuse scallops with long points: a dark panel over the load bay, forks on the doors, a run over the rear arch; more on the lid and the roof.
 panel55:[({fill,line,word,both,top,tail,sides})=>{const S=d=>d-2.048,L='#a8cc1c',Y='#d8e040',K='#04140c',W='#dff2e4';
  both(()=>{const P=(c,a)=>fill(c,...a.map(([d,y])=>[S(d),y]));
   P(K,[[2.300,1.590],[2.480,1.262],[4.330,1.252],[4.060,1.610]]);
   P(L,[[2.296,1.570],[2.480,1.262],[2.560,1.258],[3.390,1.264],[2.640,1.310],[2.590,1.345],[2.525,1.490],[2.555,1.530],[2.836,1.556],[2.40,1.574]]);
   line(L,.009,[S(2.640),1.420],[S(4.140),1.412]);for(const d of [2.700,4.080])P(L,[[d-.085,1.416],[d,1.438],[d+.085,1.416],[d,1.394]]);
   P(K,[[2.830,1.330],[3.880,1.330],[3.880,1.500],[2.830,1.500]]);word('GREENLINE',S(3.355),1.412,.150,W,{squash:1.02,slant:-.14});
   line(Y,.011,[S(.250),.980],[S(4.410),.955]);P(Y,[[.190,.980],[.260,.996],[.330,.980],[.260,.964]]);P(Y,[[4.330,.956],[4.400,.972],[4.470,.955],[4.400,.939]]);
   P(L,[[2.546,.862],[.924,.878],[1.020,.720],[1.109,.612],[1.170,.585],[2.704,.580],[1.330,.648],[1.265,.672],[1.196,.785],[1.240,.817]]);
   P(L,[[4.440,.812],[3.010,.840],[2.960,.810],[2.936,.717],[2.902,.590],[2.860,.545],[2.800,.533],[1.160,.527],[1.188,.400],[1.293,.264],[2.730,.262],[1.410,.306],[1.354,.361],[1.326,.440],[1.350,.467],[2.860,.467],[2.950,.500],[3.010,.580],[3.050,.655],[3.110,.682],[3.690,.682],[3.760,.655],[3.830,.590],[4.000,.400],[4.050,.320],[4.110,.314],[4.456,.374],[4.140,.384],[4.070,.420],[3.960,.640],[3.935,.717],[3.980,.757]]);
   word('1',S(4.235),.575,.310,W,{slant:-.20});});
  top(()=>sides(s=>{const B=(x0,x1,a,b,w,e)=>{fill(L,[S(a),s*x0],[S(b),s*x0],[S(b),s*x1],[S(a),s*x1]);fill(e,[S(a+w),s*(x0+w*.6)],[S(b-w),s*(x0+w*.6)],[S(b-w),s*(x1-w*.6)],[S(a+w),s*(x1-w*.6)]);};
   const G='#0a7a38';
   // the lid: a bracket each side of a dark line, narrowing to the nose
   fill(L,[S(.200),0],[S(1.240),0],[S(1.240),s*.175],[S(.200),s*.150]);fill(K,[S(.340),0],[S(1.250),0],[S(1.250),s*.055],[S(.340),s*.045]);
   fill(L,[S(.200),s*.200],[S(1.240),s*.230],[S(1.240),s*.640],[S(1.130),s*.600],[S(1.130),s*.300],[S(.330),s*.262],[S(.330),s*.330],[S(1.240),s*.640],[S(.200),s*.380]);
   fill(L,[S(1.780),0],[S(4.050),0],[S(4.050),s*.150],[S(1.780),s*.175]);fill(K,[S(1.990),0],[S(4.060),0],[S(4.060),s*.052],[S(1.990),s*.052]);
   fill(L,[S(1.780),s*.225],[S(4.050),s*.225],[S(3.900),s*.270],[S(1.930),s*.285],[S(1.930),s*.460],[S(3.900),s*.480],[S(4.050),s*.530],[S(1.780),s*.540]);void B;void G;}));
  tail(()=>{for(const s of [-1,1])fill(L,[s*.040,1.080],[s*.560,1.080],[s*.545,.620],[s*.480,.680],[s*.480,1.010],[s*.110,1.010],[s*.110,.740],[s*.215,.740],[s*.215,.850],[s*.270,.850],[s*.270,.670],[s*.040,.670]);});}],
 // The bonnet and the deck are black from edge to edge.
 mightymav:[({fill,top})=>{const S=d=>d-2.128,K='#101114';top(()=>{fill(K,[S(-.02),-.655],[S(1.535),-.700],[S(1.535),.700],[S(-.02),.655]);fill(K,[S(3.965),-.660],[S(4.46),-.660],[S(4.46),.660],[S(3.965),.660]);});}],
 // One red line on each side under the fold, broken by an invented name on the door.
 dmc:[({line,both,word})=>{const S=d=>d-2.124,R='#a8161a';both(()=>{line(R,.026,[S(.10),.520],[S(1.620),.520]);line(R,.026,[S(2.260),.520],[S(4.16),.520]);word('NORTHWIND',S(1.940),.520,.050,R,{slant:.2});});}],
 // Two hand-drawn lines that follow the wings, an invented name behind the door.
 dragger:[({line,both,word})=>{const S=d=>d-2.390,W='#e6d6f2',P='#f07ac0';both(()=>{
  line(W,.007,[S(1.800),.830],[S(2.300),.800],[S(2.780),.700],[S(2.900),.560]);line(P,.005,[S(1.800),.806],[S(2.290),.776],[S(2.750),.680],[S(2.860),.560]);
  word('LOW TIDE',S(2.290),.560,.060,W,{slant:.25});});}],
 // along the bonnet that go on either side of the engine.
 cyclone65:[({fill,both,top,sides})=>{const S=d=>d-2.188,W='#e4e5e4',K='#26272a';
  const band=(c,o)=>fill(c,[S(.060-o),1.160-o*.5],[S(1.215),1.146-o],[S(1.300),1.128-o],[S(1.395),1.062-o],[S(1.450),1.048-o],[S(2.700),1.020-o],[S(4.300),.905-o],[S(4.700+o),.876-o],[S(4.790+o*1.4),.950],[S(4.735+o),1.034+o],[S(4.200),1.076+o],[S(2.700),1.152+o],[S(1.400),1.184+o],[S(.060-o),1.182+o*.5]);
  both(()=>{band(K,.006);band(W,0);});
  top(()=>sides(s=>fill(W,[S(.02),s*.130],[S(1.555),s*.170],[S(1.555),s*.375],[S(.02),s*.330])));}],
 // Two fine pale lines right along the flank, the lower one just above the skirt, an invented name between them on the door.
 irocz:[({line,both,word})=>{const S=d=>d-2.3725,W='#d6d9dc';both(()=>{for(const [y,z] of [[.500,.545],[.366,.372]])line(W,.007,[S(.42),y],[S(1.60),y+(z-y)*.3],[S(3.2),y+(z-y)*.7],[S(4.60),z]);word('TURBINE-Z',S(2.120),.440,.060,W,{slant:.2,squash:1.1});});}],
 // The dome of the bonnet is black; three short bars of orange low on each wing, a small number behind the door.
 gtx71:[({fill,top,both,word})=>{const S=d=>d-2.4605,K='#101113',O='#e8501c';top(()=>fill(K,[S(.360),-.322],[S(1.690),-.322],[S(1.690),.322],[S(.360),.322]));
  both(()=>{for(const a of [.330,.375,.420])fill(O,[S(a+.02),.690],[S(a+.055),.690],[S(a+.055),.645],[S(a+.02),.645]);for(const a of [4.640,4.685,4.730])fill(O,[S(a),.690],[S(a+.035),.690],[S(a+.035),.645],[S(a),.645]);word('440',S(3.330),.610,.052,'#d9dce0',{slant:.2});});}],
 // An invented inn's name in cream on the painted half of the doors, a thin line under it.
 woody31:[({line,word,both})=>{const S=d=>d-1.7345,C='#e6d9b0';both(()=>{word('SEASIDE INN',S(1.985),.560,.082,C,{squash:.9});line(C,.007,[S(1.60),.478],[S(2.37),.478]);});}],
 // A pale scallop from the front wheel to behind the door, edged in silver that runs on to the nose and swells round its end.
 merc:[({fill,both})=>{const S=d=>d-2.279,V='#c9cdcf',P='#9fd36a';both(()=>{
  fill(V,[S(.200),.735],[S(.80),.742,S(1.60),.700,S(2.250),.610],[S(2.780),.530,S(3.110),.420,S(3.110),.150],[S(1.0),.150],[S(1.0),.680],[S(.200),.705]);
  fill(P,[S(.660),.700],[S(1.00),.702,S(1.62),.655,S(2.200),.566],[S(2.660),.490,S(2.960),.390,S(2.980),.150],[S(.990),.150],[S(1.0),.600]);});}],
 // A small plain name ahead of the door.
 hornet:[({word,both})=>{const S=d=>d-2.415;both(()=>word('TWIN SIX',S(1.400),.800,.036,'#e6dcb8'));}],
 // A pale panel on the bonnet that widens to the screen; a stripe low on the flank that climbs over both wheels.
 maverick:[({fill,line,top,both,word})=>{const S=d=>d-2.128,W='#c9ced2';top(()=>fill(W,[S(.075),-.170],[S(1.410),-.300],[S(1.410),.300],[S(.075),.170]));
  both(()=>{const arc=(a,r)=>{const o=[];for(let i=0;i<=14;i++){const t=Math.PI*(.185+.63*i/14);o.push([S(a-r*Math.cos(t)),.318+r*Math.sin(t)]);}return o;},run=(y,r)=>[[S(.34),y],...arc(.820,r),...arc(3.436,r),[S(4.15),y]];
   line(W,.040,...run(.512,.425));line(W,.010,...run(.549,.462));word('GRABBER',S(1.690),.690,.034,W);});}],
 // A plain invented name on the skirt between the wheels.
 dumper:[({word,both})=>{const S=d=>d-2.97;both(()=>word('ROCK & SON',S(2.040),.780,.070,'#f0ece0'));}],
 // Two thin lines run back along the snout to the glass; a small invented name on the door.
 vision:[({line,sides,top,both,word})=>{const S=d=>d-2.29;top(()=>sides(s=>{line('#6cc8d4',.010,[S(.10),s*.120],[S(1.52),s*.300]);line('#e6e4de',.006,[S(.10),s*.142],[S(1.52),s*.330]);}));both(()=>word('TWIN EIGHT',S(2.60),.440,.044,'#e6e4de'));}],
 // The foot of the body is black ahead of the front wheel and behind the rear one, under a thin line; a small invented name.
 otto:[({fill,line,both,word})=>{const S=d=>d-2.305,K='#0c0d10';both(()=>{fill(K,[S(-.05),.20],[S(.62),.20],[S(.62),.372],[S(-.05),.398]);line(K,.008,[S(-.05),.426],[S(.62),.400]);
  fill(K,[S(4.00),.20],[S(4.85),.20],[S(4.85),.420],[S(4.00),.366]);line(K,.008,[S(4.00),.394],[S(4.85),.452]);word('GT SPECIAL',S(1.560),.560,.036,'#e6e4de');});}],
 // A small plain name behind the front wheel.
 mark3:[({word,both})=>{const S=d=>d-2.4235;both(()=>word('GRAND TOUR',S(1.560),.700,.038,'#e6e4de'));}],
 // The framed panels of the wagon's sides and roof are black under licks of white flame; an invented surf club's name.
 passion:[({fill,word,both,top,sides})=>{const S=d=>d-2.1685,K='#0c0c0f',W='#e9e7ec',G='#8f9097',Q='#c8202c';
  // a lick of flame from (d, y), l long, that rises by h in a wave and thins from w to nothing
  const lick=(at,c,d,y,l,h,w,k=1)=>{const n=14,mid=t=>[d+l*t,y+h*t+.022*k*Math.sin(t*Math.PI*1.7)],e=t=>w*(1-t)**.75*(1-.25*Math.sin(t*Math.PI))*(d===1.56||d===2.80?1:Math.sqrt(Math.min(1,t*4))),P=[];
   for(let i=0;i<=n;i++){const [a,b]=mid(i/n);P.push(at(a,b+e(i/n)));}for(let i=n;i>=0;i--){const [a,b]=mid(i/n);P.push(at(a,b-e(i/n)));}fill(c,...P);};
  both(()=>{const at=(d,y)=>[S(d),y],R=(c,a,b,y,z)=>fill(c,at(a,y),at(b,y),at(b,z),at(a,z));
   R(K,1.56,2.66,.61,.88);R(G,1.56,2.66,.30,.56);fill(K,at(2.80,.61),at(4.455,.61),at(4.325,.88),at(2.80,.88));fill(K,at(2.80,.492),at(4.52,.492),at(4.49,.56),at(2.80,.56));R(K,2.80,2.992,.31,.50);
   for(const [d,y,l,h,w,k] of [[1.56,.800,.42,.030,.050,1],[1.72,.735,.46,.060,.036,-1],[1.98,.775,.40,.030,.032,1],[1.56,.655,.60,.020,.030,1],[2.02,.665,.52,.060,.030,-1],[2.26,.765,.36,.040,.026,1]])lick(at,W,d,y,l,h,w,k);
   for(const [d,y,l,h,w,k] of [[1.56,.505,.44,.010,.030,1],[1.60,.400,.50,.070,.034,-1],[1.90,.455,.42,.030,.026,1],[1.72,.345,.60,.020,.022,1],[2.14,.400,.44,.060,.026,-1],[2.28,.500,.34,.010,.020,1]])lick(at,K,d,y,l,h,w,k);
   for(const [d,y,l,h,w,k] of [[2.80,.800,.40,.020,.044,1],[2.88,.690,.46,.050,.036,-1],[3.10,.750,.36,.040,.030,1],[2.80,.650,.52,.010,.022,1]])lick(at,W,d,y,l,h,w,k);
   word('SURF CLUB',S(3.730),.752,.104,Q,{slant:.22,squash:.88});word('13',S(4.215),.752,.150,W);
   fill(G,at(2.84,.520),at(4.48,.516),at(4.48,.532),at(2.84,.534));lick(at,W,2.82,.400,.12,.05,.030,1);});
  top(()=>sides(s=>{const at=(d,x)=>[S(d),s*x];fill(K,at(1.74,.22),at(4.08,.22),at(4.08,.55),at(1.74,.55));
   for(const [d,x,l,h,w,k] of [[1.94,.470,.70,.010,.050,1],[1.94,.300,.86,.030,.046,-1],[2.30,.400,.80,-.030,.040,1],[2.70,.290,.80,.030,.034,1],[2.86,.470,.72,-.020,.034,-1],[3.30,.370,.62,.030,.026,1]])lick(at,W,d,x,l,h,w,k);}));}],
 // White flames lick back from the cowl along the flank, a thin red line round them.
 honkytonk:[({fill,line,both})=>{const S=d=>d-1.805,W='#eeeae0',Q='#c81e22';
  both(()=>{const f=[[1.500,.850],[1.700,.842],[1.950,.850],[2.200,.838],[2.560,.800],[2.260,.788],[2.050,.760],[1.960,.722],[2.080,.690],[2.300,.690],[2.760,.640],[2.340,.628],[2.080,.600],[1.930,.560],[1.980,.515],[2.160,.500],[2.480,.440],[2.120,.440],[1.880,.420],[1.760,.370],[1.700,.320],[1.500,.310]].map(([d,y])=>[S(d),y]);
   fill(W,...f);line(Q,.009,...f);});}],
 // Orange from the front wing back to two rounded tongues of the body's colour, a white disc with a number and a chequered
 // flag on the door; an orange stripe over bonnet and roof.
 dragbug:[({fill,line,word,disc,both,top,sides})=>{const S=d=>d-1.767,O='#ea5c10',N='#12294e',W='#f4f2ea';
  both(()=>{
   const edge=[[2.02,.768],[1.80,.752],[1.58,.728],[1.46,.700],[1.415,.668],[1.44,.636],[1.54,.604],[1.66,.584],[1.76,.570],[1.62,.546],[1.42,.520],[1.30,.490],[1.255,.450],[1.27,.405],[1.36,.360],[1.52,.318],[1.74,.284],[1.90,.262]].map(([d,y])=>[S(d),y]);
   fill(O,[S(.40),.768],...edge,[S(1.90),.10],[S(.40),.10]);line(N,.010,...edge);
   disc(N,S(2.240),.590,.122);disc(W,S(2.240),.590,.110);word('13',S(2.240),.590,.125,INK);
   for(let i=0;i<5;i++)for(let j=0;j<5;j++){const d=1.920+i*.030,y=.560+j*.032+.010*Math.sin(i*1.4)+i*.008;fill((i+j)%2?W:'#0d0d0f',[S(d),y],[S(d+.030),y+.008],[S(d+.030),y+.040],[S(d),y+.032]);}
   word('STRIP TESTED',S(1.660),.450,.036,W);word('DRAG 600',S(1.500),.390,.030,W);
  });
  top(()=>{fill(O,[S(-.1),-.120],[S(4),-.120],[S(4),.120],[S(-.1),.120]);sides(s=>line(N,.010,[S(-.1),s*.126],[S(4),s*.126]));
   disc(N,S(.480),0,.148);disc(W,S(.480),0,.138);word('13',S(.480),0,.165,INK,{turn:-Math.PI/2});});}],
 // A broad orange stripe over nose, roof and tail with a dark edge; white discs with a black number on flanks, nose and tail.
 k917:[({fill,line,word,disc,both,top,sides})=>{const S=d=>d-2.190,O='#ee6a14',N='#12294e',W='#f7f6f2';
  both(()=>{disc(W,S(1.780),.430,.225);word('20',S(1.780),.430,.285,INK);word('GRAND 24',S(2.520),.470,.044,N);});
  top(()=>{fill(O,[S(-.1),-.170],[S(4.4),-.170],[S(4.4),.170],[S(-.1),.170]);sides(s=>line(N,.014,[S(-.1),s*.178],[S(4.4),s*.178]));
   disc(W,S(.850),0,.170);word('20',S(.850),0,.230,INK,{turn:-Math.PI/2});sides(s=>{disc(W,S(3.800),s*.780,.118);word('20',S(3.800),s*.780,.142,INK,{turn:Math.PI/2});});});}],
 // A plain name on the front wing.
 mustang92:[({word,both})=>{const S=d=>d-2.2065;both(()=>word('FIVE LITRE',S(1.335),.560,.040,'#e2e2de'));}],
 mustang69:[({fill,line,both})=>{const S=d=>d-2.3565,K='#0d0d0f',G='#c8b45a';
  both(()=>{
   fill(K,[S(3.300),.236],[S(1.460),.236],[S(1.400),.262],[S(1.262),.560],[S(1.268),.592],[S(1.300),.604],[S(3.010),.604],[S(3.010),.590],[S(1.560),.552],[S(1.476),.540],[S(1.470),.520],[S(1.556),.336],[S(1.600),.318],[S(3.300),.318]);
   line(G,.008,[S(3.300),.336],[S(1.610),.336],[S(1.572),.350],[S(1.496),.514],[S(1.500),.526],[S(1.566),.536],[S(3.010),.576]);
   fill(K,[S(4.130),.236],[S(4.800),.250],[S(4.800),.318],[S(4.100),.318]);line(G,.008,[S(4.100),.336],[S(4.800),.336]);
  });}],
 // A plain name on the front wing, a small crossed pair of pennants low behind the wheel.
 galaxie:[({word,line,both})=>{const S=d=>d-2.3615,W='#e6e4de';both(()=>{word('STARLIGHT 65',S(.395),.705,.040,W);for(const s of [-1,1])line(W,.007,[S(1.440+s*.045),.455],[S(1.440-s*.045),.505]);word('V8',S(1.440),.435,.028,W);});}],
 // A white lower half, a flame along the flank with an invented word in it, a bird of flame on the bonnet, two stripes.
 firebirdfc:[({fill,line,word,both,top})=>{const S=d=>d-2.195,W='#f1f0ea',R='#c81a18',O='#ee7a1c',Y='#f8cc20',K='#4a0a0c';
  const flow=runs=>runs.flatMap(r=>Array.from({length:(r.length-1)*8},(_,n)=>{const i=Math.floor(n/8),t=n%8/8,[a,b,c,d]=[r[Math.max(0,i-1)],r[i],r[i+1],r[Math.min(r.length-1,i+2)]];return [0,1].map(j=>.5*(2*b[j]+(c[j]-a[j])*t+(2*a[j]-5*b[j]+4*c[j]-d[j])*t*t+(3*b[j]-a[j]-3*c[j]+d[j])*t**3));})).map(([d,y])=>[S(d),y]);
  both(()=>{
   const low=flow([[[-.10,.370],[.12,.400],[.30,.500],[.50,.610],[.72,.645],[.95,.600],[1.40,.560],[2.20,.560],[2.75,.590],[3.05,.700],[3.30,.830],[3.60,.880],[4.00,.880],[4.35,.850],[4.58,.780]],[[4.58,.780],[4.40,.740],[4.27,.640],[4.25,.520],[4.34,.360]],[[4.34,.360],[4.34,-.10]],[[4.34,-.10],[-.10,-.10]],[[-.10,-.10],[-.10,.370]]]);
   fill(W,...low);line(R,.016,...low.slice(0,17*8));
   // the flame: blunt behind the front wheel, two long tongues ahead of the rear one
   const f=flow([[[.98,.300],[1.00,.520],[1.16,.660],[1.60,.735],[2.10,.735],[2.55,.690],[2.90,.690],[3.26,.800]],[[3.26,.800],[3.08,.640],[2.84,.590],[2.70,.560],[2.72,.500],[2.90,.490],[3.14,.560]],[[3.14,.560],[2.96,.390],[2.64,.310],[2.20,.250],[1.70,.225],[1.30,.250],[.98,.300]]]);
   fill(W,...f.map(([u,y])=>[u+(u-S(2.0))*.020,y+(y-.49)*.085]));fill(R,...f);line(O,.012,...f,f[0]);
   const c=flow([[[2.60,.600],[2.78,.640],[2.98,.660],[2.84,.560],[2.66,.545],[2.60,.600]]]);fill(O,...c);
   word('WILDFIRE',S(1.835),.478,.262,K,{squash:.98});word('WILDFIRE',S(1.822),.490,.262,Y,{squash:.98});
   word('No.77',S(1.36),.180,.066,R,{slant:1});
  });
  top(()=>{
   for(const s of [-1,1]){const p=(...q)=>q.map(([d,x])=>[S(d),x*s]);
    fill(W,...p([.62,.075],[1.68,.120],[1.68,.230],[.62,.150]));fill(W,...p([2.70,.070],[3.42,.070],[3.42,.230],[2.70,.230]));
    // feathers, long ones outside
    for(let j=0;j<7;j++){const a=1.95-j*.235,L=.56+.05*Math.sin(j*.45),o=[1.02+j*.030,.040],X=[Math.cos(a),Math.sin(a)],P=(r,k)=>[o[0]+X[0]*L*r-X[1]*k,o[1]+X[1]*L*r+X[0]*k];
     const h=flow([[o,P(.35,.040),P(.72,.062),P(1,.012)],[P(1,.012),P(.80,-.004),P(.45,-.024),o]]).map(([u,v])=>[u,v*s]);fill(j%2?R:O,...h);line(Y,.009,...h,h[0]);}
    fill(O,...p([.66,0],[.76,.050],[.90,.040],[1.06,.085],[1.34,.050],[1.60,.110],[1.52,0]));}
   line(Y,.010,[S(.72),0],[S(1.50),0]);
  });}],
 // Two black stripes from the grille over bonnet and roof to the tail.
 customamx:[({line,top})=>{top(()=>{for(const s of [-1,1])for(const [a,b] of [[-2.20,-.55],[-.13,.86],[1.52,2.42]])line('#0c0c0f',.118,[a,s*.098],[b,s*.098]);});}],
 // An invented oil firm: its roundel with a comet, words either side.
 rocketoil:[({fill,word,disc,both,flipped})=>{const S=d=>d-2.8185,O='#e2570f',W='#f6f3ea',N='#12306e';
  both(()=>{const x=S(3.05),y=1.905;disc(N,x,y,.232);disc(W,x,y,.216);disc(O,x,y,.196);fill(W,[x-.215,y-.062],[x+.215,y-.062],[x+.215,y+.062],[x-.215,y+.062]);word('COMET',x,y,.088,N);
   const s=flipped()?-1:1;word('RACING',x-.590*s,y,.105,W);word('FUEL',x+.510*s,y,.105,W);});}],
 // A chequered band between the wheels that runs out to a point over the front one; an invented firm's name; a red bolt.
 maxitaxi:[({fill,word,both})=>{const S=d=>d-2.2225,K='#121214',W='#f0eef4',R='#cf1f2a',T=.812,B=.362,c=.165,h=.110;
  const f=y=>.800+Math.sqrt(Math.max(.2,.505**2-(y-.350)**2))-.02+.10*Math.max(0,(y-.70)/.11),b=y=>3.645-Math.sqrt(Math.max(.05,.545**2-(y-.408)**2));
  both(()=>{const ys=Array.from({length:12},(_,i)=>B+(T-B)*i/11);
   fill(K,...ys.map(y=>[S(f(y)),y]),...[...ys].reverse().map(y=>[S(b(y)),y]));
   fill(K,[S(.170),.800],[S(.60),T],[S(1.30),T],[S(1.30),.770],[S(1.12),.775],[S(.80),.800],[S(.42),.795]);
   for(let j=0;j<4;j++)for(let i=0;i<16;i++)if((i+j)%2===0){const y0=B+.012+j*h,y1=Math.min(T-.022,y0+h),x0=1.02+i*c,x1=x0+c,p=y=>[Math.max(x0,f(y)+.012),Math.min(x1,b(y)-.012)],[a0,a1]=p(y0),[c0,c1]=p(y1);if(a1>a0||c1>c0)fill(W,[S(Math.min(a0,Math.max(a0,a1))),y0],[S(Math.max(a0,a1)),y0],[S(Math.max(c0,c1)),y1],[S(c0),y1]);}
   fill(W,[S(1.62),.575],[S(3.02),.575],[S(3.02),.735],[S(1.62),.735]);fill(W,[S(1.95),.480],[S(2.70),.480],[S(2.70),.580],[S(1.95),.580]);
   word('CITY CAB CO.',S(2.320),.655,.128,R);word('FARE 25 A MILE',S(2.320),.530,.052,R);
   fill(R,[S(4.190),.735],[S(4.330),.735],[S(4.285),.672],[S(4.370),.672],[S(4.200),.560],[S(4.250),.640],[S(4.160),.640]);word('CALL 442',S(4.270),.775,.030,R);
  });}],
 // A long black dart from the front wing to the tail, with a name in it.
 bucket:[({fill,line,word,both})=>{const S=d=>d-2.170;both(()=>{fill('#101113',[S(1.300),.860],[S(3.050),.905],[S(3.400),1.030],[S(4.640),1.060],[S(4.640),.985],[S(3.560),.960],[S(3.180),.800],[S(1.620),.780]);line('#f2ead0',.006,[S(1.300),.872],[S(3.040),.917],[S(3.390),1.042],[S(4.640),1.072]);word('BREAKAWAY',S(2.900),.850,.050,'#f2ead0',{slant:1});});}],
 // A band between two creases, cut round the wheels, in a dark line; a name on the front wing.
 silverado:(()=>{
  const S=d=>d-2.2625,A=.770,Z=3.755,lip=(a,r)=>Array.from({length:21},(_,i)=>{const q=Math.PI*(i/20*1.2-.1);return [S(a-r*Math.cos(q)),Math.max(1.105,.780+r*Math.sin(q))];});
  const band=(W,L,T)=>({fill,line,word,both})=>both(()=>{const r=.588;
   const edge=[[S(-.1),1.560],[S(-.1),1.105],...lip(A,r),...lip(Z,r),[S(4.9),1.105],[S(4.9),1.560]];
   fill(W,...edge);line(L,.008,...edge,edge[0]);line(L,.006,[S(-.1),1.576],[S(4.9),1.576]);
   word('HIGHLAND',S(1.440),1.420,.050,T,{slant:1});word('4x4',S(1.440),1.350,.044,T);});
  return [band('#ece6d2','#2a1a10','#a8842c'),band('#c4c6c8','#1c1d20','#8a0c1c'),band('#bd9440','#0d0e10','#17181b')];
 })(),
 // Small bright lettering at the end of the spear.
 dodge330:[({word,both})=>{const S=d=>d-2.5115;both(()=>{word('330',S(5.060),.735,.058,'#e6e4de');word('BIG EIGHT 426',S(1.520),.850,.030,'#e6e4de');});}],
 // The cab in orange, drawn out in long flames over the box; an invented name on a dark red banner; a stripe over the brow.
 haulflame:[({fill,line,word,both,top})=>{const S=d=>d-2.410,O='#cc4212',Y='#f0c078',W='#f4efe4',M='#6e0f1a',G='#f2b81c';
  const flow=runs=>runs.flatMap(r=>Array.from({length:(r.length-1)*10},(_,n)=>{const i=Math.floor(n/10),t=n%10/10,[a,b,c,d]=[r[Math.max(0,i-1)],r[i],r[i+1],r[Math.min(r.length-1,i+2)]];return [0,1].map(j=>.5*(2*b[j]+(c[j]-a[j])*t+(2*a[j]-5*b[j]+4*c[j]-d[j])*t*t+(3*b[j]-a[j]-3*c[j]+d[j])*t**3));})).map(([d,y])=>[S(d),y]);
  const blaze=(...runs)=>{const p=flow(runs);fill(O,...p);line(Y,.014,...p,p[0]);};
  both(()=>{
   blaze([[-0.23,2.68],[2.30,2.68]],
    [[2.30,2.68],[2.21,2.34],[2.53,2.28],[2.99,2.42],[3.45,2.52],[3.73,2.45],[4.02,2.29],[4.37,2.20],[4.88,2.13]],
    [[4.88,2.13],[4.47,2.07],[4.08,2.14],[3.68,2.27],[3.39,2.30],[3.10,2.21],[2.82,2.02],[2.53,1.88],[2.34,1.93],[2.30,1.84],[2.47,1.74],[2.76,1.79],[3.10,1.97],[3.45,2.13],[3.73,2.07],[4.05,1.90],[4.48,1.96],[4.94,2.00]],
    [[4.94,2.00],[4.62,1.85],[4.36,1.70],[3.99,1.68],[3.70,1.83],[3.45,1.82],[3.18,1.64],[2.87,1.41],[2.53,1.28],[2.34,1.37],[2.30,1.26],[2.47,1.15],[2.78,1.19],[3.10,1.41],[3.39,1.61],[3.68,1.61],[4.31,1.62]],
    [[4.31,1.62],[3.79,1.50],[3.45,1.50],[3.16,1.33],[2.93,1.06],[2.76,0.81],[2.57,0.54]],
    [[2.57,0.54],[2.30,0.35],[1.95,0.38],[1.60,0.59],[1.38,0.79],[1.09,0.93],[0.80,0.98],[-0.23,0.96]],
    [[-0.23,0.96],[-0.23,2.68]]);
   // the banner: blunt ahead, a long curl behind
   const b=o=>flow([[[3.10-o,.86],[3.12-o,1.18],[3.40,1.40+o],[4.10,1.43+o],[4.70,1.50+o],[5.36+o*2,1.86+o]],[[5.36+o*2,1.86+o],[5.16+o,1.50],[4.90+o,1.22-o],[4.40,1.07-o],[3.80,1.06-o],[3.36,1.02-o],[3.10-o,.86]]]);
   fill(W,...b(.026));fill(M,...b(0));word('FIRE BUS',S(3.960),1.235,.270,G);
  });
  top(()=>{fill(O,[S(-.20),-1.2],[S(2.35),-1.2],[S(2.35),1.2],[S(-.20),1.2]);
   for(const s of [-1,1]){const p=flow([[[2.30,1.04],[3.10,.94],[4.90,.90]],[[4.90,.90],[4.00,.74],[3.30,.80],[2.70,.80],[2.60,.72],[2.80,.62],[3.40,.60],[4.40,.66]],[[4.40,.66],[3.50,.44],[2.90,.42],[2.60,.46],[2.50,.36],[2.70,.24],[3.30,.20],[3.90,.24]],[[3.90,.24],[3.10,.08],[2.60,.09],[2.30,.09]],[[2.30,.09],[2.30,1.04]]]).map(([d,x])=>[d,x*s]);fill(O,...p);line(Y,.014,...p.slice(0,-10));}
   fill('#0a3c80',[S(1.00),-.075],[S(2.62),-.075],[S(2.62),.075],[S(1.00),.075]);});}],
 // Red flames in gold lines ahead of, between and behind the wheels, a figure on the door, red down the bonnet and the deck.
 greenwood:[({fill,line,word,both,top,flipped})=>{const S=d=>d-2.2295,W='#f2efe6',Y='#d8961c',R='#b8141c';
  const flow=runs=>runs.flatMap(r=>Array.from({length:(r.length-1)*10},(_,n)=>{const i=Math.floor(n/10),t=n%10/10,[a,b,c,d]=[r[Math.max(0,i-1)],r[i],r[i+1],r[Math.min(r.length-1,i+2)]];return [0,1].map(j=>.5*(2*b[j]+(c[j]-a[j])*t+(2*a[j]-5*b[j]+4*c[j]-d[j])*t*t+(3*b[j]-a[j]-3*c[j]+d[j])*t**3));})).map(([d,y])=>[S(d),y]);
  const blaze=(...runs)=>{const p=flow(runs);fill(R,...p);line(Y,.012,...p,p[0]);};
  both(()=>{
   blaze([[.120,.180],[.170,.330],[.330,.470],[.620,.610]],[[.620,.610],[.470,.440],[.420,.330],[.500,.180]],[[.500,.180],[.300,.170],[.120,.180]]);
   blaze([[1.330,.200],[1.360,.420],[1.330,.600],[1.420,.690],[1.900,.700],[2.420,.640]],[[2.420,.640],[2.080,.610],[1.860,.570],[1.800,.520],[1.900,.480],[2.140,.490],[2.460,.460]],[[2.460,.460],[2.160,.400],[1.780,.370],[1.700,.320],[1.800,.280],[2.200,.290],[2.700,.240]],[[2.700,.240],[2.300,.190],[1.800,.180],[1.330,.200]]);
   blaze([[2.520,.190],[2.760,.300],[2.860,.440],[2.900,.620],[3.040,.790]],[[3.040,.790],[3.020,.600],[3.060,.420],[3.080,.200]],[[3.080,.200],[2.800,.180],[2.520,.190]]);
   blaze([[3.880,.330],[3.880,.560],[3.980,.690],[4.250,.740],[4.640,.760]],[[4.640,.760],[4.400,.660],[4.200,.610],[4.140,.550],[4.240,.500],[4.440,.500],[4.640,.460]],[[4.640,.460],[4.400,.390],[4.120,.330],[3.880,.330]]);
   word('WIDE LOAD',S(4.080),.806,.056,W);
   const s=flipped()?1:-1,X=(u,y)=>[S(2.250)-s*(u+(y-.47)*.17),y],one=(c,o)=>{fill(c,...[[-.200-o,.370-o],[-.200-o,.440+o],[.010-o,.720+o],[.110+o,.720+o],[.110+o,.440+o],[.170+o,.440+o],[.170+o,.370-o],[.110+o,.370-o],[.110+o,.262-o],[.000-o,.262-o],[.000-o,.370-o]].map(p=>X(...p)));};
   one(W,.024);one(R,0);fill('#0a0a0e',...[[-.090,.440],[.005,.440],[.005,.575]].map(p=>X(...p)));});
  top(()=>{fill(R,[S(.560),-.150],[S(.640),-.215],[S(1.545),-.335],[S(1.545),.335],[S(.640),.215],[S(.560),.150]);for(const s of [-1,1])line(W,.010,[S(.600),.120*s],[S(.660),.190*s],[S(1.530),.305*s]);line(W,.010,[S(.600),-.125],[S(.600),.125]);
   for(const s of [-1,1]){const p=flow([[[.150,.420],[.500,.470],[1.000,.560],[1.520,.640]],[[1.520,.640],[1.150,.640],[.900,.680],[.960,.740],[1.300,.800]],[[1.300,.800],[.900,.830],[.500,.840],[.300,.840]],[[.300,.840],[.500,.700],[.440,.560],[.150,.420]]]).map(([d,x])=>[d,x*s]);fill(R,...p);line(Y,.012,...p,p[0]);fill(R,[S(3.560),.060*s],[S(4.240),.060*s],[S(4.240),.560*s],[S(3.560),.560*s]);line(Y,.010,[S(3.560),.060*s],[S(4.240),.060*s],[S(4.240),.560*s],[S(3.560),.560*s],[S(3.560),.060*s]);}});}],
 // Fine black coach lines: round the wheel covers and the panels of bonnet and roof, with scrolls where they end.
 airflow:[({line,both,top})=>{const S=d=>d-2.115,K='#120d0c';
  // a scroll: a curl of n turns at (d, y) that unwinds towards the angle a0; k: which way round
  const curl=(d,y,r,a0,k,n=1.35)=>Array.from({length:29},(_,i)=>{const t=i/28,q=r*(.10+.90*t),a=a0-k*(1-t)*n*2*Math.PI;return [S(d+q*Math.cos(a)),y+q*Math.sin(a)];});
  const bow=(...p)=>Array.from({length:17},(_,i)=>{const t=i/16,a=(1-t)**3,b=3*(1-t)**2*t,c=3*(1-t)*t*t,e=t**3;return [S(a*p[0][0]+b*p[1][0]+c*p[2][0]+e*p[3][0]),a*p[0][1]+b*p[1][1]+c*p[2][1]+e*p[3][1]];});
  both(()=>{
   // the cover over the rear wheel
   line(K,.020,...bow([3.345,.170],[3.360,.480],[3.440,.700],[3.640,.780]),...bow([3.640,.780],[3.860,.840],[4.060,.700],[4.200,.520]),...bow([4.200,.520],[4.300,.380],[4.380,.260],[4.500,.170]));line(K,.012,[S(3.345),.170],[S(4.500),.170]);
   line(K,.022,...curl(3.500,.300,.085,-1.9,1));line(K,.017,...curl(3.440,.470,.050,1.2,-1));line(K,.017,...curl(3.670,.250,.050,2.6,-1));line(K,.012,...bow([3.360,.430],[3.420,.420],[3.440,.360],[3.520,.386]));line(K,.012,...bow([3.560,.225],[3.700,.215],[3.760,.190],[3.900,.176]));
   // the back of the front wing
   line(K,.022,...curl(1.040,.330,.075,-1.6,1));line(K,.017,...curl(.985,.480,.044,1.0,-1));line(K,.022,...bow([.955,.560],[.930,.690],[.800,.800],[.640,.862]));line(K,.012,...bow([1.060,.258],[1.180,.235],[1.260,.215],[1.400,.206]));
   });
  top(()=>{for(const s of [-1,1]){const m=l=>l.map(([d,x])=>[d,x*s]);
   // bonnet: a frame, curls at its front corners and along the middle
   line(K,.013,...m([[S(1.800),0],[S(1.840),.300],[S(1.780),.420],[S(1.200),.375],[S(.600),.290]]));line(K,.011,...m(curl(.560,.235,.052,1.4,-1)));line(K,.011,...m([[S(1.800),.040],[S(1.420),.040]]));line(K,.010,...m(curl(1.380,.052,.034,-1.2,1)));line(K,.010,...m(bow([1.340,.040],[1.220,.070],[1.180,-.040],[1.060,.000])));line(K,.010,...m([[S(1.040),.030],[S(.700),.030]]));line(K,.010,...m(curl(.670,.048,.030,-1.2,1)));
   // roof
   line(K,.013,...m([[S(2.360),0],[S(2.350),.300],[S(2.420),.400],[S(3.000),.420],[S(3.420),.400],[S(3.460),.340],[S(3.460),0]]));line(K,.010,...m(curl(2.430,.060,.034,3.4,1)));line(K,.010,...m(curl(2.420,.150,.024,3.4,1)));}});}],
 // Red flames in gold lines back from both wheels and over the bonnet's edges, a slab-footed figure one on the door.
 elcamino:[({fill,line,word,both,top,flipped})=>{const S=d=>d-2.213,W='#f2efe6',Y='#d8961c',R='#b8141c';
  const flow=runs=>runs.flatMap(r=>Array.from({length:(r.length-1)*10},(_,n)=>{const i=Math.floor(n/10),t=n%10/10,[a,b,c,d]=[r[Math.max(0,i-1)],r[i],r[i+1],r[Math.min(r.length-1,i+2)]];return [0,1].map(j=>.5*(2*b[j]+(c[j]-a[j])*t+(2*a[j]-5*b[j]+4*c[j]-d[j])*t*t+(3*b[j]-a[j]-3*c[j]+d[j])*t**3));})).map(([d,y])=>[S(d),y]);
  const blaze=(k,...runs)=>{const p=flow(runs.map(r=>r.map(([d,y])=>[d,y*k])));fill(R,...p);line(Y,.013,...p,p[0]);};
  both(()=>{
   blaze(1,[[.060,.740],[.800,.752],[1.700,.744],[2.600,.728],[3.640,.770]],[[3.640,.770],[3.180,.672],[2.860,.640],[2.560,.642],[2.440,.606],[2.560,.570],[2.860,.576],[3.260,.640]],[[3.260,.640],[2.960,.520],[2.560,.500],[2.140,.560],[1.880,.566],[1.780,.520],[1.900,.476],[2.260,.470],[2.620,.430],[3.140,.480]],[[3.140,.480],[2.760,.350],[2.300,.318],[1.700,.310],[1.260,.316]],[[1.260,.316],[1.160,.560],[.740,.700],[.320,.560],[.200,.400],[.060,.400]],[[.060,.400],[.060,.740]]);
   blaze(1,[[4.080,.440],[4.050,.600],[4.120,.720],[4.420,.765],[5.000,.800]],[[5.000,.800],[4.780,.690],[4.560,.660],[4.460,.616],[4.560,.576],[4.760,.590],[5.000,.560]],[[5.000,.560],[4.760,.470],[4.400,.420],[4.080,.440]]);
   // two black licks in the red behind the front wheel, and the name on a swept red panel
   for(const [d,y,l,h] of [[1.560,.590,.300,.046],[1.440,.420,.260,.040]]){const p=Array.from({length:25},(_,i)=>{const a=i/24*2*Math.PI,k=Math.cos(a);return [S(d+l*(k>0?k:k*.42)),y+(k>0?.030*k*k:0)+h*Math.sin(a)*(k>0?(1-k)**.8:1)];});fill('#0a0a0d',...p);line(Y,.011,...p,p[0]);}
   {const p=flow([[[4.640,.905],[4.250,.900],[3.900,.880]],[[3.900,.880],[3.830,.830],[3.840,.770]],[[3.840,.770],[4.250,.782],[4.560,.785]],[[4.560,.785],[4.660,.820],[4.860,.900]],[[4.860,.900],[4.760,.888],[4.640,.905]]]);fill(R,...p);line(W,.012,...p,p[0]);}
   word('RED BED',S(4.215),.838,.088,W);
   // the numeral leans back on both sides of the car
   const s=flipped()?1:-1,one=(c,o)=>{const p=[[-.128-o,.300-o],[-.128-o,.372+o],[-.066-o*.6,.372+o],[-.066-o*.6,.660-o],[-.128-o,.640-o],[-.128-o,.712+o*.6],[-.030,.780+o],[.072+o,.780+o],[.072+o,.372+o],[.120+o,.372+o],[.120+o,.300-o]];fill(c,...p.map(([u,y])=>[S(2.130)-s*(u+(y-.54)*.16),y]));};
   one(W,.030);one(R,0);
   });
  top(()=>{for(const s of [-1,1]){const p=flow([[[.060,.300],[.300,.360],[.660,.420],[1.180,.470]],[[1.180,.470],[.860,.500],[.700,.540],[.760,.590],[.900,.600],[1.340,.640]],[[1.340,.640],[1.000,.690],[.700,.700],[.400,.720],[.060,.760]],[[.060,.760],[.060,.300]]]).map(([d,x])=>[d,x*s]);fill(R,...p);line(Y,.013,...p,p[0]);}});}],
 // Red between the two bright lines of the spear and up the end of the fin; a small word ahead of it.
 fury58:[({fill,word,both})=>{const S=d=>d-2.2335;
  both(()=>{fill('#b0141c',[S(.090),.560],[S(1.6),.612],[S(3.0),.642],[S(4.560),.672],[S(4.810),1.030],[S(5.02),1.080],[S(5.02),.660],[S(4.880),.572],[S(3.0),.572],[S(1.6),.566],[S(.090),.552]);word('REDFIN',S(4.330),.745,.050,'#d8b448');});}],
 // White flames in yellow and red along the flank, the bonnet and the roof, a broad red stripe over the top, a name in a red flame.
 dairy:[({fill,line,word,both,top})=>{const S=d=>d-2.12,W='#f4eedc',Y='#f0a41c',R='#c4201c';
  // a lick: from a root it swells, bends and ends in a point behind; o widens it for the lines round it
  const lick=(c,o,x0,y0,h,x1,y1,b)=>{const up=[],dn=[],n=20;for(let i=0;i<=n;i++){const t=i/n,x=x0+(x1-x0)*t,y=y0+(y1-y0)*t+b*Math.sin(Math.PI*t),w=h*(1-t)**.75*(1+.35*Math.sin(Math.PI*Math.min(1,t*1.6)))+o*(1-t*.6);up.push([S(x),y+w]);dn.push([S(x),y-w]);}fill(c,...up,...dn.reverse());};
  // a field of flame: runs of points, each drawn as one smooth curve, that meet in sharp tips
  const flow=runs=>runs.flatMap(r=>Array.from({length:(r.length-1)*10},(_,n)=>{const i=Math.floor(n/10),t=n%10/10,[a,b,c,d]=[r[Math.max(0,i-1)],r[i],r[i+1],r[Math.min(r.length-1,i+2)]];return [0,1].map(j=>.5*(2*b[j]+(c[j]-a[j])*t+(2*a[j]-5*b[j]+4*c[j]-d[j])*t*t+(3*b[j]-a[j]-3*c[j]+d[j])*t**3));})).map(([d,y])=>[S(d),y]);
  const blaze=(runs)=>{const p=flow(runs);fill(W,...p);line(R,.034,...p,p[0]);line(Y,.018,...p,p[0]);};
  const drop=(d,y,l,h)=>{const p=Array.from({length:25},(_,i)=>{const a=i/24*2*Math.PI,k=Math.cos(a);return [S(d+l*(k>0?k:k*.45)),y+h*Math.sin(a)*(k>0?(1-k)**.8:1)];});fill('#0f6472',...p);line(R,.016,...p);line(Y,.008,...p);};
  both(()=>{
   blaze([[[1.200,.800],[1.500,.830],[1.900,.770],[2.400,.760],[3.020,.850]],[[3.020,.850],[2.640,.700],[2.300,.690],[2.080,.690],[2.020,.635],[2.100,.590],[2.350,.610],[2.660,.590],[3.060,.690]],[[3.060,.690],[2.820,.520],[2.520,.500],[2.330,.505],[2.260,.445],[2.340,.400],[2.560,.420],[2.800,.390],[3.090,.450]],[[3.090,.450],[2.760,.300],[2.420,.330],[2.180,.330],[2.130,.285],[2.200,.250],[2.400,.250],[2.700,.205]],[[2.700,.205],[2.100,.185],[1.600,.190],[1.300,.190],[1.260,.340],[1.200,.500],[1.080,.680],[1.200,.800]]]);
   drop(1.640,.640,.280,.052);drop(1.560,.420,.300,.048);
   blaze([[[1.320,.965],[1.900,.995],[2.330,1.000],[2.345,1.160],[2.280,1.260],[2.500,1.290],[2.860,1.300]],[[2.860,1.300],[2.680,1.215],[2.540,1.190],[2.500,1.130],[2.560,1.070],[2.700,1.060],[2.900,1.090]],[[2.900,1.090],[2.700,.965],[2.300,.940],[1.800,.940],[1.320,.965]]]);
   blaze([[[4.250,.480],[4.280,.640],[4.400,.700],[4.690,.840]],[[4.690,.840],[4.560,.640],[4.500,.560],[4.690,.540]],[[4.690,.540],[4.520,.420],[4.500,.360],[4.690,.330]],[[4.690,.330],[4.480,.230],[4.260,.200],[4.250,.480]]]);
   // the name, in a flame blown back
   const F=o=>[[2.900,1.020-o],[2.900-o,1.200],[2.960,1.330+o],[3.140,1.250+o],[3.500,1.290+o],[3.900,1.300+o],[4.180,1.270+o],[4.520+o*3,1.370+o],[4.330+o,1.230],[4.560+o*3,1.210],[4.280,1.110-o*.5],[4.470+o*3,1.030-o],[4.120,.995-o],[3.500,.985-o],[3.100,.960-o]].map(([d,y])=>[S(d),y]);
   fill(W,...F(.020));fill(R,...F(0));word('MILK RUN',S(3.600),1.142,.205,'#5c0c0a',{slant:.12});word('MILK RUN',S(3.592),1.150,.205,'#f8c818',{slant:.12});
   word('4',S(4.480),.500,.300,W);word('4',S(4.480),.500,.262,R);});
  top(()=>{
   for(const [c,o] of [[W,.022],[Y,.013],[R,0]]){fill(c,[S(.330-o),-.215-o],[S(1.270+o),-.225-o],[S(1.270+o),.225+o],[S(.330-o),.215+o]);fill(c,[S(1.530-o),-.225-o],[S(4.640+o),-.225-o],[S(4.640+o),.225+o],[S(1.530-o),.225+o]);}
   for(const s of [-1,1])for(const [c,o] of [[R,.022],[Y,.012],[W,0]]){
    lick(c,o,.340,s*.430,.085,1.200,s*.600,-s*.05);lick(c,o,.360,s*.520,.040,.920,s*.380,0);
    lick(c,o,1.560,s*.500,.110,2.500,s*.600,-s*.05);lick(c,o,1.560,s*.420,.080,3.300,s*.420,s*.06);lick(c,o,2.250,s*.540,.055,3.500,s*.580,-s*.03);lick(c,o,2.900,s*.400,.045,4.300,s*.500,s*.04);}});}],
 // A round badge with a ribbon across it on the door, the number and the town low on the sleeper.
 convoy:[({fill,line,word,disc,both})=>{const S=d=>d-2.805,K='#121212',R='#a8201c',W='#f2efe6',N='#14202c';
  both(()=>{const x=2.350,y=1.060;
   for(const s of [-1,1]){const n=5,m=3;for(let i=0;i<n;i++)for(let j=0;j<m;j++){const a=x+s*(.130+i*.036),b=y+.050+j*.036+i*.010;fill((i+j)%2?W:K,[S(a),b],[S(a+s*.036),b+.010],[S(a+s*.036),b+.046],[S(a),b+.036]);}}
   disc(K,S(x),y,.172);disc(W,S(x),y,.156);disc(K,S(x),y,.146);disc(W,S(x),y,.060);disc(R,S(x),y,.048);
   for(let k=0;k<6;k++){const a=k*Math.PI/3;line(W,.016,[S(x+.05*Math.cos(a)),y+.05*Math.sin(a)],[S(x+.140*Math.cos(a)),y+.140*Math.sin(a)]);}
   const rib=(o)=>[...Array.from({length:13},(_,i)=>{const t=i/12*2-1;return [S(x+t*(.300+o)),y+.058+o-.050*t*t];}),...Array.from({length:13},(_,i)=>{const t=1-i/12*2;return [S(x+t*(.300+o)),y-.052-o-.050*t*t];})];
   fill(K,...rib(.012));fill(R,...rib(0));word('MILE WIDE FREIGHT',S(x),y-.002,.046,W);
   word('NO. 37',S(3.495),.905,.080,N);word('FARGO · TULSA',S(3.495),.810,.050,N);});}],
 // Black over the back of the sleeper, swept off two gold corners; black spears down the cab and bonnet, all edged in pale gold.
 longgone:[({fill,line,word,both,top})=>{const S=d=>d-2.9435,K='#0c0b0a',E='#d8cc84',G='#b8861c';
  const curve=(...p)=>Array.from({length:25},(_,i)=>{const t=i/24,a=(1-t)**3,b=3*(1-t)**2*t,c=3*(1-t)*t*t,e=t**3;return [S(a*p[0][0]+b*p[1][0]+c*p[2][0]+e*p[3][0]),a*p[0][1]+b*p[1][1]+c*p[2][1]+e*p[3][1]];});
  both(()=>{
   const up=curve([3.690,2.62],[3.700,2.05],[3.420,1.730],[2.690,1.700]),dn=curve([3.690,.86],[3.560,1.120],[3.260,1.170],[2.690,1.180]);
   fill(K,...up,...[...dn].reverse(),[S(4.10),.86],[S(4.10),2.62]);line(E,.022,...up);line(E,.022,...dn);
   // the spears
   const spear=(y0,y1,h0,h1,d1)=>{const a=curve([2.720,y0+h0],[1.5,y0+h0],[d1-.02,y1+h1*1.7],[d1,y1]),b=curve([2.720,y0-h0],[1.5,y0-h0],[d1-.02,y1-h1*1.7],[d1,y1]);fill(K,...a,...[...b].reverse());line(E,.016,...a);line(E,.016,...b);};
   spear(1.545,1.300,.070,.058,.330);spear(1.345,1.215,.075,.052,.330);
   // the plate on the sleeper: a gold frame, square invented letters
   const box=o=>{const a=2.900-o,b=3.900+o,y0=1.290-o,y1=1.560+o,r=.05;return [[S(a+r),y0],[S(b-r),y0],[S(b),y0+r],[S(b),y1-r],[S(b-r),y1],[S(a+r),y1],[S(a),y1-r],[S(a),y0+r]];};
   fill(E,...box(.024));fill(K,...box(0));word('ROAD GOLD',S(3.400),1.423,.108,E);});
  top(()=>{fill(K,[S(3.990),-1.2],[S(3.560),-1.06],[S(3.280),-.60],[S(3.520),-.30],[S(3.520),.30],[S(3.280),.60],[S(3.560),1.06],[S(3.990),1.2]);
   for(const s of [-1,1]){fill(K,[S(.360),s*.250],[S(.60),s*.310],[S(1.42),s*.350],[S(1.42),s*.130],[S(.60),s*.190]);line(E,.014,[S(1.42),s*.130],[S(.60),s*.190],[S(.360),s*.250],[S(.60),s*.310],[S(1.42),s*.350]);}});}],
 // Orange arches, bumpers and sills on pale blue; an orange band with two white lines from nose to roof; a number on the door.
 gt293:[({fill,line,word,disc,both,top,tail})=>{const S=d=>d-1.856,O='#e8641a',W='#f0eee8',N='#16285c',A=.720,Z=2.992;
  const arc=(a,r,y0,p,q,n=20)=>Array.from({length:n+1},(_,i)=>{const t=p+(q-p)*i/n;return [S(a-r*Math.cos(t)),y0+r*Math.sin(t)];});
  both(()=>{for(const a of [A,Z])fill(O,...arc(a,.492,.325,0,Math.PI),[S(a+.492),.10],[S(a-.492),.10]);
   fill(O,[S(-.20),.478],[S(.34),.478],[S(.34),.08],[S(-.20),.08]);fill(O,[S(3.36),.490],[S(4.20),.490],[S(4.20),.08],[S(3.36),.08]);fill(O,[S(1.0),.300],[S(2.7),.300],[S(2.7),.08],[S(1.0),.08]);
   disc(W,S(1.545),.565,.158);word('93',S(1.545),.562,.150,'#0c0c0d');
   disc(N,S(2.030),.560,.120);disc(O,S(2.030),.560,.106);fill(W,[S(1.932),.605],[S(2.128),.605],[S(2.128),.515],[S(1.932),.515]);word('TIDE',S(2.030),.560,.052,N);
   word('AIR COOLED FLAT SIX',S(1.850),.235,.058,'#181a20');});
  top(()=>{fill(O,[S(-.20),-.260],[S(1.30),-.300],[S(1.80),-.300],[S(2.70),-.300],[S(2.70),.300],[S(1.80),.300],[S(1.30),.300],[S(-.20),.260]);
   for(const s of [-1,1])line(W,.030,[S(-.20),s*.085],[S(2.70),s*.100]);fill(O,[S(-.20),-1],[S(.050),-1],[S(.050),1],[S(-.20),1]);
   disc(N,S(.860),0,.165);disc(O,S(.860),0,.148);fill(W,[S(.800),-.138],[S(.920),-.138],[S(.920),.138],[S(.800),.138]);
   for(const s of [-1,1])for(const a of [A,Z])fill(O,[S(a-.47),s*.852],[S(a+.47),s*.852],[S(a+.47),s*1.05],[S(a-.47),s*1.05]);});
  tail(()=>{fill(O,[-1,.490],[1,.490],[1,.05],[-1,.05]);});}],
 // White below the crease, scalloped round two drops of the body's colour with a red line; a greeting on the blind side.
 gmc64:[({fill,line,word,both})=>{const S=d=>d-2.1105,W='#e9e6dc',R='#a80c14',K='#16120a';
  both(()=>{const P=[[-.02,.770],[2.430,.770],[2.200,.756],[1.980,.722],[1.760,.678],[1.560,.620],[1.450,.560],[1.425,.510],[1.450,.455],[1.560,.385],[1.760,.330],[2.000,.300],[2.300,.290],[2.700,.286],[2.880,.300],[2.980,.350],[3.040,.430],[3.090,.540],[3.150,.625],[3.220,.660],[3.330,.668],[3.900,.668],[4.180,.660],[4.290,.625],[4.350,.560],[4.360,.500],[4.330,.440],[4.260,.395],[4.150,.375],[4.72,.372]];
   // (the drop at the tail points forward)
   const A=P.slice(0,21),B=[[4.72,.668],[4.420,.655],[4.270,.610],[4.180,.550],[4.165,.495],[4.200,.435],[4.300,.395],[4.450,.380],[4.72,.376]];
   fill(W,...[...A,[3.900,.668],...B,[4.72,.10],[-.02,.10]].map(([d,y])=>[S(d),y]));
   line(R,.013,...[...A,[3.900,.668],[4.72,.668]].map(([d,y])=>[S(d),y]));line(R,.013,...B.map(([d,y])=>[S(d),y]));
   word('Happy Holidays',S(3.330),1.425,.170,K);word('Happy Holidays',S(3.341),1.433,.170,'#f2efe6');word('FROM THE SNOW DAY WORKSHOP',S(3.330),1.300,.054,K);});}],
 // Pinstripes with a dart at each wheel, a shop's name on the door, small decals ahead of the rear wheel.
 champ63:[({fill,line,word,both})=>{const S=d=>d-2.0075,K='#0a0a0b',W='#e8e4da';
  both(()=>{line(K,.012,[S(.30),.792],[S(1.20),.806],[S(4.36),.806]);line(W,.004,[S(.32),.780],[S(1.20),.794],[S(4.36),.794]);
   line(K,.007,[S(.96),.678],[S(3.800),.678]);fill(K,[S(1.150),.680],[S(.950),.680],[S(1.060),.560],[S(1.115),.400],[S(1.100),.560]);line(W,.004,[S(1.170),.668],[S(1.120),.560],[S(1.128),.400]);
   line(K,.007,[S(3.830),.678],[S(4.380),.678]);fill(K,[S(3.830),.680],[S(4.010),.680],[S(3.920),.570],[S(3.880),.430],[S(3.885),.560]);line(W,.004,[S(4.030),.668],[S(3.935),.570],[S(3.892),.430]);
   word('MIDNIGHT',S(1.725),.585,.098,W);word('Speed Shop',S(1.725),.490,.066,W);word('EST 1963',S(1.725),.420,.032,W);
   fill('#1c3f96',[S(2.700),.635],[S(2.900),.635],[S(2.900),.580],[S(2.700),.580]);word('OCTANE',S(2.800),.607,.034,W);
   fill(W,[S(2.660),.565],[S(2.840),.565],[S(2.840),.420],[S(2.660),.420]);fill('#b01020',[S(2.672),.555],[S(2.828),.555],[S(2.828),.512],[S(2.672),.512]);word('VALVES',S(2.750),.532,.028,W);word('GEARS',S(2.750),.480,.030,K);word('& CAMS',S(2.750),.444,.026,K);});}],
 // Small white lettering on the rear wing, a badge-sized plate behind the front wheel.
 goat64:[({word,both})=>{const S=d=>d-2.2505;
  both(()=>{word('TRI 389',S(4.700),.690,.052,'#e6e4de');word('6.5 LITRE',S(1.330),.560,.026,'#e6e4de');});}],
 // A gold band along the sill that turns up behind the front wheel; gold down the middle of the bonnet, the roof and the tail.
 torino:[({fill,line,word,both,top})=>{const S=d=>d-2.418,G='#a8921c',K='#1c2006';
  both(()=>{fill(G,[S(3.40),.462],[S(1.745),.462],[S(1.520),.705],[S(1.290),.705],[S(1.555),.372],[S(3.40),.372]);line(K,.010,[S(3.40),.418],[S(1.690),.418],[S(1.600),.500]);word('429',S(1.452),.650,.062,K);});
  top(()=>{fill(G,[S(.10),-.200],[S(.80),-.330],[S(1.46),-.372],[S(1.46),.372],[S(.80),.330],[S(.10),.200]);line(K,.010,[S(.12),0],[S(.80),0]);
   for(const [a,b] of [[2.30,3.44],[4.50,5.10]]){line(G,.560,[S(a),0],[S(b),0]);line(K,.010,[S(a),0],[S(b),0]);}});}],
 // A roundel on the door; or that and one broad band over the roof and the boot.
 tntbird:[({disc,word,both})=>{const S=d=>d-2.3775;both(()=>{disc('#f2f0e8',S(2.52),.690,.170);word('1',S(2.52),.682,.250,'#0e0f12');});},
  ({line,disc,word,both,top})=>{const S=d=>d-2.3775;both(()=>{disc('#f2f0e8',S(2.52),.690,.170);word('1',S(2.52),.682,.250,'#0e0f12');});top(()=>{line('#f0eee4',.420,[S(2.02),0],[S(3.50),0]);line('#f0eee4',.420,[S(3.92),0],[S(5.0),0]);});}],
 // A roundel on the door, a white line along the sill.
 lightfire:['2','9'].map(n=>({line,disc,word,both})=>{const S=d=>d-2.2715;both(()=>{disc('#f2f0e8',S(2.56),.600,.158);word(n,S(2.56),.592,.235,'#0e0f12');line('#f2f0e8',.044,[S(1.42),.402],[S(3.14),.402]);});}),
 // The tail in deep blue, its flames blown forward along the box in a pale line.
 cabbin:[({fill,line,both,top,sides})=>{const S=d=>d-2.686,N='#0c18b0',E='#5a8cd8';
const tongues=[[S(6.40),0.400],[S(6.40),1.760],[S(4.40),1.760],
   [S(3.90),1.770,S(3.60),1.680,S(3.25),1.720],[S(2.95),1.760,S(2.75),1.690,S(2.50),1.725],[S(2.38),1.740,S(2.36),1.610,S(2.50),1.615],[S(2.80),1.625,S(2.95),1.670,S(3.20),1.610],
   [S(3.45),1.550,S(3.60),1.600,S(3.90),1.630],[S(3.55),1.560,S(3.35),1.470,S(3.10),1.520],[S(2.95),1.550,S(2.88),1.530,S(2.80),1.520],[S(2.69),1.500,S(2.70),1.400,S(2.83),1.405],
   [S(3.05),1.420,S(3.20),1.450,S(3.40),1.410],[S(3.60),1.380,S(3.80),1.440,S(4.05),1.470],[S(3.70),1.380,S(3.45),1.290,S(3.15),1.330],[S(2.90),1.370,S(2.70),1.310,S(2.45),1.345],
   [S(2.32),1.360,S(2.32),1.230,S(2.46),1.235],[S(2.75),1.240,S(2.90),1.290,S(3.15),1.240],[S(3.40),1.200,S(3.55),1.240,S(3.80),1.270],[S(3.50),1.190,S(3.30),1.120,S(3.05),1.160],
   [S(2.90),1.180,S(2.80),1.170,S(2.72),1.165],[S(2.62),1.150,S(2.64),1.080,S(2.76),1.080],[S(3.20),1.060],[S(3.60),1.020],
   [S(3.60),0.400]];
  both(()=>{fill(N,...tongues);line(E,.026,...tongues.slice(2,-2));});
  top(()=>sides(s=>fill(N,[S(3.6),0],[S(6.5),0],[S(6.5),s*1.2],[S(3.6),s*1.2])));}],
 // A white roundel on the door with its number, two white bands round the tail.
 kingkuda:[({line,disc,word,both,top,sides})=>{const S=d=>d-2.2215,W='#f2f0e8',K='#0e0f12';
  both(()=>{disc(W,S(2.32),.620,.168);word('3',S(2.32),.612,.250,K);for(const d of [4.42,4.50])line(W,.040,[S(d),.42],[S(d),.95]);});
  top(()=>sides(s=>{for(const d of [4.42,4.50])line(W,.040,[S(d),0],[S(d),s*1.0]);}));}],
 // A roundel on the door; or that and two broad bands over the roof and the tail.
 heavychevy:[({disc,word,both})=>{const S=d=>d-2.163;both(()=>{disc('#f2f0e8',S(2.20),.610,.165);word('4',S(2.20),.602,.245,'#0e0f12');});},
  ({line,disc,word,both,top,sides})=>{const S=d=>d-2.163,W='#f0eee4';both(()=>{disc(W,S(2.20),.610,.165);word('7',S(2.20),.602,.245,'#4a1030');});
   top(()=>sides(s=>{for(const [a,b] of [[2.02,3.18],[3.86,4.72]])line(W,.300,[S(a),s*.180],[S(b),s*.180]);}));}],
 // A wave that breaks along the flank over the rear wheel, two slim lines on the bonnet and the boot.
 barracuda:[({line,fill,both,top,sides})=>{const S=d=>d-2.2215;
  both(()=>{fill('#1c78b8',[S(.30),.600],[S(1.40),.585],[S(2.40),.600],[S(3.00),.660],[S(3.45),.800],[S(3.90),.845],[S(4.45),.800],[S(4.02),.800],[S(3.72),.752],[S(3.50),.690],[S(3.20),.590],[S(2.40),.540],[S(1.40),.540],[S(.30),.565]);
   line('#0c3c70',.012,[S(.30),.545],[S(1.40),.520],[S(2.40),.520],[S(3.22),.565]);});
  top(()=>sides(s=>{line('#1c78b8',.030,[S(-.05),s*.300],[S(1.45),s*.280]);line('#1c78b8',.030,[S(4.25),s*.300],[S(4.95),s*.300]);}));}],
 // Two broad stripes from nose to tail with a pinstripe outside each, a slim pair along the flank.
 firebird:[({line,both,top,sides})=>{const S=d=>d-2.2715,K='#123e8c';
  top(()=>sides(s=>{line(K,.150,[S(-.05),s*.115],[S(4.85),s*.115]);line(K,.014,[S(-.05),s*.222],[S(4.85),s*.222]);}));
  both(()=>{line(K,.030,[S(.20),.455],[S(4.80),.545]);line(K,.010,[S(.20),.485],[S(4.80),.575]);});}],
 // Rosettes: broken rings of dark spots, scattered over the flanks, the wings and the deck.
 cheetah:[({fill,both,top})=>{const S=d=>d-2.370,K='#241408',M='#a86a1c',spot=(x,y,r,k)=>{const n=7,at=(q,a)=>[x+q*Math.cos(a),y+q*Math.sin(a)*.86],a0=k*2.4;fill(M,...Array.from({length:n},(_,i)=>at(r*.62,a0+i*2*Math.PI/n)));for(let j=0;j<3;j++){const a=a0+j*2.094,b=a+1.35;fill(K,at(r,a),at(r*1.10,(a+b)/2),at(r,b),at(r*.62,b),at(r*.58,(a+b)/2),at(r*.62,a));}};
  both(()=>{for(let i=0;i<30;i++)for(let j=0;j<4;j++){const k=i*4+j,d=.25+i*.142+(j%2)*.071,y=.52+j*.105+.024*Math.sin(k*2.3);spot(S(d),y,.034+.010*Math.sin(k*1.7),k);}});
  top(()=>{for(let i=0;i<30;i++)for(let j=-4;j<5;j++){const k=i*9+j+4,d=.22+i*.142+(j&1)*.071;spot(S(d),j*.170+.020*Math.sin(k*2.1),.038+.010*Math.sin(k*1.3),k);}});}],
 // Three ribbons that rise from the front arch to the tail, a pair of lines down the nose.
 silhouette:[({line,both,top,sides})=>{const S=d=>d-2.440;
  both(()=>{for(const [k,c] of ['#d8306c','#f08a2c','#2a7cc8'].entries())line(c,.022,[S(1.45),.560+k*.034],[S(2.4),.640+k*.034],[S(3.3),.760+k*.034],[S(4.7),.800+k*.034]);});
  top(()=>sides(s=>{line('#d8306c',.020,[S(.03),s*.420],[S(1.02),s*.150]);line('#f08a2c',.012,[S(.03),s*.380],[S(1.02),s*.120]);}));}],
 // Two wine-red lines under the crest from the wing to the tail, a third along the low crease, a pair on the bonnet.
 cougar:[({line,word,both,top,sides})=>{const S=d=>d-2.2695,K='#5a0f1c';
  both(()=>{line(K,.018,[S(-.1),.770],[S(1.2),.800],[S(2.7),.812],[S(4.9),.770]);line(K,.006,[S(-.1),.748],[S(1.2),.778],[S(2.7),.790],[S(4.9),.748]);word('PROWLER',S(1.500),.690,.044,K,{slant:1});});
  top(()=>sides(s=>{line(K,.014,[S(.05),s*.300],[S(1.37),s*.330]);line(K,.006,[S(.05),s*.324],[S(1.37),s*.354]);}));}],
 // A black line that rides the crease of the flank over a thin one, and two over the bonnet from the bulge.
 tbird:[({line,word,both,top,sides})=>{const S=d=>d-2.3775,K='#141416',Y=d=>d<2.5?.665+.210*(t=>t*t*(3-2*t))(Math.min(1,(d+.10)/1.5)):.875-.220*(t=>t*t*(3-2*t))(Math.min(1,Math.max(0,(d-3.25)/1.35)));
  const run=(a,b,o)=>Array.from({length:25},(_,i)=>{const d=a+(b-a)*i/24;return [S(d),Y(d)+o];});
  both(()=>{line(K,.020,...run(-.05,5.12,.030));line(K,.006,...run(-.05,5.12,.052));word('NITEBIRD',S(1.640),.560,.046,K,{slant:1});});
  top(()=>sides(s=>{line(K,.016,[S(.05),s*.560],[S(1.47),s*.520]);line(K,.006,[S(.05),s*.532],[S(1.47),s*.494]);line(K,.016,[S(4.08),s*.420],[S(5.10),s*.440]);}));}],
 // The lower flank in a second colour between moulding and sill, clear of the lips of the openings; a name on the door.
 texas:(()=>{
  const S=d=>d-2.231,A=.745,Z=3.717,lip=(a,r)=>Array.from({length:19},(_,i)=>{const q=Math.PI*(i/18*1.2-.1);return [S(a-r*Math.cos(q)),Math.max(.845,.600+r*Math.sin(q))];});
  const hem=(W,T,L)=>({fill,line,word,both})=>both(()=>{const r=.600;
   fill(W,[S(-.1),1.222],[S(-.1),.845],...lip(A,r),...lip(Z,r),[S(5.1),.845],[S(5.1),1.222]);
   line(L,.007,...lip(A,r+.012));line(L,.007,...lip(Z,r+.012));
   word('Snow Line',S(1.990),1.130,.074,T,{slant:1});word('WINTER HAULAGE',S(1.990),1.030,.036,L);word('POLAR ROAD 8',S(1.990),.965,.025,T);
   word('SUMMIT 4x4',S(4.560),1.330,.040,'#e8e4da',{slant:1});});
  return [hem('#ece5cf','#c8901c','#a01228'),hem('#c39a46','#17181b','#17181b')];
 })(),
 // Two white lines along the flank from wing to wing, a word between them.
 customvw:[({line,word,both})=>{const S=d=>d-1.718,W='#f2f0ea';both(()=>{for(const y of [.880,.750])line(W,.016,[S(1.02),y],[S(2.44),y]);word('BUZZ BOMB',S(1.52),.815,.074,W,{squash:1.1});});}],
 // A gilt line along the wall of the bed, a pair round the cab under its windows.
 steampunk:[({line,both})=>{const S=d=>d-2.6965,W='#d8b05a';both(()=>{line(W,.040,[S(3.80),1.030],[S(5.98),1.030]);line(W,.044,[S(1.40),1.868],[S(2.44),1.868]);line(W,.016,[S(1.40),1.815],[S(2.44),1.815]);});}],
 thunder:[({line,both})=>{const S=d=>d-2.064,W='#efe6cc';both(()=>{line(W,.040,[S(.60),2.250],[S(2.60),2.250]);line(W,.014,[S(.50),2.190],[S(2.60),2.190]);});}],
 // Two broad stripes from the bonnet over the roof to the tail, parted round the scoop, the whole tail panel in their
 // colour; along the sill a band between two thin lines, broken by a word.
 mustang67:['#c9dfe6','#f4f2ec','#d2a548'].map(W=>({fill,line,word,both,top,tail,sides})=>{const S=d=>d-2.1615;
  top(()=>sides(s=>{const p=(...l)=>fill(W,...l.map(([d,x])=>[S(d),s*x]));
   p([.044,.085],[.400,.085],[.560,.330],[.560,.385],[.044,.395]);p([.550,.318],[.680,.335],[1.070,.325],[1.110,.300],[1.130,.085],[4.60,.085],[4.60,.385],[.550,.385]);}));
  both(()=>{const l=(w,y,a,b)=>line(W,w,[S(a),y],[S(b),y]);l(.014,.490,1.00,3.30);l(.014,.340,1.00,3.30);l(.078,.415,1.00,1.660);l(.078,.415,2.330,3.30);word('WILDFIRE',S(1.995),.415,.074,W,{squash:1.12});});
  tail(()=>fill(W,[-.835,.622],[.835,.622],[.845,.80],[.830,.905],[.70,.938],[0,.934],[-.70,.938],[-.830,.905],[-.845,.80]));}),
 // Two fine lines sweeping back along the flank.
 tvbat:[({line,both})=>{const S=d=>d-2.644;both(()=>{for(const [o,w] of [[0,.018],[.034,.007]])line('#1a1a1e',w,[S(1.55),.700+o],[S(2.70),.690+o],[S(3.60),.720+o],[S(4.40),.800+o]);});}],
 // Broad straight-edged patches over the flanks, the bonnet and the roof: [colour, points along the car and up it, in centimetres from the nose].
 raptor:[['#d2ad76','#957557','#6f4a2b','#e0902e'],['#a8a468','#5c6a3c','#2c3a1e','#c0a030'],['#eef0f2','#a4b0bc','#5a6a7c','#c8d8e6']].map(C=>({fill,both,top})=>{
  const S=d=>d/100-2.4365,put=(c,p,h)=>fill(C[c],...Array.from({length:p.length/2},(_,i)=>[S(p[2*i]),p[2*i+1]/h]));
  both(()=>{for(const [c,...p] of [
   [2,178,154,204,155,211,135,217,123,226,105,243,114,264,102,266,80,204,80,190,110,175,127,191,128],[1,138,151,147,146,152,129,141,117,135,123,125,139,119,143],
   [0,144,119,153,130,155,98,166,99,166,80,142,80],[3,147,150,179,137,158,127],[3,197,155,227,160,218,143,212,122],[1,225,143,231,160,262,162,262,133,239,119,227,112],[3,239,114,266,124,259,86],
   [3,56,155,98,159,97,144,63,145,50,143],[1,26,149,56,155,49,142,35,135,28,122,22,127],[3,102,157,108,157,120,142,112,141,98,149],
   [0,274,161,299,160,299,139,278,148],[1,299,160,325,160,297,122,294,135,299,139],[0,300,114,299,102,301,80,271,80,288,100],[2,300,104,315,119,327,112,327,80,301,80],[1,317,192,326,184,326,160,317,160],
   [3,326,128,335,127,331,94],[0,336,164,477,164,472,157,399,157,360,156,351,147,341,148],[3,360,154,399,163,396,147,382,139,370,139],[0,370,138,396,146,394,141,376,127,364,137],
   [1,415,156,443,157,436,139,415,147],[3,443,157,455,156,464,137,452,130,435,140],[1,456,157,473,156,475,138,464,137,452,130],
   [0,477,164,509,164,510,152,488,151,480,143,490,131,479,125,472,137,474,157],[1,454,130,472,137,479,125,490,130,492,112,466,110],[3,341,119,353,123,352,110,339,98],[2,339,98,352,110,349,80,336,80]])put(c,p,100);});
  top(()=>{for(const [c,...p] of [
   [0,8,-30,22,-34,34,-6,20,8,8,-4],[3,24,-32,46,-36,40,-12,32,-10],[0,8,14,24,12,36,34,8,34],[2,36,-4,58,-20,66,6,48,22],[0,50,24,70,16,68,38,46,38],[3,60,-36,72,-37,70,-18],[1,40,8,48,20,40,32,28,14],
   [0,98,-40,112,-36,110,-4,97,-12],[3,98,6,112,2,112,26],[1,97,24,112,30,111,42,97,42],[1,12,-90,60,-94,46,-66,20,-66],[0,60,-94,108,-94,90,-60,66,-62],[3,10,66,40,66,58,94,14,88],[0,56,68,104,60,110,92,76,94],
   [0,186,-60,204,-66,232,-48,196,-44],[3,188,8,197,-20,197,30],[1,186,40,197,46,230,62,200,68],[0,238,-60,262,-66,270,-30,246,-18],[3,240,-8,262,-14,254,10],[2,268,-26,300,-50,304,-8,282,6],[0,240,18,262,8,282,30,258,60,238,50],[3,288,14,308,4,302,34],[1,284,36,306,46,300,68,270,66],[0,304,-68,316,-66,316,-20,306,-26],[2,238,-30,244,-18,238,14],[0,308,18,317,24,317,60,308,54]])put(c,p,100);});}),
 grosser:[
  // 银色腰线: a coachline just above the crease, a finer one under it.
  ({line,both})=>{both(()=>{line('#cfd4d9',.009,[-2.27,.662],[2.62,.690]);line('#cfd4d9',.003,[-2.27,.646],[2.62,.674]);});},
 ],
 hauler:[
  // The white scallop of the casting: round both wheels, along the sill, and back to a point over a pill of body colour.
  ({fill,word,both})=>{both(()=>{fill('#f4f3ee',[-2.254,0.129],[-2.254,0.254],[-1.793,0.242],[-1.741,0.326,-1.741,0.458,-1.576,0.565],[-1.478,0.601,-1.346,0.594,-1.050,0.584],[0.644,0.544],[0.200,0.522,-0.260,0.503,-0.507,0.475],[-0.629,0.462,-0.629,0.304,-0.507,0.297],[0.727,0.262],[0.819,0.285,0.819,0.410,0.908,0.532],[0.990,0.628,1.089,0.632,1.286,0.626],[1.826,0.612],[1.740,0.572,1.740,0.526,1.779,0.413],[1.826,0.279,1.845,0.213,1.858,0.140],[1.858,-0.083],[-0.918,-0.045]);word('SLAB 61',-1.560,.985,.042,'#f4f3ee',{slant:1});});},
 ],
 fleetside:[
  // 镀铬玫红白色火舌: three white tongues blown back from the front wheel, lined in gold, a word on the bed.
  ({fill,line,word,both})=>{const W='#f6f3ec',O='#e8b63c';both(()=>{
   for(const [c,k] of [[O,.012],[W,0]]){
    fill(c,[-1.090-k*2,.874],[-1.05,.900+k,-.86,.912+k,-.74,.914+k],[-.50,.930+k,-.20,.905+k,.62+k*3,.868],[.10,.856-k,-.24,.846-k,-.62,.838-k],[-.86,.836-k,-1.04,.846-k,-1.090-k*2,.874]);
    fill(c,[-1.060-k*2,.770],[-1.02,.794+k,-.84,.804+k,-.72,.804+k],[-.50,.812+k,-.10,.786+k,.98+k*3,.752],[.34,.740-k,-.10,.730-k,-.50,.726-k],[-.80,.724-k,-1.01,.740-k,-1.060-k*2,.770]);
    fill(c,[-.990-k*2,.668],[-.96,.686+k,-.80,.692+k,-.70,.692+k],[-.50,.692+k,-.20,.676+k,.50+k*3,.650],[.10,.638-k,-.24,.632-k,-.56,.630-k],[-.76,.630-k,-.95,.644-k,-.990-k*2,.668]);}
   word('MIDNIGHT EXPRESS',2.000,.860,.058,W,{slant:1});});},
  // 镀铬水蓝车侧色带: a white band along the flank above the crease, edged in orange.
  ({line,word,both})=>{both(()=>{line('#f4f1e8',.070,[-1.980,.800],[2.480,.812]);line('#f07a1c',.014,[-1.980,.748],[2.480,.760]);line('#f07a1c',.014,[-1.980,.852],[2.480,.864]);word('CHASER SPEED SHOP',.300,.807,.046,'#0a4a78');});},
 ],
 delivery:[
  // The casting carries nothing but its plate: a word of our own on black.
  ({fill,word,tail})=>{tail(()=>{fill('#141416',[-.156,.570],[.156,.570],[.156,.710],[-.156,.710]);word('ROSIE',0,.652,.066,'#e4dc2c');word('PANEL 34',0,.592,.024,'#e4dc2c');});},
  // The same van in the colours of a shop of our own.
  ({fill,line,word,both,tail})=>{tail(()=>{fill('#141416',[-.156,.570],[.156,.570],[.156,.710],[-.156,.710]);word('ROSIE',0,.652,.066,'#e4dc2c');word('PANEL 34',0,.592,.024,'#e4dc2c');});
   both(()=>{word('RED LINE EXPRESS PARCELS',1.330,1.082,.092,'#141013',{slant:1});word('RED LINE EXPRESS PARCELS',1.322,1.088,.090,'#f7f2e4',{slant:1});line('#f2c22c',.010,[.20,1.024],[2.46,1.024]);word('NO. 34',.500,.700,.105,'#f7f2e4',{slant:1});line('#f2c22c',.007,[.32,.640],[.68,.640]);});},
 ],
 bosshoss:[
  // 016: a black band between two lines along the waist, a small number on the deck.
  ({fill,line,word,both,top,c,X,Y})=>{
   const K='#0c0d0f';
   both(()=>{line(K,.010,[-2.05,.760],[-1.10,.772],[.72,.790]);fill(K,[-2.05,.706],[-1.10,.716],[.74,.730],[.74,.774],[-1.10,.758],[-2.05,.746]);line(K,.010,[-2.05,.692],[-1.10,.702],[.74,.714]);word('SLAB 61',.560,.672,.034,K,{slant:1});});
   top(()=>{c.save();c.translate(X(1.900),Y(0));c.rotate(-Math.PI/2);c.font='900 34px Arial, Helvetica, sans-serif';c.fillStyle='#d8e84a';c.textAlign='center';c.textBaseline='middle';c.scale(1.35,1);c.fillText('016',0,0);c.restore();});
  },
 ],
 vette:['#f4402c','#f2f1ec'].map((R,k)=>
  // 珊瑚红饰带 / 白饰带: a band over the nose that thins out along the crests of the wings, a loop round the dome of the lid.
  ({fill,word,both,top,sides})=>{
   both(()=>word('RENEGADE',-.700,.655,.042,k?'#14161a':'#e8e8e6',{slant:1}));
   top(()=>sides(s=>{
    fill(R,[-2.180,0],[-2.165,s*.500],[-2.110,s*.735],[-1.900,s*.765,-1.500,s*.790,-1.200,s*.745],[-.980,s*.700,-.800,s*.610,-.600,s*.520],[-.620,s*.500],[-.860,s*.560,-1.100,s*.640,-1.300,s*.655],[-1.560,s*.650,-1.700,s*.520,-1.800,s*.360],[-1.850,s*.320],[-1.850,0]);
    fill(R,[-1.560,0],[-1.560,s*.150],[-1.500,s*.212],[-.660,s*.262],[-.660,s*.205],[-1.400,s*.150],[-1.440,s*.110],[-1.440,0]);
   }));
  }),
 camaro67:[
  // 全镀铬黑红双条 20: black bands lined in red over bonnet and tail, a red line above a black sill, a number in a ring.
  ({fill,line,word,disc,both,top,sides})=>{
   const R='#dc1c14',K='#0c0d0f';
   both(()=>{fill(K,[-1.02,.10],[1.02,.10],[1.02,.500],[-1.02,.500]);line(R,.018,[-1.02,.510],[1.02,.510]);
    disc(R,-.060,.640,.146);disc('#f6f6f3',-.060,.640,.132);word('20',-.060,.636,.150,K,{squash:.80});
    word('RED LINE',-.060,.815,.036,K);word('2002',-.300,.640,.050,K,{squash:.8});word('2022',.180,.640,.050,K,{squash:.8});
    // a flame blown back over the wing
    fill('#f4f4f0',[-.900,.620],[-.800,.690,-.720,.705,-.560,.690],[-.640,.676],[-.560,.664,-.560,.660,-.530,.646],[-.640,.642],[-.600,.622,-.590,.616,-.570,.604],[-.740,.590,-.830,.600,-.900,.620]);
    fill(R,[-.880,.624],[-.800,.678,-.730,.692,-.620,.684],[-.690,.668],[-.620,.660,-.600,.658,-.580,.648],[-.690,.636],[-.650,.624,-.640,.620,-.630,.612],[-.740,.602,-.820,.608,-.880,.624]);
    word('HELIOR',1.960,.800,.036,K);word('VELTRIX',2.000,.745,.042,R,{slant:1});word('SLAB 61',1.980,.695,.032,K);});
   top(()=>sides(s=>{for(const [a,b,x0,x1] of [[-1.990,-.560,.075,.440],[1.800,2.350,.075,.440]]){
    fill(R,[a+.03,s*x0],[b,s*x0],[b,s*x1],[a+.03,s*x1],[a,s*(x1-.03)],[a,s*(x0+.03)]);fill(K,[a+.045,s*(x0+.015)],[b-.014,s*(x0+.015)],[b-.014,s*(x1-.015)],[a+.045,s*(x1-.015)],[a+.015,s*(x1-.040)],[a+.015,s*(x0+.040)]);}}));
  },
  // 镀铬海蓝黑条: a black band round the nose, a line along the waist.
  ({fill,line,both,top,sides})=>{
   const K='#0c0d0f';
   both(()=>{line(K,.016,[-1.98,.742],[2.0,.770]);line(K,.050,[-1.98,.700],[2.0,.728]);});
   top(()=>sides(s=>fill(K,[-2.02,0],[-2.02,s*.90],[-1.86,s*.90],[-1.86,0])));
  },
 ],
 snova:[['#ffd60a','#ff7a1a','#e8241c'],['#f4efe2','#e8b23a','#101114']].map(([Y,O,R])=>({fill,both,tail})=>{
  both(()=>{fill(Y,[-2.4,.704],[.66,.704],[2.7,.686],[2.7,.738],[.66,.722],[-2.4,.722]);
   fill(O,[.640,.728],[2.7,.746],[2.7,.796],[.96,.780],[.84,.778,.76,.756,.640,.728]);fill(R,[.860,.786],[2.7,.804],[2.7,.856],[1.16,.840],[1.02,.838,.94,.814,.860,.786]);});
  tail(()=>{fill(Y,[-.790,.688],[.790,.688],[.790,.736],[-.790,.736]);fill(O,[-.790,.746],[.790,.746],[.790,.794],[-.790,.794]);fill(R,[-.790,.804],[.790,.804],[.790,.854],[-.790,.854]);});
 }),
 kawabug:['#f4f4f0','#f0e2c0'].map(c=>
  // 白腰 / 奶油腰: the doors and the sides around them in a pale colour, between the wings, the waist line and the sill.
  ({fill,both})=>{
   both(()=>fill(c,[-.612,.165],[-.655,.300],[-.712,.440],[-.795,.578],[-.880,.668],[-.990,.752],[1.045,.752],[.985,.668],[.905,.555],[.838,.400],[.775,.253],[.735,.165]));
  }),
};
