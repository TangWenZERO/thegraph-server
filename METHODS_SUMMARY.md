# The Graph TPS 项目方法功能说明文档

本文档总结了 `/Users/mini/Desktop/tksf/the-graph/tps` 项目中 `src` 和 `generated` 目录下所有方法的功能说明。

## 1. src/tether-token.ts 文件方法

### handleIssue(event: IssueEvent): void
处理发行代币事件。当有新的 USDT 发行时调用此方法，创建并保存一个 Issue 实体，记录发行的代币数量、区块号、时间戳和交易哈希。

### handleRedeem(event: RedeemEvent): void
处理赎回代币事件。当有 USDT 被赎回时调用此方法，创建并保存一个 Redeem 实体，记录赎回的代币数量、区块号、时间戳和交易哈希。

### handleDeprecate(event: DeprecateEvent): void
处理合约废弃事件。当当前合约被废弃并迁移到新合约时调用此方法，创建并保存一个 Deprecate 实体，记录新的合约地址、区块号、时间戳和交易哈希。

### handleParams(event: ParamsEvent): void
处理参数设置事件。当合约参数（如费用）被修改时调用此方法，创建并保存一个 Params 实体，记录费用基点和最大费用、区块号、时间戳和交易哈希。

### handleDestroyedBlackFunds(event: DestroyedBlackFundsEvent): void
处理销毁黑名单资金事件。当黑名单地址的资金被销毁时调用此方法，创建并保存一个 DestroyedBlackFunds 实体，记录黑名单用户地址和被销毁的余额、区块号、时间戳和交易哈希。

### handleAddedBlackList(event: AddedBlackListEvent): void
处理添加黑名单事件。当地址被添加到黑名单时调用此方法，创建并保存一个 AddedBlackList 实体，记录添加到黑名单的用户地址、区块号、时间戳和交易哈希。

### handleRemovedBlackList(event: RemovedBlackListEvent): void
处理移除黑名单事件。当地址从黑名单中移除时调用此方法，创建并保存一个 RemovedBlackList 实体，记录从黑名单移除的用户地址、区块号、时间戳和交易哈希。

### handleApproval(event: ApprovalEvent): void
处理授权事件。当一个地址授权另一个地址使用其代币时调用此方法，创建并保存一个 Approval 实体，记录授权者、被授权者和授权金额、区块号、时间戳和交易哈希。

### handleTransfer(event: TransferEvent): void
处理转账事件。当发生代币转账时调用此方法，创建并保存一个 Transfer 实体，记录转账发起方、接收方和转账金额、区块号、时间戳和交易哈希。

### handlePause(event: PauseEvent): void
处理暂停事件。当合约被暂停时调用此方法，创建并保存一个 Pause 实体，记录暂停状态、区块号、时间戳和交易哈希。

### handleUnpause(event: UnpauseEvent): void
处理恢复事件。当合约从暂停状态恢复时调用此方法，创建并保存一个 Unpause 实体，记录恢复状态、区块号、时间戳和交易哈希。

## 2. generated/schema.ts 文件中的实体类方法

### Issue 类方法
- constructor(id: Bytes): 构造函数，创建一个具有指定 ID 的 Issue 实体
- save(): void: 保存实体到图数据库中
- static loadInBlock(id: Bytes): Issue | null: 在当前区块中加载指定 ID 的实体
- static load(id: Bytes): Issue | null: 从存储中加载指定 ID 的实体
- 各种属性访问器方法（id, amount, blockNumber, blockTimestamp, transactionHash）

### Redeem 类方法
- constructor(id: Bytes): 构造函数，创建一个具有指定 ID 的 Redeem 实体
- save(): void: 保存实体到图数据库中
- static loadInBlock(id: Bytes): Redeem | null: 在当前区块中加载指定 ID 的实体
- static load(id: Bytes): Redeem | null: 从存储中加载指定 ID 的实体
- 各种属性访问器方法（id, amount, blockNumber, blockTimestamp, transactionHash）

### Deprecate 类方法
- constructor(id: Bytes): 构造函数，创建一个具有指定 ID 的 Deprecate 实体
- save(): void: 保存实体到图数据库中
- static loadInBlock(id: Bytes): Deprecate | null: 在当前区块中加载指定 ID 的实体
- static load(id: Bytes): Deprecate | null: 从存储中加载指定 ID 的实体
- 各种属性访问器方法（id, newAddress, blockNumber, blockTimestamp, transactionHash）

### Params 类方法
- constructor(id: Bytes): 构造函数，创建一个具有指定 ID 的 Params 实体
- save(): void: 保存实体到图数据库中
- static loadInBlock(id: Bytes): Params | null: 在当前区块中加载指定 ID 的实体
- static load(id: Bytes): Params | null: 从存储中加载指定 ID 的实体
- 各种属性访问器方法（id, feeBasisPoints, maxFee, blockNumber, blockTimestamp, transactionHash）

### DestroyedBlackFunds 类方法
- constructor(id: Bytes): 构造函数，创建一个具有指定 ID 的 DestroyedBlackFunds 实体
- save(): void: 保存实体到图数据库中
- static loadInBlock(id: Bytes): DestroyedBlackFunds | null: 在当前区块中加载指定 ID 的实体
- static load(id: Bytes): DestroyedBlackFunds | null: 从存储中加载指定 ID 的实体
- 各种属性访问器方法（id, _blackListedUser, _balance, blockNumber, blockTimestamp, transactionHash）

