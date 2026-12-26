import { afterEach, describe, expect, it } from "vitest";
import page from "../lib/sales-page.html?raw";
import { initializeSalesPage } from "../lib/sales-page";

let cleanup: (() => void) | undefined;
afterEach(() => { cleanup?.(); document.body.innerHTML = ""; });
describe("Calculadora da página original", () => {
  it("calcula peças vezes preço por semana e quatro semanas por mês", () => {
    document.body.innerHTML = page;
    cleanup = initializeSalesPage();
    const pieces = document.getElementById("pecas") as HTMLInputElement;
    const price = document.getElementById("precoPeca") as HTMLInputElement;
    pieces.value = "10";
    price.value = "80";
    price.dispatchEvent(new Event("input"));
    expect(document.getElementById("totalSemana")?.textContent).toBe("R$ 800");
    expect(document.getElementById("totalMes")?.textContent).toBe("≈ R$ 3.200/mês");
    pieces.value = "16";
    price.value = "50";
    pieces.dispatchEvent(new Event("input"));
    expect(document.getElementById("totalSemana")?.textContent).toBe("R$ 800");
  });
});
