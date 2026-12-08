import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { DecimalPipe } from '@angular/common';
@Component({
  selector: 'app-calculator',
  imports: [ReactiveFormsModule, DecimalPipe],
  templateUrl: './calculator.html',
  styleUrl: './calculator.sass',
})
export class Calculator implements OnInit {
  readonly tips = [5, 10, 15, 25, 50];
  tipAmountPerPerson = 0;
  totalPerPerson = 0;
  constructor() {
    this.form.valueChanges.pipe(takeUntilDestroyed()).subscribe((value) => {
      const tip = value.tip ?? value.customTip ?? 0;
      const listo = value.bill != null && value.people != null && tip != null;
      if (listo && this.form.valid) {
        console.log('Calculating tip and total...');
        this.calculateTipAndTotal(value.bill!, tip, value.people!);
      }
    });
  }
  readonly form = new FormGroup({
    bill: new FormControl<number | null>(null, [Validators.required, Validators.min(0.01)]),
    tip: new FormControl<number | null>(null),
    customTip: new FormControl<number | null>(null),
    people: new FormControl<number | null>(null, [Validators.required, Validators.min(1)]),
  });

  selectTip(tip: number): void {
    this.form.controls.tip.setValue(tip);
    this.form.controls.customTip.setValue(null);
  }

  isTipActive(tip: number): boolean {
    return this.form.controls.tip.value === tip;
  }

  ngOnInit(): void {}

  calculateTipAndTotal(bill: number, tip: number, people: number): void {
    const totalTip = (bill * tip) / 100;
    this.tipAmountPerPerson = totalTip / people;
    this.totalPerPerson = (bill + totalTip) / people;
  }
  formReset(): void {
    this.form.reset();
    this.tipAmountPerPerson = 0;
    this.totalPerPerson = 0;
  }
}
