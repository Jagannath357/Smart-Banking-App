import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AdminRoutingModule } from './admin-routing.module';
import { SharedModule } from '../shared/shared.module';

import { AdminNavbarComponent } from './admin-navbar/admin-navbar.component';
import { UsersComponent } from './pages/users/users.component';
import { AccountsComponent } from './pages/accounts/accounts.component';
import { TransactionsComponent } from './pages/transactions/transactions.component';
import { LoansComponent } from './pages/loans/loans.component';
import { ReportsComponent } from './pages/reports/reports.component';
import { SettingsComponent } from './pages/settings/settings.component';
import { AdminDashboardComponent } from './pages/dashboard/dashboard.component';
import { AdminLoginComponent } from './pages/login/login.component';



@NgModule({
  declarations: [
    AdminNavbarComponent,
    UsersComponent,
    AccountsComponent,
    TransactionsComponent,
    LoansComponent,
    ReportsComponent,
    SettingsComponent,
    AdminDashboardComponent,
    AdminLoginComponent,
  ],
  imports: [CommonModule, FormsModule, AdminRoutingModule, SharedModule],
  exports: [
    AdminNavbarComponent,
    UsersComponent,
    AccountsComponent,
    TransactionsComponent,
    LoansComponent,
    ReportsComponent,
    SettingsComponent,
    AdminDashboardComponent,
    AdminLoginComponent,
  ],
})
export class AdminModule {}
