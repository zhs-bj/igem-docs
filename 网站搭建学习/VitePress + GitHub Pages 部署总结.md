# VitePress + GitHub Pages 部署总结

## 一、项目搭建流程
1. 本地初始化：创建目录 → 执行 npm init vitepress@latest . → 安装依赖
2. 定制开发：修改 config.js, 配置导航/标题 → 编写其他文档 → npm run docs:dev 本地预览

## 二、CI 自动部署流程
1. 仓库关联：本地项目绑定 GitHub 仓库 → 推送代码至 `main` 分支
2. CI 配置：创建 `.github/workflows/deploy.yml` → 配置打包，部署
3. 部署生效：开启仓库 Workflow 权限 → 触发 CI → 配置 GitHub Pages 生成访问链接

## 三、核心问题与解决方案
| 问题现象                | 
|-------------------------|
| CI 部署 403 权限错误    | 
| 页面样式错乱/导航 404   | 
| Pages 内容未更新/404    | 
| Git 推送访问错误        | 

## 四、成果
- 生成 VitePress 静态文档网站
- 获得永久访问链接：https://zhs-bj.github.io/igem-docs/