import { useState } from "react";
import { ethers } from "ethers";

export default function ConnectWallet() {
    const [account, setAccount] = useState(null);

const connectWallet = async () => {

try {
const provider = new ethers.BrowserProvider(window.ethereum);
const accounts = await provider.send("eth_requestAccounts", []);
setAccount(accounts[0]);
} catch (error) {
console.error("Error connecting to wallet:", error);
};
};
  return (
  <>
    { !account ? (
        <button className="connect-wallet" onClick={connectWallet}>
          Connect Wallet
        </button>
      ) : (
       <span className="show-account">
  {account.length > 10 ? account.slice(0, 6) + '...' + account.slice(-4) : account}
</span>

      )
    }
  </>
);
};