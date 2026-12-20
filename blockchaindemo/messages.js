const messageType = require("./messages-type.js");

// 消息工厂：根据不同的消息类型生成对应的通信消息
class Messages {
  // 请求对方返回最新的区块
  static getLatestBlock() {
    return {
      type: messageType.REQUEST_LATEST_BLOCK,
    };
  }

  // 响应对方，返回最新的区块
  static sendLatestBlock(block) {
    return {
      type: messageType.RECEIVE_LATEST_BLOCK,
      data: block,
    };
  }

  // 请求对方返回整条区块链
  static getBlockchain() {
    return {
      type: messageType.REQUEST_LATEST_BLOCKCHAIN,
    };
  }

  // 响应对方，返回整条区块链
  static sendBlockchain(blockchain) {
    return {
      type: messageType.RECEIVE_LATEST_BLOCKCHAIN,
      data: blockchain,
    };
  }

  // 节点握手消息，告知对方本节点的监听端口
  static sendHandshake(port) {
    return {
      type: messageType.HANDSHAKE,
      data: {
        port: port,
      },
    };
  }
}

module.exports = Messages;
