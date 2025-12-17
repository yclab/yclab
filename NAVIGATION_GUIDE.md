# MkDocs 导航子目录配置指南

## 基本语法

在 `mkdocs.yml` 中，使用嵌套列表来创建子目录：

```yaml
nav:
  - Tab名称:
    - 子页面1: 路径/文件1.md
    - 子页面2: 路径/文件2.md
```

## 示例1：Research 添加子目录

假设您想为 Research 添加子页面：

```yaml
nav:
  - Home: index.md
  - Research:
    - Overview: research.md              # Research 主页面
    - Methods: research/methods.md      # 子页面：研究方法
    - Projects: research/projects.md    # 子页面：项目
  - Publications: publications.md
  - People: people.md
  - News: news.md
  - Join Us: join.md
  - Resources: resources.md
```

## 示例2：Publications 添加年份子目录

```yaml
nav:
  - Home: index.md
  - Research: research.md
  - Publications:
    - Overview: publications.md
    - 2025: publications/2025.md
    - 2024: publications/2024.md
    - 2023: publications/2023.md
  - People: people.md
```

## 文件结构

创建对应的文件结构：

```
docs/
  ├── index.md
  ├── research.md
  ├── research/
  │   ├── methods.md
  │   └── projects.md
  ├── publications.md
  ├── publications/
  │   ├── 2025.md
  │   ├── 2024.md
  │   └── 2023.md
  └── ...
```

## 多级嵌套示例

```yaml
nav:
  - Research:
    - Overview: research.md
    - Methods:
      - Sequencing: research/methods/sequencing.md
      - Analysis: research/methods/analysis.md
    - Projects:
      - Project 1: research/projects/project1.md
      - Project 2: research/projects/project2.md
```

## 注意事项

1. **缩进很重要**：YAML 对缩进敏感，使用2个空格
2. **路径**：文件路径相对于 `docs/` 目录
3. **URL**：子页面会生成 `/research/methods/` 这样的URL
4. **Drawer显示**：子目录会在drawer中自动展开（已配置）
5. **Tabs显示**：Material主题在tabs中显示父级，子页面通过drawer访问
