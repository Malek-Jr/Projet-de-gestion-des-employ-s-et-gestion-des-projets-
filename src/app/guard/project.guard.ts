import { CanActivateFn } from '@angular/router';
import { Router } from '@angular/router';
import { inject } from '@angular/core';
import { AuthService } from '../services/auth.service';
export const projectGuard: CanActivateFn = (route, state) => {
  const authServ = inject(AuthService);
  const router = inject(Router);
  if ( localStorage.getItem('etat')=='true')
  {

  

  if (authServ.testerAdmin() ) // on teste si l’utilisateur est admin
  return true // on retourne vrai
  else{
  router.navigate(['forbidden']); // on navigue vers l’url forbidden
  return false} }else{ router.navigate(['connect']); return false}
  
  // on retourne faux
  };
  

