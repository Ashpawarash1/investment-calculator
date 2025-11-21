<<<<<<< HEAD
# React Investment Calculator

A small React app that calculates yearly investment growth based on an initial investment, annual contributions, expected return rate, and duration.

![screenshot of app](./public/Screenshot 2025-11-21 201820.png)

## Quick start (Windows PowerShell)

```powershell
npm install
npm run dev
```

Open the app in your browser (Vite usually serves at http://localhost:5173).

## Project structure (important files)

- `src/App.jsx` - top-level component. Holds the `userInput` state and `handleChange`. Passes props down to child components.
- `src/components/UserInput.jsx` - controlled inputs for initial investment, annual investment, expected return, and duration.
- `src/components/Results.jsx` - receives `userInput`, calls `calculateInvestmentResults` and renders the results table.
- `src/util/investment.js` - pure utility function `calculateInvestmentResults(...)` that returns yearly data; also exports `formatter` for currency formatting.
- `public/Screenshot 2025-11-21 201820.png` - screenshot of the running app (placed in `public/`).

## How it works (data flow)

1. `App.jsx` defines `userInput` state and a `handleChange` function.
2. `UserInput.jsx` is a controlled component: each input's `value` comes from `userInput` and `onChange` calls `handleChange` in `App`.
3. `App` passes `userInput` down to `Results.jsx` as a prop.
4. `Results.jsx` calls `calculateInvestmentResults(userInput)` (from `src/util/investment.js`), receives an array of yearly objects, and renders each row in the results table.
5. `util/investment.js` performs pure calculations (no side effects) and provides a `formatter` for currency display.

(See the diagram above for a visual flow.)

## React concepts used

- State (`useState`) — Application state (`userInput`) lives in `App.jsx`.
- Props — `App` passes `userInput` and `onChange` to child components.
- Controlled components — `UserInput.jsx` inputs are controlled by `userInput` values.
- Lifting state up — Inputs update state in the parent (`App`) via `handleChange`.
- Pure utility functions — `calculateInvestmentResults` is a pure function (inputs => outputs) and kept in `src/util`.
- List rendering & keys — `Results.jsx` maps the results array to table rows and uses `key={year}` for stable keys.
- Conditional rendering — `Results.jsx` guards against empty arrays and shows a friendly message when no results are present.
- Composition — components are small and focused (Header, UserInput, Results).

## Small notes / tips

- Currency formatting: the `formatter` in `src/util/investment.js` currently uses `minimumFractionDigits: 0` and `maximumFractionDigits: 0`. If you'd like two decimal places (e.g., `$1,234.56`), change those to `2`.

- Input types: HTML inputs return strings. The app coerces numeric inputs to `Number(...)` in `App.jsx` to ensure calculations use numbers.

- If you see Babel parsing errors or repeated HMR updates (e.g. `App.jsx4` in logs), search for stray temporary files in `src/` and delete them. Restart the dev server when in doubt.

## Troubleshooting

- Run the dev server and inspect the browser console — `Results.jsx` logs the `results` array which can help debug.
- If the table columns look misaligned, ensure the table markup uses `<thead>` followed by `<tbody>` (the code has been fixed for that).

## Next steps / improvements

- Add unit tests for `calculateInvestmentResults` (cover empty input, zero return, long durations).
- Add a chart (e.g., Chart.js or Recharts) to visualize value over time.
- Make the formatter configurable (currency, decimals) via UI.

---

If you'd like, I can:
- Change `formatter` to show 2 decimal places.
- Add unit tests for the calculation utility.
- Tweak the flow diagram styling.

Tell me which you'd like next.
=======
# investment-calculator
Simple investment calculator (React) — calculates future value with recurring investments
>>>>>>> 8a1c97cba93f335c27aa5a7b099ee644e718d9d6
