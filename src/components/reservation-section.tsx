"use client";

import { FormEvent, useState } from "react";
import { ArrowIcon, CheckIcon } from "@/components/icons";
import { reservationOccasions, reservationTimes } from "@/lib/reservation-data";
import { createDemoReference, saveDemoRecord } from "@/lib/local-demo";

type ReservationConfirmation = {
  reference: string;
  reservationDate: string;
  reservationTime: string;
  partySize: number;
  status: string;
};

type ReservationForm = {
  customerName: string;
  phone: string;
  reservationDate: string;
  reservationTime: string;
  partySize: string;
  occasion: string;
  notes: string;
};

const initialForm: ReservationForm = {
  customerName: "",
  phone: "",
  reservationDate: "",
  reservationTime: "19:00",
  partySize: "2",
  occasion: "No occasion",
  notes: "",
};

function localDateString(date: Date) {
  const local = new Date(date.getTime() - date.getTimezoneOffset() * 60_000);
  return local.toISOString().slice(0, 10);
}

export function ReservationSection() {
  const [form, setForm] = useState<ReservationForm>(initialForm);
  const [error, setError] = useState("");
  const [confirmation, setConfirmation] = useState<ReservationConfirmation | null>(null);
  const now = new Date();
  const latest = new Date(now);
  latest.setDate(latest.getDate() + 90);

  function patch<K extends keyof ReservationForm>(key: K, value: ReservationForm[K]) {
    setForm((current) => ({ ...current, [key]: value }));
  }

  function submitRequest(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    try {
      const reservation: ReservationConfirmation = {
        reference: createDemoReference("TABLE"),
        reservationDate: form.reservationDate,
        reservationTime: form.reservationTime,
        partySize: Number(form.partySize),
        status: "saved on this device",
      };
      saveDemoRecord("foodzone-demo-table-drafts-v1", { ...reservation, customer: form });
      setConfirmation(reservation);
    } catch {
      setError("This browser could not save the table draft. Check storage permissions and try again.");
    }
  }

  return (
    <section className="reservation-section landing-section" id="reserve" aria-labelledby="reservation-title">
      <div className="reservation-intro">
        <p className="section-kicker">04 / Your table</p>
        <h2 id="reservation-title">Plan<br /><em>your table.</em></h2>
        <p>Plan breakfast or dinner for up to eight guests, save your preferred details on this device, then call us to confirm your table.</p>
        <div className="reservation-note">
          <span>For groups of 9 or more</span>
          <a href="tel:+15550142424">+1 555 014 2424</a>
        </div>
      </div>

      <div className="reservation-form-wrap">
        {confirmation ? (
          <div className="reservation-success" aria-live="polite">
            <span className="success-mark"><CheckIcon /></span>
            <p className="section-kicker">Local draft · {confirmation.status}</p>
            <h3>Your table draft<br />is ready.</h3>
            <p>This frontend demo has not contacted the restaurant. Call +1 555 014 2424 to check availability and confirm your preferred seating time.</p>
            <dl>
              <div><dt>Reference</dt><dd>{confirmation.reference}</dd></div>
              <div><dt>Preferred date</dt><dd>{new Date(`${confirmation.reservationDate}T12:00:00`).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" })}</dd></div>
              <div><dt>Time & party</dt><dd>{confirmation.reservationTime} · {confirmation.partySize} {confirmation.partySize === 1 ? "guest" : "guests"}</dd></div>
            </dl>
            <div className="reservation-success-actions">
              <a className="primary-button" href="tel:+15550142424">Call to confirm <ArrowIcon /></a>
              <button className="outline-button" onClick={() => { setConfirmation(null); patch("notes", ""); }}>
                Plan another table <ArrowIcon />
              </button>
            </div>
          </div>
        ) : (
          <form className="reservation-form" onSubmit={submitRequest}>
            <div className="reservation-form-row">
              <label><span>Name</span><input value={form.customerName} onChange={(event) => patch("customerName", event.target.value)} autoComplete="name" placeholder="Name for the table" minLength={2} maxLength={100} required /></label>
              <label><span>Phone</span><input type="tel" value={form.phone} onChange={(event) => patch("phone", event.target.value)} autoComplete="tel" placeholder="Number we can call" required /></label>
            </div>
            <div className="reservation-form-row">
              <label><span>Preferred date</span><input type="date" value={form.reservationDate} onChange={(event) => patch("reservationDate", event.target.value)} min={localDateString(now)} max={localDateString(latest)} required /></label>
              <label><span>Preferred time</span><select value={form.reservationTime} onChange={(event) => patch("reservationTime", event.target.value)} required>{reservationTimes.map((time) => <option key={time} value={time}>{time}</option>)}</select></label>
            </div>
            <div className="reservation-form-row">
              <label><span>Party size</span><select value={form.partySize} onChange={(event) => patch("partySize", event.target.value)}>{Array.from({ length: 8 }, (_, index) => index + 1).map((size) => <option key={size} value={size}>{size} {size === 1 ? "guest" : "guests"}</option>)}</select></label>
              <label><span>Occasion <small>Optional</small></span><select value={form.occasion} onChange={(event) => patch("occasion", event.target.value)}>{reservationOccasions.map((occasion) => <option key={occasion}>{occasion}</option>)}</select></label>
            </div>
            <label className="reservation-notes"><span>Anything we should know? <small>Optional</small></span><textarea value={form.notes} onChange={(event) => patch("notes", event.target.value)} placeholder="Allergies, accessibility needs or a special request" maxLength={300} /></label>
            {error && <p className="form-error" role="alert">{error}</p>}
            <div className="reservation-submit">
              <p>Frontend demo: saved only in this browser. No request is sent to the restaurant.</p>
              <button className="primary-button" type="submit">
                Save table draft <ArrowIcon />
              </button>
            </div>
          </form>
        )}
      </div>
    </section>
  );
}
