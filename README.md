# 🛡️ web3-qa-hardhat-example

This repository serves as a foundational environment for **Quality Assurance (QA) in Web3**, utilizing **Hardhat** with **TypeScript** for robust Smart Contract testing.

It is configured for unit testing of Solidity contracts and is ready for integration with End-to-End (E2E) testing tools like Synpress.

---

## 📑 Table of Contents
- [🛡️ web3-qa-hardhat-example](#️-web3-qa-hardhat-example)
  - [📑 Table of Contents](#-table-of-contents)
  - [🚀 Getting Started](#-getting-started)
    - [Prerequisites](#prerequisites)
    - [Installation](#installation)
  - [🧪 Testing Smart Contracts (Unit Tests)](#-testing-smart-contracts-unit-tests)
    - [Contract Overview](#contract-overview)
    - [Running Unit Tests](#running-unit-tests)
    - [Debugging](#debugging)
  - [🗺️ Next Steps: E2E Testing (Synpress Integration)](#️-next-steps-e2e-testing-synpress-integration)
    - [E2E Setup](#e2e-setup)
    - [Run E2E Tests](#run-e2e-tests)
  - [🗄️ Project Structure](#️-project-structure)

---

## 🚀 Getting Started

Follow these steps to set up the project locally. This project uses **Yarn** for package management (via `npx yarn`).

### Prerequisites

You must have **Node.js** (v18+) and **Yarn** (or npm) installed on your system.

### Installation

1.  **Clone the Repository:**
    ```bash
    git clone [https://github.com/BugMentor/web3-qa-hardhat-example.git](https://github.com/BugMentor/web3-qa-hardhat-example.git)
    cd web3-qa-hardhat-example
    ```

2.  **Install Dependencies:**
    Install all required Hardhat and TypeScript libraries.
    ```bash
    npx yarn install
    ```

3.  **Compile Smart Contracts:**
    This step compiles `contracts/Counter.sol` and, crucially, generates the TypeScript interface files in the `typechain-types/` directory for **strong typing** in your tests.
    ```bash
    npx yarn compile
    ```

---

## 🧪 Testing Smart Contracts (Unit Tests)

The primary QA focus in this repository is ensuring the contract logic is sound.

### Contract Overview

The test target is **`contracts/Counter.sol`**, a simple contract with basic state changes:
* `value`: Public state variable (uint)
* `increment()`: Increases `value` by 1
* `decrease()`: Decreases `value` by 1 (reverts if `value` is 0)

### Running Unit Tests

To execute all tests located in the `test/` directory:

```bash
npx yarn test
````

**Expected Output:** All 4 tests should pass, confirming initialization, state changes, and boundary condition handling (reverts).

### Debugging

To run the local Hardhat network for external interaction or debugging:

```bash
npx hardhat node
```

This command starts a local EVM instance, providing 10 test accounts and logging every transaction.

-----

## 🗺️ Next Steps: E2E Testing (Synpress Integration)

The logical next phase for QA in Web3 is **End-to-End (E2E) Testing**, which verifies the entire dApp flow (Frontend ↔ Wallet ↔ Smart Contract).

### E2E Setup

This project is prepared for **Synpress** (Cypress + Metamask integration). To proceed:

1.  **Install E2E Dependencies:**
    ```bash
    npx yarn add -D synpress cypress
    ```
2.  **Initialize Synpress:**
    ```bash
    npx synpress init
    ```
3.  **Run E2E Tests:** (Requires the dApp frontend to be running, e.g., on `http://localhost:3000`).

### Run E2E Tests

```bash
    # Headless run (for CI)
    npx synpress run
    
    # Interactive run
    npx synpress open
```

-----

## 🗄️ Project Structure
```bash
|-----------------------------------------------------------------------------------------------------|
| Directory/File      | Purpose                                                                       |
| ------------------- | ----------------------------------------------------------------------------- |
| `contracts/`        | Contains the Solidity Smart Contract source files (`Counter.sol`).            |
| `test/`             | QA Core: Contains the TypeScript unit test files (`Counter.test.ts`).         |
| `artifacts/`        | Generated files (ABI, bytecode) after compilation (ignored by Git).           |
| `typechain-types/`  | Generated: TypeScript interfaces for strong typing (ignored by Git).          |
| `hardhat.config.ts` | Hardhat configuration, defining Solidity version and network settings.        |
| `tsconfig.json`     | TypeScript configuration file.                                                |
| `.gitignore`        | Ensures that generated files, private keys, and dependencies are not tracked. |
|-----------------------------------------------------------------------------------------------------|
```
