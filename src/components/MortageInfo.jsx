import { useState } from "react";

export default function MortgageInfo({
  setMortgageAmount,
  term,
  interestRate,
  typeRepayment,
  typeInterestOnly,
  onSubmit,
}) {
  return (
    <section className="mortgage-info">
      <h1>Mortgage Calculator</h1>
      <a href="#clear" className="clear-all">
        Clear All
      </a>

      <form onSubmit={onSubmit}>
        <div>
          <label>Mortgage Amount</label>
          <input
            type="text"
            className="number amount"
            value={mortgageAmount}
            onChange={(e) => {
              const value = Number(e.target.value);
              if (isNaN(value)) return;
              setMortgageAmount(value);
            }}
          />
          <span className="indicator left">£</span>
        </div>

        <div>
          <label>Mortgage Term </label>
          <input
            type="text"
            className="number"
            value={term}
            onChange={(e) => {
              const value = Number(e.target.value);
              if (isNaN(value)) return;
              setTerm(value);
            }}
          />
          <span className="indicator right">years</span>
        </div>

        <div>
          <label>Interest Rate</label>
          <input
            type="number"
            className="number"
            min={0}
            max={100}
            value={interestRate}
            onChange={(e) => {
              const value = Number(e.target.value);
              if (isNaN(value)) return;
              setInterestRate(value);
            }}
          />
          <span className="indicator right">%</span>
        </div>

        <div className="mortgage-type">
          <label>Mortgage Type</label>
          <label className={`radio-option ${typeRepayment ? "selected" : ""} `}>
            <input
              type="radio"
              // name="Mortgage type"
              // value="Repayment"
              checked={typeRepayment}
              onChange={() => {
                setTypeRepayment(!typeRepayment);
                setTypeInterestOnly(false);
              }}
            />
            Repayment
          </label>

          <label
            className={`radio-option ${typeInterestOnly ? "selected" : ""} `}
          >
            <input
              type="radio"
              // name="Mortgage type"
              // value="Repayment"
              checked={typeInterestOnly}
              onChange={() => {
                setTypeInterestOnly(!typeInterestOnly);
                setTypeRepayment(false);
              }}
            />
            Interest Only
          </label>
        </div>

        <button className="submit-btn" type="submit">
          <img src="./assets/images/icon-calculator.svg" />
          Calculator Repayments
        </button>
      </form>
    </section>
  );
}
