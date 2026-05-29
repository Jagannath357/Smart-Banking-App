import { Component } from '@angular/core';
import { NgForm } from '@angular/forms';
import { BankService } from '../../services/bank.service';
import { TransactionService } from '../../services/transaction.service';

@Component({
  selector: 'app-deposit',
  templateUrl: './deposit.component.html',
  styleUrls: ['./deposit.component.css'],
})
export class DepositComponent {
  depositData = {
    accNum: '',
    custName: '',
    amount: null as number | null,
  };

  constructor(
    private bankService: BankService,
    private transactionService: TransactionService,
  ) {}

  onDeposit(form: NgForm): void {
    if (
      form.invalid ||
      !this.depositData.amount ||
      this.depositData.amount <= 0
    ) {
      alert('Please enter a valid account structure and deposit amount.');
      return;
    }

    // Build the mapped mock email identifier used by your services
    const targetEmail = `${this.depositData.accNum.trim()}@bank.com`;

    // Fetch existing records to verify the target client exists
    const customers = this.bankService.getCustomers();
    const customerExists = customers.some((c: any) => c.email === targetEmail);

    if (!customerExists) {
      alert('Transaction Failed: Account number not found.');
      return;
    }

    // 1. Process balance update
    this.transactionService.updateBalance(targetEmail, this.depositData.amount);

    // 2. Add ledger transaction entry
    this.transactionService.addTransaction({
      email: targetEmail,
      name: this.depositData.custName,
      type: 'Deposit',
      amount: this.depositData.amount,
      date: new Date().toISOString(),
    });

    alert(
      `Successfully deposited ₹${this.depositData.amount} to account ${this.depositData.accNum}!`,
    );

    // Reset the UI fields safely
    form.resetForm();
  }
}
