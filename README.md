# TPS (Tether Processing System) 项目文档

## 1. 项目概述

TPS (Tether Processing System) 是一个基于 The Graph 协议构建的子图项目，专门用于索引和查询 Tether (USDT) ERC-20 代币在以太坊主网上的所有链上事件。该项目通过监听 USDT 合约的事件，将数据转换为结构化格式并提供 GraphQL API 接口供前端应用查询。

项目包含两个主要部分：
1. **子图后端**：负责监听和索引 USDT 合约事件
2. **前端展示**：提供用户友好的界面来查看交易详情

## 2. 技术栈

### 后端 (子图)
- The Graph Protocol
- AssemblyScript (用于映射函数)
- GraphQL (查询接口)
- Solidity ABI (用于事件解析)

### 前端
- React 19
- TypeScript
- Ant Design (UI 组件库)
- React Router (路由管理)
- graphql-request (GraphQL 客户端)
- Vite (构建工具)

## 3. 功能特性

### 数据索引功能
TPS 子图跟踪并索引 USDT 合约的所有关键事件：

1. **Issue 事件** - 新代币发行
2. **Redeem 事件** - 代币赎回
3. **Transfer 事件** - 代币转账
4. **Approval 事件** - 授权额度设置
5. **Deprecate 事件** - 合约废弃
6. **Params 事件** - 参数变更
7. **DestroyedBlackFunds 事件** - 黑名单资金销毁
8. **AddedBlackList 事件** - 添加到黑名单
9. **RemovedBlackList 事件** - 从黑名单移除
10. **Pause/Unpause 事件** - 合约暂停/恢复

### 前端展示功能
1. 交易详情查询
2. 多种事件类型展示
3. 区块链信息显示（区块号、时间戳等）
4. 交易哈希复制功能
5. 响应式用户界面

## 4. 项目结构

```
tps/                          # 子图后端项目
├── abis/                     # 智能合约ABI文件
├── src/                      # 映射函数源代码
├── generated/                # 自动生成的代码
├── build/                    # 构建输出
├── tests/                    # 测试文件
├── schema.graphql            # 数据模型定义
├── subgraph.yaml             # 子图配置文件
└── package.json              # 项目依赖配置

the-graph-fe/                 # 前端项目
├── src/                      # 前端源代码
│   ├── utils/                # 工具函数
│   ├── TransactionDetail.tsx # 交易详情组件
│   ├── App.tsx               # 主应用组件
│   └── ...
├── public/                   # 静态资源
└── package.json              # 前端依赖配置
```

## 5. 核心组件说明

### 5.1 数据模型 (schema.graphql)

项目定义了11种实体类型，每种对应一个智能合约事件：

- `Issue` - 记录代币发行事件
- `Redeem` - 记录代币赎回事件
- `Transfer` - 记录代币转账事件
- `Approval` - 记录授权事件
- `Deprecate` - 记录合约废弃事件
- `Params` - 记录参数变更事件
- `DestroyedBlackFunds` - 记录黑名单资金销毁事件
- `AddedBlackList` - 记录添加黑名单事件
- `RemovedBlackList` - 记录移除黑名单事件
- `Pause` - 记录合约暂停事件
- `Unpause` - 记录合约恢复事件

每个实体都包含以下通用字段：
- `id`: 实体唯一标识符
- `blockNumber`: 区块号
- `blockTimestamp`: 区块时间戳
- `transactionHash`: 交易哈希

### 5.2 映射函数 (src/tether-token.ts)

包含11个处理函数，分别处理对应的智能合约事件：
- `handleIssue()` - 处理发行事件
- `handleRedeem()` - 处理赎回事件
- `handleTransfer()` - 处理转账事件
- `handleApproval()` - 处理授权事件
- `handleDeprecate()` - 处理废弃事件
- `handleParams()` - 处理参数事件
- `handleDestroyedBlackFunds()` - 处理销毁黑名单资金事件
- `handleAddedBlackList()` - 处理添加黑名单事件
- `handleRemovedBlackList()` - 处理移除黑名单事件
- `handlePause()` - 处理暂停事件
- `handleUnpause()` - 处理恢复事件

### 5.3 前端组件 (TransactionDetail.tsx)

前端交易详情页面组件，主要功能包括：
- 通过交易哈希查询所有类型的事件
- 显示事件相关详细信息
- 提供返回和首页导航功能
- 支持复制交易哈希到剪贴板

## 6. API 接入

### GraphQL 端点
生产环境: `https://api.studio.thegraph.com/query/120389/tps/version/latest`

### 查询示例
```graphql
query GetTransactionData($hash: String!) {
  transfers(where: { transactionHash: $hash }) {
    id
    from
    to
    value
    blockNumber
    blockTimestamp
    transactionHash
  }
  issues(where: { transactionHash: $hash }) {
    id
    amount
    blockNumber
    blockTimestamp
    transactionHash
  }
  # ... 其他事件类型
}
```

### 前端配置
前端通过 `src/utils/config.ts` 配置 API 端点和请求头：
```typescript
export const QUERY_URL = "https://api.studio.thegraph.com/query/120389/tps/version/latest";
export const headers = {
  Authorization: `Bearer ${import.meta.env.PUBLIC_TOKEN}`,
  "Content-Type": "application/json",
};
```

## 7. 样式设计

### 后端
- 使用 The Graph 的标准 AssemblyScript 编写映射函数
- 遵循事件驱动的数据处理模式

### 前端
- 使用 Ant Design 组件库构建用户界面
- 响应式设计适配不同屏幕尺寸
- 简洁明了的信息展示布局

## 8. 运行和构建

### 后端子图项目
```bash
# 生成代码
yarn codegen

# 构建项目
yarn build

# 部署到 The Graph Studio
yarn deploy

# 本地测试
yarn test
```

### 前端项目
```bash
# 安装依赖
pnpm install

# 开发模式运行
pnpm dev

# 构建生产版本
pnpm build

# 预览构建结果
pnpm preview
```

## 9. 配置文件和路由配置

### 子图配置 (subgraph.yaml)
- 目标网络: 以太坊主网
- 合约地址: 0xdAC17F958D2ee523a2206206994597C13D831ec7 (USDT)
- 起始区块: 4634748
- 映射函数: src/tether-token.ts

### 前端路由
使用 React Router 管理路由:
- 主页: `/`
- 交易详情页: `/transaction/:hash`

## 10. 用户交互和响应式设计

### 用户交互
- 交易详情查询通过 URL 参数传递交易哈希
- 提供导航按钮返回上一页或主页
- 复制功能允许用户快速复制交易哈希

### 响应式设计
- 使用 Ant Design 的响应式组件
- 自适应不同屏幕尺寸
- 移动端友好的布局设计

## 11. 部署信息

### 后端部署
子图部署在 The Graph Studio 平台上，可通过以下 URL 访问:
```
https://api.studio.thegraph.com/query/120389/tps/version/latest
```

### 前端部署
前端项目可部署在任何静态网站托管服务上，如 Vercel、Netlify 或 GitHub Pages。

## 12. 维护和扩展

### 添加新事件类型
1. 在 `schema.graphql` 中定义新实体
2. 更新 `subgraph.yaml` 中的实体列表
3. 在映射函数中添加新的事件处理函数
4. 运行 `yarn codegen` 生成新代码
5. 重新部署子图

### 前端扩展
1. 添加新的页面组件
2. 扩展 GraphQL 查询以获取更多数据
3. 增强用户界面和交互体验