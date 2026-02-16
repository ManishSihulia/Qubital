import { Component } from '@angular/core';
import { RevealOnScroll } from '../../directives/reveal-on-scroll';

@Component({
  selector: 'app-careers',
  standalone: true,
  imports: [RevealOnScroll],
  templateUrl: './careers.html',
  styleUrl: './careers.css'
})
export class Careers { }
