import { Component,OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { AuthService } from '../services/auth.service';
import { RouterModule } from '@angular/router';
import { Router,NavigationEnd } from '@angular/router';
@Component({
  selector: 'app-menu',
  standalone: true,
  imports: [RouterLink,CommonModule,RouterModule],
  templateUrl: './menu.component.html',
  styleUrl: './menu.component.css'
})
export class MenuComponent {
  et:string='false'
  us!:string
  r!:string
 constructor( public authServ : AuthService,public router:Router){console.log(localStorage.getItem('etat'))}
 ngOnInit(): void {
  // Initialize on component load
  this.initializeState();

  // Subscribe to router events to reinitialize on URL change
  this.router.events.subscribe((event) => {
    if (event instanceof NavigationEnd) {
      this.initializeState();
    }
  });
}

private initializeState(): void {
  // Retrieve values from localStorage
  this.et = localStorage.getItem('etat') || 'false';
  this.us = localStorage.getItem('user') || 'false';
  this.r = localStorage.getItem('role') || 'false';

  console.log(`Updated state: et=${this.et}, user=${this.us}, role=${this.r}`);
}

}
