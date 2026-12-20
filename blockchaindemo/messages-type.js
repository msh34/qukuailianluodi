// 定义节点之间通信的消息类型枚举
const messageType = {
  // 请求对方返回最新的区块
  REQUEST_LATEST_BLOCK: "REQUEST_LATEST_BLOCK",
  // 响应对方返回最新的区块
  RECEIVE_LATEST_BLOCK: "RECEIVE_LATEST_BLOCK",
  // 请求对方返回整条区块链
  REQUEST_LATEST_BLOCKCHAIN: "REQUEST_LATEST_BLOCKCHAIN",
  // 响应对方返回整条区块链
  RECEIVE_LATEST_BLOCKCHAIN: "RECEIVE_LATEST_BLOCKCHAIN",
  // 节点握手
  HANDSHAKE: "HANDSHAKE",
};

module.exports = messageType;
