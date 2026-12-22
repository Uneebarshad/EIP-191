# EIP-191 Signed Data

Blockchain assignment 11: EIP-191 signed data using ethers.js.

## What it does

1. Creates a test wallet.
2. Signs a plain-text message (`Hello, I am Uneeb`) with `signMessage`.
   Ethers adds the EIP-191 prefix (`\x19Ethereum Signed Message:\n` + length)
   automatically, so the signature can never be mistaken for a transaction.
3. Recovers the signer address from the signature with `verifyMessage`
   and checks it matches the wallet address — result: **TRUE**.
4. Changes one word in the message (`Uneeb` → `Ali`) and verifies again
   with the same signature — the recovered address is different,
   result: **FALSE**. Changing the message makes the signature useless.

## Run it

```bash
npm install
node index.js
```

## Sample output

```
Signer address: 0x06575518a803cB985f41bF50d293D1FaAAdaD3E8

Message:    Hello, I am Uneeb
Signature:  0x2ef7db6f...

Recovered signer: 0x06575518a803cB985f41bF50d293D1FaAAdaD3E8
Verify result: TRUE - signature sahi hai

Changed message: Hello, I am Ali
Recovered signer: 0xe8dA5BCb64170Acf48aBBca347990218463319Fd
Verify result: FALSE - message badla gaya, signature match nahi hua
```

The address and signature change on every run because a fresh random
wallet is created each time.
