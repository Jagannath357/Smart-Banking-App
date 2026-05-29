import { Injectable } from '@angular/core';
import { BankService } from './bank.service';

@Injectable({
  providedIn: 'root',
})
export class TransactionService {
  constructor(private bank: BankService) {}
  addTransaction(data: any) {
    let txns = JSON.parse(localStorage.getItem('transactions') || '[]');
    txns.push(data);
    localStorage.setItem('transactions', JSON.stringify(txns));
  }

  getTransactions() {
    return JSON.parse(localStorage.getItem('transactions') || '[]');
  }
  updateBalance(email: string, amount: number) {
    let customers = this.bank.getCustomers();
    const customerIndex = customers.findIndex(
      (customer: any) => customer.email === email,
    );
    if (customerIndex !== -1) {
      customers[customerIndex].balance += amount;
      localStorage.setItem('customers', JSON.stringify(customers));
    }
  }
}
