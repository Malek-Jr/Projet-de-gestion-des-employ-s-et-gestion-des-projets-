import { Injectable } from '@angular/core';
import { Router,NavigationEnd } from '@angular/router';
@Injectable({
  providedIn: 'root'
})
export class NavService {

  private previousUrl: string | null = null;
  private currentUrl: string | null = null;

  constructor(private router: Router) {
    this.router.events.subscribe((event) => {
      if (event instanceof NavigationEnd) {
        this.previousUrl = this.currentUrl;
        this.currentUrl = event.url;
      }
    });
  }

  public getPreviousUrl(): string | null {
    return this.previousUrl;
  }
}
