# Resume Generator

基于 [visiky/resume](https://github.com/visiky/resume) 的本地精简版，只保留 **template 1**。

## 功能

- 完整的简历配置：个人信息、教育背景、工作经历、项目经验、个人技能、更多信息、作品和自我介绍
- 列表内容新增、编辑、删除和拖拽排序
- 自定义模块标题、主题色和 Tag 标签色
- 配置复制、JSON 导入/导出和浏览器本地缓存
- 中英文界面
- 通过浏览器打印功能导出 PDF

## 本地启动

```bash
npx --yes pnpm@7.33.7 install
npm start
```

访问：

- 编辑简历：`http://localhost:8000/?mode=edit`
- 预览简历：`http://localhost:8000/`

首次进入编辑模式时会尝试读取原项目示例配置；网络不可用时自动使用内置示例。修改后的配置会缓存在当前浏览器中。

## 导出 PDF

在编辑或预览页面点击“下载 PDF”，在浏览器打印窗口中选择“另存为 PDF”。打印样式已设置为 A4，并自动隐藏工具栏和页眉页脚。

## 构建

```bash
npx --yes pnpm@7.33.7 build
```

原项目遵循 MIT License。
