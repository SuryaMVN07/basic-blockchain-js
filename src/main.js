const Blockchain = require('./blockchain');
const Block = require('./block');

const mychain = new Blockchain();

console.log("Adding block 1...");
mychain.addBlock(new Block(1, "2025-08-01", { amount: 100 }));

console.log("Adding block 2...");
mychain.addBlock(new Block(2, "2025-08-02", { amount: 200 }));

console.log("Adding block 3...");
mychain.addBlock(new Block(3, "2025-08-03", { amount: 300 }));

console.log("Blockchain :");
console.log(JSON.stringify(mychain, null, 4));

console.log("Is blockchain valid? " + mychain.isChainValid());