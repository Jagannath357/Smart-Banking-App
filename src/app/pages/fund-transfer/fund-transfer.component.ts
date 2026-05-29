import { Component } from '@angular/core';
import { NgForm } from '@angular/forms';
import { BankService } from '../../services/bank.service';
import { TransactionService } from '../../services/transaction.service';

@Component({
  selector: 'app-fund-transfer',
  templateUrl: './fund-transfer.component.html',
  styleUrls: ['./fund-transfer.component.css'],
})
export class FundTransferComponent {
  transferData = {
    senderAcc: '',
    receiverAcc: '',
    amount: null as number | null,
    remark: '',
  };

  constructor(
    private bankService: BankService,
    private transactionService: TransactionService,
  ) {}

  onTransfer(form: NgForm): void {
    const amount = this.transferData.amount;
    const sender = this.transferData.senderAcc
      ? this.transferData.senderAcc.trim()
      : '';
    const receiver = this.transferData.receiverAcc
      ? this.transferData.receiverAcc.trim()
      : '';
    const remarkStr = this.transferData.remark || 'Fund Transfer';

    if (form.invalid || amount === null) {
      alert('Error: Please correct form constraints.');
      return;
    }

    // 1. Validation: Prevent zero or negative amounts
    if (amount <= 0) {
      alert('Transaction Failed: Transfer amount must be greater than zero.');
      return;
    }

    // 2. Validation: Prevent self-transfers
    if (sender === receiver) {
      alert(
        'Transaction Failed: Sender and Receiver account numbers cannot be identical.',
      );
      return;
    }

    // Generate mock account emails matching your service configuration keys
    const senderEmail = `${sender}@bank.com`;
    const receiverEmail = `${receiver}@bank.com`;

    const customers = this.bankService.getCustomers();
    const senderCustomer = customers.find((c: any) => c.email === senderEmail);
    const receiverCustomer = customers.find(
      (c: any) => c.email === receiverEmail,
    );

    // 3. Validation: Verify sender exists
    if (!senderCustomer) {
      alert('Transaction Failed: Sender account number could not be found.');
      return;
    }

    // 4. Validation: Verify receiver exists
    if (!receiverCustomer) {
      alert('Transaction Failed: Receiver account number could not be found.');
      return;
    }

    // 5. Validation: Evaluate core ledger balance restriction
    if (senderCustomer.balance < amount) {
      alert(
        `Transaction Failed: Insufficient funds. Available balance is ₹${senderCustomer.balance.toFixed(2)}`,
      );
      return;
    }

    // 6. Execution: Process atomic balance mutations
    // Deduct from sender
    this.transactionService.updateBalance(senderEmail, -amount);
    // Add to receiver
    this.transactionService.updateBalance(receiverEmail, amount);

    // 7. Ledger History: Generate records for both financial pipelines
    const timestamp = new Date().toISOString();

    // Debit entry
    this.transactionService.addTransaction({
      email: senderEmail,
      type: 'Transfer (Debit)',
      amount: amount,
      remark: `To ${receiver}: ${remarkStr}`,
      date: timestamp,
    });

    // Credit entry
    this.transactionService.addTransaction({
      email: receiverEmail,
      type: 'Transfer (Credit)',
      amount: amount,
      remark: `From ${sender}: ${remarkStr}`,
      date: timestamp,
    });

    alert(
      `Successfully transferred ₹${amount.toFixed(2)} from account ${sender} to account ${receiver}!`,
    );

    // Clear the form fields safely
    form.resetForm();
  }
}
