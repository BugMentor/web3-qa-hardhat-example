// contracts/Contador.sol
// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20; 

contract Contador {
    uint public valor;

    constructor() {
        valor = 0;
    }

    function incrementar() public {
        valor += 1;
    }

    function decrementar() public {
        require(valor > 0, "El contador no puede ser negativo");
        valor -= 1;
    }
}
