import { Component, OnInit } from '@angular/core';
import { TransactionService } from '../../services/transaction.service';

@Component({
  selector: 'app-transaction-history',
  templateUrl: './transaction-history.component.html',
  styleUrls: ['./transaction-history.component.css'],
})
export class TransactionHistoryComponent implements OnInit {
  transactions: any[] = [];

  constructor(private transactionService: TransactionService) {}

  ngOnInit(): void {
    this.loadTransactionHistory();
  }

  /**
   * Identifies the current consumer context and extracts their operational logs
   */
  loadTransactionHistory(): void {
    const activeProfile = JSON.parse(
      localStorage.getItem('activeProfile') || '{}',
    );
    const currentAccountEmail = activeProfile.email || '123456789012@bank.com';

    const allTxns = this.transactionService.getTransactions();

    // Filter down transactions to match only the current active context
    const filteredTxns = allTxns.filter(
      (t: any) => t.email === currentAccountEmail,
    );

    if (filteredTxns.length > 0) {
      // Sort chronologically descending to place the latest transactions on top
      this.transactions = filteredTxns.sort((a: any, b: any) => {
        return new Date(b.date).getTime() - new Date(a.date).getTime();
      });
    } else {
      // Fallback visualization layer for demonstration purposes
      this.loadMockLedger();
    }
  }

  // Helper parsing matchers to safely attach template design states
  isDeposit(type: string): boolean {
    if (!type) return false;
    const t = type.toLowerCase();
    return t.includes('deposit') || t.includes('credit');
  }

  isWithdrawal(type: string): boolean {
    if (!type) return false;
    return type.toLowerCase().includes('withdrawal');
  }

  isTransfer(type: string): boolean {
    if (!type) return false;
    return type.toLowerCase().includes('transfer');
  }

  /**
   * Hydrates the array with your static preview data if local database stores are empty
   */
  private loadMockLedger(): void {
    this.transactions = [
      {
        date: new Date('2026-05-14T16:45:00Z').toISOString(),
        txId: 'TX1003',
        type: 'Transfer',
        amount: 3500,
        status: 'Pending',
      },
      {
        date: new Date('2026-05-12T11:20:00Z').toISOString(),
        txId: 'TX1002',
        type: 'Withdrawal',
        amount: 1200,
        status: 'Success',
      },
      {
        date: new Date('2026-05-10T09:00:00Z').toISOString(),
        txId: 'TX1001',
        type: 'Deposit',
        amount: 5000,
        status: 'Success',
      },
    ];
  }
}
