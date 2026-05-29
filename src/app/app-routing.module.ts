import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { LoginComponent } from './pages/login/login.component';
import { AdminLoginComponent } from './admin/pages/login/login.component';
import { DashboardComponent } from './pages/dashboard/dashboard.component';
import { RegisterComponent } from './pages/register/register.component';
import { AccountCreateComponent } from './pages/account-create/account-create.component';
import { DepositComponent } from './pages/deposit/deposit.component';
import { WithdrawalComponent } from './pages/withdrawal/withdrawal.component';
import { FundTransferComponent } from './pages/fund-transfer/fund-transfer.component';
import { LoanRequestComponent } from './pages/loan-request/loan-request.component';
import { EmiCalculatorComponent } from './pages/emi-calculator/emi-calculator.component';
import { MiniStatementComponent } from './pages/mini-statement/mini-statement.component';
import { TransactionHistoryComponent } from './pages/transaction-history/transaction-history.component';
import { ProfileComponent } from './pages/profile/profile.component';
import { SearchCustomerComponent } from './pages/search-customer/search-customer.component';
import { HomeComponent } from './pages/home/home.component';

const routes: Routes = [
  { path: '', component: HomeComponent },

  { path: 'login', component: LoginComponent },
  { path: 'register', component: RegisterComponent },
  { path: 'dashboard', component: DashboardComponent },

  { path: 'account-create', component: AccountCreateComponent },
  { path: 'deposit', component: DepositComponent },
  { path: 'withdrawal', component: WithdrawalComponent },
  { path: 'fund-transfer', component: FundTransferComponent },
  { path: 'loan-request', component: LoanRequestComponent },
  { path: 'emi-calculator', component: EmiCalculatorComponent },
  { path: 'mini-statement', component: MiniStatementComponent },
  { path: 'transaction-history', component: TransactionHistoryComponent },
  { path: 'profile', component: ProfileComponent },
  { path: 'search-customer', component: SearchCustomerComponent },

  { path: 'admin-login', component: AdminLoginComponent },

  {
    path: 'admin',
    loadChildren: () =>
      import('./admin/admin.module').then((m) => m.AdminModule),
  },

  { path: '**', redirectTo: '' },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)], // Remains forRoot as the app entry checkpoint
  exports: [RouterModule],
})
export class AppRoutingModule {}
