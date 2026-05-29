import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { FormsModule } from '@angular/forms';
import { SharedModule } from './shared/shared.module';

import { HeaderComponent } from './core/header/header.component';
import { FooterComponent } from './core/footer/footer.component';
import { NavbarComponent } from './core/navbar/navbar.component';
import { LoginComponent } from './pages/login/login.component';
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
import { InitialNavbarComponent } from './core/initial-navbar/initial-navbar.component';
import { AdminModule } from './admin/admin.module';

@NgModule({
  declarations: [
    AppComponent,
    HeaderComponent,
    NavbarComponent,
    LoginComponent,
    DashboardComponent,
    RegisterComponent,
    AccountCreateComponent,
    DepositComponent,
    WithdrawalComponent,
    FundTransferComponent,
    LoanRequestComponent,
    EmiCalculatorComponent,
    MiniStatementComponent,
    TransactionHistoryComponent,
    ProfileComponent,
    SearchCustomerComponent,
    HomeComponent,
    InitialNavbarComponent,
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    FormsModule,
    AdminModule,
    SharedModule,
  ],
  providers: [],
  bootstrap: [AppComponent],
})
export class AppModule {}
