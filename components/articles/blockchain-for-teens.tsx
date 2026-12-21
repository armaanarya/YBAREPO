'use client'

import React from 'react'
import { ArticleLayout } from './ArticleLayout'
import Image from 'next/image'
import { MEDIUM_POST, MEDIUM_PUB } from '@/lib/articles'
import { track } from '@/lib/track'

export function BlockchainForTeensArticle() {

  return (
    <ArticleLayout slug="what-is-blockchain-for-teens" lede="A student introduction to shared records and how blockchains work.">
        <figure>
          <Image src="/articles/blockchain-hero.png" alt="What is Blockchain? (For Teens)" width={562} height={574} />
        </figure>

        <p>
          I am Sumedh Seetharaman, finance lead at the Youth Blockchain Association. Here is how I think about blockchain and why it is worth learning about in high school.
        </p>
        <p>
          A blockchain is a shared record that several computers check using agreed rules. The <a href="https://www.postofficehorizoninquiry.org.uk/" target="_blank" rel="noopener noreferrer">UK Post Office Horizon scandal</a> shows why access to records and the ability to challenge them matter. Faulty accounting records were used against branch operators, with devastating consequences. A shared record can make changes easier to trace, but a blockchain would not automatically fix bad data or unfair decisions.
        </p>
        <p>
          When you send money through a bank or buy something online, an organization keeps the transaction record. That arrangement is useful, but you rely on the organization to maintain accurate records and resolve disputes. A public blockchain takes a different approach: participants can check the record themselves.
        </p>
        <p>
          Transactions are grouped into blocks. Each block links to the one before it through a cryptographic hash, a value calculated from the data. Changing an earlier transaction changes its hash and breaks those links. Different networks use different rules to agree on which blocks to accept. In Bitcoin, rewriting confirmed history requires repeating proof of work and competing with the rest of the network. The <a href="https://developer.bitcoin.org/devguide/block_chain.html" target="_blank" rel="noopener noreferrer">Bitcoin developer guide</a> explains that process.
        </p>
        <p>
          Blockchains can also record ticket ownership, product histories, or digital assets. These uses still depend on the surrounding system. Recording a sneaker on a blockchain does not prove the physical shoe is genuine. A supply-chain record is only as useful as the information entered into it.
        </p>

        <figure>
          <Image src="/articles/blockchain-market-growth.png" alt="Chart of projected blockchain market growth" width={1400} height={818} />
          <figcaption>
            A blockchain market growth projection. Forecasts depend on their assumptions.
          </figcaption>
        </figure>

        <p>
          When you send cryptocurrency, your wallet signs a transaction and broadcasts it to the network. Participants check whether it follows the rules before it is added to the chain. Confirmation rules differ across networks. On Bitcoin, later blocks make a confirmed transaction harder to reverse, but a mistaken payment generally has to be refunded by its recipient.
        </p>
        <p>
          Learning about blockchain can lead you toward software development, design, or questions about law and policy. You do not need to choose a career now. Start by understanding how the record works, try a small project, and ask which problems the technology can actually solve.
        </p>

        <h2>Further reading</h2>
        <ol>
          <li>TekRevol. <em>Blockchain Statistics &amp; Facts 2025.</em> <a href="https://www.tekrevol.com/blogs/blockchain-statistics-facts/" target="_blank" rel="noopener noreferrer">https://www.tekrevol.com/blogs/blockchain-statistics-facts/</a></li>
          <li>CoinLaw. <em>Web3 Economy Statistics 2026.</em> <a href="https://coinlaw.io/web3-economy-statistics/" target="_blank" rel="noopener noreferrer">https://coinlaw.io/web3-economy-statistics/</a></li>
          <li>SQ Magazine. <em>Blockchain Statistics 2026.</em> <a href="https://sqmagazine.co.uk/blockchain-statistics/" target="_blank" rel="noopener noreferrer">https://sqmagazine.co.uk/blockchain-statistics/</a></li>
          <li>ElectroIQ. <em>Blockchain Statistics and Facts (2025).</em> <a href="https://electroiq.com/stats/blockchain-statistics/" target="_blank" rel="noopener noreferrer">https://electroiq.com/stats/blockchain-statistics/</a></li>
          <li>CoinLaw. <em>Crypto Industry Employment Statistics 2026.</em> <a href="https://coinlaw.io/crypto-industry-employment-statistics/" target="_blank" rel="noopener noreferrer">https://coinlaw.io/crypto-industry-employment-statistics/</a></li>
          <li>Algorand. <em>Blockchain Developer Salary and Job Outlook (2025).</em> <a href="https://algorand.co/blog/blockchain-developer-salary-and-job-outlook-2025" target="_blank" rel="noopener noreferrer">https://algorand.co/blog/blockchain-developer-salary-and-job-outlook-2025</a></li>
          <li>Market.us. <em>Blockchain Technology Market.</em> <a href="https://market.us/report/blockchain-technology-market/" target="_blank" rel="noopener noreferrer">https://market.us/report/blockchain-technology-market/</a></li>
        </ol>

        <p>
          Follow our Medium publication for more student-written articles.
        </p>
        <p>
          Thanks for reading.
        </p>

        <p>
          <a href={MEDIUM_POST} target="_blank" rel="noopener noreferrer" onClick={() => track('button_click', 'articles', { button: 'original_post' })}>What is Blockchain? (For Teens)</a> was originally published in <a href={MEDIUM_PUB} target="_blank" rel="noopener noreferrer">Youth Blockchain Association</a> on Medium.
        </p>
    </ArticleLayout>
  )
}
