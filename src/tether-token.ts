import {
  Issue as IssueEvent,
  Redeem as RedeemEvent,
  Deprecate as DeprecateEvent,
  Params as ParamsEvent,
  DestroyedBlackFunds as DestroyedBlackFundsEvent,
  AddedBlackList as AddedBlackListEvent,
  RemovedBlackList as RemovedBlackListEvent,
  Approval as ApprovalEvent,
  Transfer as TransferEvent,
  Pause as PauseEvent,
  Unpause as UnpauseEvent
} from "../generated/TetherToken/TetherToken"
import {
  Issue,
  Redeem,
  Deprecate,
  Params,
  DestroyedBlackFunds,
  AddedBlackList,
  RemovedBlackList,
  Approval,
  Transfer,
  Pause,
  Unpause
} from "../generated/schema"

// 处理发行代币事件
// 当有新的 USDT 发行时调用此方法，创建并保存一个 Issue 实体，
// 记录发行的代币数量、区块号、时间戳和交易哈希。
export function handleIssue(event: IssueEvent): void {
  let entity = new Issue(
    event.transaction.hash.concatI32(event.logIndex.toI32())
  )
  entity.amount = event.params.amount

  entity.blockNumber = event.block.number
  entity.blockTimestamp = event.block.timestamp
  entity.transactionHash = event.transaction.hash

  entity.save()
}

// 处理赎回代币事件
// 当有 USDT 被赎回时调用此方法，创建并保存一个 Redeem 实体，
// 记录赎回的代币数量、区块号、时间戳和交易哈希。
export function handleRedeem(event: RedeemEvent): void {
  let entity = new Redeem(
    event.transaction.hash.concatI32(event.logIndex.toI32())
  )
  entity.amount = event.params.amount

  entity.blockNumber = event.block.number
  entity.blockTimestamp = event.block.timestamp
  entity.transactionHash = event.transaction.hash

  entity.save()
}

// 处理合约废弃事件
// 当当前合约被废弃并迁移到新合约时调用此方法，创建并保存一个 Deprecate 实体，
// 记录新的合约地址、区块号、时间戳和交易哈希。
export function handleDeprecate(event: DeprecateEvent): void {
  let entity = new Deprecate(
    event.transaction.hash.concatI32(event.logIndex.toI32())
  )
  entity.newAddress = event.params.newAddress

  entity.blockNumber = event.block.number
  entity.blockTimestamp = event.block.timestamp
  entity.transactionHash = event.transaction.hash

  entity.save()
}

// 处理参数设置事件
// 当合约参数（如费用）被修改时调用此方法，创建并保存一个 Params 实体，
// 记录费用基点和最大费用、区块号、时间戳和交易哈希。
export function handleParams(event: ParamsEvent): void {
  let entity = new Params(
    event.transaction.hash.concatI32(event.logIndex.toI32())
  )
  entity.feeBasisPoints = event.params.feeBasisPoints
  entity.maxFee = event.params.maxFee

  entity.blockNumber = event.block.number
  entity.blockTimestamp = event.block.timestamp
  entity.transactionHash = event.transaction.hash

  entity.save()
}

// 处理销毁黑名单资金事件
// 当黑名单地址的资金被销毁时调用此方法，创建并保存一个 DestroyedBlackFunds 实体，
// 记录黑名单用户地址和被销毁的余额、区块号、时间戳和交易哈希。
export function handleDestroyedBlackFunds(
  event: DestroyedBlackFundsEvent
): void {
  let entity = new DestroyedBlackFunds(
    event.transaction.hash.concatI32(event.logIndex.toI32())
  )
  entity._blackListedUser = event.params._blackListedUser
  entity._balance = event.params._balance

  entity.blockNumber = event.block.number
  entity.blockTimestamp = event.block.timestamp
  entity.transactionHash = event.transaction.hash

  entity.save()
}

// 处理添加黑名单事件
// 当地址被添加到黑名单时调用此方法，创建并保存一个 AddedBlackList 实体，
// 记录添加到黑名单的用户地址、区块号、时间戳和交易哈希。
export function handleAddedBlackList(event: AddedBlackListEvent): void {
  let entity = new AddedBlackList(
    event.transaction.hash.concatI32(event.logIndex.toI32())
  )
  entity._user = event.params._user

  entity.blockNumber = event.block.number
  entity.blockTimestamp = event.block.timestamp
  entity.transactionHash = event.transaction.hash

  entity.save()
}

// 处理移除黑名单事件
// 当地址从黑名单中移除时调用此方法，创建并保存一个 RemovedBlackList 实体，
// 记录从黑名单移除的用户地址、区块号、时间戳和交易哈希。
export function handleRemovedBlackList(event: RemovedBlackListEvent): void {
  let entity = new RemovedBlackList(
    event.transaction.hash.concatI32(event.logIndex.toI32())
  )
  entity._user = event.params._user

  entity.blockNumber = event.block.number
  entity.blockTimestamp = event.block.timestamp
  entity.transactionHash = event.transaction.hash

  entity.save()
}

// 处理授权事件
// 当一个地址授权另一个地址使用其代币时调用此方法，创建并保存一个 Approval 实体，
// 记录授权者、被授权者和授权金额、区块号、时间戳和交易哈希。
export function handleApproval(event: ApprovalEvent): void {
  let entity = new Approval(
    event.transaction.hash.concatI32(event.logIndex.toI32())
  )
  entity.owner = event.params.owner
  entity.spender = event.params.spender
  entity.value = event.params.value

  entity.blockNumber = event.block.number
  entity.blockTimestamp = event.block.timestamp
  entity.transactionHash = event.transaction.hash

  entity.save()
}

// 处理转账事件
// 当发生代币转账时调用此方法，创建并保存一个 Transfer 实体，
// 记录转账发起方、接收方和转账金额、区块号、时间戳和交易哈希。
export function handleTransfer(event: TransferEvent): void {
  let entity = new Transfer(
    event.transaction.hash.concatI32(event.logIndex.toI32())
  )
  entity.from = event.params.from
  entity.to = event.params.to
  entity.value = event.params.value

  entity.blockNumber = event.block.number
  entity.blockTimestamp = event.block.timestamp
  entity.transactionHash = event.transaction.hash

  entity.save()
}

// 处理暂停事件
// 当合约被暂停时调用此方法，创建并保存一个 Pause 实体，
// 记录暂停状态、区块号、时间戳和交易哈希。
export function handlePause(event: PauseEvent): void {
  let entity = new Pause(
    event.transaction.hash.concatI32(event.logIndex.toI32())
  )

  entity.blockNumber = event.block.number
  entity.blockTimestamp = event.block.timestamp
  entity.transactionHash = event.transaction.hash

  entity.save()
}

// 处理恢复事件
// 当合约从暂停状态恢复时调用此方法，创建并保存一个 Unpause 实体，
// 记录恢复状态、区块号、时间戳和交易哈希。
export function handleUnpause(event: UnpauseEvent): void {
  let entity = new Unpause(
    event.transaction.hash.concatI32(event.logIndex.toI32())
  )

  entity.blockNumber = event.block.number
  entity.blockTimestamp = event.block.timestamp
  entity.transactionHash = event.transaction.hash

  entity.save()
}