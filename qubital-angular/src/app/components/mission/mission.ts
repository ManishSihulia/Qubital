import { Component } from '@angular/core';
import { RevealOnScroll } from '../../directives/reveal-on-scroll';

@Component({
  selector: 'app-mission',
  standalone: true,
  imports: [RevealOnScroll],
  templateUrl: './mission.html',
  styleUrl: './mission.css'
})
export class Mission { }
