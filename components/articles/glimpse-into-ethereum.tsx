'use client'

import React from 'react'
import { ArticleLayout } from './ArticleLayout'
import Image from 'next/image'
import { MEDIUM_PUB } from '@/lib/articles'
import { track } from '@/lib/track'

const SOURCES: [string, string][] = [
  ['Ethereum overview', 'https://ethereum.org/what-is-ethereum/'],
  ['Blockchain basics', 'https://ethereum.org/developers/docs/intro-to-ethereum/'],
  ['Gas fees explained', 'https://ethereum.org/developers/docs/gas/'],
  ['How smart contracts work', 'https://ethereum.org/developers/docs/smart-contracts/'],
  ['Stablecoins explained', 'https://ethereum.org/stablecoins/'],
  ['DeFi explained', 'https://ethereum.org/defi/'],
  ['NFTs explained', 'https://ethereum.org/nft/'],
  ['Ethereum wallets', 'https://ethereum.org/wallets/'],
  ['How transactions work', 'https://ethereum.org/developers/docs/transactions/'],
  ['Staking explained', 'https://ethereum.org/staking/'],
  ['Ethereum’s energy use', 'https://ethereum.org/energy-consumption/'],
  ['Layer 2 networks', 'https://ethereum.org/layer-2/'],
  ['Ether explained', 'https://ethereum.org/what-is-ether/'],
  ['Security and scam prevention', 'https://ethereum.org/security/'],
]

export function GlimpseIntoEthereumArticle() {

  return (
    <ArticleLayout slug="a-glimpse-into-ethereum">
        <figure>
          <Image src="/articles/ethereum-hero.png" alt="The Ethereum logo" width={540} height={834} />
        </figure>

        <p>
          Ethereum is a network of computers that lets people send digital money and use apps built on a shared public record. No single company runs the whole network.
        </p>
        <p>
          It launched in 2015, created by Vitalik Buterin and a team of co-founders. To understand it, start with that shared record.
        </p>

        <h2>What is a blockchain?</h2>
        <p>
          Think of a notebook that records payments. Instead of one bank keeping the notebook, many computers keep copies and check new entries against the same rules.
        </p>
        <p>
          Payments are grouped into batches called blocks. Each block connects to the one before it. This linked record is called a blockchain.
        </p>
        <p>
          Ethereum uses this system to record transfers and run programs. Having many computers check the record makes it difficult for someone to change it dishonestly.
        </p>

        <h2>Ethereum and ether are different</h2>
        <p>
          Ethereum is the network. Ether, usually written as ETH, is its digital currency.
        </p>
        <p>
          When you send ETH or make a change through a program on Ethereum, you pay a transaction fee in ETH. This is called a gas fee. It pays for the work the network does to process your request.
        </p>
        <p>
          The fee changes depending on how busy the network is and how much work your request needs. It is separate from the amount you send.
        </p>

        <h2>What makes Ethereum different from Bitcoin?</h2>
        <p>
          Bitcoin was created as a way to send digital money without a bank handling the payment. Ethereum also supports programs called smart contracts.
        </p>
        <p>
          A smart contract is a program stored on the blockchain. When someone uses it, it follows the rules written in its code.
        </p>
        <p>
          A vending machine is a useful comparison. You choose a snack and put in enough money. The machine follows its instructions and gives you the snack.
        </p>
        <p>
          A smart contract can work similarly with digital items. For example, a program could send a digital collectible to a buyer after receiving the required payment.
        </p>
        <p>
          The word “smart” does not mean the program thinks for itself. People write its rules, and mistakes in those rules can cause problems.
        </p>

        <h2>What do people use it for?</h2>
        <p>
          Some people use Ethereum to send stablecoins. These are digital currencies designed to keep a steady value. USDC, for example, aims to stay worth one US dollar per coin. That value is a target, not a guarantee.
        </p>
        <p>
          Others use apps to lend or borrow digital money, or exchange one digital currency for another. These services are often called decentralized finance, or DeFi. Smart contracts handle transactions that a bank or broker would otherwise manage.
        </p>
        <p>
          Ethereum also supports NFTs. An NFT is a unique digital token that can represent a collectible or another item. The blockchain records which account owns the token. An image linked to an NFT can still be copied.
        </p>

        <h2>What happens when you send money?</h2>
        <figure>
          <Image src="/articles/ethereum-send-money.png" alt="Diagram of a decentralized ledger: Alice's payment to Bob passes through a ring of computers that each keep a copy of the record" width={1264} height={656} />
        </figure>
        <p>
          You use a wallet app to access your Ethereum account. The wallet lets you check your balance and approve payments. Your friend gives you an account address, which tells the network where to send the money.
        </p>
        <p>
          After you approve a payment, the wallet sends it to the network. Computers check that it follows the rules, including whether you have enough money. A valid payment can then be included in a block and added to the shared record.
        </p>
        <p>
          Participants called validators help check and add blocks. They put up ETH as a deposit, a process called staking. They earn rewards for doing this work, but can lose some of their deposit for breaking the rules. This system is called proof of stake.
        </p>
        <p>
          Ethereum switched to proof of stake in 2022. The change was called the Merge. The old system used computers competing to solve puzzles. Proof of stake uses much less electricity.
        </p>

        <h2>Why can fees be expensive?</h2>
        <p>
          Ethereum has limited space for transactions. When lots of people want to use it at once, fees can rise.
        </p>
        <p>
          Additional networks, such as Base and Arbitrum, process transactions separately and send information back to Ethereum. These are called layer 2 networks. They usually offer lower fees, though the cost and risks depend on the network you use.
        </p>

        <h2>Why do people buy ETH?</h2>
        <p>
          Some buy ETH to pay transaction fees. Others use it for staking or hope to sell it later at a higher price.
        </p>
        <p>
          Ethereum also permanently removes part of each transaction fee from circulation. This is called burning ETH. New ETH is created to reward validators, so burning does not mean the total supply always falls.
        </p>
        <p>
          None of these features guarantees that ETH will rise in price. Its value can fall sharply.
        </p>

        <h2>What can go wrong?</h2>
        <p>
          Ethereum can be difficult for beginners to use. Sending money to the wrong address can cause a permanent loss, and there is usually no way to undo a completed payment.
        </p>
        <p>
          Many wallets give you a secret recovery phrase: a set of words used to restore access to your account. Anyone who gets those words may be able to take your funds.
        </p>
        <p>
          Scams and faulty apps are other risks. A network can work correctly while an app built on it is unsafe.
        </p>
        <p>
          Ethereum gives people a way to send digital money and use programs on a shared network. Learning how it works is separate from deciding whether to buy ETH.
        </p>

        <h2>Sources</h2>
        <ul>
          {SOURCES.map(([label, href]) => (
            <li key={href}><a href={href} target="_blank" rel="noopener noreferrer">{label}</a></li>
          ))}
        </ul>

        <p>
          <a href="https://medium.com/youth-blockchain-association/a-glimpse-into-ethereum-8187b052429a" target="_blank" rel="noopener noreferrer" onClick={() => track('button_click', 'articles', { button: 'original_post' })}>A glimpse into Ethereum</a> was originally published in <a href={MEDIUM_PUB} target="_blank" rel="noopener noreferrer">Youth Blockchain Association</a> on Medium.
        </p>
    </ArticleLayout>
  )
}
