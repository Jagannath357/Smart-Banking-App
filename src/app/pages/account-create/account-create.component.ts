import { Component } from '@angular/core';
import { NgForm } from '@angular/forms';
import { BankService } from '../../services/bank.service';
import { TransactionService } from '../../services/transaction.service';

@Component({
  selector: 'app-account-create',
  templateUrl: './account-create.component.html',
  styleUrls: ['./account-create.component.css'],
})
export class AccountCreateComponent {
  // Model data mirroring the form structure
  accountData = {
    custName: '',
    accNum: '',
    accType: '',
    branchName: '',
    ifscCode: '',
    initialDeposit: 0,
  };

  constructor(
    private bankService: BankService,
    private transactionService: TransactionService,
  ) {}

  onSubmit(form: NgForm): void {
    if (form.invalid) {
      alert('Please fill out all fields correctly.');
      return;
    }

    // Since BankService checks for 'email' to avoid duplicates,
    // we use a mocked email variant of the account number so it plays along nicely.
    const customerPayload = {
      name: this.accountData.custName,
      accountNumber: this.accountData.accNum,
      accountType: this.accountData.accType,
      branchName: this.accountData.branchName,
      ifscCode: this.accountData.ifscCode,
      email: `${this.accountData.accNum}@bank.com`, // Workaround for BankService verification
      balance: 0, // Will be calculated dynamically via TransactionService below
    };

    // 1. Save customer data
    const isSaved = this.bankService.saveCustomer(customerPayload);

    if (isSaved) {
      // 2. Process initial deposit if greater than 0
      if (this.accountData.initialDeposit > 0) {
        this.transactionService.updateBalance(
          customerPayload.email,
          this.accountData.initialDeposit,
        );

        // Log transaction history entry
        this.transactionService.addTransaction({
          email: customerPayload.email,
          type: 'Deposit',
          amount: this.accountData.initialDeposit,
          date: new Date().toISOString(),
        });
      }

      alert('Account Created Successfully!');
      form.resetForm({
        accType: '', // Defaults selector dropdown state after a successful reset
      });
    } else {
      alert(
        'Account registration failed. Account number/email already exists.',
      );
    }
  }
}
