# Classroom-Portable-Backup

课堂项目便携备份仓库：按课程存放作业与项目，方便在教室、家里或任意电脑上拉取和上传。

> ⚠️ 本仓库为**公开仓库**：不要提交密码、token、身份证号、学号等敏感或个人信息。

## 目录约定

**一门课程 / 一个项目 = 根目录下一个文件夹**，互不干扰：

```text
Classroom-Portable-Backup/
├── README.md          # 本说明（仓库级）
├── .gitignore
├── campus-assistant/  # 校园助手：由对应项目窗口提交
└── ……                 # 其他课程按需新增文件夹
```

项目文件由各项目的窗口自行提交；这里只维护仓库级说明与约定。

## 运行环境

课堂网页类项目均为**纯静态网页：无需安装依赖、无需构建**，任意现代浏览器（Chrome / Edge / Firefox）即可运行。

- **方式一（最简单）**：双击项目入口 `index.html`。
- **方式二（推荐）**：在仓库根目录启动本地服务：

  ```bash
  python -m http.server 8000
  # 浏览器打开 http://localhost:8000/<项目文件夹>/
  ```

  电脑没有 Python 时用方式一，功能相同。

## 上传与拉取

```bash
# 第一次：克隆
git clone https://github.com/Cisyam-x/Classroom-Portable-Backup.git

# 日常：拉取最新
git pull

# 修改后：上传
git add .
git commit -m "更新说明"
git push
```

在公共 / 借用电脑上的安全做法：

1. 使用**细粒度 token** 作为临时凭据：仅授权本仓库、仅 `Contents: Read and write`、短有效期；
2. 不把凭据写入系统凭据管理器，不改全局 git 配置（提交身份用仓库级 `git config user.name / user.email` 设置）；
3. 用完立即在 GitHub 撤销（Revoke）token；
4. 电脑没装 git 时，可用便携版 MinGit：解压即用，用完删除，不安装进系统。
