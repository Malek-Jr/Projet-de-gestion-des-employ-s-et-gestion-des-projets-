import { CanActivateFn } from '@angular/router';
import { inject } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../services/auth.service';
export const decGuard: CanActivateFn = (route, state) => {
  const authServ = inject(AuthService);
   const router = inject(Router);
   console.log("icccccccii",localStorage.getItem('etat'))
   if (localStorage.getItem('etat')==null || localStorage.getItem('etat')=='false') // on teste si l’utilisateur est admin
   return true // on retourne vrai
   else
   // on navigue vers l’url forbidden
   return false // on retourne faux
   };

