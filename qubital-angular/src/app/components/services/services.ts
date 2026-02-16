import { Component } from '@angular/core';
import { RevealOnScroll } from '../../directives/reveal-on-scroll';

@Component({
  selector: 'app-services',
  standalone: true,
  imports: [RevealOnScroll],
  templateUrl: './services.html',
  styleUrl: './services.css'
})
export class Services { }
