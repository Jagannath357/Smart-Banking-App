import { Component } from '@angular/core';

@Component({
  selector: 'app-emi-calculator',
  templateUrl: './emi-calculator.component.html',
  styleUrls: ['./emi-calculator.component.css'],
})
export class EmiCalculatorComponent {
  loan = 0;
  rate = 0;
  months = 0;
  emi = 0;

  calculate() {
    let r = this.rate / 12 / 100;
    this.emi =
      (this.loan * r * Math.pow(1 + r, this.months)) /
      (Math.pow(1 + r, this.months) - 1);
  }
}