// test/StakingCounter.test.ts
import { expect } from "chai";
import { ethers } from "hardhat";
import { Signer } from "ethers";
// Import the generated type for the new contract name
import { StakingCounter } from "../typechain-types";

describe("StakingCounter", function () {
  let StakingCounterFactory: any;
  let counter: StakingCounter;
  // 💡 QA Technique: Define multiple signers (users) for multi-party testing
  let owner: Signer;
  let user1: Signer;
  let user2: Signer;

  const REQUIRED_STAKE = ethers.parseEther("0.01"); // 10000000000000000 wei

  beforeEach(async function () {
    // Get signers from Hardhat's local node
    [owner, user1, user2] = await ethers.getSigners();

    // Deploy the contract using the 'owner' as the deployer
    StakingCounterFactory = await ethers.getContractFactory(
      "StakingCounter",
      owner
    );
    counter = (await StakingCounterFactory.deploy()) as StakingCounter;
    await counter.waitForDeployment();
  });

  // ==========================================================
  //                        INITIALIZATION AND STATE TESTS
  // ==========================================================

  it("Should set the deployer as the owner and initialize value to 0", async function () {
    expect(await counter.owner()).to.equal(await owner.getAddress());
    expect(await counter.value()).to.equal(0);
    expect(await counter.requiredStake()).to.equal(REQUIRED_STAKE);
  });

  // ==========================================================
  //                        STAKING/WITHDRAWAL TESTS
  // ==========================================================

  it("Should allow a user to stake ETH", async function () {
    const stakeAmount = ethers.parseEther("1");
    // User 1 stakes 1 ETH. We wait for the transaction to confirm.
    await (
      await user1.sendTransaction({
        to: counter.target,
        value: stakeAmount,
        data: counter.interface.encodeFunctionData("stake"),
      })
    ).wait();
    // The main assertion: check that the stake was recorded correctly.
    expect(await counter.stakes(await user1.getAddress())).to.equal(
      stakeAmount
    );
  });

  it("Should allow a user to withdraw their stake", async function () {
    const stakeAmount = ethers.parseEther("0.5");

    // 1. Setup: User 1 stakes 0.5 ETH
    await (
      await user1.sendTransaction({
        to: counter.target,
        value: stakeAmount,
        data: counter.interface.encodeFunctionData("stake"),
      })
    ).wait();

    // 2. Action: User 1 withdraws the stake, checking balance change
    await expect(counter.connect(user1).withdrawStake()).to.changeEtherBalance(
      user1,
      stakeAmount
    );

    // 3. Post-condition: Stake is zero
    expect(await counter.stakes(await user1.getAddress())).to.equal(0);
  });

  // ==========================================================
  //                        COMPLEX INCREMENT (POSITIVE & NEGATIVE) TESTS
  // ==========================================================

  it("Should successfully increment when called by owner with required stake", async function () {
    // 1. Action: Owner calls increment() sending exactly the required stake
    await (
      await owner.sendTransaction({
        to: counter.target,
        value: REQUIRED_STAKE,
        data: counter.interface.encodeFunctionData("increment"),
      })
    ).wait();

    // 2. Verification
    expect(await counter.value()).to.equal(1);
  });

  it("Should revert if a non-owner tries to increment (Authorization Fail)", async function () {
    // 1. Action: User 1 tries to call increment(), even sending enough value
    const tx = counter.connect(user1).increment({ value: REQUIRED_STAKE });

    // 2. Verification: Expect the specific revert message from the onlyOwner modifier
    await expect(tx).to.be.revertedWith(
      "Only the owner can call this function."
    );
    expect(await counter.value()).to.equal(0);
  });

  it("Should revert if owner tries to increment with insufficient stake (Value Fail)", async function () {
    const insufficientStake = ethers.parseEther("0.005");

    // 1. Action: Owner calls increment() sending too little ETH
    const tx = owner.sendTransaction({
      to: counter.target,
      value: insufficientStake,
      data: counter.interface.encodeFunctionData("increment"),
    });

    // 2. Verification: Expect the specific revert message from the require statement
    await expect(tx).to.be.revertedWith("Insufficient stake sent.");
    expect(await counter.value()).to.equal(0);
  });
});
