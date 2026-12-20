const vorpal = require("vorpal")();
const express = require("express");
const cors = require("cors");
const Blockchain = require("./Blockchain.js");
const P2p = require("./P2p.js");

// 实例化区块链与 P2P 网络
const blockchain = new Blockchain();
const p2p = new P2p(blockchain);

// 启动 HTTP API 服务
function startApiServer(port) {
  const app = express();
  app.use(cors());
  app.use(express.json());
  // 返回当前整条区块链
  app.get("/blocks", (req, res) => {
    res.json(blockchain.get());
  });
  // 挖出一个新区块并同步给已连接节点
  app.post("/mine", (req, res) => {
    const data = req.body && req.body.data;
    blockchain.mine(data);
    p2p.broadcastLatest();
    res.json(blockchain.get());
  });
  app.listen(port, () => {
    console.log(`API server started on port ${port}`);
  });
}

vorpal
  .command("open <port>", "Open a port for P2P communication. eg: open 2727")
  .action(function (args, callback) {
    p2p.startServer(args.port);
    callback();
  });

vorpal
  .command("connect <host> <port>", "Connect to a new peer. eg: connect localhost 2727")
  .action(function (args, callback) {
    p2p.connectToPeer(args.host, args.port);
    callback();
  });

vorpal
  .command("blockchain", "Show the current blockchain.")
  .action(function (args, callback) {
    console.log(blockchain.get());
    callback();
  });

vorpal
  .command("peers", "Show the current peers.")
  .action(function (args, callback) {
    console.log(p2p.peers);
    callback();
  });

vorpal
  .command("mine <data>", "Mine a new block. eg: mine 'hello11111'")
  .action(function (args, callback) {
    blockchain.mine(args.data);
    p2p.broadcastLatest();
    callback();
  });

vorpal
  .command("discover", "Discover new peers from your connected peers.")
  .action(function (args, callback) {
    p2p.discoverPeers();
    callback();
  });

vorpal
  .command("api <port>", "Start api server. eg: api 3001")
  .action(function (args, callback) {
    startApiServer(args.port);
    callback();
  });

vorpal.delimiter("blockchain>>>>>>>>").show();
console.log("欢迎来到blockchain命令行界面");
