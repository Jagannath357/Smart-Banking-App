import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';

interface Customer {
  name: string;
  email: string;
  mobile: string;
  accountNo?: string;
  balance?: number | string;
  status?: string;
}

@Component({
  selector: 'app-search-customer',
  templateUrl: './search-customer.component.html',
  styleUrls: ['./search-customer.component.css'],
})
export class SearchCustomerComponent implements OnInit {
  allCustomers: Customer[] = [];
  filteredCustomers: Customer[] = [];
  searchQuery: string = '';

  // High-level operational flags to manage template display state
  hasQueryParam: boolean = false;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
  ) {}

  ngOnInit(): void {
    // 1. Fetch data from localStorage
    this.allCustomers = JSON.parse(localStorage.getItem('customers') || '[]');

    // Inject mock fallbacks (Account, Balance, Status) if missing
    this.allCustomers = this.allCustomers.map((customer, index) => ({
      ...customer,
      accountNo: customer.accountNo || `SB${12000 + index}`,
      balance: customer.balance || Math.floor(Math.random() * 200000) + 5000,
      status: customer.status || 'Active Member',
    }));

    // 2. Subscribe to query parameters to handle real-time route transitions
    this.route.queryParams.subscribe((params) => {
      const userParam = params['user'];

      if (userParam !== undefined && userParam !== null) {
        this.hasQueryParam = true;
        this.searchQuery = userParam.trim();
        this.executeSearch(this.searchQuery.toLowerCase());
      } else {
        this.hasQueryParam = false;
        this.searchQuery = '';
        this.filteredCustomers = [];
      }
    });
  }

  /**
   * Triggered when the user clicks the search button or presses Enter
   */
  onSearchSubmit(): void {
    const query = this.searchQuery.trim();

    // Updates URL query params -> re-triggers the queryParams subscription in ngOnInit
    this.router.navigate([], {
      relativeTo: this.route,
      queryParams: query ? { user: query } : {}, // Removes param if query is empty
      queryParamsHandling: 'merge',
    });
  }

  /**
   * Internal search engine processor matching keys against database array
   */
  private executeSearch(query: string): void {
    if (!query) {
      this.filteredCustomers = [];
      return;
    }

    this.filteredCustomers = this.allCustomers.filter(
      (customer) =>
        customer.name.toLowerCase().includes(query) ||
        (customer.accountNo &&
          customer.accountNo.toLowerCase().includes(query)),
    );
  }

  // Extracts first letters from name (e.g., "Rahul Sharma" -> "RS")
  getInitials(name: string): string {
    if (!name) return '??';
    const parts = name.split(' ');
    return parts
      .map((p) => p.charAt(0))
      .join('')
      .toUpperCase()
      .substring(0, 2);
  }

  isNumber(val: any): boolean {
    return typeof val === 'number';
  }
}
