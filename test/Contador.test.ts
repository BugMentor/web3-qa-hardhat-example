// test/Contador.test.ts
import { expect } from "chai";
import { ethers } from "hardhat";
// Importamos el tipo del contrato generado por Hardhat para tener tipado fuerte
import { Contador } from "../typechain-types";

describe("Contador", function () {
  // Declaramos variables con tipos para el tipado fuerte
  let ContadorFactory: any;
  let contador: Contador;

  // Antes de cada prueba, desplegamos el contrato
  beforeEach(async function () {
    // Obtenemos la Factoría del Contrato
    ContadorFactory = await ethers.getContractFactory("Contador");
    // Desplegamos y forzamos la asignación del tipo 'Contador'
    contador = (await ContadorFactory.deploy()) as Contador;
    await contador.waitForDeployment();
  });

  // --- PRUEBAS POSITIVAS ---

  it("Debería inicializar el valor a 0", async function () {
    // Usamos .valor() para obtener la variable de estado pública
    expect(await contador.valor()).to.equal(0);
  });

  it("Debería incrementar el valor en 1", async function () {
    // Ejecutamos la transacción y esperamos que se confirme
    const tx = await contador.incrementar();
    await tx.wait();

    expect(await contador.valor()).to.equal(1);
  });

  // --- PRUEBAS NEGATIVAS ---

  it("Debería revertir si se intenta decrementar cuando el valor es 0", async function () {
    // Verificamos que la llamada revierte con el mensaje específico del require en Solidity
    await expect(contador.decrementar()).to.be.revertedWith(
      "El contador no puede ser negativo"
    );
  });
});
