// import React, { useState, useEffect, useRef } from "react";
// import Web3Modal from "web3modal";
// import { providers, Contract } from "ethers";

// const App = () => {
//   const [walletConnected, setWalletConnected] = useState(false);
//   const web3ModalRef = useRef();

//   const connectWallet = async () => {
//     try {
//       const provider = await web3ModalRef.current.connect();
//       const web3Provider = new providers.Web3Provider(provider);
//       const signer = web3Provider.getSigner();
//       setWalletConnected(true);
//       console.log("Successfully Connected to Wallet");
//     } catch (error) {
//       console.error("Error connecting to wallet: ", error);
//     }
//   };

//   useEffect(() => {
//     if (!walletConnected) {
//       web3ModalRef.current = new Web3Modal({
//         network: "goerli", // change to desired network
//         providerOptions: {},
//         disableInjectedProvider: false,
//       });
//     }
//   }, [walletConnected]);

//   return (
//     <div>
//       <button onClick={connectWallet}>Connect Wallet</button>
//     </div>
//   );
// };

// export default App;




import Web3Modal from 'web3modal'
import { WalletConnectProvider } from '@walletconnect/web3-provider';

const web3Modal = new Web3Modal({
    network: 'mainnet',
    providerOptions: {
      walletconnect: {
        package: WalletConnectProvider,
        options: {
          infuraId: 'YOUR_INFURA_PROJECT_ID'
        }
      }
    }
  })
  web3Modal.connect().then(provider => {
    const web3 = new Web3(provider)
    // Your Web3.js code here
  })
  web3Modal.connect().then(provider => {
    const web3 = new Web3(provider)
    const message = 'hello world'
    web3.eth.getAccounts().then(accounts => {
      const signerAddress = accounts[0]
      web3.eth.sign(message, signerAddress).then(signature => {
        console.log(`Signature: ${signature}`)
      })
    })
  })
    