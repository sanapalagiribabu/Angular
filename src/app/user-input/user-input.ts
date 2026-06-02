import { Component, EventEmitter, Output, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { type InvestmentInputModel } from '../model/investment-input-model';
import { InvestmentService } from '../service/investment.service';
@Component({
  selector: 'app-user-input',
  imports: [FormsModule],
  templateUrl: './user-input.html',
  styleUrl: './user-input.css',
})
export class UserInput {
  @Output() calculate = new EventEmitter<InvestmentInputModel>();
  enteredInvestmentAmount = signal(0);
  enteredAnnualInvestment = signal(0);
  enteredExpectedReturn = signal(5);
  enteredDuration = signal(10);

  constructor(private investmentService: InvestmentService) {}
  // calculateInvestment() method is called when the user clicks the "Calculate" button. It emits an event with the current values of the input fields and then resets the input fields to their default values.
  calculateInvestment() {
    this.investmentService.onCalculateInvestmentResults({
      initialInvestment: this.enteredInvestmentAmount(),
      annualInvestment: this.enteredAnnualInvestment(),
      expectedReturn: this.enteredExpectedReturn(),
      duration: this.enteredDuration(),
    });
    this.resetInput();
  }
  // reset the input fields to their default values after the calculation is done. This method sets the enteredInvestmentAmount, enteredAnnualInvestment, enteredExpectedReturn, and enteredDuration signals back to their initial values.
  resetInput() {
    this.enteredInvestmentAmount.set(0);
    this.enteredAnnualInvestment.set(0);
    this.enteredExpectedReturn.set(5);
    this.enteredDuration.set(10);
  }
}
