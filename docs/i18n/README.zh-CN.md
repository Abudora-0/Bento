<div align="center">

<img src="../logo.svg" alt="Bento" width="260">

# Bento

把你收藏的一切排成一张印样。

[English](../../README.md) · [اردو](README.ur.md) · [हिन्दी](README.hi.md) · 简体中文 · [Español](README.es.md) · [Français](README.fr.md) · [العربية](README.ar.md)

</div>

> 本文是精简译本，完整内容请看[英文 README](../../README.md)。

## 这是什么

Bento 是一个自托管的书签管理器，分为两部分：一个抓取当前标签页的浏览器扩展，和一个把所有抓取内容排成胶片印样（contact sheet）的网站。

每个保存的页面都是一个带编号的画框，画面是页面顶部（标题区域），下方是标题、文件夹和日期。每个账户的内容相互独立，别人看不到。

![Bento 的书签页：保存的网页排成带编号的画框](../sheet.png)

## 在线试用

在线版本：**[bentto.vercel.app](https://bentto.vercel.app)**。注册时需要邀请码：

```
f1c0485e0e3a
```

## 安装扩展

从 [Releases](https://github.com/Abudora-0/Bento/releases/latest) 下载最新的 zip，然后：

1. 解压文件。
2. 打开 `chrome://extensions` 或 `edge://extensions`。
3. 开启**开发者模式**，点击**加载已解压的扩展程序**，选择解压出的文件夹。
4. 打开扩展弹窗，填入你的网站地址和扩展令牌。令牌在网站的 **Settings** 页面。

支持 Chrome、Edge、Brave、Arc、Vivaldi 和 Opera，暂不支持 Firefox。

## 功能

- 一键保存页面标题、网址、图标和页面顶部截图
- 按 `Ctrl+Shift+S` 快速保存，无需打开弹窗
- 手动添加链接，或导入浏览器书签
- 拖动画框自由排列，四种布局
- 文件夹、标签、星标和搜索
- 用邮箱或用户名登录，闲置后自动锁定

## 键盘快捷键

| 按键 | 作用 |
| --- | --- |
| `/` | 搜索 |
| `Ctrl+K` | 命令面板 |
| `Arrows` | 在画框间移动 |
| `Space` | 放大查看画框 |
| `Enter` | 打开网页 |
| `s` | 添加或取消星标 |
| `x` | 选中画框 |

## 自行部署

需要 Node 22.18 或更新版本，以及一个免费的 [Turso](https://turso.tech) 账户。

```bash
cd website
npm install
cp .env.example .env.local
# .env.local
npm run db:push
npm run dev
```

在 `.env.local` 中填写：

| | |
| --- | --- |
| `BENTO_SECRET` | 用于签名会话 cookie 的密钥，可用 `openssl rand -hex 32` 生成 |
| `TURSO_DATABASE_URL` | Turso 数据库地址 |
| `TURSO_AUTH_TOKEN` | 数据库令牌 |
| `BENTO_INVITE_CODE` | 可选。设置后注册时需要填写 |

部署到 Vercel 时，将 **Root Directory** 设为 `website`，连接一个 **Blob** 存储（截图保存在这里），并添加上述变量。

## 隐私

- Bento 没有中央服务器，扩展只与你填写的地址通信。
- 只有在你打开弹窗或按下快捷键时，扩展才读取页面标题、网址、图标并截图。通过弹窗时，点击 Capture 之前不会发送任何内容。
- 权限：`activeTab`、`scripting`、`tabs` 和 `storage`，不申请任何站点权限。
- 如果你使用别人部署的 Bento，对方可以读取数据库。

## 许可证

© 2026 Muhammad Abdullah。保留所有权利。你可以阅读代码并供个人使用运行。发布或出售需要书面许可。见 [LICENSE](../../LICENSE)。
