'use client'

import React from 'react'
import { ArticleLayout } from './ArticleLayout'
import Image from 'next/image'
import { MEDIUM_PUB } from '@/lib/articles'
import { track } from '@/lib/track'

export function WhatIsBitcoinArticle() {

  return (
    <ArticleLayout slug="what-is-bitcoin-a-guide-to-digital-money-and-decentralization">
        <figure>
          <Image src="/articles/what-is-bitcoin-hero.png" alt="What Is Bitcoin? A Guide to Digital Money and Decentralization" width={480} height={388} />
        </figure>

        <p>
          On May 22, 2010, programmer Laszlo Hanyecz paid <strong>10,000 bitcoins for two pizzas</strong>. The purchase is remembered as Bitcoin Pizza Day. It is an early example of someone using bitcoin to buy something.
        </p>


        <h2>What is Bitcoin?</h2>
        <p>
          Bitcoin is digital money. It launched in 2009 under the name Satoshi Nakamoto. You can send it online, and the network records the transfer without moving physical coins or notes.
        </p>
        <p>
          A Bitcoin payment does not require a bank to approve it. Instead, computers on the network check the transaction against shared rules. A service such as Coinbase is a cryptocurrency exchange, where people can buy or sell bitcoin; it is not the currency itself.
        </p>
        <p>
          <strong>Risk</strong>: Bitcoin can lose value quickly. Understanding how it works does not make buying it a safe investment.
        </p>

        <h2>How the blockchain works</h2>
        <p>
          Bitcoin's blockchain is a public record of confirmed transactions. Anyone can inspect it. Unlike a bank's internal ledger, copies are stored and checked by independent computers called nodes.
        </p>
        <p>
          Think of a shared document whose earlier entries are difficult to change. The analogy is limited: Bitcoin uses cryptographic links and proof of work to protect its history, rather than document permissions.
        </p>
        <p>
          Each full node checks transactions and blocks against the network's rules. An altered copy does not become valid because one computer presents it. Changing confirmed history requires recreating the proof of work and competing with the rest of the network, as the <a href="https://developer.bitcoin.org/devguide/block_chain.html" target="_blank" rel="noopener noreferrer">Bitcoin developer guide</a> explains.
        </p>
        <p>
          Miners compete to add a block by finding a hash that meets the network's difficulty target. Other nodes check the proposed block. A valid block lets its miner claim a reward that includes newly issued bitcoin and transaction fees. Blocks arrive about every ten minutes on average, though any one block may take longer or less time.
        </p>
        <p>
          Bitcoin's current rules cap the supply at <strong>21 million coins</strong>. That limit is one reason people compare it with gold. A limited supply does not guarantee that its price will rise.
        </p>

        <h2>What decentralization means</h2>

        <p>
          A bank maintains its customers' account records and decides whether to process payments. Using a bank means relying on its systems and policies, including its handling of fees, errors, and account restrictions.
        </p>
        <p>
          Bitcoin has no single organization approving every transaction. Independent computers follow shared rules to check the record.
        </p>
        <p>
          In a group project, one person might control the only copy of the document. Sharing copies lets others notice a change. Bitcoin adds rules for accepting changes and proof of work to make rewriting history costly. Agreement comes from those rules, not a vote by every person who owns bitcoin.
        </p>
        <p>
          Without one central operator, Bitcoin is harder to shut down at a single point. People can propose changes to its software, but participants choose which software and rules to run. Decentralization does not mean the rules can change without agreement.
        </p>

        <h2>Risks to understand</h2>
        <p>
          Bitcoin payments generally cannot be reversed by a central support team. If you send money to the wrong person, you may need the recipient to refund it. The price can also change sharply. You can check current prices and historical changes on <a href="https://finance.yahoo.com/quote/BTC-USD/" target="_blank" rel="noopener noreferrer">Yahoo Finance's Bitcoin page</a>. Mining also uses electricity. These risks matter even if you understand the technology.
        </p>

        <figure>
          <Image src="/articles/what-is-bitcoin-price-chart.png" alt="Chart of the Bitcoin price rising and falling over time" width={1400} height={974} />
          <figcaption>
            <em>Bitcoin’s price can rise and fall sharply. Source: Yahoo Finance</em>
          </figcaption>
        </figure>

        <h2>Questions to ask before using Bitcoin</h2>
        <p>
          Bitcoin uses a public transaction record and a network of independent computers to process payments. It makes some kinds of record tampering difficult, but it does not prevent scams or guarantee that funds are safe.
        </p>
        <p>
          The useful questions are practical. Who controls your wallet? What happens if you lose access? What does a payment cost, and how long might confirmation take? Learning the answers is a better starting point than assuming the technology solves every problem.
        </p>

        <h2>Further reading</h2>
        <ul>
          <li><a href="https://bitcoin.org/en/how-it-works" target="_blank" rel="noopener noreferrer">Bitcoin.org: how transactions work</a></li>
          <li><a href="https://bitcoin.org/en/you-need-to-know" target="_blank" rel="noopener noreferrer">Bitcoin.org: risks to understand</a></li>
          <li><a href="https://finance.yahoo.com/quote/BTC-USD/" target="_blank" rel="noopener noreferrer"><strong>Yahoo Finance, Bitcoin (BTC-USD)</strong></a><strong>:</strong> the live price, recent news, and price history.</li>
          <li><a href="https://www.nerdwallet.com/article/investing/what-is-bitcoin" target="_blank" rel="noopener noreferrer"><strong>NerdWallet, What Is Bitcoin?</strong></a><strong>:</strong> a clear, beginner-friendly overview.</li>
          <li><a href="https://www.coinbase.com/learn/crypto-basics/what-is-bitcoin" target="_blank" rel="noopener noreferrer"><strong>Coinbase Learn, What is Bitcoin?</strong></a><strong>:</strong> the basics, explained simply.</li>
        </ul>

        <p>
          <em>This article is for learning purposes only and isn’t financial advice. Cryptocurrency is high-risk, so always do your own research before making any decisions.</em>
        </p>

        <p>
          <a href="https://medium.com/youth-blockchain-association/what-is-bitcoin-a-guide-to-digital-money-and-decentralization-a1a21b5b1e6f" target="_blank" rel="noopener noreferrer" onClick={() => track('button_click', 'articles', { button: 'original_post' })}>What Is Bitcoin? A Guide to Digital Money and Decentralization</a> was originally published in <a href={MEDIUM_PUB} target="_blank" rel="noopener noreferrer">Youth Blockchain Association</a> on Medium.
        </p>
    </ArticleLayout>
  )
}
