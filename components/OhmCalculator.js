"use client";

import { useState } from "react";

export default function OhmCalculator() {
  const [voltage, setVoltage] = useState("");
  const [current, setCurrent] = useState("");
  const [resistance, setResistance] = useState("");


  const v = Number(voltage);
  const i = Number(current);
  const r = Number(resistance);

  let message = "Enter any two values to solve for the third.";
  if (v && i && !r) message = `Resistance = ${(v / i).toFixed(2)} Ω`;
  if (v && r && !i) message = `Current = ${(v / r).toFixed(2)} A`;
  if (i && r && !v) message = `Voltage = ${(i * r).toFixed(2)} V`;

  
  if ((voltage !== "" && v <= 0) || (current !== "" && i <= 0) || (resistance !== "" && r <= 0)) {
    message = "Values must be greater than zero.";
  }

  const inputClass = "w-full rounded-lg bg-panel border border-copper/30 px-3 py-2";

  return (
    <div className="max-w-md mx-auto bg-card rounded-xl p-6 border border-copper/30 space-y-4">
      <label className="block">
        <span className="text-sm text-muted">Voltage (V)</span>
        <input type="text" inputMode="decimal" value={voltage} onChange={(e) => setVoltage(e.target.value)} className={inputClass} />
      </label>

      <label className="block">
        <span className="text-sm text-muted">Current (A)</span>
        <input type="text" inputMode="decimal" value={current} onChange={(e) => setCurrent(e.target.value)} className={inputClass} />
      </label>

      <label className="block">
        <span className="text-sm text-muted">Resistance (Ω)</span>
        <input type="text" inputMode="decimal" value={resistance} onChange={(e) => setResistance(e.target.value)} className={inputClass} />
      </label>

      <p aria-live="polite" className="text-center text-voltage text-xl font-semibold">{message}</p>
    </div>
  );
}