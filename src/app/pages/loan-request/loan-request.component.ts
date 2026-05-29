import { Component } from '@angular/core';
import { NgForm } from '@angular/forms';

@Component({
  selector: 'app-loan-request',
  templateUrl: './loan-request.component.html',
  styleUrls: ['./loan-request.component.css'],
})
export class LoanRequestComponent {
  loanData = {
    loanType: '',
    amount: null as number | null,
    duration: null as number | null,
    monthlyIncome: null as number | null,
    purpose: '',
  };

  // Fixed Annual Interest Rates mapping based on selection
  private interestRates: { [key: string]: number } = {
    home: 0.085, // 8.5%
    car: 0.095, // 9.5%
    personal: 0.12, // 12.0%
  };

  onSubmitLoan(form: NgForm): void {
    if (
      form.invalid ||
      !this.loanData.amount ||
      !this.loanData.duration ||
      !this.loanData.monthlyIncome
    ) {
      alert('Application Error: Please complete all fields correctly.');
      return;
    }

    const { loanType, amount, duration, monthlyIncome, purpose } =
      this.loanData;

    // 1. Core Mathematical Boundaries Checks
    if (amount <= 0 || duration <= 0 || monthlyIncome <= 0) {
      alert(
        'Application Rejected: Amounts, terms, and income figures must be positive integers.',
      );
      return;
    }

    // 2. Risk Evaluation Engine: Calculate EMI
    // Standard Reducing Balance Loan Formula: EMI = [P x R x (1+R)^N]/[((1+R)^N)-1]
    const annualRate = this.interestRates[loanType] || 0.1; // Fallback to 10% if unmatched
    const monthlyRate = annualRate / 12;

    const emi =
      (amount * monthlyRate * Math.pow(1 + monthlyRate, duration)) /
      (Math.pow(1 + monthlyRate, duration) - 1);

    // 3. Debt-to-Income Validation (FOIR Ratio)
    // Banks typically reject instant approvals if the required EMI consumes > 50% of your net monthly earnings.
    const maxAllowedEmi = monthlyIncome * 0.5;

    if (emi > maxAllowedEmi) {
      alert(
        `Application Deferred: The calculated monthly installment ($${emi.toFixed(2)}) exceeds 50% of your net monthly income ($${monthlyIncome}). Consider expanding the loan duration or adjusting the principal amount.`,
      );
      return;
    }

    // 4. Persistence Assembly Layer
    const loanApplicationPayload = {
      id: 'LN-' + Math.floor(100000 + Math.random() * 900000),
      loanType,
      amount,
      duration,
      monthlyIncome,
      purpose,
      calculatedEmi: parseFloat(emi.toFixed(2)),
      interestRatePercentage: (annualRate * 100).toFixed(1) + '%',
      status: 'Approved', // Auto-approves because it cleared our evaluation criteria matrix
      appliedDate: new Date().toISOString(),
    };

    // Store application history under standard global ledger configuration
    const activeLoans = JSON.parse(
      localStorage.getItem('loan_applications') || '[]',
    );
    activeLoans.push(loanApplicationPayload);
    localStorage.setItem('loan_applications', JSON.stringify(activeLoans));

    alert(
      `Congratulations! Your application ${loanApplicationPayload.id} has been processed successfully.\n\nEstimated Monthly Payment: $${loanApplicationPayload.calculatedEmi}`,
    );

    // Wipe form state safely and default choice bindings
    form.resetForm({
      loanType: '',
    });
  }
}
