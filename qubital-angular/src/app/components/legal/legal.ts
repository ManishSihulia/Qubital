import { Component } from '@angular/core';
import { RevealOnScroll } from '../../directives/reveal-on-scroll';

@Component({
  selector: 'app-legal',
  standalone: true,
  imports: [RevealOnScroll],
  templateUrl: './legal.html',
  styleUrl: './legal.css'
})
export class Legal { }
