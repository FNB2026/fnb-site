<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="public/brand/fnb-lockup-ink.svg" />
    <img src="public/brand/fnb-lockup-paper.svg" alt="FNB · 简牍方章" width="520" />
  </picture>
</p>

# FNB official website

<p align="center">
  <b>简体中文</b> | <a href="./docs/i18n/README.en.md">English</a> | <a href="./docs/i18n/README.ja.md">日本語</a> | <a href="./docs/i18n/README.ar.md">العربية</a>
</p>

FNB 官网介绍产品愿景、四个入口的产品构想、研发状态和公开研究。

## 本地开发与预览

```bash
npm ci
npm run dev
npm run build
npm run preview
```

首页内容位于 `src/main.jsx` 与 `src/components/`，样式位于 `src/styles.css`。五篇公开文章和文章样式位于 `public/articles/`，移动端 1:1 在线体验位于 `public/demo/`，Vite 会将它们原样复制到 `dist/`。

## 发布链路

[Pages 工作流](.github/workflows/pages.yml) 在 PR 中运行 Node 22 测试和构建。main 推送或手动运行时只构建一次，三个任务分别发布同一份 dist。gh-pages 沿用原分支发布。生产 www.fnbapp.net 的 fnb-site Worker 使用现有 Wrangler CLI。www.fnbapp.cn 使用受限 SSH 和 rsync。缺少某一路的凭据时仅跳过该路，工作流末尾仍巡检两个在线站点。跳过不代表新版本已上线。

### 一次性配置

以下命令供有权限的管理员手动执行。广州主机示例使用 Debian / Ubuntu、系统 Caddy、SSH 22 和已有可信管理连接。Caddy 根目录须为 `/var/www/fnbapp.cn`。若使用控制台管理，可通过管理文件通道把 `scripts/setup-cn-deploy.sh` 上传到 `/root/` 并从服务器端执行下方初始化命令。无需为部署开启 root 远程登录。管理连接首次使用时通过控制台核对主机指纹。

从 Mac 传送脚本（已有 root SSH 管理连接时）：

```sh
cd /Volumes/MacDev/fnb-site && scp scripts/setup-cn-deploy.sh root@134.175.89.134:/root/setup-cn-deploy.sh
```

在广州主机以 root 执行：

```sh
cd /root && apt-get update && apt-get install -y rsync openssh-client util-linux python3
cd /root && bash /root/setup-cn-deploy.sh
```

脚本要求已安装支持 `-wo -munge -no-lock` 的 rrsync。脚本创建专用系统用户 fnbdeploy，root 持有授权文件。公钥只可调用固定接收命令，禁用终端和转发。新建密钥只存放在服务器 root 的 .ssh 目录，重复运行复用原公钥。首次将现有目录改名为 `/var/www/fnbapp.cn.original` 后换为链接，建议低流量时操作。后续每次接收使用独立目录和文件锁，校验完成后在同一文件系统上原子替换 `/var/www/fnb-releases/current`，保留前一版。虚拟路径 `site/` 不是服务器绝对路径。

在 Mac 使用已登录且有 fnb-site 管理权限的 gh。部署密钥与主机公钥由受信管理通道传给 gh，只暂存于系统私有临时目录。以下命令不会将私钥输出到屏幕。若不用管理 SSH，可在受信主机上使用管理文件通道安全传入这两个文件后通过标准输入配置相同的 Secrets。

```sh
cd /Volumes/MacDev/fnb-site && gh secret set CN_DEPLOY_HOST --body 134.175.89.134
cd /Volumes/MacDev/fnb-site && gh secret set CN_DEPLOY_USER --body fnbdeploy
cd /Volumes/MacDev/fnb-site && gh secret set CN_DEPLOY_PATH --body site/
cd /Volumes/MacDev/fnb-site && (
  set -eu
  umask 077
  tmp=$(mktemp -d /tmp/fnb-cn.XXXXXXXX)
  trap 'rm -rf -- "$tmp"' EXIT
  scp -q root@134.175.89.134:/root/.ssh/fnb-site-deploy.known_hosts "$tmp/hosts"
  scp -q root@134.175.89.134:/root/.ssh/fnb-site-deploy "$tmp/key"
  gh secret set CN_DEPLOY_KNOWN_HOSTS < "$tmp/hosts"
  gh secret set CN_DEPLOY_SSH_KEY < "$tmp/key"
)
cd /Volumes/MacDev/fnb-site && gh secret set CLOUDFLARE_ACCOUNT_ID
cd /Volumes/MacDev/fnb-site && gh secret set CLOUDFLARE_API_TOKEN
```

最后两条仅在尚未配置海外 Worker 时使用，交互输入对应账户和仅有目标账户 Workers Scripts 编辑权限的令牌。不要在命令行、仓库或日志中保存密钥。确认首次发布成功并完成安全托管后，删除服务器私钥副本，保留公钥与主机指纹。若主机换钥，先从管理通道重新核对并更新 CN_DEPLOY_KNOWN_HOSTS。

### 每次发版验收

四端版本变化时同步中英文卡片、日期、包体大小、首页按钮、公开清单及主仓下载路由，核对移动端两个构建号。主仓预检默认只报告，严格模式遇阻断退出 1。工作流仅在实际部署后比对对应站点首页与构建的 SHA-256，自动或手动巡检都会检查两站页面、警徽、四端 R2 清单和两组下载落点。

```sh
cd /Volumes/MacDev/fnb-site && node --test scripts/tests/*.test.mjs
cd /Volumes/MacDev/fnb-site && node scripts/smoke-check-release.mjs
cd /Volumes/MacDev/fnb && npm run release:preflight -- --strict --smoke
```

如大陆站验收失败，可先暂停发布，核对 `/var/www/fnb-releases/current` 与前一版目录。管理员在同一目录建立指向前一版 `release.*/site` 的临时软链接，用 `mv -Tf` 替换 current，再运行巡检。首次部署的回退目标是 `/var/www/fnbapp.cn.original`。

`ndg.fnbapp.net` 由独立的 `ndg-official-site` Worker 承接。FNB 生产验收覆盖首页（桌面端与 `<=768px` 自动切换的独立移动端视图 `src/MobileApp.jsx`）、五篇文章、`/demo/` 在线交互体验、关联样式与脚本、移动端底部 Dock 导航，以及项目状态和公开项目链接。

## 后续规划备注

- **虚拟引擎演示接入（待排期）**：后续计划将主仓 `sim-studio` 虚拟仿真引擎的交互演示效果接入官网，用于在线体验关系与记忆演化过程。
- **日夜双态与敦煌图标增量同步（待排期）**：按主仓 `app/src/v2/theme.ts` 接入「砚台暖炭夜色」夜间主题与敦煌几何 Dock 图标。
