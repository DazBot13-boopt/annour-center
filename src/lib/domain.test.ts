import { describe, expect, it } from "vitest";
import {
  buildSelectedOrderItems,
  calculateOrderTotal,
  isOrderStatus,
  isTicketStatus,
  parseQuantity,
} from "@/lib/domain";

describe("quantités et panier", () => {
  it("ignore les valeurs invalides, négatives et non entières", () => {
    expect(parseQuantity("-2")).toBe(0);
    expect(parseQuantity("1.5")).toBe(0);
    expect(parseQuantity("abc")).toBe(0);
    expect(parseQuantity("0")).toBe(0);
  });

  it("borne une quantité à 999 et calcule le montant sur le prix serveur", () => {
    expect(parseQuantity("1200")).toBe(999);
    const items = buildSelectedOrderItems(
      [
        { id: "p1", name: "Bissap", price: 150, category: "JUS" },
        { id: "p2", name: "Produit sans prix", price: null, category: "JUS" },
      ],
      { p1: "2", p2: "9" },
    );
    expect(items).toEqual([{ productId: "p1", name: "Bissap", price: 150, quantity: 2 }]);
    expect(calculateOrderTotal(items)).toBe(300);
  });
});

describe("statuts autorisés", () => {
  it("n’accepte que les statuts de commande et de ticket du site source", () => {
    expect(isOrderStatus("CONFIRMEE")).toBe(true);
    expect(isOrderStatus("OUVERT")).toBe(false);
    expect(isTicketStatus("EN_COURS")).toBe(true);
    expect(isTicketStatus("ANNULEE")).toBe(false);
  });
});
