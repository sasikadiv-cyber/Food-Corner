"use client";

import Image from "next/image";
import { FormEvent, useEffect, useMemo, useRef, useState } from "react";
import { ArrowIcon, BagIcon, CheckIcon, CloseIcon, MinusIcon, PlusIcon } from "@/components/icons";
import { keepFocusInside } from "@/lib/dialog-utils";
import { DELIVERY_FEE, formatPrice, type MenuItem } from "@/lib/menu-data";
import { createDemoReference, saveDemoRecord } from "@/lib/local-demo";

export type CartState = Record<string, number>;

type OrderConfirmation = {
  orderNumber: string;
  total: number;
  status: string;
  fulfillment: string;
  createdAt: string;
};

type CartDrawerProps = {
  open: boolean;
  items: MenuItem[];
  cart: CartState;
  onClose: () => void;
  onUpdate: (slug: string, quantity: number) => void;
  onClear: () => void;
};

type CustomerDetails = {
  customerName: string;
  phone: string;
  fulfillment: "pickup" | "delivery";
  address: string;
  notes: string;
};

const emptyDetails: CustomerDetails = {
  customerName: "",
  phone: "",
  fulfillment: "delivery",
  address: "",
  notes: "",
};

export function CartDrawer({ open, items, cart, onClose, onUpdate, onClear }: CartDrawerProps) {
  const [step, setStep] = useState<"basket" | "details" | "success">("basket");
  const [details, setDetails] = useState<CustomerDetails>(emptyDetails);
  const [detailsReady, setDetailsReady] = useState(false);
  const [error, setError] = useState("");
  const [confirmation, setConfirmation] = useState<OrderConfirmation | null>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      try {
        const saved = window.localStorage.getItem("foodcorner-customer-v1");
        if (saved) setDetails({ ...emptyDetails, ...(JSON.parse(saved) as Partial<CustomerDetails>) });
      } catch {
        // Storage may be disabled; checkout remains fully usable without it.
      } finally {
        setDetailsReady(true);
      }
    }, 0);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!detailsReady) return;
    try {
      window.localStorage.setItem("foodcorner-customer-v1", JSON.stringify(details));
    } catch {
      // Persistence is optional when storage is blocked by the browser.
    }
  }, [details, detailsReady]);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      if (open) {
        setError("");
        closeRef.current?.focus();
      } else if (step === "success") {
        setStep("basket");
        setConfirmation(null);
      }
    }, open ? 220 : 0);
    return () => window.clearTimeout(timer);
  }, [open, step]);

  const lines = useMemo(
    () =>
      items
        .filter((item) => (cart[item.slug] ?? 0) > 0)
        .map((item) => ({ item, quantity: cart[item.slug] })),
    [cart, items],
  );
  const subtotal = lines.reduce((sum, line) => sum + line.item.price * line.quantity, 0);
  const deliveryFee = details.fulfillment === "delivery" ? DELIVERY_FEE : 0;
  const total = subtotal + deliveryFee;

  function patchDetails<K extends keyof CustomerDetails>(key: K, value: CustomerDetails[K]) {
    setDetails((current) => ({ ...current, [key]: value }));
  }

  function placeOrder(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    try {
      const order: OrderConfirmation = {
        orderNumber: createDemoReference("ORDER"),
        total,
        status: "saved on this device",
        fulfillment: details.fulfillment,
        createdAt: new Date().toISOString(),
      };
      saveDemoRecord("foodcorner-demo-orders-v1", {
        ...order,
        customer: details,
        items: lines.map((line) => ({ slug: line.item.slug, name: line.item.name, quantity: line.quantity, unitPrice: line.item.price })),
        subtotal,
        deliveryFee,
      });
      setConfirmation(order);
      setStep("success");
      onClear();
    } catch {
      setError("This browser could not save the demo order. Check storage permissions and try again.");
    }
  }

  return (
    <div className="drawer-layer" data-open={open} aria-hidden={!open} inert={!open} onKeyDown={keepFocusInside}>
      <button className="drawer-backdrop" onClick={onClose} aria-label="Close basket" tabIndex={-1} />
      <aside className="cart-drawer" role="dialog" aria-modal="true" aria-labelledby="basket-title">
        <header className="drawer-header">
          <div>
            <span>Food Corner · Order</span>
            <h2 id="basket-title">
              {step === "success" ? "Order confirmed" : step === "details" ? "Your details" : "Your order"}
            </h2>
          </div>
          <button ref={closeRef} className="icon-pill" onClick={onClose} aria-label="Close basket">
            <CloseIcon />
          </button>
        </header>

        {step === "basket" && (
          <div className="drawer-step basket-step">
            {lines.length === 0 ? (
              <div className="empty-basket">
                <span className="empty-basket-icon">
                  <BagIcon />
                </span>
                <h3>Your basket is empty.</h3>
                <p>Choose something delicious from the menu and it will appear here.</p>
                <button className="btn btn-dark" onClick={onClose}>
                  Browse the menu <ArrowIcon />
                </button>
              </div>
            ) : (
              <>
                <div className="basket-lines">
                  {lines.map(({ item, quantity }) => (
                    <article className="basket-line" key={item.slug}>
                      <div className="basket-thumb">
                        <Image src={item.image} alt="" fill sizes="76px" />
                      </div>
                      <div className="basket-line-copy">
                        <h3>{item.name}</h3>
                        <p>{formatPrice(item.price)} each</p>
                        <div className="quantity-stepper" aria-label={`Quantity for ${item.name}`}>
                          <button onClick={() => onUpdate(item.slug, quantity - 1)} aria-label={`Remove one ${item.name}`}>
                            <MinusIcon />
                          </button>
                          <span aria-live="polite">{quantity}</span>
                          <button onClick={() => onUpdate(item.slug, quantity + 1)} aria-label={`Add one ${item.name}`} disabled={quantity >= 20}>
                            <PlusIcon />
                          </button>
                        </div>
                      </div>
                      <strong>{formatPrice(item.price * quantity)}</strong>
                    </article>
                  ))}
                </div>
                <div className="basket-summary">
                  <div>
                    <span>Subtotal</span>
                    <strong>{formatPrice(subtotal)}</strong>
                  </div>
                  <p>Taxes included. Delivery is calculated at the next step.</p>
                  <button className="btn btn-dark wide" onClick={() => setStep("details")}>
                    Continue <span>{formatPrice(subtotal)}</span>
                  </button>
                </div>
              </>
            )}
          </div>
        )}

        {step === "details" && (
          <form className="drawer-step checkout-form" onSubmit={placeOrder}>
            <button type="button" className="back-link" onClick={() => setStep("basket")}>
              <ArrowIcon style={{ transform: "rotate(180deg)" }} /> Back to your order
            </button>
            <div className="form-section">
              <label>
                <span>Your name</span>
                <input
                  value={details.customerName}
                  onChange={(event) => patchDetails("customerName", event.target.value)}
                  placeholder="Name for the order"
                  autoComplete="name"
                  minLength={2}
                  maxLength={100}
                  required
                />
              </label>
              <label>
                <span>Phone number</span>
                <input
                  type="tel"
                  value={details.phone}
                  onChange={(event) => patchDetails("phone", event.target.value)}
                  placeholder="So we can confirm your order"
                  autoComplete="tel"
                  required
                />
              </label>
            </div>
            <fieldset className="fulfillment-fieldset">
              <legend>How would you like it?</legend>
              <div className="fulfillment-toggle">
                <button type="button" data-active={details.fulfillment === "delivery"} onClick={() => patchDetails("fulfillment", "delivery")}>
                  Delivery <small>{formatPrice(DELIVERY_FEE)}</small>
                </button>
                <button type="button" data-active={details.fulfillment === "pickup"} onClick={() => patchDetails("fulfillment", "pickup")}>
                  Pickup <small>No fee</small>
                </button>
              </div>
            </fieldset>
            {details.fulfillment === "delivery" && (
              <label className="address-field">
                <span>Delivery address</span>
                <textarea
                  value={details.address}
                  onChange={(event) => patchDetails("address", event.target.value)}
                  placeholder="Street, building and apartment"
                  autoComplete="street-address"
                  minLength={8}
                  maxLength={300}
                  required
                />
              </label>
            )}
            <label className="notes-field">
              <span>
                Kitchen notes <small>Optional</small>
              </span>
              <textarea
                value={details.notes}
                onChange={(event) => patchDetails("notes", event.target.value)}
                placeholder="Allergies or preparation requests"
                maxLength={500}
              />
            </label>
            <div className="checkout-totals">
              <div>
                <span>Food</span>
                <span>{formatPrice(subtotal)}</span>
              </div>
              <div>
                <span>{details.fulfillment === "delivery" ? "Delivery" : "Pickup"}</span>
                <span>{deliveryFee ? formatPrice(deliveryFee) : "Free"}</span>
              </div>
              <div className="checkout-total">
                <strong>Total</strong>
                <strong>{formatPrice(total)}</strong>
              </div>
            </div>
            {error && (
              <p className="form-error" role="alert">
                {error}
              </p>
            )}
            <button className="btn btn-dark wide" type="submit" disabled={lines.length === 0}>
              Place order <span>{formatPrice(total)}</span>
            </button>
            <p className="payment-note">Frontend demo: this summary is saved only in this browser. It is not sent to a kitchen.</p>
          </form>
        )}

        {step === "success" && confirmation && (
          <div className="drawer-step order-success">
            <span className="success-mark">
              <CheckIcon />
            </span>
            <p className="success-kicker">Thank you{details.customerName ? `, ${details.customerName.split(" ")[0]}` : ""}</p>
            <h3>Your order is confirmed.</h3>
            <p>This demo is stored on this device only. No kitchen has received it yet — the confirmation below is your order summary.</p>
            <div className="order-reference">
              <span>Order reference</span>
              <strong>{confirmation.orderNumber}</strong>
              <small>Status · {confirmation.status}</small>
            </div>
            <div className="success-detail">
              <span>{confirmation.fulfillment === "delivery" ? "Delivery" : "Pickup"}</span>
              <strong>{formatPrice(confirmation.total)}</strong>
            </div>
            <button className="btn btn-dark wide" onClick={onClose}>
              Done
            </button>
          </div>
        )}
      </aside>
    </div>
  );
}
