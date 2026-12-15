# 橘宝快逃 CHASE

橘猫“橘宝”踩着滑板逃离扫地机器人的跑酷小游戏。纯前端（HTML + Canvas 2D + Web Audio），没有任何运行时依赖，也没有图片和音频文件：角色、场景、音效和音乐都是代码实时画出、合成出来的。手机（iOS / Android / 微信内置浏览器）和电脑都能玩。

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

调试参数：`?seed=123` 固定关卡，`?bot=1` 让自动驾驶来跑，`?q=low` 低画质。

## 本地开发

需要 Node 20 以上。

```sh
npm install          # 只装测试用的 Playwright
npm run dev          # http://127.0.0.1:8080
npm test             # 逻辑单元测试 + 缓存版本号检查
npx playwright install chromium && npm run e2e   # 浏览器冒烟测试，截图在 test-results/screens
```

改了 `public/js` 里的任何文件后运行 `npm run stamp`，它会给模块地址加上内容哈希（`?v=...`），这样 `/js/*` 可以永久缓存，发新版时浏览器又能立刻拿到新文件。CI 会检查这一步有没有漏。

## 目录

```
public/            直接部署的静态站点（无需构建）
  index.html       页面、界面和样式
  js/logic.js      游戏规则：赛道、障碍生成、碰撞、计分（纯函数，可在 Node 里测试）
  js/art.js        所有角色和场景的代码绘图
  js/audio.js      Web Audio 合成音效和音乐
  js/game.js       渲染、输入、界面和主循环
  _headers         缓存和安全响应头（Cloudflare 读取）
scripts/           stamp.mjs（版本号）和 serve.mjs（本地服务器）
tests/             单元测试和浏览器测试
```

## 部署到 Cloudflare

已经接好 GitHub Actions 自动部署到 Cloudflare Workers（`.github/workflows/cloudflare.yml`，和 shoot 同一套做法）：

- 提到 `main` 的 PR 会先跑一遍 `wrangler deploy --dry-run` 检查配置。
- 合并（推送）到 `main` 会部署 Worker `chase`，绑定自定义域名 https://chase.hackx64.eu.org ，再检查首页能打开。
- 也可以在 Actions → Deploy to Cloudflare Workers → Run workflow 手动部署。

站点就是 `public/` 文件夹，不需要构建；域名写在 `wrangler.jsonc` 的 `routes` 里，第一次部署时 Cloudflare 会自动建好域名记录和证书。

需要的仓库 Secrets（仓库 Settings → Secrets and variables → Actions → New repository secret），和 shoot 用的是同一组值：

- `CLOUDFLARE_ACCOUNT_ID`：拥有 `hackx64.eu.org` 这个 zone 的账号 ID。
- `CLOUDFLARE_API_TOKEN`：对这个账号有 Workers Scripts: Edit，对 `hackx64.eu.org` 有 Zone: Read 和 Workers Routes: Edit 的 API Token。

没加这两个 Secrets 时部署这一步会跳过并给出提示，不会让 CI 变红。加好以后，在 Actions 里手动运行一次，或者下次合并到 `main`，就会上线。

如果 `chase.hackx64.eu.org` 在 Cloudflare 里已经有一条手动添加的 DNS 记录，需要先删掉，否则自定义域名绑定会失败。
