
"use client";

// Imports the useState hook from React. A hook is a function that adds a React feature to a component.
import { useState } from "react";

// Defines the component. "export default" lets page.js import it by name.
// Its name starts with a capital letter, which is how React tells components apart from HTML tags.
export default function OhmCalculator() {
  // useState("") creates a piece of state that starts as an empty string.
  // It returns two things: the current value (voltage) and a function to change it (setVoltage).
  // Whenever setVoltage runs, React re-renders the component with the new value.
  const [voltage, setVoltage] = useState("");
  const [current, setCurrent] = useState("");
  const [resistance, setResistance] = useState("");

  // Inputs always give back text, so Number() converts the text to a number for the math.
  // Number("") is 0, so an empty box becomes 0.
  const v = Number(voltage);
  const i = Number(current);
  const r = Number(resistance);

  // The default message, shown until exactly two boxes have valid values.
  // "let" instead of "const" because this value may be replaced below.
  let message = "Enter any two values to solve for the third.";

  // If voltage and current have values and resistance doesn't, solve for resistance.
  // A number is "truthy" unless it's 0 or NaN, so v && i means both are filled with non-zero numbers.
  // R = V ÷ I. toFixed(2) rounds to 2 decimals.
  // The backticks make a template literal, and ${ } drops a JavaScript value into the string.
  if (v && i && !r) message = `Resistance = ${(v / i).toFixed(2)} Ω`;
  if (v && r && !i) message = `Current = ${(v / r).toFixed(2)} A`;
  if (i && r && !v) message = `Voltage = ${(i * r).toFixed(2)} V`;

  // Checks for zero or negative values. It runs last so an error replaces any result above.
  // voltage !== "" makes sure the user actually typed something, since an empty box is also 0.
  // || means "or": if ANY of the three checks is true, the whole condition is true.
  if ((voltage !== "" && v <= 0) || (current !== "" && i <= 0) || (resistance !== "" && r <= 0)) {
    // Replaces the message with the error.
    message = "Values must be greater than zero.";
  }

  // Stores the Tailwind classes shared by all three inputs, so they're written once instead of three times.
  // w-full = full width, rounded-lg = rounded corners, bg-panel = dark background,
  // border border-copper/30 = thin copper border at 30% opacity, px-3 py-2 = inner padding.
  const inputClass = "text-light w-full rounded-lg bg-panel border border-copper/30 px-3 py-2";

  // Everything after return is what shows on the page.
  return (
    // The calculator's card.
    // max-w-md = medium max width, mx-auto = centered, bg-card = card color,
    // rounded-xl = rounded corners, p-6 = padding, border border-copper/30 = copper outline,
    // space-y-4 = vertical space between each child.
    <div className="max-w-md mx-auto bg-card rounded-xl p-6 border border-copper/30 space-y-4">

      {/* Wrapping the input inside its label links them, so clicking the text focuses the box
          and screen readers read the label with the input. "block" puts it on its own line. */}
      <label className="block">
        {/* The label text: small and muted. */}
        <span className="text-sm text-muted">Voltage (V)</span>

        {/* type="text" removes the number arrows. inputMode="decimal" brings up the number keypad on phones.
            value={voltage} makes this a "controlled input": React state decides what the box shows.
            onChange runs on every keystroke. e is the event, e.target is the input,
            and e.target.value is what's typed. setVoltage saves it to state, which re-renders the component.
            className={inputClass} uses the shared styles from above. */}
        <input type="text" inputMode="decimal" value={voltage} onChange={(e) => setVoltage(e.target.value)} className={inputClass} />
      {/* Closes the label. */}
      </label>

      {/* Current input: same pattern, wired to current and setCurrent. */}
      <label className="block">
        <span className="text-sm text-muted">Current (A)</span>
        <input type="text" inputMode="decimal" value={current} onChange={(e) => setCurrent(e.target.value)} className={inputClass} />
      </label>

      {/* Resistance input: same pattern, wired to resistance and setResistance. */}
      <label className="block">
        <span className="text-sm text-muted">Resistance (Ω)</span>
        <input type="text" inputMode="decimal" value={resistance} onChange={(e) => setResistance(e.target.value)} className={inputClass} />
      </label>

      {/* Shows the message: the prompt, the answer, or the error.
          aria-live="polite" makes screen readers announce it when it changes, without interrupting.
          text-center = centered, text-voltage = yellow, text-xl font-semibold = large and bold. */}
      <p aria-live="polite" className="text-center text-voltage text-xl font-semibold">{message}</p>

    {/* Closes the card. */}
    </div>
  );
}