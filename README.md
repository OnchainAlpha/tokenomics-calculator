# Tokenomics calculator by Onchain Bureau

**[Try the live demo →](https://onchainalpha.github.io/tokenomics-calculator/)** · [All demos](https://onchainalpha.github.io/onchain-bureau-demos/)

Divide the supply of a fictional token among community grants, the team, liquidity and a treasury. Check whether every token has a place.

![Tokenomics calculator showing the sample token distribution](preview.png)

**Want the rest of the code?** Join [Web3 BD Hub](https://t.me/web3bdhub) by referral or email [info@onchainbureau.com](mailto:info@onchainbureau.com?subject=GitHub%20%2F%20tokenomics-calculator) and mention `tokenomics-calculator`.

## Try the example

The four groups start with 95% of a 50 million token supply. That leaves 2.5 million unassigned. Increase the treasury from 25% to 30% to balance the plan. One further percentage point creates a shortfall of 500,000 tokens.

An empty section of the bar represents unallocated supply. Above 100%, the bar shows how the proposed total would be split. This model excludes vesting, minting and burns.

## Run locally

[Download the source ZIP](https://github.com/OnchainAlpha/tokenomics-calculator/archive/refs/heads/main.zip), extract it and open `index.html`. Run `node --test` in the extracted folder with Node.js 22. You can also use the calculation independently.

```js
const { calculate } = require("./model.js");
console.log(calculate(50, 45, 15, 10, 25).balance); // 2500000
```

This example uses fictional data. It requires no API key or wallet and makes no network requests.

[Browse all Onchain Bureau and Wirebrain projects](https://github.com/OnchainAlpha/onchain-bureau-demos) · [Onchain Bureau](https://onchainbureau.com/) · [Wirebrain](https://wirebrain.onchainbureau.com/)
