import { CanActivateFn } from '@angular/router';
import { AuthService } from '../services/auth.service';
import { inject } from '@angular/core';
import { Router } from '@angular/router';
export const authGuard: CanActivateFn = (route, state) => {
  const authServ = inject(AuthService);
  const router = inject(Router);
  if (localStorage.getItem('etat')=='true') // on teste si l’utilisateur est admin
  return true // on retourne vrai
  else{
  router.navigate(['connect']) // on navigue vers l’url forbidden
  return false} // on retourne faux
  };

