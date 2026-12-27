# 橘宝快逃 CHASE

橘猫“橘宝”踩着滑板、在同向车流里超车，逃离巨型扫地机器人的 3D 跑酷小游戏。纯前端（WebGL / [three.js](https://threejs.org/) + Web Audio），打包成一个 JS 文件，没有图片和音频文件：角色、街道、贴图、音效和音乐都是代码实时生成的。手机（iOS / Android / 微信内置浏览器）和电脑都能玩。

[橘宝快逃原版](https://chase.hackx64.eu.org/chase/) 已移至 `/chase/`。[首页](https://chase.hackx64.eu.org/) 和 [/f1/](https://chase.hackx64.eu.org/f1/) 均直接显示 FORMULA 26，[/x/](https://chase.hackx64.eu.org/x/) 是夜班特快。只需维护 `public/`：每次部署前 `scripts/site.mjs` 自动生成 `dist/`（根首页，加上按内容哈希的模块地址）。

## 怎么玩

| 操作 | 手机 | 电脑 |
| --- | --- | --- |
| 转向（连续，不分格） | 按住左右拖动 | 按住 ← → 或 A D；点一下挪一小步 |
| 跳（跳上轿车车顶、跳过纸箱） | 上滑，手指不用抬 | ↑、W 或空格 |
| 下铲（钻过长挂车车底） | 下滑，手指不用抬；空中下滑会急降 | ↓ 或 S |
| 暂停 | 右上角按钮 | P 或 Esc |

- 路上的车和橘宝同向，只是慢一些：起步时每秒超过 10 米，后来到 30 米。打转向灯的车会并线，有的快递车会掉纸箱。
- 快递车和大巴只能从旁边超，追尾就结束。轿车能跳上去、从车顶跑过；长挂车能从车底钻过去。
- 绊到轿车、挂车或纸箱，或者横着猛撞车身，会摔一下，扫地机会追上来；5 秒内再摔一次就被吸走。轻轻贴着车身只会擦出火花。
- 吃小鱼干连击加分；贴身超车、最后一刻闪开算“极限闪避”。
- 绿色猫薄荷：4 秒冲刺，撞飞路上的车，还能甩开扫地机。
- 越跑越快，场景会在晴天街区、黄昏河岸、霓虹夜色和初雪小镇之间轮换。

调试参数：`?seed=123` 固定关卡，`?bot=1` 让自动驾驶来跑，`?q=low` 低画质（关抗锯齿，1 倍像素）。画面卡的时候游戏会自动降低渲染分辨率。

## 本地开发

需要 Node 20 以上。

```sh
npm install          # three.js、esbuild 和测试用的 Playwright（都只在开发时用）
npm run watch        # 改 src/ 自动重新打包（另开一个终端跑 npm run dev）
npm run dev          # http://127.0.0.1:8080 是 F1，/chase/ 是橘宝快逃，/x/ 是夜班特快
npm run build        # 打包成 public/js/chase.js 并更新版本号
npm test             # 打包结果是否最新 + 版本号检查 + 逻辑单元测试
npx playwright install chromium && npm run e2e   # 全部浏览器测试（可单跑 e2e:chase、e2e:f1、e2e:screens、e2e:gallery、e2e:perf），截图在 test-results/screens
```

橘宝快逃的源码在 `src/`，改完运行 `npm run build`，把生成的 `public/js/chase.js` 一起提交。打包后会给 `chase/index.html` 里的脚本地址加上内容哈希（`?v=...`），这样 `/js/*` 可以永久缓存，发新版时浏览器又能立刻拿到新文件。CI 会检查打包和版本号有没有漏。

F1 和夜班特快不用打包。源码里的 `?v=数字` 只要求同一文件处处一致，**改文件不必再手动加号**：部署时 `scripts/site.mjs` 把每个模块和样式的 `?v=` 换成内容哈希，浏览器长期缓存，只重新下载改过的文件；F1 页面还会列出全部模块（modulepreload），手机一次并行取完。

浏览器测试在无头 Chromium 里用软件渲染 WebGL（SwiftShader），帧率远低于真手机，所以测试按游戏内时间等待；性能测试检查的是绘制次数、三角形数和每帧 JS 耗时。

## 目录

```
src/
  logic.js         游戏规则：赛道、车流生成、碰撞、计分（纯函数，可在 Node 里测试）
  world.js         3D 画面：弯曲世界着色、街景、车流、橘宝、扫地机、镜头、灯光、粒子
  models.js        用基本几何体拼出的原创模型
  tex.js           代码生成的贴图（路面、毛皮、纸箱、楼面……）
  art.js           场景配色和标题画面的猫脸
  audio.js         Web Audio 合成音效和音乐
  swipe.js         手指轨迹变成转向、跳、下铲（纯函数）
  main.js          输入、界面、音效和主循环
public/            三个游戏的静态文件
  chase/           橘宝快逃的页面、界面和样式
  js/chase.js      橘宝快逃的打包结果（npm run build 生成，要提交）
  f1/              FORMULA 26（也是首页）
  x/               夜班特快
  _headers         缓存和安全响应头（Cloudflare 读取）
scripts/           build.mjs（打包）、stamp.mjs（橘宝快逃的版本号）、site.mjs（由 public/ 生成要发布的 dist/）、serve.mjs（本地服务器）、verify-live.mjs（部署后核对线上版本）
tests/             单元测试和浏览器测试
```

## F1 访问统计

在 `public/f1/index.html` 的 `data-ga-id` 填写 GA4 网站数据流的衡量 ID（`G-…`），留空即停用。正式站 `/` 与 `/f1/` 共用同一数据流，按实际访问路径区分页面。标签异步加载，关闭 Google Signals 和广告个性化信号。本地调试、原版跑酷和夜班版均不加载标签。发布后可在 GA4 实时报告中核对页面访问。

## 部署到 Cloudflare

整个站点由 Worker `chase` 提供 `dist/` 下的静态文件（Wrangler 部署前运行 `scripts/site.mjs` 由 `public/` 生成）。自定义域名由 `wrangler.jsonc` 管理。

GitHub Actions 需要仓库密钥 `CLOUDFLARE_ACCOUNT_ID` 和 `CLOUDFLARE_API_TOKEN`。推送到 `main` 后，单元测试、五组并行的浏览器测试和 Wrangler 预检都通过才会部署，部署后核对四个页面是不是这一版；期间 `main` 又有新提交时，旧提交不再部署，免得盖掉新版。也可以在 Actions → CI 选择 `main` 手动运行。拉取请求只做测试和预检。

## 橘宝快逃 X · 夜班特快

- [开玩 /x/](https://chase.hackx64.eu.org/x/)：独立的 Canvas 2D 夜行模式，不更改原版渲染、玩法或记录。
- 左右滑动（一划换一道）、触屏按钮、方向键或 A/D 换道。六条鱼干触发 3 秒冲刺。同一北京时间日期内的街道固定；个人最好成绩只保存在当前浏览器。
- 源码 `public/x/`，随现有 Worker 静态发布，无需额外打包、账户或第三方资源。

## FORMULA 26 /f1

[打开方程式赛车](https://chase.hackx64.eu.org/f1/)（非官方）。与原版、/x 独立，文件在 `public/f1/`，ES 模块直接发布、无需打包、零运行时依赖，不下载任何图片或音频。手机和电脑都能玩。

**加到手机桌面**：车库底部「加到手机桌面」。安卓浏览器直接弹出安装；iPhone 用「分享 → 添加到主屏幕」；微信里先在浏览器打开。从图标打开是全屏（`app.webmanifest`、`install.js`）。

**模式**：正赛（8 车，2/3/5 圈，对手难度四档，可选发车位）、真实正赛（排位 + 5/8/12 圈）、计时赛（单圈，带幽灵车）。赛道：蒙扎、银石、上海、斯帕。

- **赛车与涂装**：2026 规则的原创程序模型（`car.js`，近处约 2.4 万三角形，三级细节）：最大轴距 3.4 m、车宽 1.9 m、18 英寸轮毂配较窄轮胎、光环、取消下梁翼（beam wing）、可动的前后翼襟翼（直道低阻模式时真的打开），方向盘与前轮随动。11 支车队按 2026 赛季发布配色重绘分色、车号与部分赞助标识（简化重绘，`liveries.js`）；车漆有金属颗粒和清漆，碳纤维为斜纹。车库「看涂装」在摄影棚灯光下查看（顶部长柔光箱、渐变墙面、两侧灯管，反光带随车身走），有车头/侧面/尾翼/俯视四个角度。
- **名车车库**收录法拉利 F40、奥迪 quattro、斯巴鲁 22B、AMG GT Black Series、福特野马 Shelby GT500 Code Red、RWB 保时捷 930、日产 Skyline GT-R R34、55 年雪佛兰 Bel Air Gasser、Datsun 510 赛车版、兰博基尼 Countach LP500 S、奔驰 300 SL 鸥翼、大众 T1 Drag Bus、粉色女武神涂装的本田 S2000、宝马 M3 E30、本田 NSX、大众 Golf GTI Mk1、日产 Skyline GT-R R32、达特桑 240Z、保时捷 911 Targa Turbo、奥迪 Sport quattro S1、日产 720 King Cab、庞蒂亚克 J2000、道奇挑战者 SRT Demon 170、福特 F-100、谢尔比 Cobra 427 S/C、AMC Javelin AMX、雪佛兰 Fleetline、福特 Bronco、帕加尼 Huayra R、法拉利 312 P、大众 T1 Rockster、雪佛兰 Nova SS、保时捷 959、日产 Skyline H/T 2000GT-R、马自达 RX-7 R1、法拉利 499P Modificata、法拉利 330 P4、丰田 Supra、本田 Integra Type R、宝马 M3 LTW E36 和捷豹 E-Type。车身按截面逐段建模，提供五档细节，展车控制在 6.7 万个三角形以内（能打开的 RLC 车连同里面的机舱、座舱或底盘在 8 万以内）（`roadmodels.js`）。截面和车顶曲线先做曲率连续的平滑，车灯、格栅和风道按正视图轮廓绘制后贴到车身曲面上，车门和机盖接缝是贴着曲面的细带，远看不会碎成虚线。选车列表把 RLC 车按发售年份分组；「同场名车」平时只显示几台和已选的车，点「更多」展开全部。2026 年起加入的车按文件分开，选中、加入正赛或上次开过时才下载（`roadload.js`）；名车可以自己开，也可以通过「同场名车」加入正赛，赛后对比成绩。名车没有 ERS，不能进站。
  - 在 WebGL 2 的「看涂装」里可以拖动环视并切换配色。F40、quattro、22B 和 AMG 各有四款纯色与原创涂装（F40 和 22B 里各有一款 RLC 电镀漆），野马有三种电镀色，其余二百九十二辆车各有四种漆面（多数是电镀透明漆，J2000、312 P 等几辆也有实色漆），共 1181 款（`roadpaint.js`：颜色、金属颗粒、珠光、清漆锐度和哑光膜逐款设定）。浏览器分别保存每辆车的选择，比赛沿用该配色。WebGL 1 简化版使用默认配色。
  - 野马的外形参考美泰 RLC 2022 GT500 Code Red [靛蓝版](https://creations.mattel.com/products/hot-wheels-rlc-2022-ford-mustang-shelby-gt500-code-red-jjy59)和[钛灰版](https://creations.mattel.com/products/hot-wheels-rlc-22-ford-mustang-hwf05)。透明色漆下模拟金属镀层，换成钛灰或熔岩红时轮圈和座椅也会一起换。「开机盖」可以查看双涡轮 V8，比赛时机盖保持关闭。
  - 伏牛 OXBOW（`roadbot.js`，分组「本站原创」）：本站自己设计的变形牵引车，名字、外形、配色和数据都是虚构的，不对应任何小车、真车或动画角色。在「看涂装」里点「站起来」：方正的平头驾驶室上半截滑到车架上当胸甲，下半截分成两条腿着地，卧铺厢对半打开、放下来变成手臂，牛角头盔从车尾伸出来。动作写在 `shaders.js` 的 `robo`，只有 WebGL 2 的展示模型能变形，比赛里始终是卡车。
  - **风火轮展会车**自成一组（`roadconv-registry.js`）：洛杉矶收藏家大会（1998 年起）和全美收藏家年会（2001 年起）的限定车，按展会年份分组，每辆写明哪一届、什么身份、限量多少。车库里原有的 53 辆展会车归到这一组，另外每辆展会车从同型的车出发，按实物照片改车身、轮毂、车窗和车厢配件，再画自己的一款涂装（`roadconv-a.js` 起，画具在 `roadconv-kit.js`）；开大会用得最多的厢式 Drag Bus 有自己的车身（`roadconv-bus.js`）。商标、赞助商图案和角色形象不照搬，换成原创图形和普通字体；照片没拍到的一面是推测。原有的 53 辆也对照展会实物照片重画过车身、轮毂和第一款涂装（`roadhouse.js`、`roadreform.js`、`roadconv-own.js` 是它们共用的零件）。清单数据在 `roadconv-data.js`，随列表载入；涂装和车身改动选到那辆车时才下载。
  - 二百九十三辆 RLC 车都能在「看涂装」里打开，开启方式照美泰商品页对实车模型的描述（`roadopen.js`）：[930](https://creations.mattel.com/products/rlc-porsche-930-jlj20) 掀起带尾翼的后盖，露出风冷水平对置六缸；[R34](https://creations.mattel.com/products/hot-wheels-rlc-nissan-skyline-gt-r-r34-hwf14) 和 [Datsun 510](https://creations.mattel.com/products/rlc-datsun-510-hwf23) 开机盖；[55 Gasser](https://creations.mattel.com/products/rlc-cxclusive-118-candy-striper-crowdfund-hnl28) 开车门（依据 1:18 版）；[Countach](https://creations.mattel.com/products/rlc-exclusive-lamborghini-countach-lp500-s) 开剪刀门；300 SL 开鸥翼门；[Drag Bus](https://creations.mattel.com/products/rlc-selections-volkswagen-drag-bus-hwf24) 整个车身向前掀起，露出底盘和 V8；[M3](https://creations.mattel.com/en-ch/products/rlc-exclusive-1991-bmw-m3-jjy68) 开车门；[Golf GTI](https://creations.mattel.com/en-gb/products/rlc-exclusive-volkswagen-golf-jjy63) 开机盖；[NSX](https://creations.mattel.com/products/rlc-exclusive-1994-acura-nsx-jjy73) 的车模没有可开部件，掀起后窗露出横置 V6 是游戏加的；R32、240Z 和 S1 开机盖，911 Targa 开后盖，King Cab 的货厢带着音箱墙向后翘起，J2000 的车头和车身分成两半翻开，露出管架和 V8；Demon 和 F-100 开机盖，Cobra 的机盖从后沿掀起；[Nova SS](https://creations.mattel.com/products/rlc-exclusive-selections-1972-chevy-nova-ss-jlx17) 整个车头向前掀起，[959](https://creations.mattel.com/products/rlc-exclusive-selections-porsche-959-jlx18) 开后盖，[Skyline H/T](https://creations.mattel.com/products/rlc-exclusive-1972-skyline-ht-2000gt-r-jkc01) 和 [RX-7](https://creations.mattel.com/products/hot-wheels-rlc-exclusive-1993-mazda-rx-7-r1-jkc06) 开机盖，[F40](https://creations.mattel.com/products/hot-wheels-rlc-exclusive-ferrari-f40-jjy72) 的前后盖同时掀开，[Impreza](https://creations.mattel.com/products/rlc-exclusive-98-subaru-impreza-wrx-sti-jjy62) 开机盖；[499P Modificata](https://creations.mattel.com/products/hot-wheels-x-ferrari-heritage-set-jdk37) 的后舱盖和车模一样可以整块取下，露出黄色机舱盖、变速箱和红色减振器；P4 的车模没有可开部件，掀起后车身是游戏加的；King Kuda、Heavy Chevy、TNT-Bird 和 Light My Firebird 的车模没有机盖，露着增压 V8，能打开的车门是游戏加的；Rocket Oil 的外壳和车模一样向前翻起，露出油罐、软管卷盘和泵；'64 GMC Panel 的尾门向上掀起，车厢里载着一辆雪地摩托；DeLorean DMC-12 和车模一样开鸥翼门；'64 GTO 和 Studebaker Champ 开车门、993 GT2 连尾翼掀起后盖、Long Gone 和 Convoy Custom 向前翻起机盖、Drag Dairy 掀起尾门，'58 Belvedere 和 '71 El Camino 开车门、'34 Airflow 掀起机盖、'76 Greenwood Corvette 向前翻起机盖、Haul of Flame 掀起尾门、'64 Dodge 330、Breakaway Bucket 和 Maxi Taxi 开车门、'83 Silverado 4x4 和 Custom AMX 开机盖、'77 Firebird Funny Car 照真车的样子以车尾为轴掀起整个车壳、'65 Galaxie、'69 Mustang 和 '92 Mustang 开机盖、Porsche 917K 掀起后车身、VW Drag Beetle 翻开前盖、Ramblin' Wrecker 升起拖臂、Honky Tonk、1932 Ford Vicky 和 T-Totaller 掀起车身、1936 Ford Coupe 、3-Window ’34、’40 Ford 和 Swoop Coupe 开后备箱，T-Bucket 掀货斗盖、Purple Passion Woody、Continental Mark III、Custom Otto、'71 Maverick Grabber、'52 Hudson Hornet、'49 Merc、'71 Plymouth GTX、'85 Camaro IROC-Z 、Mighty Maverick、'55 Chevy Panel 和 '57 Buick 开机盖、'65 Mercury Cyclone、Tail Dragger、Show-Off、Baja Bruiser 和 Blown ’34 Ford 开车门、'66 Dodge A100 开侧面对开门、Double Vision、Golden Arrow 和 Noodlist 掀起座舱罩、Dump Truck 翻起车斗、1931 Ford Woody、Mob Rod 和 Ambulance 掀起尾门、VW Drag Truck 掀起货斗盖，1957 福特雷鸟、2001 年 MINI 和 School Busted 校车掀起机盖，1935 礼宾车和 1934 帕卡德的机盖从中间向两边翻开，Beatnik Bandit 的泡泡顶向前掀起，Hot Heap 掀起尾箱盖，'50s Chevy Truck 和 Beach Bomb Pickup 掀起货斗，Sand Crab 掀起后盖，’56 Flashsider 开车门，Beach Bomb Too 掀起尾门，Deora II 掀起货台，Barracuda Funny Car 翻起整个车壳，The Demon 掀起车身，VW Bug 敞篷开后盖，GMC 六轮房车打开侧门，Bye-Focal 掀起透明机盖，Whip Creamer 和 Whip Creamer II 的玻璃车顶向后滑开，’68 Cougar、’56 Chevy、’62 Corvette、’69 Super Bee、’70 Monte Carlo 和 Gangster Grin 开机盖，’65 大众 Fastback 开前盖，Gremlin Grinder、Nitty Gritty Kitty 和 Open Fire 开两侧车门，多窗巴士开右侧对开门，’64 Falcon Sprint、Classic Nomad、’67 GTO、Sugar Caddy、Duster Thruster、1980 El Camino 和 ’70 Camaro RS、’59 Eldorado、Chief's Special、’69 GTO、Hot Bird、’65 Mustang、’69 Firebird、’70 Torino、Karmann Ghia、’56 Nomad、Purple Passion、Amazoom、’70 Road Runner、’70 Superbird、’65 GT350、’68 El Camino、Purple Passion 敞篷版、凯迪拉克 Fleetwood 长车、’37 Ford Woody、’51 Merc、’68 Nova、’50 Buick Woody、So Fine、’34 Ford Delivery、’65 Corvette、’67 Charger、’63 Split Window、’71 Charger、’56 Ford Panel、’40s Woodie、’58 Apache、Shoe Box、Evil Twin、Watson Roadster 、’88 Wagoneer 、’70 Blazer 、’56 Ford Truck 、’69 Chevelle 、’70 Hemi Challenger 、’70 Charger 、’84 Mustang SVO 、510 Wagon 、’70 Power Wagon 、’63 Coupe DeVille 、’57 Nomad 、’55 Chevy 、Blings Escalade 、London Cab 、Captain America 主题肌肉车 开机盖，Baja Bug 开前盖，Hyper Mite 座舱盖向前翻开，Surf Crate 掀起车身，Twin Mill 掀座舱盖，Käfer Racer 开后盖，1929 Pickup 掀起木屋，Sentinel 400 掀起后排顶盖，Mutt Mobile 掀起犬笼，Deora 掀开风挡，’59 Cadillac Funny Car、Challenger Funny Car、Double Demon、S'Cool Bus 和 Funny Money 掀起车身，Turbine Time、Buick Grand National、Bone Shaker 和 Evil Weevil 前掀机盖，Red Baron 掀起头盔，’38 Ford COE 打开厢门，A-OK、Deco Delivery、Kool Kombi 和 Baja Breaker 开尾门，Tow Truck 抬起吊臂，Race Truck 掀起车尾盖板，Ramp Truck 抬起跳板，Vending Truck 翻开两侧货柜，Billboard Truck 掀起车厢，Pit Crew Car 和 Tri-Baby 掀后盖，Rocket-Bye-Baby 掀起玻璃座舱罩，Classic Cord 掀起棺材形机盖，Mountain Goat 掀起货斗盖，Cement Mixer 抬起搅拌筒，福特 J-Car 掀起整片车尾，Superfine Turbine 和 Ice ‘T’ 掀起驾驶室，Rodger Dodger、Poison Pinto、Super Van 和 Large and In Charger 打开两侧车门，'70 Camaro 和 '69 Charger 滑稽车掀起整个车壳，1951 福特 F-1 大脚皮卡开机盖（车模本身是一体的，这个动作是游戏加的），1971 Olds 442、1968 Dart、SS Express、1966 GTO 旅行车、1957 Chevy 和 1967 Olds 442 开机盖，Dairy Delivery 和 Hiway Hauler 打开两扇尾门，都没有查到车模有这样的可开部件（Maxi Taxi 的 1971 年原版开的是机盖），是游戏加的。先建好关着的车，再沿门缝切开三角形，给活动件装上铰链（着色器里的 7 到 10 号部件）。只有最高一档网格能打开，比赛中始终关着。机舱、座舱和底盘是示意，铰链位置是估计
  - RWB 930 照美泰 RLC 的[青金版](https://creations.mattel.com/products/hot-wheels-rlc-exclusive-rwb-porsche-930-jjy69)和[橙色版](https://creations.mattel.com/products/rlc-porsche-930-jlj20)以及实车对着做（`roadclub.js`）：环形宽体轮拱、贴胶带的圆灯、托盘式尾翼、三出白排气和车窗后的防滚架。漆面是电镀底加透明色漆，暗处透色、亮处见金属；青金和墨黑两款会换轮圈颜色。车上的字是虚构词。
  - R34 照美泰 RLC 的[酒红版](https://creations.mattel.com/products/hot-wheels-selections-car-2-hwf25)和[变色版](https://creations.mattel.com/products/hot-wheels-rlc-nissan-skyline-gt-r-r34-hwf14)以及实车对着做：带百叶出风口的碳纤机盖、方正的外扩轮拱、前铲、四个圆尾灯和双脚架尾翼。紫蓝变色漆随角度从紫转蓝；夜行金橘是原创涂装。
  - 55 Gasser 照美泰 RLC 的[粉白版](https://creations.mattel.com/products/hot-wheels-rlc-2025-la-convention-car-gasser-jcp37)对着做：高车头和直前桥、没有机盖的机舱、罗茨增压 V8 和双化油器、翼子板里伸出的排气、镀铬横梁和圆罐、红线胎。它按直线加速赛齿比，起步很猛，约 222 km/h 就到红线。
  - 后四辆在 `roadicons.js`，造型依据公开的原车尺寸，配置参考美泰 RLC 的商品说明：
    - [Datsun 510](https://creations.mattel.com/products/red-line-club-exclusive-71-datsun-510-jjy57)：四圆灯、铆接轮拱、深前唇、金色四辐轮圈和橙色防滚架，动力按 1971 年 Trans-Am 赛车的 190 hp。
    - [Countach LP500 S](https://creations.mattel.com/products/rlc-exclusive-lamborghini-countach-lp500-s)：楔形车身、NACA 风道、肩部进气箱、五圆孔轮圈、百叶发动机盖和尾翼。
    - [300 SL](https://hotwheels.fandom.com/wiki/%2755_Mercedes-Benz_300_SL)：机盖双鼓包、轮眉、侧面镀铬风道和开到车顶的鸥翼门缝。
    - [T1 Drag Bus](https://creations.mattel.com/products/rlc-selections-volkswagen-drag-bus-hwf24)：对开前风挡、V 形车头、车顶小窗和卷篷，后舱是看得见的增压 V8，两束排气从尾部伸出。
  - 本田 S2000 对应 2023 年[风火轮 NFT Garage 速激系列](https://creations.mattel.com/products/hot-wheels-nft-fast-furious-hxx84)的兑换版实体车（[HWW93](https://hotwheels.fandom.com/wiki/Virtual_Garage)）：粉色 Spectraflame 漆。车身比例、硬顶和小后窗、一体式尾翼、双层前唇、网状轮圈和涂装构图都按 NFT 卡面图和同款车模的实拍照片量取；车侧人物、羽毛、涂鸦线条和车顶花纹由代码重新绘制（`roadmural.js`），不含厂标和文字；另有素粉、明黄和夜樱女武神三款。「开机盖」可以看到机械增压四缸，这是游戏加的，查到的车模资料没有提到开启结构。
  - 2026 年发售的二十二辆在 `road26.js`、`road26b.js` 到 `road26h.js` 和 `roadpaint26.js`，对照美泰商品页的实物图量比例，默认漆面就是 2026 年的发售配色：
    - M3 E30：前倾车头和四圆灯、方正轮拱、五组双辐金色轮圈、高脚尾翼、棕色内饰，电镀青橄榄漆。
    - NSX：升起并点亮的跳灯、黑色机盖和车顶、门后侧进气口、贯穿尾灯和低尾翼，电镀湛蓝漆。
    - Golf GTI：蓝底橙色轮拱和侧裙、白色八辐轮圈、天窗、橙框格栅，机舱里是四个朝前的进气喇叭口。车侧的号码、圆标和小字是原创图案，没有照搬赞助商标志。
    - R32：碳纤维机盖和前唇、四圆尾灯、直角尾翼、凸字胎侧，电镀岩灰漆。
    - 240Z：铆接宽轮拱、泪滴形灯罩、后窗百叶、黑色鸭尾和金色轮圈，水蓝漆配号码 24；另有镀铬追逐版。
    - 911 Targa：可拆车顶、三道槽的防滚箍、环绕后窗、茶盘尾翼，电镀古铜漆；另有镀铬追逐版。
    - Sport quattro S1：六盏长距离灯、铆接宽体、门后百叶风口、高大的白色尾翼，蓝白车身上一条金白红彩带从车尾一直落到前唇。
    - 720 King Cab：贴地的加长驾驶室皮卡，货厢顶盖做成一体，蓝紫变色漆上画着浅蓝飘带。
    - J2000：窄前轮、超宽后轮、悬空的机盖进气箱和尾部降落伞包，黄到红的渐变实色漆配彩色条纹。
    - Demon 170：外扩轮拱、带大进气口的黑机盖、黑车顶和鸭尾、尾部降落伞包，正看橙红、侧看粉色的变色电镀漆。
    - F-100：货厢和驾驶室一体的低趴皮卡，腰线以上米白、车顶和驾驶室后部湖水蓝，腰形孔轮圈配细白圈胎。
    - Cobra 427 S/C：敞篷座舱、镀铬风挡框和透明侧挡板、驾驶位防滚架、车侧排气，红漆配白色双条纹；座舱里有仪表、木方向盘和两张桶椅。
    - Javelin AMX：架高在车桥上的街头怪兽，蓝、白、红三段斜分色，镀铬增压 V8 穿出机盖，后面是桁架拉杆和大尺寸后胎；车门是游戏加的开启方式。
    - Fleetline：贴地的溜背车，金色车身配棕红车顶，前后翼子板单独成形，后轮藏在裙板里，金色轮圈配白圈胎；车身前部抬起，露出车架和液压悬挂。
    - Bronco：红漆配米白硬顶和轮拱，方正车身、圈灯黑面罩、带凸块的越野胎和尾门备胎，开门能看到米白内饰。
    - Huayra R：隆起的前后翼子板、贴近车身的座舱、一直连到车尾的碳纤脊线、白色翼梢的高尾翼、中央四出排气和三色旗，电镀珍珠银漆；后舱盖掀起，露出 V12 和白色排气管。
    - 312 P：1969 年的敞篷原型车，前后四个高翼子板夹着低矮的双座座舱，正红实色漆配 1 号圆牌、哑金轮圈；整个后车身掀起，露出进气喇叭和四根白色排气管。
    - T1 Rockster：圣诞版越野皮卡，红白车身架在拖拉机花纹的大轮胎上，货厢侧板画着礼物，车斗里斜放备胎；车身向前掀起，露出车架、绿色减振弹簧和水平对置发动机。
    - Nova SS：低趴的街头直线加速车，窄前轮配超宽后轮，电镀水蓝漆压白色双条纹；整个车头连翼子板一起向前掀起，露出 V8 和管架。
    - 959：一体成形的宽后翼子板和环形尾翼、斜置圆灯、车侧和车尾的百叶风口、金色轮圈，电镀深紫漆；后盖连尾翼掀起，露出双涡轮水平对置六缸。
    - Skyline H/T 2000GT-R：粉色电镀漆配白色轮拱、侧裙和保险杠，翼子板后视镜、粉圈轮胎和小尾翼；白色机盖从车头一侧翻开，露出直列六缸。
    - RX-7 R1：圆润的低矮车身、小鼓包车顶、一体式弓形尾翼和圆尾灯，粉色到橙红的变色电镀漆；机盖下是双涡轮转子发动机。
  - 其他年份的法拉利在 `road25.js`：
    - 499P Modificata：对照 2025 年法拉利传承套装的实物图量比例。贴地的前铲、翼子板顶上的开口、单座气泡舱、黑色鲨鱼鳍和双层尾翼，电镀红漆压意大利三色宽带和 24 号；两块大端板上的三个斜窗是真的镂空。同套装的 25 号 312 P 做成了 312 P 的一款漆面。
    - 330 P4：对照 2003 年会员网站 Super Chromes 系列（12,500 辆）的实拍图。高耸的翼子板、环绕式前风挡、透明后舱盖下能看到 V12，镀铬车身画着红白条纹和黑色笔触，配红线胎。
  - 2025 年发售的其他车在 `road25b.js`，同样对照美泰商品页的实物图：
    - [Supra](https://creations.mattel.com/products/rlc-exclusive-1997-toyota-supra-jcp14)：圆润的宽肩车身、可拆车顶的接缝、高拱形尾翼和一体灯罩下的四圆尾灯，电镀翡翠绿漆；机盖下是红色饰罩的双涡轮直列六缸。
    - [Integra Type R](https://creations.mattel.com/products/hot-wheels-rlc-exclusive-1995-honda-integra-type-r-jcp06)：细长大灯、白色六辐轮圈和弓形尾翼，电镀钴蓝漆；机舱里横置蓝色缸盖罩的四缸和一根塔顶拉杆。
    - [M3 LTW](https://creations.mattel.com/products/rlc-1995-bmw-m3-ltw-jcp08)：黑色防擦条、托盘式前唇、箱形尾翼和双排气，电镀熔金橙漆；机舱里是六根外露进气歧管的直列六缸。
    - [E-Type](https://creations.mattel.com/products/rlc-exclusive-1964-jaguar-e-type-hgk82)：长车头、带罩圆灯、镀铬保险杠和密辐条轮圈，电镀深绿漆配棕褐内饰；整个车头向前掀起，露出方管车架和三化油器直列六缸。
    - [2006 BMW M3](https://creations.mattel.com/products/hot-wheels-rlc-2006-bmw-m3-jcp11)（`road25c.js`）：外扩轮拱、机盖鼓包、双圆大灯和四出排气，电镀红漆压三色斜条和 3 号板；进气格栅跟着机盖一起掀起，机舱里是蓝色管路和红色塔顶拉杆。
    - [GT40 Mk II](https://creations.mattel.com/products/hot-wheels-rlc-ford-gt40-jcp28)（`road25c.js`）：铆钉车窗、车顶鼓包、两只立式进气斗和网孔尾板，亮黑漆配银色双条、2 号白圆和金色轮圈；整个车尾绕后下沿向后掀起，露出 V8。
    - [Charger R/T](https://creations.mattel.com/products/hot-wheels-rlc-1969-dodge-charger-rt-jcp32)（`road25d.js`）：横贯车头的格栅、收腰车身、白色车顶和从车顶延到尾箱的两片侧翼，电镀粉漆；机盖下是大排量 V8。
    - [Mustang SVT Cobra R](https://creations.mattel.com/products/rlc-exclusive-2000-ford-mustang-svt-cobra-r-jcp10)（`road25d.js`）：大前铲、机盖鼓包百叶、后轮前的侧进气口、高尾翼和侧出排气，电镀红漆配白色五辐轮圈。
    - [GMC Typhoon](https://creations.mattel.com/products/rlc-gmc-typhoon-jcp13)（`road25e.js`）：下半截是一整片缎面护板，轮拱处鼓起一圈，电镀苹果红漆；机舱里是涡轮增压 V6 和黑色进气管。
    - [454 SS 皮卡](https://creations.mattel.com/products/rlc-1990-chevy-454ss-jcp12)（`road25e.js`）：低趴单排座皮卡，双层大灯、机盖鼓包和条纹货斗，电镀青漆压蓝紫彩带；机盖和尾门一起打开，尾门内侧有压花。
    - [Toyota SR5 4WD](https://creations.mattel.com/products/rlc-exclusive-81-toyota-sr5-4wd-jcp20)（`road25f.js`）：高底盘四驱皮卡，外扩轮眉、货斗防滚架、带黄罩的顶灯、天窗、板簧和越野胎，电镀蓝漆配白色车头和金色折线彩带；机盖下是黑色直列四缸。
    - [1959 Brookwood](https://creations.mattel.com/products/hot-wheels-rlc-1959-chevrolet-brookwood-jcp19)（`road25f.js`）：双门旅行车，蝙蝠翼尾鳍、猫眼尾灯、V 形镀铬条和白胎壁，电镀蓝漆配金边扇贝纹；机盖和尾门一起打开，露出铜色饰条的 348 V8 和浅色行李舱。
    - [Miura P400 SV](https://creations.mattel.com/products/hot-wheels-rlc-71-lamborghini-hwf11)（`road25g.js`）：躺在翼子板上的椭圆大灯、门后百叶、发动机上方的黑色横条和银色门槛，电镀绿漆；车头向前翻、车尾向后翻，露出备胎和横置 V12。
    - [1993 Mustang Cobra R](https://creations.mattel.com/products/rlc-ford-mustang-cobra-jcp24)（`road25g.js`）：方正的掀背车身、深色下裙、琥珀色转角灯和拱形尾翼，电镀影铬漆；机盖下是带三角拉杆的小排量 V8。
    - [1968 Barracuda](https://creations.mattel.com/products/rlc-selections-1-jcp17)（`road25h.js`）：两只圆角格栅、鼓起的轮拱、前铲和尾箱翼片，电镀柠绿漆配黑色车顶和红线胎；机盖下是 340 V8。
    - [70 年代 Tradesman](https://creations.mattel.com/products/hot-wheels-rlc-exclusive-70s-dodge-tradesman-van-jcp23)（`road25i.js`）：短轴距厢式车，水滴侧窗、车顶导流板和侧排气管，电镀铜橙漆压一条原创的花叶纹饰带；右侧两扇门和尾部两扇门一起打开，里面是绗缝内饰。
    - [Jesko Absolut](https://creations.mattel.com/products/rlc-2011-koenigsegg-jesko-r-jcp27)（`road25j.js`）：环绕式风挡、门后楔形进气口、双尾鳍和橙色扩散器竖片，电镀灰钛漆配橙色细线；车门先向外移再竖起来，胎壁上有断续的白圈。
    - [1964 Mercedes-Benz 600](https://hwrlc.com/1964-mercedes-benz-600/)（`road25k.js`）：压低车身的大轿车，电镀钢蓝漆，窗框、轮眉、门槛和前后保险杠都是银色；竖直散热格栅两侧是叠放的立式车灯，机盖中央的折面从格栅角斜着张开到风挡角。四扇车门连同玻璃一起向前打开，里面是黄棕色和黑色的内饰。
    - [McLaren F1](https://creations.mattel.com/products/rlc-mclaren-f1-hgk75)（`road24.js`）：泪滴形座舱、车顶进气口和四出排气，电镀琥珀橙；蝶翼门沿一条斜轴向前上方掀起，里面是中央驾驶位和左右两个后移的座椅。
    - [1969 Camaro SS](https://creations.mattel.com/products/hot-wheels-rlc-exclusive-1969-chevy-camaro-ss-hwf32)（`road24b.js`）：电镀艳粉漆配白色车顶、轮拱后方拖出的折线和三道亮条，机盖下是紫色罩盖的 V8。
    - [1970 Boss 302](https://creations.mattel.com/products/rlc-ford-mustang-boss-302-hwf17)（`road24b.js`）：宽体轮拱、铆钉前唇和车尾黑色翼板，电镀亮黄漆压黑色曲棍条；车模没有标明可开部件，开机盖是游戏加的。
    - [G63 4x4²](https://creations.mattel.com/products/hot-wheels-rlc-mercedes-amg-g-63-4x42-hmy21)（`road24c.js`）：门式车桥、方正的黑色轮眉、车顶行李架和带罩备胎，电镀湛海蓝；车模没有标明可开部件，开机盖是游戏加的。
    - [1964 Impala SS](https://creations.mattel.com/products/hot-wheels-rlc-1964-chevrolet-impala-hwf20)（`road24d.js`）：低趴硬顶双门，后轮半遮，金色细辐条轮和白圈胎；电镀亮红漆配金线和米白车顶。车身能像升起液压悬挂那样前高后低地抬起，露出镀铬车架、V8 和液压缸。
    - [1975 Monte Carlo](https://creations.mattel.com/products/rlc-75-chevy-monte-carlo-hwf19)（`road24d.js`）：前后翼子板各有一道隆起的弧线，竖直格栅夹在两只圆灯之间；电镀蓝绿漆上是深蓝、薄荷绿和白边组成的飘带。开启方式同 Impala。
    - [1969 C-10](https://creations.mattel.com/products/hot-wheels-rlc-1969-chevy-c-truck-hwf22)（`road24e.js`）：短货斗皮卡，车身侧面一整条白色腰板跨过车门；电镀海军蓝漆，货斗盖着同色平盖，五辐轮。整车能像升高悬挂那样平着抬起，同时打开机盖，露出车架、悬挂和 V8。
    - [1964 Power Wagon W200](https://creations.mattel.com/products/hot-wheels-rlc-1964-dodge-w200-power-wagon-hwf09)（`road24f.js`）：升高底盘的四门皮卡，哑光黑车顶、机盖中央黑色筋条和一圈外翻轮眉；开机盖能看到红色 V8 上交叉摆放的两组进气管和金色滤清器。
    - [1952 Power Wagon](https://creations.mattel.com/products/rlc-exclusive-1952-dodge-power-wagon-gxj19)（`road24g.js`）：窄机盖两侧是独立的黑色翼子板，车灯立在上面，车头有绞盘和阶梯形保险杠，货斗铺木板；电镀牛血红漆。像车模那样能从中间扭转车身，前后两半各偏向一边，中间铰接的对开机盖也同时掀起。
    - [1961 Lincoln Continental 敞篷](https://creations.mattel.com/products/hot-wheels-rlc-1961-lincoln-continental-convertible-hmy24)（`road24h.js`）：平直车侧，一条镀铬线从前灯贯到尾灯，香槟色网格车头；电镀黑漆。四扇门像车模那样从中间对开，里面是白色长座椅、黑色打褶坐垫和木纹饰板。
    - [Kawa-Bug 1949 甲壳虫](https://creations.mattel.com/products/rlc-exclusive-kawa-bug-a-49-vw-beetle-hgk76)（`road24i.js`）：分窗后窗、两排散热缝、遮阳板和双层保险杠；电镀海湾蓝配白色车侧。车顶行李架上绑着冲浪板，旁边是冷藏箱和黄箱子。后盖向上开，里面是风冷水平对置四缸和半圆形风扇罩。
    - [保时捷 911（964）街头改装](https://creations.mattel.com/products/rlc-exclusive-magnus-walker-urban-outlaw-porsche-964-hnl26)（`road23.js`）：镀铬薄荷绿配两道铜色条，前翼子板顶上开七道散热缝，古铜色轮辐装在抛光深唇里。带网格进气口的尾翼跟着后盖一起掀开，里面是风冷水平对置六缸。
    - [1971 De Tomaso Mangusta](https://creations.mattel.com/products/rlc-exclusive-1971-de-tomaso-mangusta-hnl22)（`road23b.js`）：镀铬翠绿配黑色前盖和 23 号号码牌，后盖分成左右两片，各带一扇车窗，沿中脊像翅膀一样向上掀开，里面是中置 V8 和变速驱动桥。
    - [66 Super Nova](https://creations.mattel.com/products/rlc-exclusive-66-super-nova-hnl16)（`road23c.js`）：镀铬蓝配黄橙红三色条，没有前盖，机械增压 V8 整台露在外面，车头横着一个绑橙色带子的镀铬罐。前轮细、后轮是宽大的直线赛胎，两扇长车门可以打开。
    - [Custom Camaro（1967）](https://creations.mattel.com/products/rlc-exclusive-custom-camaro-rlc-20th-anniversary-hry34)（`road22.js`）：俱乐部二十周年版，全车镀铬配黑色软质车顶，前后盖两道黑条描红边，门上 20 号圆牌。通宽的点阵格栅、红圈轮胎，前盖打开是全镀铬的大排量 V8。
    - [Custom Corvette（1968）](https://creations.mattel.com/products/rlc-exclusive-custom-corvette-hck29)（`road22b.js`）：亮黑配一道绕过车头、沿翼子板顶收窄的珊瑚红饰带，车尾立着的小后窗夹在两片斜梁之间。前盖像样车一样向前翻起。
    - [Mustang Boss Hoss](https://creations.mattel.com/products/rlc-exclusive-mustang-boss-hoss-hgw16)（`road22c.js`）：镀铬橄榄黄绿的溜背野马，没有前盖，增压 V8 和高进气口露在外面，后窗盖着百叶，车尾是一整块镀铬框的面板。两扇车门可以打开。
    - [41 Willys Gasser](https://creations.mattel.com/products/rlc-exclusive-41-willys-gasser-holiday-car-hgw22)（`road22d.js`）：圣诞版，镀铬红车身配白色车顶，轮拱上的白焰描金边，门上是星星和虚构的字。直桥高高架起，前轮细、后轮宽，整个车头连翼子板向前掀起，露出增压 V8 和烧蓝的排气管。
    - [32 Ford](https://creations.mattel.com/products/rlc-exclusive-32-ford-hgw19)（`road22e.js`）：没有翼子板和机盖的五窗轿跑，镀铬深红，前围上一手扑克牌。高高的散热器壳、六连进气筒、烧蓝的排气头段，车门打开是橙色内饰。
    - [Blown Delivery](https://creations.mattel.com/products/rlc-exclusive-2022-collector-nationals-blown-delivery-hgk65)（`road22f.js`）：镀铬亮粉的厢式车，一条白色翼子板从车头连到车尾，尖底的散热器壳嵌在白色 V 形裙板里。两扇带椭圆窗的尾门可以打开，里面是软包货厢和木地板。
    - [Custom Fleetside](https://creations.mattel.com/products/rlc-exclusive-2022-pink-editions-custom-fleetside-hgk70)（`road22g.js`）：粉色年会版，镀铬玫红配亮白车顶。整张脸是一个镀铬框的黑色大口，机盖鼓包上立着八支进气喇叭。白色货斗盖从后面掀起来，里面是木地板货斗和一只备胎。
    - [Hi-Po Hauler](https://creations.mattel.com/products/rlc-hi-po-hauler)（`road22h.js`）：驾驶室压在前轮上的平头皮卡，镀铬水蓝，白色扇贝从车头绕过两个轮拱。增压 V8 反着装在货斗里，两根喇叭口排气从尾轮上方伸出来。两扇车门可以打开。
  - 2021 年的 RLC 车（文件名从 `road21.js` 起，造型对着美泰的实物照片做）：
    - [Custom Eldorado](https://creations.mattel.com/pages/hwc-drop-custom-el-dorado)（`road21.js`）：1968 年的前驱大轿跑，刀片状的前翼子板伸在格栅前面，隆起的机盖上有两道扁平进气口，白色包覆车顶和车侧白色下摆，电镀玫粉。整块机盖连同前唇从后沿掀起，里面是镀铬罩盖的 7.7 升 V8。
    - [17 Ford Raptor](https://creations.mattel.com/products/hwc-special-editions-17-ford-raptor-hck31)（`road21b.js`）：升高的长行程皮卡，电镀铜棕底上印沙漠迷彩，黑色宽轮拱、蜂窝格栅和八孔轮圈，轮圈外沿一道橙色压环，货斗是带肋的黑色内衬。机盖和尾门一起打开，机舱里是双涡轮 V6。格栅、尾门和风挡上的字换成了虚构词。
    - [1944 Willys MB](https://creations.mattel.com/products/rlc-exclusive-1944-willys-mb-gxj27)（`road21c.js`）：改成岩石攀爬车的吉普，电镀深红，橙色螺旋弹簧和多连杆悬挂把车身高高架起，前杠上有绞盘，车侧绑着铁锹和斧头，驾驶位罩着防滚架。风挡像原车一样向前放倒在机盖上。另有照[橄榄绿版](https://creations.mattel.com/products/hwc-special-edition-1944-willys-mb)配的一款漆。
    - [Thunder Roller](https://creations.mattel.com/products/hwc-special-editions-thunder-roller-gxj26)（`road21d.js`）：平头三轴卡车头，电镀紫配白色腰带和金边，高顶卧铺，一对带菱形网眼罩的直立排气。整个驾驶室连同排气和踏板向前翻，露出绿色的涡轮直六柴油机。车身文字是虚构词。
    - [TV Series Batmobile](https://creations.mattel.com/products/rlc-exclusive-tv-series-batmobile-hck30)（`road21e.js`）：1966 年电视剧里的蝙蝠车，电镀钢蓝，荧光红描边，四片泡形风挡、长尾鳍和车尾的涡轮喷口。机盖从前沿掀起，里面是 7 升 V8。蝙蝠标志换成了自己画的闪电。
  - 2020 年的 RLC 车（同样对着实物照片做）：
    - [Custom Mustang](https://creations.mattel.com/products/rlc-exclusive-custom-mustang)（`road20.js`）：1967 年的溜背野马，前轮小、后轮大，车头压低。电镀奥托蓝，两道浅蓝宽条纹从机盖经车顶一直拉到车尾，尾板整块浅蓝。机盖中间的进气罩开着两个窗口，能看到下面的空气滤清器。机盖从后沿掀起，整个机舱都是镀铬的。
  - 2019 年的 RLC 车（同样对着实物照片做）：
    - Steam Punk Truck（`road19.js`）：六轮拖车，铆钉驾驶室，车门后面露着链条传动箱、镀铬油箱和一堆铜管。电镀橄榄绿配黑色五辐轮和金色轮圈，车门上的星形圆徽写的是虚构的拖车行。车斗上的拖臂连着吊钩一起升降，实物的拖臂还能转动，这里只做了升降。
    - Custom Volkswagen（`road19b.js`）：架高的甲壳虫，电镀玫红车身配白色翼子板和红线轮胎，车顶有天窗，侧裙下伸出四根排气短管。机盖中间开口，增压 V8 和三孔进气罩露在外面。没有查到实物有可开的部件，前盖能翻开是游戏加的。
    - Texas Drive 'Em（`road18.js`）：升高的 1977 年福特 F-150，电镀冬青红配奶白腰身和车顶，前面是电镀护杠和绞盘，货斗里铺着雪、站着一只橙鼻子驯鹿。没有查到实物有可开的部件，机盖能打开是游戏加的，里面是蓝色缸体的 V8。车门上的字换成了虚构词，驯鹿是车模的一部分，不能拿下来。
    - Custom T-Bird（`road18b.js`）：1967 年雷鸟双门，电镀苦艾绿配哑光黑篷顶，前脸是一整幅镀铬框的横口，车尾一条通长的红色尾灯，机盖上有鼓包，侧裙下伸出四根排气短管。机盖打开后，发动机和整个机舱都是电镀的，和实物一样。车牌换成了虚构词。
    - Custom Cougar（`road18c.js`）：1967 年水星美洲狮双门，电镀蜜橘橙配哑光黑篷顶，风挡两侧的细柱仍是车身色。黑色竖条格栅左右各半，中间夹着车身色的尖鼻梁，前翼子板像两片刀刃伸在格栅外侧，机盖中间一道平脊，两旁各有一个向前收尖的长鼓包，车尾是两条带竖筋的红色长灯，侧裙下伸出四根排气短管。机盖从前缘掀起，机舱、发动机缸体和空滤盖都是车身色，气门室盖和管线镀铬。车牌换成了虚构词。
    - Silhouette（`road18d.js`）：1962 年的泡泡顶秀车，电镀柠檬草绿。鲨鱼嘴一样的扁平车头，两侧下唇各鼓出一个圆包，镀铬 V8 露在车头后面，四对方形进气筒前高后低；宽脚拱架前后各一个玻璃罩，侧裙凹槽里嵌着银色长盒。车模的玻璃罩是固定的，向前掀开是照原车的前铰链结构加的。所有板件都是单独画的（`road21forms.js`），车头、车尾和俯视轮廓参考 1968 年原版小车的照片。
  - 操控依据功率、扭矩曲线、齿比、质量、极速和 0–100 用时校准，涡轮迟滞、驱动方式和前轴配重影响弯中姿态（`roadcar.js`、`garage-data.js`）。Code Red 按 E85 动力建模，极速、加速和部分改装参数是游戏估算。见[数据来源](public/f1/sources.html#garage)。
  - 车身与漆面参考了 [F40 实车图集](https://rmsothebys.com/auctions/ad25/lots/r0010-1990-ferrari-f40/)、[Audi 1980 年款 quattro 档案](https://www.audi.com/en/images/detail/audi-quattro-b2-model-year-1980-geneva-motor-show-37230)、[STI 22B 档案](https://www.sti.jp/brand/heritage/1998/impreza-22b/) 和 [AMG 设计说明](https://media.mercedes-benz.com/en/article/e050b476-5bb1-427e-88e2-f03bc8697c95)。模型和涂装均由代码生成，运行时无需加载外部素材。
- **赛道与场景**：中心线和宽度来自 TUMFTM 固定版本数据（随站发布）。`layout.js` 生成护墙、维修区、最小曲率赛车线和每条赛道的近似高程（斯帕约 100 m 落差，含 Eau Rouge 压缩与 Raidillon 爬坡；银石约 11 m、蒙扎约 13 m、上海约 7 m），场景、地形、赛车姿态、镜头和物理都随之起伏。`circuit.js` 在模块 Worker（`build.js`）里生成路面胶痕与刹车区、锯齿/平/香肠路肩、砂石与彩色缓冲区、护墙、波形护栏、碎片网、TecPro、刹车距离牌、维修区车房（每队一个车位）、看台与观众、发车龙门与五对起步灯、树木与林缘（`trees.js`）、上海的高楼。广告牌、横幅与计时塔（`signage.js`）全部是虚构的原创品牌（AEROVANCE、VELTRIX、PAYLUME、HELIOR、SILIQA……）和本站自己的 CHASE、FORMULA 26、橘宝快逃。
- **物理**：固定步长 1/120 s，确定性（`sim.js`）。精确 Frenet 运动学，带下压力的摩擦圆，坡度重力与竖向曲率载荷，8 挡，约 350 kW ERS，直道低阻模式，尾流与乱流。转向输入表示使用多少横向抓地力。AI 会进攻、防守、并排，看到停着的车会减速绕行。
- **能量与超车模式**：自动能量管理让电量每圈在约 40–80% 之间循环（刹车与直道末端削峰回收）；BOOST 为 MGU-K 全功率。超车模式：从第二圈起在检测点距前车 1 秒内，下一段直道按 BOOST 多用 0.5 MJ、全功率保持到 337 km/h（BOOST 键变金色）。
- **轮胎、燃油、车损、车队差异**：软/中性/硬胎有温度窗口和按滑移做功计算的磨损，七成以后抓地骤降。燃油按 V6 功率燃烧，油重影响加速和过弯。碰撞按车身有向包围盒和冲量计算（`crash.js`），不穿模；重撞会打转失控；损坏分部位（左右前翼、四个车轮可能掉轮、车身凹陷、悬挂弯曲跑偏），模型上看得见，碎片、火花和烟雾在 `crashfx.js`。各队的速度、护胎、油耗和换胎速度不同，可开「同规格性能」。计时塔显示轮胎余量、剩油（圈）和车况。
- **进站**：点「进站换胎」（Q 再按 1/2/3，手柄 X）在本圈结束时进维修区，限速 80 km/h 自动停入本队车位换胎、修前翼与悬挂再出站；最后一圈不能进站。电脑车按一停或两停策略进站。4 圈以上必须用两种轮胎，否则完赛加 10 秒。
- **发车与判罚**：五盏红灯全亮后随机 0.2–3 秒熄灭，由玩家起步（点屏幕、↑/W、RT 或 BOOST），显示反应时间；红灯亮时起步罚 5 秒。四轮越过白线记警告，只有净获利（与同样入弯速度下赛道内最快的合法用时比较）才罚 3 秒。名次按“用时 + 罚时”排列；你冲线后其余赛车在后台用同一套物理跑完，结算页列出全部 8 车的名次、车手、轮胎、最快圈与差距。
- **真实正赛**（`racecontrol.js`、`gp-ui.js`、`gp.css`）：排位飞驰圈（对手的圈由同一套 AI 单独跑出）或按车队实力/末位发车；轮胎磨损按圈数换算；随机事故出黄旗（黄旗区超车罚 5 秒）、虚拟安全车 VSC 或安全车（收拢成队，安全车下进站更划算），被套圈时出蓝旗。可关闭「事故 / 安全车」。
- **辅助**：制动辅助只在弯前减速（直道上可借尾流贴近前车），转向辅助在松手时沿赛车线行驶并把冲出去的车头带回赛道方向，手动输入始终优先；松手超过 1 秒后它对弯道的修正降到六成（`sim.js` `ASSIST`），冲出赛道后带回赛道仍用全力，完全不操作拿不到积分；辅助线按预计车速显示绿/黄/红（`overlay.js`）。油门默认自动，可改手动。
- **冲出赛道**：砂石区减速很猛但能爬出，草地抓地低。顶住护墙时可背离护墙打方向沿墙转出，或停下后按住刹车倒车（R 挡，最高约 20 km/h）。停住、横过来或远离路面约 3 秒后出现「回到赛道」（或 R / 手柄 Y），车被放回身后无人的赛车线上；越界照常裁定。车头反了显示“逆行”。AI 卡住约 4 秒自动回到赛道。
- **操作**（`input.js`）：触屏按住画面任意处左右拖动转向（死区和非线性曲线，松手回正，从 HUD 上开始拖也算），左下刹车踏板按得越久越重，右下 BOOST；也可改为 ‹ › 按键或重力感应。多指同时可用；点按没有蓝色高亮框，不会选中文字、缩放或下拉刷新，HUD 按钮在抬起手指时生效。键盘：←/→ 或 A/D 转向，↓/S/空格 刹车，↑/W 油门（手动时），Shift/E BOOST，Q 进站，R 回到赛道，C 镜头，L 辅助线，M 声音，Esc/P 暂停。手柄：左摇杆转向，RT 油门（自动油门时用于起步），LT 刹车，A/RB BOOST，X 进站，Y 镜头（卡住时回到赛道），Start 暂停，车库按 A 发车。
- **镜头与 HUD**：追尾（转向滞后、随速度拉远，竖屏时构图另算）、车载（光环下，可见方向盘与前轮）、车顶三种。HUD 有速度、档位、转速灯、ERS 与超车模式、圈时、位置与前后差距、罚时、计时塔、小地图和起跑灯。计时赛记录每 0.1 秒的幽灵车（压缩后存于本机），以半透明显示并给出实时差值。
- **声音与音乐**：默认开，第一次点屏幕或按键即解锁，iPhone 静音键下也能出声（`audio.js`）：V6 点火谐波随转速与挡位、换挡与降挡爆裂、涡轮与 ERS、轮胎、路肩、风噪、近处对手的多普勒、起跑灯、碰撞、进站与冲线。原创背景音乐实时合成（`music.js`）：车库曲与比赛曲（起步后鼓点进来，缠斗与 BOOST 加层，最后一圈升调），压在引擎声下；顶栏与暂停菜单里的「♪ 音乐」单独开关。切到后台时停止。
- **设置**：难度、圈数、发车位、起步轮胎、辅助、油门、同规格性能、转向方式、镜头、声音与音乐都保存在本机；个人最好成绩按赛道、模式、车型和辅助组合分开保存。

**渲染**：WebGL2 物理材质（`view.js`、`shaders.js`：GGX 与清漆、天空反射、太阳阴影、雾与 ACES 色调映射）。画质三档，手机默认中档，`?q=low|mid|high` 可锁定。帧太慢时先少画一半像素，还不够才降档；少画像素也不见快，说明屏幕本身被限制在 30 帧（iPhone 低电量模式），就恢复并保持原画质。画面按时钟补足物理步之间的零头，并抹平手机帧时间戳的毫秒误差（`motion.js`），任何刷新率下匀速行驶时每帧位移一致；没有 WebGL2 或着色器出错时回退到轻量渲染器 `view-lite.js`（平面赛道）。WebGL 上下文丢失时比赛自动暂停，恢复后重建渲染器继续。为省显卡，着色器按用途拆成小份：路面材质（沥青、路肩、草地、墙等）、看台与广告牌、树、护网与林带各用只含自己材质的版本；赛车车身每支车队一个专属版（支持后台编译的浏览器在后台编，不支持时只给玩家车编），轮胎、碳纤维和座舱等零件另用一版；地形按 250 m 分块只画视野里的块；低画质用中等精度车模、简化的车漆反射，噪声贴图的各向异性过滤按画质 1/2/4 倍。没有显卡、靠 CPU 软件渲染时（无论哪档）：分辨率降到低画质的比例，噪声不做各向异性过滤，路面用简化着色，树和对手车按低一档的距离换简模，真显卡上的画面不受影响。

**测试**：`python tools/f1/verify-data.py --check` 验证原始数据和预览轮廓；`npm test` 验证物理、AI、模型、正赛规则、碰撞、画面流畅度和模块地址；`npm run e2e` 验证车库、触控、比赛流程、音乐，横屏手机、小屏手机和平板的布局（带线上的安全响应头），并记录手机帧耗时与截图（`tests/f1-perf.test.mjs`、`tests/f1-gallery.test.mjs`）。部署沿用现有 Cloudflare Worker。

车名、动力单元和车队配色只用于指示真实参赛车型，部分赞助标识为简化重绘；游戏不加载官方图片，与 FIA、Formula 1、各车队及品牌无隶属或赞助关系，性能差异是模拟调校。资料、授权与模拟边界见 [/f1/sources.html](https://chase.hackx64.eu.org/f1/sources.html)。

### Production deployment ordering

The production build generates `/f1/build-info.json` from a clean Git checkout,
including the revision and generated entry-module hash. CI checks this identity
before deployment and again after deployment. An older successfully tested
commit may deploy only if it cannot replace a newer commit already on the
website; direct deployments are therefore taken into account rather than relying
on GitHub Actions history alone. From a clean checkout, use the same preflight for
a local production deploy:

```sh
node scripts/deployment-guard.mjs https://chase.hackx64.eu.org && npx wrangler deploy
```

Exit code 3 means that production is already newer (do not deploy); exit code
1 means the live identity is unknown/inconsistent or ancestry cannot be verified.
When a new revision is propagating, retry after the existing deployment settles.
The production build identity is public and contains no credentials.
