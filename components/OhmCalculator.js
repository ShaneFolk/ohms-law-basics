"use client";

import { useState } from "react";
// This is the function that gets exported to the main page.
export default function OhmCalculator() {
    // three state variables they start with empty strings.
  const [voltage, setVoltage] = useState("");
  const [current, setCurrent] = useState("");
  const [resistance, setResistance] = useState("");

//  the values come in as strings so i convert them first.
// letters become NaN which is flalsy
  const v = Number(voltage);
  const i = Number(current);
  const r = Number(resistance);

//   if the boxes are empty or contain letters the message will say waiting for two values.
//only true true false returns a message with the calculated value.
//  if two boxes are filled it will calculate the third. 
  let message = "Waiting for two values…";
//   .tofixed(2) rounds to two decimal places
  if (v && i && !r) message = `Resistance = ${(v / i).toFixed(2)} Ω`;
  if (v && r && !i) message = `Current = ${(v / r).toFixed(2)} A`;
  if (i && r && !v) message = `Voltage = ${(i * r).toFixed(2)} V`;

  // if anything is less than or equal to zero you get the message saying "Values must be greater than zero. " 
  if ((voltage !== "" && v <= 0) || (current !== "" && i <= 0) || (resistance !== "" && r <= 0)) {
    message = "Values must be greater than zero.";
  }
// class is reused for each input box.
  const inputClass = "w-full rounded-lg bg-panel border border-copper/30 px-3 py-2";

  return (
    <div className="max-w-md mx-auto bg-card rounded-xl p-6 border border-copper/30 space-y-4">
      {/* The block overrides the default inline style helps with clicking the text box. */}
      <label className="block"> 
        <span className="text-sm text-muted">Voltage (V)</span>
        {/* when the user types a key onChange runs and whats currently in the box is saved to the state. */}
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
        {/* The message that displays the calculated value or an error message. and the screen reader support. its polite so it only updates after the user finishes typing */}
      <p aria-live="polite" className="text-center text-voltage text-xl font-semibold">{message}</p>
    </div>
  );
}