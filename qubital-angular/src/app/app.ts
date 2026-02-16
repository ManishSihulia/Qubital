import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Navigation } from './components/navigation/navigation';
import { Hero } from './components/hero/hero';
import { Mission } from './components/mission/mission';
import { WhyQubital } from './components/why-qubital/why-qubital';
import { Services } from './components/services/services';
import { Careers } from './components/careers/careers';
import { Contact } from './components/contact/contact';
import { Legal } from './components/legal/legal';
import { Footer } from './components/footer/footer';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    RouterOutlet,
    Navigation,
    Hero,
    Mission,
    WhyQubital,
    Services,
    Careers,
    Contact,
    Legal,
    Footer
  ],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App { }
