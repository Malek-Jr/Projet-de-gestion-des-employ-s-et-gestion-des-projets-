import { Component } from '@angular/core';
import { user } from '../model/user.model';
import { AuthService } from '../services/auth.service';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { employe } from '../model/employe.model';
import { historic } from '../model/historic.model';
import { HistoricService } from '../services/historic.service';
import { RouterLink } from '@angular/router';
@Component({
  selector: 'app-connect',
  standalone: true,
  imports: [CommonModule,FormsModule,RouterLink],
  templateUrl: './connect.component.html',
  styleUrl: './connect.component.scss'
})
export class ConnectComponent {
  his=new historic()
  User=new employe();
  erreur=false;isPasswordVisible: boolean = false;
  constructor(public authServ : AuthService, private rout: Router,private hisserv:HistoricService) {this.afficherMessage()}
  afficherMessage() {
    // Si le message est défini, le montre pendant 5 secondes
    setTimeout(() => {
      this.authServ.messs = ''; 
       // Vide le message après 5 secondes
    }, 5000);  // 5000ms = 5 secondes 
  }
  togglePasswordVisibility(): void {
    this.isPasswordVisible = !this.isPasswordVisible;}
  async connected() {
    // Appel à la méthode connecte pour mettre à jour l'état
    await this.authServ.connecte(this.User);
  
    // Récupération de l'état dans localStorage
    const permission = localStorage.getItem('etat');
    console.log("Tentative de connexion : ",this.User.identi);
  
    if (permission==="true" && this.authServ.testerAdmin()) {
      this.his.dateh=new Date();
      this.his.emp=this.authServ.userCourant
      this.his.typeh="Ouverture d'une session"
      this.his.descr=this.authServ.userCourant+" a ouvrir  une session "
    this.hisserv.addhis(this.his)
      this.rout.navigate(['dashboardadmin']);
    } else if (permission === "true" && !this.authServ.testerAdmin()) {
      this.his.dateh=new Date();
      this.his.emp=this.authServ.userCourant
      this.his.typeh="Ouverture d'une session"
      this.his.descr=this.authServ.userCourant+" a ouvrir  une session "
    this.hisserv.addhis(this.his)
      this.rout.navigate(['dashboardadmin']);
    } else {
      this.erreur = true;
    }
  }
  
    reset() {
    this.erreur=false; 
    }
  }