### AddedBlackList 类方法
- constructor(id: Bytes): 构造函数，创建一个具有指定 ID 的 AddedBlackList 实体
- save(): void: 保存实体到图数据库中
- static loadInBlock(id: Bytes): AddedBlackList | null: 在当前区块中加载指定 ID 的实体
- static load(id: Bytes): AddedBlackList | null: 从存储中加载指定 ID 的实体
- 各种属性访问器方法（id, _user, blockNumber, blockTimestamp, transactionHash）

### RemovedBlackList 类方法
- constructor(id: Bytes): 构造函数，创建一个具有指定 ID 的 RemovedBlackList 实体
- save(): void: 保存实体到图数据库中
- static loadInBlock(id: Bytes): RemovedBlackList | null: 在当前区块中加载指定 ID 的实体
- static load(id: Bytes): RemovedBlackList | null: 从存储中加载指定 ID 的实体
- 各种属性访问器方法（id, _user, blockNumber, blockTimestamp, transactionHash）

### Approval 类方法
- constructor(id: Bytes): 构造函数，创建一个具有指定 ID 的 Approval 实体
- save(): void: 保存实体到图数据库中
- static loadInBlock(id: Bytes): Approval | null: 在当前区块中加载指定 ID 的实体
- static load(id: Bytes): Approval | null: 从存储中加载指定 ID 的实体
- 各种属性访问器方法（id, owner, spender, value, blockNumber, blockTimestamp, transactionHash）

### Transfer 类方法
- constructor(id: Bytes): 构造函数，创建一个具有指定 ID 的 Transfer 实体
- save(): void: 保存实体到图数据库中
- static loadInBlock(id: Bytes): Transfer | null: 在当前区块中加载指定 ID 的实体
- static load(id: Bytes): Transfer | null: 从存储中加载指定 ID 的实体
- 各种属性访问器方法（id, from, to, value, blockNumber, blockTimestamp, transactionHash）

### Pause 类方法
- constructor(id: Bytes): 构造函数，创建一个具有指定 ID 的 Pause 实体
- save(): void: 保存实体到图数据库中
- static loadInBlock(id: Bytes): Pause | null: 在当前区块中加载指定 ID 的实体
- static load(id: Bytes): Pause | null: 从存储中加载指定 ID 的实体
- 各种属性访问器方法（id, blockNumber, blockTimestamp, transactionHash）

### Unpause 类方法
- constructor(id: Bytes): 构造函数，创建一个具有指定 ID 的 Unpause 实体
- save(): void: 保存实体到图数据库中
- static loadInBlock(id: Bytes): Unpause | null: 在当前区块中加载指定 ID 的实体
- static load(id: Bytes): Unpause | null: 从存储中加载指定 ID 的实体
- 各种属性访问器方法（id, blockNumber, blockTimestamp, transactionHash）

## 3. generated/TetherToken/TetherToken.ts 文件中的事件类方法

### Issue 类方法
- get params(): Issue__Params: 获取事件参数对象

### Issue__Params 类方法
- constructor(event: Issue): 构造函数，创建参数对象
- get amount(): BigInt: 获取发行的代币数量

### Redeem 类方法
- get params(): Redeem__Params: 获取事件参数对象

### Redeem__Params 类方法
- constructor(event: Redeem): 构造函数，创建参数对象
- get amount(): BigInt: 获取赎回的代币数量

### Deprecate 类方法
- get params(): Deprecate__Params: 获取事件参数对象

### Deprecate__Params 类方法
- constructor(event: Deprecate): 构造函数，创建参数对象
- get newAddress(): Address: 获取新合约地址

### Params 类方法
- get params(): Params__Params: 获取事件参数对象

### Params__Params 类方法
- constructor(event: Params): 构造函数，创建参数对象
- get feeBasisPoints(): BigInt: 获取费用基点
- get maxFee(): BigInt: 获取最大费用

### DestroyedBlackFunds 类方法
- get params(): DestroyedBlackFunds__Params: 获取事件参数对象

### DestroyedBlackFunds__Params 类方法
- constructor(event: DestroyedBlackFunds): 构造函数，创建参数对象
- get _blackListedUser(): Address: 获取黑名单用户地址
- get _balance(): BigInt: 获取用户余额

### AddedBlackList 类方法
- get params(): AddedBlackList__Params: 获取事件参数对象

### AddedBlackList__Params 类方法
- constructor(event: AddedBlackList): 构造函数，创建参数对象
- get _user(): Address: 获取用户地址

### RemovedBlackList 类方法
- get params(): RemovedBlackList__Params: 获取事件参数对象

### RemovedBlackList__Params 类方法
- constructor(event: RemovedBlackList): 构造函数，创建参数对象
- get _user(): Address: 获取用户地址

### Approval 类方法
- get params(): Approval__Params: 获取事件参数对象

### Approval__Params 类方法
- constructor(event: Approval): 构造函数，创建参数对象
- get owner(): Address: 获取授权者地址
- get spender(): Address: 获取被授权者地址
- get value(): BigInt: 获取授权金额

### Transfer 类方法
- get params(): Transfer__Params: 获取事件参数对象

### Transfer__Params 类方法
- constructor(event: Transfer): 构造函数，创建参数对象
- get from(): Address: 获取转账发起方地址
- get to(): Address: 获取转账接收方地址
- get value(): BigInt: 获取转账金额

### Pause 类方法
- get params(): Pause__Params: 获取事件参数对象

### Pause__Params 类方法
- constructor(event: Pause): 构造函数，创建参数对象

### Unpause 类方法
- get params(): Unpause__Params: 获取事件参数对象

### Unpause__Params 类方法
- constructor(event: Unpause): 构造函数，创建参数对象