import { Component, OnInit } from '@angular/core';
import { TransactionService } from '../../../services/transaction.service';

interface SystemTransaction {
  date: string;
  type: string;
  amount: number;
  email: string;
  accountNo: string;
  remark?: string;
}

@Component({
  selector: 'app-transactions',
  templateUrl: './transactions.component.html',
  styleUrls: ['./transactions.component.css'],
})
export class TransactionsComponent implements OnInit {
  transactions: SystemTransaction[] = [];

  constructor(private transactionService: TransactionService) {}

  ngOnInit(): void {
    this.loadAllTransactions();
  }

  /**
   * Pulls transactional ledger events from localStorage via the service layer
   */
  loadAllTransactions(): void {
    const rawTxns = this.transactionService.getTransactions();

    if (rawTxns && rawTxns.length > 0) {
      // Sort chronologically descending (latest records first)
      this.transactions = rawTxns
        .sort((a: any, b: any) => {
          return new Date(b.date).getTime() - new Date(a.date).getTime();
        })
        .map((txn: any) => {
          // Derive clean account numbers back from the email keys used in your service
          const derivedAccountNo = txn.email ? txn.email.split('@')[0] : 'N/A';
          return {
            date: txn.date,
            type: txn.type || 'Transfer',
            amount: txn.amount,
            email: txn.email || 'system@bank.com',
            accountNo: derivedAccountNo,
            remark: txn.remark || '',
          };
        });
    } else {
      // Seed real-time visual fallback samples if database is clear
      this.loadMockAdminLedger();
    }
  }

  /**
   * Helper identifier matcher to assign color styling parameters in your templates
   */
  getTransactionGroup(type: string): string {
    if (!type) return 'transfer';
    const lowerType = type.toLowerCase();
    if (lowerType.includes('deposit') || lowerType.includes('credit'))
      return 'deposit';
    if (lowerType.includes('withdraw') || lowerType.includes('debit'))
      return 'withdraw';
    return 'transfer';
  }

  /**
   * Dynamic mock database builder used strictly for visualization purposes
   */
  private loadMockAdminLedger(): void {
    this.transactions = [
      {
        date: new Date('2026-05-16T10:14:00Z').toISOString(),
        type: 'Deposit',
        amount: 7000,
        email: '30491234567@bank.com',
        accountNo: '30491234567',
      },
      {
        date: new Date('2026-05-15T14:22:00Z').toISOString(),
        type: 'Transfer',
        amount: 5000,
        email: '123456789012@bank.com',
        accountNo: '123456789012',
        remark: 'To 987654321098',
      },
      {
        date: new Date('2026-05-13T09:05:00Z').toISOString(),
        type: 'Withdraw',
        amount: 2000,
        email: '30491234567@bank.com',
        accountNo: '30491234567',
      },
      {
        date: new Date('2026-05-12T11:45:00Z').toISOString(),
        type: 'Deposit',
        amount: 10000,
        email: '987654321098@bank.com',
        accountNo: '987654321098',
      },
    ];
  }
}
