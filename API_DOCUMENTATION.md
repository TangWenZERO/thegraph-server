# TPS Subgraph API 说明文档

## 概述

TPS Subgraph 是一个基于 The Graph 协议构建的子图项目，用于索引和查询 Tether (USDT) 代币合约在以太坊主网上的链上事件。该子图监听 TetherToken 合约地址 `0xdAC17F958D2ee523a2206206994597C13D831ec7` 上的事件，并将数据存储在 GraphQL 数据库中供查询。

## 实体类型

子图定义了以下实体类型：

1. **Issue** - 记录新代币发行事件
2. **Redeem** - 记录代币赎回事件
3. **Deprecate** - 记录合约废弃事件
4. **Params** - 记录参数变更事件
5. **DestroyedBlackFunds** - 记录销毁黑名单资金事件
6. **AddedBlackList** - 记录添加黑名单事件
7. **RemovedBlackList** - 记录移除黑名单事件
8. **Approval** - 记录代币授权事件
9. **Transfer** - 记录代币转账事件
10. **Pause** - 记录合约暂停事件
11. **Unpause** - 记录合约恢复事件

## API 端点

要查询子图数据，需要向子图的 GraphQL 端点发送查询请求。端点 URL 需要根据部署位置确定。

## 查询参数定义规范

### 1. 分页参数

所有查询都支持分页参数，用于控制返回结果的数量和位置：

- `first`: 控制返回结果的数量（通常为10、20、50或100）
- `skip`: 控制跳过的结果数量，用于实现分页功能

示例：
```graphql
query GetIssues($first: Int!, $skip: Int!) {
  issues(first: $first, skip: $skip) {
    id
    amount
    blockNumber
    blockTimestamp
    transactionHash
  }
}
```

变量：
```json
{
  "first": 10,
  "skip": 0
}
```

### 2. 过滤参数

使用 `where` 子句定义过滤条件，支持的比较操作符包括：

- `_eq`: 等于
- `_neq`: 不等于
- `_gte`: 大于等于
- `_gt`: 大于
- `_lte`: 小于等于
- `_lt`: 小于
- `_in`: 包含在数组中
- `_not_in`: 不包含在数组中

示例：
```graphql
query GetTransfers($from: Bytes!) {
  transfers(where: {from: $from}) {
    id
    from
    to
    value
    blockNumber
    blockTimestamp
  }
}
```

变量：
```json
{
  "from": "0x1234567890123456789012345678901234567890"
}
```

### 3. 排序参数

使用 `orderBy` 和 `orderDirection` 参数控制结果排序：

- `orderBy`: 指定排序字段（如 `blockTimestamp`、`value` 等）
- `orderDirection`: 指定排序方向（`asc` 或 `desc`）

示例：
```graphql
query GetRecentTransfers {
  transfers(orderBy: blockTimestamp, orderDirection: desc, first: 10) {
    id
    from
    to
    value
    blockTimestamp
  }
}
```

### 4. 时间范围查询参数

使用 `blockTimestamp` 字段进行时间范围过滤，时间值使用 Unix 时间戳格式：

示例：
```graphql
query GetTransfersByTime($startTime: BigInt!, $endTime: BigInt!) {
  transfers(
    where: {
      blockTimestamp_gte: $startTime,
      blockTimestamp_lte: $endTime
    },
    orderBy: blockTimestamp,
    orderDirection: asc
  ) {
    id
    from
    to
    value
    blockTimestamp
  }
}
```

变量：
```json
{
  "startTime": "1640995200",
  "endTime": "1641081600"
}
```

### 5. 复合查询参数

支持多条件组合查询，在 `where` 子句中定义多个过滤条件：

示例：
```graphql
query GetTransfersWithPagination($user: Bytes!, $startTime: BigInt!, $first: Int!, $skip: Int!) {
  transfers(
    where: {
      from: $user,
      blockTimestamp_gte: $startTime
    },
    first: $first,
    skip: $skip,
    orderBy: blockTimestamp,
    orderDirection: desc
  ) {
    id
    from
    to
    value
    blockNumber
    blockTimestamp
    transactionHash
  }
}
```

变量：
```json
{
  "user": "0x1234567890123456789012345678901234567890",
  "startTime": "1640995200",
  "first": 10,
  "skip": 0
}
```

## 常用查询示例

### 1. 查询最近的代币发行记录

```graphql
query GetRecentIssues {
  issues(orderBy: blockTimestamp, orderDirection: desc, first: 10) {
    id
    amount
    blockNumber
    blockTimestamp
    transactionHash
  }
}
```

### 2. 根据地址查询转账记录

```graphql
query GetTransfersByAddress($address: Bytes!) {
  transfers(where: {from: $address}, orderBy: blockTimestamp, orderDirection: desc) {
    id
    from
    to
    value
    blockNumber
    blockTimestamp
    transactionHash
  }
}
```

### 3. 查询特定时间范围内的事件

```graphql
query GetEventsByTimeRange($startTime: BigInt!, $endTime: BigInt!) {
  transfers(
    where: {
      blockTimestamp_gte: $startTime,
      blockTimestamp_lte: $endTime
    }
  ) {
    id
    from
    to
    value
    blockTimestamp
  }
  issues(
    where: {
      blockTimestamp_gte: $startTime,
      blockTimestamp_lte: $endTime
    }
  ) {
    id
    amount
    blockTimestamp
  }
}
```

## 数据类型说明

- **Bytes**: 用于表示地址和哈希值，格式为十六进制字符串（如 "0x..."）
- **BigInt**: 用于表示大整数，如代币数量、区块号等
- **Int**: 用于表示普通整数
- **String**: 用于表示文本数据

## 错误处理

查询可能返回以下类型的错误：

1. **语法错误**: GraphQL 查询语法不正确
2. **参数错误**: 传递的参数类型或值不符合要求
3. **服务器错误**: 服务器内部错误

建议在实现客户端时添加适当的错误处理机制，以优雅地处理这些错误情况。

## 最佳实践

1. **使用变量**: 使用 GraphQL 变量而不是直接在查询中嵌入值，以提高安全性和可重用性
2. **限制结果数量**: 始终使用 `first` 参数限制返回结果数量，避免查询过多数据
3. **合理分页**: 使用 `skip` 和 `first` 参数实现高效分页
4. **精确过滤**: 使用 `where` 子句精确过滤数据，减少不必要的数据传输
5. **适当排序**: 使用 `orderBy` 和 `orderDirection` 参数按需排序数据