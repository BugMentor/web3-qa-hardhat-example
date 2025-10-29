// contracts/Counter.sol
// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20; 

contract Counter {
    uint public value;

    constructor() {
        value = 0;
    }

    function increment() public {
        value += 1;
    }

    function decrease() public {
        require(value > 0, "El contador no puede ser negativo");
        value -= 1;
    }
}
