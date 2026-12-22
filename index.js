// EIP-191 Signed Data assignment (ethers.js)
//
// Kaam ye hai:
// 1. Wallet se plain-text message sign karo
// 2. Signature se signer ka address wapas nikalo (recover)
// 3. Message me aik lafz badal kar dekho ke verify fail ho jata hai

const { ethers } = require("ethers");

async function main() {
  // Step 1: Aik test wallet banao
  // (asal zindagi me ye MetaMask wala wallet hota hai)
  const wallet = ethers.Wallet.createRandom();
  console.log("Signer address:", wallet.address);

  // Step 2: Message sign karo
  // signMessage andar EIP-191 wala prefix khud laga deta hai:
  // "\x19Ethereum Signed Message:\n" + message ki length
  const message = "Hello, I am Uneeb";
  const signature = await wallet.signMessage(message);
  console.log("\nMessage:  ", message);
  console.log("Signature:", signature);

  // Step 3: Signature se signer recover karo
  // verifyMessage signature ko khol kar batata hai ke
  // ye message kis address ne sign kiya tha
  const recovered = ethers.verifyMessage(message, signature);
  console.log("\nRecovered signer:", recovered);
  console.log(
    "Verify result:",
    recovered === wallet.address ? "TRUE - signature sahi hai" : "FALSE"
  );

  // Step 4: Aik lafz badal kar check karo
  // Message badalte hi recovered address bhi badal jata hai,
  // yani purana signature naye message par kaam nahi karta
  const changedMessage = "Hello, I am Ali";
  const recovered2 = ethers.verifyMessage(changedMessage, signature);
  console.log("\nChanged message:", changedMessage);
  console.log("Recovered signer:", recovered2);
  console.log(
    "Verify result:",
    recovered2 === wallet.address
      ? "TRUE"
      : "FALSE - message badla gaya, signature match nahi hua"
  );
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
