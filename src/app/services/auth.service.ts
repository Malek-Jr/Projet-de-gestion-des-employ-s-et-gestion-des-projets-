import { Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { employe } from '../model/employe.model';
import { HistoricService } from './historic.service';
import { historic } from '../model/historic.model';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  userCourant: string = "";
  roleCourant: string = "";
  isConnected: boolean = false;
  his = new historic();
messs!:string
  constructor(public rout: Router, private hisserv: HistoricService) {
    // Initialiser les valeurs depuis le Local Storage
    this.isConnected = localStorage.getItem('etat') === "true";
    this.userCourant = localStorage.getItem('user') || "";
    this.roleCourant = localStorage.getItem('role') || "";
  }
  
  connecte(f: employe): Promise<void> {
    console.log("Connexion de ", f.identi);

    return fetch('http://localhost:5000/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(f),
    })
      .then((response) => response.json())
      .then((data) => {
        console.log("Données reçues :", data);

        if (data === 0 || data.error) {  // Vérification améliorée
          console.log("Erreur de connexion ou utilisateur non trouvé.");
          localStorage.setItem('etat', "false");
          this.isConnected = false;
        } else {
          this.isConnected = true;
          this.roleCourant = data.fonction;
          this.userCourant = `${data.nom} ${data.prenom}`;

          localStorage.setItem('user', this.userCourant);
          localStorage.setItem('role', this.roleCourant);
          localStorage.setItem('etat', "true");

          console.log("Connexion réussie :", this.userCourant, " - rôle :", this.roleCourant);
        }
      })
      .catch((error) => {
        console.error("Erreur lors de la connexion :", error);
        localStorage.setItem('etat', "false");
        this.isConnected = false;
      });
}


  disconnect() {
    this.isConnected = false;
    this.his.dateh = new Date();
    this.his.emp=this.userCourant
    this.his.typeh = "Fermeture d'une session";
    this.his.descr = this.userCourant + " a fermé la session";
    this.hisserv.addhis(this.his);

    localStorage.clear();
    this.rout.navigate(['connect']);
  }

  testerAdmin(): boolean {
    const role = localStorage.getItem('role');
    return role === "admin";
  }
}
