// contracts/StakingCounter.sol
// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20; 

contract StakingCounter {
    uint public value;
    address public owner;
    uint public requiredStake = 0.01 ether;
    mapping(address => uint) public stakes;

    constructor() {
        // Sets the contract deployer as the owner
        owner = msg.sender;
        value = 0;
    }

    // Modifier to restrict access to the owner
    modifier onlyOwner() {
        require(msg.sender == owner, "Only the owner can call this function.");
        _;
    }

    function stake() public payable {
        require(msg.value > 0, "Must send some ETH to stake.");
        stakes[msg.sender] += msg.value;
    }

    function withdrawStake() public {
        uint amount = stakes[msg.sender];
        require(amount > 0, "No stake to withdraw.");
        stakes[msg.sender] = 0;
        (bool success, ) = payable(msg.sender).call{value: amount}("");
        require(success, "Withdrawal failed.");
    }

    // This function requires both owner authorization and a fee (stake)
    function increment() public payable onlyOwner {
        require(msg.value >= requiredStake, "Insufficient stake sent.");
        value += 1;
    }

    function decrease() public {
        require(value > 0, "Counter cannot be negative");
        value -= 1;
    }
}
