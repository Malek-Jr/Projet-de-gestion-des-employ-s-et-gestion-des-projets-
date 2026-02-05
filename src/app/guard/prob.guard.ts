import { ActivatedRoute, CanActivateFn, CanDeactivate,CanDeactivateFn } from '@angular/router';
import { inject } from '@angular/core';
import { Router } from '@angular/router';
import { ProjectService } from '../services/project.service';
import { ActivatedRouteSnapshot } from '@angular/router'
import { DashboardadminComponent } from '../dashboardadmin/dashboardadmin.component';
export class probGuard implements CanDeactivate<DashboardadminComponent> {
  canDeactivate(component: DashboardadminComponent): boolean {
    return false; // Bloque la sortie du Dashboard
  }
}

