const Block = require("./Block");
const Blockchain = require("./Blockchain");

console.log("====区块链测试开始========");

try {
    // 1. 测试创世区块
    console.log("1. 测试创世区块:");
    const genesis = Block.genesis;
    console.log("--索引: ", genesis.index);
    console.log("--数据: ", genesis.data);
    console.log("--哈希值: ", genesis.hash);
    console.log("--时间戳: ", genesis.timestamp);
    console.log("--nonce: ", genesis.nonce);

    // 2. 测试初始化区块链
    console.log("2. 测试区块链初始化:");
    const blockchain = new Blockchain();
    console.log("--区块链长度: ", blockchain.get().length);
    console.log("--区块的最新索引: ", blockchain.latestBlock.index);
    console.log("--挖矿难度: ", blockchain.difficulty);

    // 3. 测试哈希难度验证
    console.log("3. 测试哈希难度验证:");
    console.log("--当前难度要求: ", blockchain.difficulty, "个前导0");
    const validHash = "000abc123def";
    const invalidHash = "00123def1111";
    console.log("--有效哈希值: ", validHash);
    console.log("--无效哈希值: ", invalidHash);
    console.log("--" + validHash + " 是否有效哈希值: ", blockchain.isValidHashDifficulty(validHash));
    console.log("--" + invalidHash + " 是否有效哈希值: ", blockchain.isValidHashDifficulty(invalidHash));
} catch (error) {
    console.log(error);
}
