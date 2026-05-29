import { Component, OnInit } from '@angular/core';
import { TransactionService } from '../../services/transaction.service';

@Component({
  selector: 'app-mini-statement',
  templateUrl: './mini-statement.component.html',
  styleUrls: ['./mini-statement.component.css'],
})
export class MiniStatementComponent implements OnInit {
  // Primary data arrays utilized inside the structural loop template
  transactions: any[] = [];

  constructor(private transactionService: TransactionService) {}

  ngOnInit(): void {
    this.fetchMiniStatement();
  }

  /**
   * Identifies the current consumer context and extracts their chronological history trail
   */
  fetchMiniStatement(): void {
    // Attempt to locate a logged-in identity signature first
    // If you haven't wired up authentication yet, we'll look for your mock profile's mapping.
    const activeProfile = JSON.parse(
      localStorage.getItem('activeProfile') || '{}',
    );

    // Fallback email generator used across our components
    const currentAccountEmail = activeProfile.email || '123456789012@bank.com';

    // Query global transaction ledger records array
    const allTransactions = this.transactionService.getTransactions();

    // Filter transactions mapped to our targeted consumer identifier context
    const filteredTxns = allTransactions.filter(
      (txn: any) => txn.email === currentAccountEmail,
    );

    if (filteredTxns.length > 0) {
      // Sort array descending to place the latest ledger records at the top index position
      this.transactions = filteredTxns
        .sort((a: any, b: any) => {
          return new Date(b.date).getTime() - new Date(a.date).getTime();
        })
        .slice(0, 5); // Limit the display queue depth to a standard mini statement sizing boundary
    } else {
      // Setup structural design fallbacks if local storage arrays evaluate as empty
      this.loadMockHistory();
    }
  }

  /**
   * Simple state mapping validation checker string tool
   */
  isDeposit(type: string): boolean {
    if (!type) return false;
    const standardizedType = type.toLowerCase();
    return (
      standardizedType.includes('deposit') ||
      standardizedType.includes('credit')
    );
  }

  /**
   * Generates localized runtime visual fallbacks if local database records don't exist yet
   */
  private loadMockHistory(): void {
    this.transactions = [
      {
        date: new Date('2026-05-12T14:32:00Z').toISOString(),
        type: 'Withdrawal',
        amount: 2000,
      },
      {
        date: new Date('2026-05-10T09:15:00Z').toISOString(),
        type: 'Deposit',
        amount: 5000,
      },
    ];
  }
}
