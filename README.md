# 橘宝快逃 CHASE

橘猫“橘宝”踩着滑板逃离巨型扫地机器人的 3D 跑酷小游戏。纯前端（WebGL / [three.js](https://threejs.org/) + Web Audio），打包成一个 JS 文件，没有图片和音频文件：角色、街道、贴图、音效和音乐都是代码实时生成的。手机（iOS / Android / 微信内置浏览器）和电脑都能玩。

预计上线地址：https://chase.hackx64.eu.org

## 怎么玩

| 操作 | 手机 | 电脑 |
| --- | --- | --- |
| 换道 | 左右滑动 | ← → 或 A D |
| 跳（跳过纸箱、遥控车） | 上滑 | ↑、W 或空格 |
| 下铲（钻过栏杆） | 下滑；空中下滑会急降 | ↓ 或 S |
| 暂停 | 右上角按钮 | P 或 Esc |

- 快递车只能换道躲开，撞上就结束。
- 撞到纸箱、栏杆或遥控车会绊倒，扫地机会追上来；5 秒内再绊倒一次就被吸走。
- 吃小鱼干连击加分，贴着障碍换道算“极限闪避”。
- 绿色猫薄荷：4 秒冲刺，撞飞路上的东西，还能甩开扫地机。
- 越跑越快，场景会在晴天街区、黄昏河岸、霓虹夜色和初雪小镇之间轮换。

调试参数：`?seed=123` 固定关卡，`?bot=1` 让自动驾驶来跑，`?q=low` 低画质（关抗锯齿，1 倍像素）。画面卡的时候游戏会自动降低渲染分辨率。

## 本地开发

需要 Node 20 以上。

```sh
npm install          # three.js、esbuild 和测试用的 Playwright（都只在开发时用）
npm run watch        # 改 src/ 自动重新打包（另开一个终端跑 npm run dev）
npm run dev          # http://127.0.0.1:8080
npm run build        # 打包成 public/js/chase.js 并更新版本号
npm test             # 打包结果是否最新 + 版本号检查 + 逻辑单元测试
npx playwright install chromium && npm run e2e   # 浏览器冒烟测试，截图在 test-results/screens
```

源码在 `src/`，改完运行 `npm run build`，把生成的 `public/js/chase.js` 一起提交（部署不需要构建，直接发 `public/`）。打包后会给 `index.html` 里的脚本地址加上内容哈希（`?v=...`），这样 `/js/*` 可以永久缓存，发新版时浏览器又能立刻拿到新文件。CI 会检查打包和版本号有没有漏。

浏览器测试在无头 Chromium 里用软件渲染 WebGL（SwiftShader），帧率远低于真手机，所以测试按游戏内时间等待；性能测试检查的是绘制次数、三角形数和每帧 JS 耗时。

## 目录

```
src/
  logic.js         游戏规则：赛道、障碍生成、碰撞、计分（纯函数，可在 Node 里测试）
  world.js         3D 画面：弯曲世界着色、街景、障碍、橘宝、扫地机、镜头、灯光、粒子
  models.js        用基本几何体拼出的原创模型
  tex.js           代码生成的贴图（路面、毛皮、纸箱、楼面……）
  art.js           场景配色和标题画面的猫脸
  audio.js         Web Audio 合成音效和音乐
  main.js          输入、界面、音效和主循环
public/            直接部署的静态站点
  index.html       页面、界面和样式
  js/chase.js      打包结果（npm run build 生成，要提交）
  _headers         缓存和安全响应头（Cloudflare 读取）
scripts/           build.mjs（打包）、stamp.mjs（版本号）、serve.mjs（本地服务器）
tests/             单元测试和浏览器测试
```

## 部署到 Cloudflare

[橘宝快逃](https://chase.hackx64.eu.org/) 由 Worker `chase` 直接提供 `public/` 下的静态文件。自定义域名由 `wrangler.jsonc` 管理。

GitHub Actions 需要仓库密钥 `CLOUDFLARE_ACCOUNT_ID` 和 `CLOUDFLARE_API_TOKEN`。推送到 `main` 后，CI 测试和 Wrangler 预检通过才会部署并检查首页。也可以在 Actions → CI 选择 `main` 手动运行。拉取请求只做测试和预检。

## 橘宝快逃 X · 夜班特快

- [开玩 /x/](https://chase.hackx64.eu.org/x/)：独立的 Canvas 2D 夜行模式，不更改原版渲染、玩法或记录。
- 左右滑动、触屏按钮、方向键或 A/D 换道。六条鱼干触发 3 秒冲刺。同一北京时间日期内的街道固定；个人最好成绩只保存在当前浏览器。
- 源码 `public/x/`，随现有 Worker 静态发布，无需额外打包、账户或第三方资源。

## FORMULA 26 /f1

[打开方程式赛车](https://chase.hackx64.eu.org/f1/)（非官方）。与原版、/x 独立，文件在 `public/f1/`。低机位 WebGL 追尾 / 车头视角；自动油门，左右连续拖动或方向键，空格制动，Shift 部署能量，Esc 暂停。两圈八车冲刺赛、四圈正赛（至少进站一次、用两种轮胎）和单圈计时；比赛中有软／中／硬轮胎磨损、燃油、ERS 回收与超车模式、前翼损伤，点小地图下的「进站换胎」（或 Q，再按 1/2/3 选胎）在本圈结束进维修区，电脑车也按各自策略进站；冲线后按「用时 + 罚时」排出全部名次。声音默认开，第一次点屏幕即解锁。背景音乐是原创曲子，用 Web Audio 实时合成（`public/f1/src/music.js`，没有音频文件）：车库里是轻松的电钢琴曲，比赛里是 128 拍的电子赛车曲，缠斗、BOOST 时加鼓点和琶音，最后一圈升调加旋律；顶栏「♪ 音乐」单独开关并记住，小屏比赛中按钮让位给暂停，暂停后可切换。可关闭弯前辅助或使用同规格性能。冲出赛道后护墙就在画面上看到的位置；撞墙按角度掉速并顺墙滑行，草地上低速可大角度打回赛道，车在场外停住或越界超过 6 秒会被放回赛道边。比赛中触屏不会选中文字、弹出长按菜单或出现点按高亮框。

蒙扎、银石、上海、斯帕中心线与宽度来自 TUMFTM 的固定版本数据，原始 CSV 和许可均随站发布。位置为真实线形重采样，高程缺失所以按平面模拟。11 支车队的 2026 车型及动力单元按公开资料；车身为程序生成的原创模型（约 1.2 万三角形，含光环、多片翼、悬挂与带胎壁的轮胎），涂装按各队 2026 赛季发布资料重绘配色与分色，部分赞助标识为简化重绘，游戏不加载官方图片；性能差异是模拟调校。详见 [/f1/sources.html](https://chase.hackx64.eu.org/f1/sources.html)。

`python tools/f1/verify-data.py --check` 验证原始数据和预览轮廓；`npm test` 验证物理，`npm run e2e` 验证车库、移动触控和比赛入口。部署沿用现有 Cloudflare Worker。

画面用 WebGL2 物理材质渲染（`view.js`：带金属颗粒和珠光的清漆车漆、哑光深色区、2×2 斜纹碳纤维、面板接缝、太阳阴影、天空与地平线反射、色调映射），赛车与赛道几何在 `car.js`、`circuit.js` 里现场生成，无贴图下载。手机默认中档，帧太慢会自动降档；加 `?q=low|mid|high` 可锁定档位。浏览器没有 WebGL2 或着色器出错时回退到原来的轻量渲染器 `view-lite.js`。`tests/f1-model.test.mjs` 检查模型比例和护墙不压赛道，`tests/f1-perf.test.mjs` 记录手机帧耗时并截图。
