import { Component } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-calculator',
  imports: [ReactiveFormsModule],
  templateUrl: './calculator.html',
  styleUrl: './calculator.sass',
})
export class Calculator {
  readonly tips = [5, 10, 15, 25, 50];

  readonly form = new FormGroup({
    bill: new FormControl<number | null>(null),
    tip: new FormControl<number | null>(null),
    customTip: new FormControl<number | null>(null),
    people: new FormControl<number | null>(null),
  });

  selectTip(tip: number): void {
    this.form.controls.tip.setValue(tip);
    this.form.controls.customTip.setValue(null);
  }

  isTipActive(tip: number): boolean {
    return this.form.controls.tip.value === tip;
  }
}
