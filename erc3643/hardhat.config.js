// Hardhat lit ce fichier au demarrage de CHAQUE commande (`hardhat test`, `hardhat compile`...).
// Les `require` ci-dessous "branchent" les plugins : ils ajoutent des objets globaux
// (comme `ethers`) et des fonctions de test (comme `.to.be.revertedWith(...)`).
require("@nomicfoundation/hardhat-ethers");        // donne l'objet global `ethers` dans les tests
require("@nomicfoundation/hardhat-chai-matchers"); // ajoute les assertions Solidity a chai
require("@nomicfoundation/hardhat-network-helpers"); // loadFixture, avance du temps, etc.

/** @type import('hardhat/config').HardhatUserConfig */
module.exports = {
  solidity: {
    version: "0.8.28", // OpenZeppelin 5.6.1 exige ^0.8.20 ; 0.8.28 est stable et recent
    settings: {
      optimizer: {
        enabled: true,
        // 200 = compromis standard : optimise pour un contrat appele souvent,
        // sans faire exploser la taille du bytecode deploye.
        runs: 200,
      },
    },
  },

  networks: {
    // Reseau par defaut : une blockchain ephemere en memoire, recreee a chaque `hardhat test`.
    // C'est notre "mode test" : aucun vrai ETH, aucune transaction publique.
    hardhat: {
      // 20 comptes de test, chacun credite de 10 000 ETH fictifs.
      accounts: {
        count: 20,
        accountsBalance: "10000000000000000000000", // 10 000 ETH en wei
      },
    },
  },

  // Chemins : valeurs par defaut de Hardhat, ecrites ici pour que tu les voies.
  paths: {
    sources: "./contracts",
    tests: "./test",
    cache: "./cache",
    artifacts: "./artifacts",
  },

  mocha: {
    timeout: 60000, // 60 s : large de quoi compiler + jouer un scenario complet
  },
};
