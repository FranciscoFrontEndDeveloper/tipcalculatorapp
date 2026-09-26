import { Component } from '@angular/core';
import { Calculator } from '../calculator/calculator';
import { Logo } from '../logo/logo';

@Component({
  selector: 'app-main',
  imports: [Logo, Calculator],
  templateUrl: './main.html',
  styleUrl: './main.sass',
})
export class Main {}
