import { Component, OnInit } from '@angular/core';

interface BankAccount {
  number: string;
  type: string;
  balance: number;
  status: string;
  customerName: string;
  branchName: string;
  ifscCode: string;
  email: string; // Keep tracking key for targeted mutations
}

@Component({
  selector: 'app-accounts',
  templateUrl: './accounts.component.html',
  styleUrls: ['./accounts.component.css'],
})
export class AccountsComponent implements OnInit {
  // Database master states array
  allAccounts: BankAccount[] = [];

  // Real-time visible loop query target array
  accounts: BankAccount[] = [];

  // Two-way bound string parameter state tracking variables
  searchQuery: string = '';

  ngOnInit(): void {
    this.loadAllBankAccounts();
  }

  /**
   * Reads, maps, and updates internal variable buffers from local storage
   */
  loadAllBankAccounts(): void {
    const rawCustomers = JSON.parse(localStorage.getItem('customers') || '[]');

    if (rawCustomers.length > 0) {
      this.allAccounts = rawCustomers.map((customer: any, index: number) => {
        return {
          number:
            customer.accountNumber || customer.accNum || `SB${12000 + index}`,
          type: customer.accountType
            ? this.capitalize(customer.accountType)
            : 'Savings',
          balance:
            customer.balance !== undefined ? parseFloat(customer.balance) : 0,
          status: customer.status || 'Active',
          customerName: customer.name || customer.custName || 'Unknown Holder',
          branchName: customer.branchName || 'Main Corporate Branch',
          ifscCode: customer.ifscCode || 'N/A',
          email: customer.email || `${customer.accountNumber}@bank.com`,
        };
      });
    } else {
      // Injects baseline admin layout samples if system storage is empty
      this.loadMockAdminPanel();
    }

    // Ensures viewport renders full list collection initially on launch
    this.executeSearchFilter();
  }

  /**
   * Processes runtime query mutations across primary database attributes
   */
  onSearchChange(): void {
    this.executeSearchFilter();
  }

  /**
   * Explicit execution filter engine
   */
  private executeSearchFilter(): void {
    const query = this.searchQuery.trim().toLowerCase();

    if (!query) {
      this.accounts = [...this.allAccounts];
      return;
    }

    this.accounts = this.allAccounts.filter(
      (acc) =>
        acc.customerName.toLowerCase().includes(query) ||
        acc.number.toLowerCase().includes(query),
    );
  }

  /**
   * Action handler mapping alert configurations over chosen targets
   */
  onViewDetails(account: BankAccount): void {
    alert(
      `Account Metadata Details:\n\n` +
        `Holder: ${account.customerName}\n` +
        `Account No: ${account.number}\n` +
        `IFSC: ${account.ifscCode}\n` +
        `Branch: ${account.branchName}\n` +
        `Available Funds: ₹${account.balance.toLocaleString('en-IN', { minimumFractionDigits: 2 })}`,
    );
  }

  /**
   * Destructive method targeting matching elements inside master array and storage
   */
  onRemoveAccount(account: BankAccount): void {
    const confirmation = confirm(
      `CRITICAL WARNING:\n\nAre you sure you want to completely delete the account instance associated with ${account.customerName} (Acc: ${account.number})?\n\nThis action cannot be undone.`,
    );

    if (!confirmation) return;

    // 1. Fetch current array raw snapshot values directly out of storage
    const currentCustomers = JSON.parse(
      localStorage.getItem('customers') || '[]',
    );

    // 2. Splice target element using account number and email signatures
    const updatedCustomers = currentCustomers.filter((c: any) => {
      const cNum = c.accountNumber || c.accNum;
      const cEmail = c.email;
      return !(cNum === account.number || cEmail === account.email);
    });

    // 3. Write modified mutations directly back into standard system storage keys
    localStorage.setItem('customers', JSON.stringify(updatedCustomers));

    // 4. Reload active controller states to reflect visual changes instantly
    this.loadAllBankAccounts();
    alert('Account successfully wiped from storage clusters.');
  }

  private capitalize(val: string): string {
    if (!val) return '';
    return val.charAt(0).toUpperCase() + val.slice(1);
  }

  private loadMockAdminPanel(): void {
    const mockList = [
      {
        number: '5002458701',
        type: 'Savings',
        balance: 50000,
        status: 'Active',
        customerName: 'Rahul Sharma',
        branchName: 'Downtown Corporate',
        ifscCode: 'SBIN0001234',
        email: '5002458701@bank.com',
      },
      {
        number: '5002458702',
        type: 'Current',
        balance: 89000,
        status: 'Active',
        customerName: 'Priyanka Patel',
        branchName: 'Downtown Corporate',
        ifscCode: 'SBIN0001234',
        email: '5002458702@bank.com',
      },
      {
        number: '5002458703',
        type: 'Salary',
        balance: 35000,
        status: 'Inactive',
        customerName: 'Amit Verma',
        branchName: 'Cyber City Hub',
        ifscCode: 'SBIN0009988',
        email: '5002458703@bank.com',
      },
    ];
    this.allAccounts = [...mockList];
    // Mirror standard synchronization flow back to storage if initializing cleanly
    localStorage.setItem('customers', JSON.stringify(mockList));
  }
}
