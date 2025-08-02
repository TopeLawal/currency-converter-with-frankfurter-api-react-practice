export default function Results({ monthlyPayments, totalRepayment }) {
  return (
    <section className="your-results">
      <h2>Your results</h2>
      <p>
        Your results are shown below based on the information you provided. To
        adjust the results, edit the form and click 'calculate repayments' again
      </p>

      <div className="repayment-details">
        <div className="monthly-repayments">
          <p>Your monthly repayments</p>
          <p className="monthly-repayments-value">
            £{monthlyPayments.toFixed(2)}
          </p>
        </div>
        <div className="termly-repayments">
          <p>Total you'll repay over the term</p>
          <h2>£{totalRepayment.toFixed(2)}</h2>
        </div>
      </div>
    </section>
  );
}
