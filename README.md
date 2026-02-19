# 🧱 Basic Blockchain in JavaScript

This is a simple blockchain implementation built using JavaScript. It includes features like block creation, hashing, and chain validation. Perfect for learning blockchain fundamentals!

## 🚀 Features

- **Genesis Block Creation** - Initialize the blockchain with a genesis block
- **Block Chaining via Hashes** - Link blocks together using cryptographic hashes
- **Chain Validation** - Verify the integrity of the entire blockchain
- **Easy to Extend** - Modular design ready for Proof of Work and Transactions
- **Pure JavaScript** - 100% JavaScript implementation with no external dependencies

## 📁 Folder Structure

```
src/
├── block.js          # Block class definition
├── blockchain.js     # Blockchain logic and operations
└── main.js          # Entry point and examples
```

## 📦 Installation

```bash
npm install
```

## 🚀 Getting Started

1. Clone the repository:
```bash
git clone https://github.com/SuryaMVN07/basic-blockchain-js.git
cd basic-blockchain-js
```

2. Install dependencies:
```bash
npm install
```

3. Run the application:
```bash
npm start
```

## 💻 Usage

```javascript
// Import blockchain classes
const Blockchain = require('./src/blockchain');
const Block = require('./src/block');

// Create a new blockchain instance
const myBlockchain = new Blockchain();

// Add blocks to the chain
myBlockchain.addBlock({ data: 'Transaction 1' });
myBlockchain.addBlock({ data: 'Transaction 2' });

// Validate the chain
console.log(myBlockchain.isChainValid()); // true
```

## 🔧 API Reference

### Blockchain Class

- `addBlock(data)` - Add a new block to the chain
- `isChainValid()` - Validate the integrity of the blockchain
- `getLatestBlock()` - Retrieve the most recent block
- `getChain()` - Get the entire blockchain

### Block Class

- `constructor(index, timestamp, data, previousHash)` - Create a new block
- `calculateHash()` - Generate the hash for the block
- `toString()` - Get string representation of the block

## 🎓 Learning Resources

This project is ideal for understanding:
- How blockchains store and link data
- Cryptographic hashing
- Chain validation principles
- Basic data structures

## 🔮 Future Enhancements

- [ ] Implement Proof of Work
- [ ] Add transaction support
- [ ] Create mining functionality
- [ ] Add difficulty adjustment
- [ ] Implement merkle tree

## 📝 License

This project is licensed under the MIT License.

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📞 Support

For questions or issues, please open a GitHub issue in the repository.