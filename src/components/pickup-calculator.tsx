"use client";

import { useState } from "react";
import { pricePickup } from "@/lib/pickup";

const fields = [
  ["Actual refund ($)", "1800"], ["Your fee (%)", "20"],
  ["Trip costs ($)", "60"], ["Total hours", "6"]
];
const usd = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" });

export default function PickupCalculator() {
  const [values, setValues] = useState(() => fields.map(([, value]) => value));
  const [refund, percent, costs, hours] = values.map(v => v.trim() === "" ? NaN : Number(v));
  const result = pricePickup(refund, percent, costs, hours);
  return (
    <div className="pickup" role="group" aria-label="Contractor returns calculator">
      <h3>Try your own numbers</h3>
      <p>Enter the amount the supplier refunds after fees. Your numbers stay on this page.</p>
      <div className="pickup-trials" role="group" aria-label="Compare example refunds">
        {[200, 1800, 5000].map(amount => (
          <button type="button" key={amount} aria-pressed={refund === amount}
            onClick={() => setValues(old => [String(amount), ...old.slice(1)])}>
            {usd.format(amount).replace(".00", "")}
          </button>
        ))}
      </div>
      <div className="pickup-grid">
        {fields.map(([label], index) => (
          <label key={label}>{label}
            <input type="number" inputMode="decimal" step="any" min={0}
              max={index === 1 ? 100 : undefined} value={values[index]}
              onChange={e => {
                const next = e.target.value;
                setValues(old => old.map((v, i) => i === index ? next : v));
              }} />
          </label>
        ))}
      </div>
      <div role="status" aria-atomic="true">
        {result ? <><dl className="pickup-grid">
          <div><dt>Contractor keeps</dt><dd>{usd.format(result.retained)}</dd></div>
          <div><dt>Your fee</dt><dd>{usd.format(result.fee)}</dd></div>
          <div><dt>After trip costs</dt><dd>{usd.format(result.balance)}</dd></div>
          <div><dt>Per hour</dt><dd>{usd.format(result.perHour)}</dd></div>
        </dl>
          {percent > 0 && Number.isFinite(costs * 100 / percent) &&
            <p>At this fee, a refund of {usd.format(costs * 100 / percent)} covers only the trip costs. {result.balance < 0 ? "This pickup loses money before labor." : ""}</p>}
        </> : <p>Enter all four amounts. Use zero or more for dollars, 0 to 100 for the percentage and more than zero hours.</p>}
      </div>
      <p>Before overhead and taxes. This example assumes the customer pays the agreed fee.</p>
      <button type="button" onClick={() => setValues(fields.map(([, value]) => value))}>Reset example</button>
    </div>
  );
}
