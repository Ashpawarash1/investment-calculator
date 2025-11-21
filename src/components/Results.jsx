import { calculateInvestmentResults, formatter } from "../util/investment";

export default function Results({userInput}) {
     const results = calculateInvestmentResults(userInput) || [];
     const initialInvestment = results && results.length > 0
         ? results[0].valueEndOfYear - results[0].interest - results[0].annualInvestment
         : Number(userInput?.initialInvestment) || 0;
   console.log(results);
  return (
    <>
        <table id="result">
            <thead>
                <tr>
                    <th>Year</th>
                    <th>Investment Value</th>
                    <th>Interest (year)</th>
                    <th>Total Interest</th>
                    <th>Invested Capital</th>
                </tr>
            </thead>
            <tbody>
                {results.map((yearData) => {
                const interesttot = yearData.valueEndOfYear - yearData.annualInvestment * yearData.year - initialInvestment;
                const totalAmountInvested = yearData.valueEndOfYear - interesttot;
                return (
                    <tr key={yearData.year}>
                        <td>{yearData.year}</td>
                        <td>{formatter.format(yearData.valueEndOfYear)}</td>
                        <td>{formatter.format(yearData.interest)}</td>
                        <td>{formatter.format(interesttot)}</td>
                        <td>{formatter.format(totalAmountInvested)}</td>
                    </tr>
                )
            })}
            </tbody>
    </table>
    </>
  );
}