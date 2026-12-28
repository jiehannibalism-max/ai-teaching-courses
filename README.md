# 民族地区教师 AI 素养培训课程

[课程网站](https://jiehannibalism-max.github.io/ai-teaching-courses/) · [视频与附件](https://github.com/jiehannibalism-max/ai-teaching-courses/releases/tag/course-assets)

首页可进入全部课程和智能体操作课程。智能体服务暂未启用。

使用 Node.js 22，运行 npm ci，再将 course-assets 发布页中的 26 个文件放在 client/public/media 中，运行 npm run dev 预览。

提交 main 后，GitHub Actions 构建网页、从 Release 读取资源、按 scripts/media.json 核对 SHA-256 后发布。更新课程时请同步更新资源、校验值与 client/public/courses/manifest.json。不要在公开配置中存放密钥。
