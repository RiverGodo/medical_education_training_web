# 医疗教育培训网站

医疗教育培训平台 Web 应用，基于 Egg.js 和 Vue.js 构建。

## 技术栈

### 后端
- [Egg.js](https://eggjs.org) - 企业级 Node.js 框架
- EJS - 模板引擎
- Gulp - 构建工具

### 前端
- Vue.js 2.x - 渐进式 JavaScript 框架
- Vuex - 状态管理
- Vue Router - 路由管理
- Element UI / View Design - UI 组件库
- Axios - HTTP 客户端
- ECharts - 数据可视化

## 环境要求

- Node.js >= 8.9.0
- npm >= 3.0.0

## 快速开始

### 安装依赖

```bash
# 安装后端依赖
npm install

# 安装前端依赖
cd user
npm install
cd ..
```

### 开发模式

```bash
# 启动开发服务器（同时启动后端和前端构建）
npm run dev

# 访问应用
open http://localhost:3001/
```

### 构建项目

```bash
# 开发环境构建
npm run build

# 测试环境构建
npm run script

# 门户环境构建
npm run build_portal
```

### 部署

#### 生产环境

```bash
# 启动服务
npm start

# 停止服务
npm stop
```

#### 测试环境

```bash
# 启动测试服务
npm run test

# 停止测试服务
npm run tstop
```

#### 门户环境

```bash
# 启动门户服务
npm run portal

# 停止门户服务
npm run portal_stop
```

## 项目结构

```
medical_education_training_web/
├── app/                    # 后端应用目录
│   ├── controller/        # 控制器
│   ├── middleware/        # 中间件
│   ├── service/           # 服务层
│   ├── view/              # 视图模板
│   └── router.js          # 路由配置
├── config/                # 配置文件
│   ├── config.default.js  # 默认配置
│   ├── config.local.js    # 本地环境配置
│   ├── config.test.js    # 测试环境配置
│   ├── config.portal.js  # 门户环境配置
│   └── config.prod.js    # 生产环境配置
├── user/                  # 前端 Vue 项目
│   ├── src/              # 源代码
│   │   ├── api/         # API 接口
│   │   ├── components/  # Vue 组件
│   │   ├── views/       # 页面视图
│   │   ├── router/      # 路由配置
│   │   └── store/       # Vuex 状态管理
│   └── build/           # 构建配置
└── logs/                 # 日志目录
```

## 可用脚本

### 开发相关
- `npm run dev` - 启动开发服务器（后端 + 前端构建）
- `npm run local` - 仅启动后端开发服务器
- `npm run mock` - 构建前端并启动开发服务器

### 构建相关
- `npm run build` - 开发环境构建
- `npm run script` - 测试环境构建
- `npm run build_portal` - 门户环境构建
- `npm run clean` - 清理构建文件

### 测试相关
- `npm run test-local` - 运行单元测试
- `npm run cov` - 生成测试覆盖率报告
- `npm run ci` - 运行代码检查和测试

### 代码质量
- `npm run lint` - 检查代码风格
- `npm run autod` - 自动检测依赖升级（详见 [autod](https://www.npmjs.com/package/autod)）

### 调试
- `npm run debug` - 启动调试模式

## 环境配置

项目支持多环境配置：

- **local** - 本地开发环境（端口：3001）
- **test** - 测试环境（端口：8520）
- **portal** - 门户环境（端口：8023）
- **prod** - 生产环境（端口：8020）

环境配置文件位于 `config/` 目录下，可根据需要修改相应环境的配置。

## 相关文档

- [Egg.js 官方文档](https://eggjs.org)
- [Vue.js 官方文档](https://cn.vuejs.org)
- [Vuex 官方文档](https://vuex.vuejs.org/zh/)

## 作者

WangShaoqi <924384288@qq.com>

## ☕ 请作者喝杯奶茶

如果这个项目对你有帮助，欢迎请作者喝杯奶茶(如果需要后端代码请联系作者) 🥤

<div align="center">
  <img src="https://raw.githubusercontent.com/RiverGodo/gallery/main/pay.png" alt="请作者喝杯奶茶" width="400">
</div>

---