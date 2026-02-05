import { Component } from '@angular/core';

@Component({
  selector: 'app-introuvable',
  standalone: true,
  imports: [],
  templateUrl: './introuvable.component.html',
  styleUrl: './introuvable.component.css'
})
export class IntrouvableComponent {
constructor(){
  localStorage.setItem('etat','false')
}
}
