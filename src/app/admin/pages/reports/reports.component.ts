import { Component, OnInit } from '@angular/core';
import { BankService } from '../../../services/bank.service';
import { TransactionService } from '../../../services/transaction.service';

@Component({
  selector: 'app-reports',
  templateUrl: './reports.component.html',
  styleUrls: ['./reports.component.css'],
})
export class ReportsComponent implements OnInit {
  totalUsers: number = 0;
  totalAccounts: number = 0;
  totalTransactions: number = 0;
  totalLoans: number = 0;

  constructor(
    private bankService: BankService,
    private transactionService: TransactionService,
  ) {}

  ngOnInit(): void {
    this.calculateLiveBankMetrics();
  }

  /**
   * Queries global dashboard collections to aggregate up-to-date reporting data
   */
  calculateLiveBankMetrics(): void {
    // 1. Fetch data arrays from service layers or raw local storage keys
    const customerRecords = this.bankService.getCustomers();
    const transactionRecords = this.transactionService.getTransactions();
    const loanRecords = JSON.parse(
      localStorage.getItem('loan_applications') || '[]',
    );

    // 2. Aggregate counts dynamically
    // Total users is calculated based on unique customer profiles registered in BankService
    this.totalUsers = customerRecords.length;

    // Total accounts matches active customer instances (expandable if profiles can hold multiple cards)
    this.totalAccounts = customerRecords.length;

    // Total transactions counts the operations recorded in your ledger
    this.totalTransactions = transactionRecords.length;

    // Total loans counts submissions registered in the loan application array
    this.totalLoans = loanRecords.length;

    // Fallback numbers for visual preview purposes if your local store is fresh
    if (this.totalUsers === 0 && this.totalTransactions === 0) {
      this.loadMockReportMetrics();
    }
  }

  /**
   * Seeds visual values if storage arrays are blank
   */
  private loadMockReportMetrics(): void {
    this.totalUsers = 250;
    this.totalAccounts = 340;
    this.totalTransactions = 1250;
    this.totalLoans = 85;
  }
}
