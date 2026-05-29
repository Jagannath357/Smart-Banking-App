import { Component } from '@angular/core';
import { NgForm } from '@angular/forms';
import { BankService } from '../../services/bank.service';
import { TransactionService } from '../../services/transaction.service';

@Component({
  selector: 'app-withdrawal',
  templateUrl: './withdrawal.component.html',
  styleUrls: ['./withdrawal.component.css'],
})
export class WithdrawalComponent {
  withdrawalData = {
    accNum: '',
    amount: null as number | null,
  };

  constructor(
    private bankService: BankService,
    private transactionService: TransactionService,
  ) {}

  onWithdraw(form: NgForm): void {
    const amount = this.withdrawalData.amount;
    const accNum = this.withdrawalData.accNum
      ? this.withdrawalData.accNum.trim()
      : '';

    // 1. Validation: Check if inputs are empty or null
    if (form.invalid || amount === null) {
      alert('Please fill out all fields correctly.');
      return;
    }

    // 2. Validation: Prevent zero or negative withdrawal amounts
    if (amount <= 0) {
      alert('Transaction Failed: Withdrawal amount must be greater than zero.');
      return;
    }

    // Generate the mock email key used to find the user in local storage
    const targetEmail = `${accNum}@bank.com`;

    // Fetch the live list of customers to verify existence and check balances
    const customers = this.bankService.getCustomers();
    const customer = customers.find((c: any) => c.email === targetEmail);

    // 3. Validation: Verify if the account exists
    if (!customer) {
      alert('Transaction Failed: Account number not found.');
      return;
    }

    // 4. Validation: Check for insufficient funds
    if (customer.balance < amount) {
      alert(
        `Transaction Failed: Insufficient funds. Your current balance is ₹${customer.balance.toFixed(2)}`,
      );
      return;
    }

    // 5. Execution: Pass a negative number to subtract the funds via updateBalance
    const debitAmount = -Math.abs(amount);
    this.transactionService.updateBalance(targetEmail, debitAmount);

    // 6. Ledger: Record the withdrawal in the transaction log
    this.transactionService.addTransaction({
      email: targetEmail,
      type: 'Withdrawal',
      amount: amount, // Logged as a positive visual value for the ledger history
      date: new Date().toISOString(),
    });

    alert(
      `Successfully withdrew ₹${amount.toFixed(2)} from account ${accNum}!`,
    );

    // Clear form inputs safely
    form.resetForm();
  }
}
