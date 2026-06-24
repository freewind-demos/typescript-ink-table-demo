# ink-table Demo

## 简介

这个 Demo 演示 `ink-table` 的终端表格。

## 快速开始

### 环境要求

- Node.js 20+
- pnpm 9+

### 安装

```bash
pnpm install
```

### 运行

```bash
pnpm start
```

## 概念讲解

### 第一部分：data

```tsx
const rows = [
  { pkg: 'ink-tab', purpose: 'tab', support: 'Ink 4/5/6' }
]
```

每个对象就是一行；字段名就是列名。

### 第二部分：渲染

```tsx
<Table data={rows} />
```

最小可用法只要 `data`。

## 完整讲解

`ink-table` 很适合结果清单、批处理摘要、对比输出。这个 Demo 故意只传 `data`，因为它已经能自动推列并排版。你后面要加自定义列、padding、cell 渲染，再在这个最小版本上加即可。
