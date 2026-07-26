// Test de fumee ("smoke test") : il ne teste aucun contrat.
// Son seul but est de prouver que la chaine d'outils est correctement branchee
// AVANT d'ecrire la moindre ligne de Solidity. Si ce test passe, tout le reste
// des erreurs que tu verras ensuite viendra de TON code, pas de l'installation.

const { expect } = require("chai");        // la bibliotheque d'assertions
const { ethers } = require("hardhat");     // injecte par le plugin hardhat-ethers

describe("Etape 0 - la chaine d'outils repond", function () {
  it("hardhat-ethers fournit des comptes de test finances", async function () {
    // getSigners() rend les 20 comptes definis dans hardhat.config.js.
    // Un "signer" = un portefeuille capable de signer des transactions.
    const signers = await ethers.getSigners();

    expect(signers.length).to.equal(20);

    // provider = notre connexion a la blockchain ephemere en memoire.
    const solde = await ethers.provider.getBalance(signers[0].address);

    // parseEther("10000") convertit "10000 ETH" en wei (10000 * 10^18).
    // On manipule TOUJOURS des entiers en Solidity : il n'y a pas de nombres a virgule.
    expect(solde).to.equal(ethers.parseEther("10000"));
  });

  it("les matchers chai de Hardhat sont charges", async function () {
    // `.to.be.properAddress` n'existe pas dans chai de base : il vient de
    // @nomicfoundation/hardhat-chai-matchers. Si cette ligne passe, le plugin est bien actif.
    const [proprietaire] = await ethers.getSigners();
    expect(proprietaire.address).to.be.properAddress;
  });
});
