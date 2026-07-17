# 班级随机抽人应用

一个简单易用的课堂随机抽取工具,无需登录即可使用。

## 功能特性

- 支持多种文件格式导入班级名单(txt、Word、Excel)
- 自动识别"性别+姓名"格式
- 随机抽取未抽取的学生
- 实时显示已抽取名单
- 支持重置和重新开始
- 数据本地存储,刷新不丢失

## 使用方法

### 安装依赖

```bash
npm install
```

### 启动开发服务器

```bash
npm run dev
```

### 构建生产版本

```bash
npm run build
```

## 文件格式说明

支持的名单格式:
- `男生张三`
- `女 李四`
- `男-王五`
- `女生：赵六`

## 技术栈

- React 18 + TypeScript
- Vite
- Tailwind CSS
- Zustand (状态管理)
- Framer Motion (动画)
- Lucide React (图标)

## 许可证

MIT