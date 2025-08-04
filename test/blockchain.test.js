const Blockchain = require("../src/blockchain");
const Block = require("../src/block");

const testChain = new Blockchain();

testChain.addBlock(new Block(1, "2025-08-01", { amount: 100 }));
testChain.addBlock(new Block(2, "2025-08-02", { amount: 200 }));

console.log("✅ Should be valid initially:");
console.log("Valid?", testChain.isChainValid());

testChain.chain[1].data = { amount: 99999 }; // tampering
testChain.chain[1].hash = testChain.chain[1].calculateHash();

console.log("\n🚨 Should be invalid after tampering:");
console.log("Valid?", testChain.isChainValid());
