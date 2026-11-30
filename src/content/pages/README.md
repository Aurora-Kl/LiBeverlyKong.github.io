# 页面文字编辑指南

这个文件夹只放“页面级”的文字，页面布局、颜色和组件仍在 `src/pages/` 与
`src/components/` 中。日常更新文字时，不需要修改 `.astro` 文件。

## 一页一个文件

| 页面 | 编辑文件 | 条目内容位置 |
| --- | --- | --- |
| 首页 `/` | `home.yml` | News 来自 `../posts/*.md`，论文来自 `../../data/publications.bib` |
| 履历 `/about` | `about.yml` | 全部履历内容都在同一个文件中 |
| 论文 `/researches` | `researches.yml` | 每篇论文在 `../../data/publications.bib` |
| 实习 `/projects` | `projects.yml` | 每段实习在 `../projects/*.md` |
| 教学 `/teaching` | `teaching.yml` | 每门课程在 `../teaching/*.md` |
| 新闻 `/posts` 及文章详情 | `posts.yml` | 每篇文章在 `../posts/*.md` |

根目录的 `site.config.ts` 只负责全站共用信息，例如姓名、网站地址、导航、
联系方式、头像和页脚。论文、实习、课程和新闻采用“一条内容一个 Markdown”，
所以新增内容时只需复制同目录下现有 `.md` 文件并修改文件名及文字。

## YAML 编辑注意事项

- 保留字段名和缩进，只修改冒号右侧的文字。
- 含有冒号等特殊符号的整句文字建议用双引号包起来。
- 列表项以 `-` 开头；新增同类内容时复制相邻项目最稳妥。
- 修改后运行 `pnpm verify`，可同时检查字段、链接和生产构建。
