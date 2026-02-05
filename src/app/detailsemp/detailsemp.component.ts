import { Component, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { employe } from '../model/employe.model';
import { EmployeService } from '../services/employe.service';
import { Router } from '@angular/router';
import { ActivatedRoute } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../services/auth.service';
import { historic } from '../model/historic.model';
import { HistoricService } from '../services/historic.service';
import { filter } from 'rxjs';
import { Subscription } from 'rxjs';
@Component({
  selector: 'app-detailsemp',
  standalone: true,
  imports: [FormsModule,CommonModule,RouterLink],
  templateUrl: './detailsemp.component.html',
  styleUrl: './detailsemp.component.scss'
})
export class DetailsempComponent implements OnInit {
  empcourant=new employe();
  his=new historic
 subb: Subscription = new Subscription();
  constructor(private actRoute:ActivatedRoute,
    private movieServ:EmployeService,private rout:Router,private auth:AuthService,private hisserv:HistoricService ) {
    
      
     
      

    }
    ngOnInit(): void {
   


































      let k = new employe();  // Projet par défaut si les données ne sont pas encore disponibles
      let nn=0
      // Projet par défaut si les données ne sont pas encore disponibles
    const id = this.actRoute.snapshot.params['id'].toString(); // Convertir l'ID en nombre
  
    this.movieServ.tabEmp$
    .pipe(
      filter((data) => data && data.length > 0) // Ignore les tableaux vides ou undefined
    )
    .subscribe((data) => {
      console.log("Data non vide :", data);
  
      // Filtrage selon votre condition
      const ze = data.filter((f) => f.identi == id);
      console.log("Projet correspondant :", ze);
  
      if (ze.length == 0) {
        this.rout.navigate(['**']);
      }
  
      // Autre traitement
      
    });
  
    
  
 
  
      // Appel asynchrone à viewproo pour récupérer le projet
      this.loadProject(id, k);  // Charge le projet initialement
      
      console.log("ca le id:", id);
    
      // Souscription aux changements dans tabproSubject pour mettre à jour le projet
      this.subb = this.movieServ.tabEmpSubject.subscribe(() => {
        // Ne pas recharger le projet si il est déjà défini
        if (!this.empcourant || !this.empcourant.identi || this.empcourant.identi !== id) {
          this.loadProject(id, k); // Charge uniquement si les données sont manquantes ou modifiées
        }
    
        setTimeout(() => {
          // Rafraîchissement conditionnel si le projet est toujours undefined après un délai
          if (!this.empcourant.identi) {
            console.log("Le projet est undefined après un délai, rafraîchissement de la page...");
            window.location.reload();
          }
        }, 2000); // Délai de 2000ms pour s'assurer que les données sont bien chargées
      });
    
      // Charger les commentaires pour le projet dès le début
     
    }
    
    // Fonction pour charger le projet
    async loadProject(id: string, defaultProject: employe) {
      // Si le projet est déjà chargé, ne pas relancer la demande
      if (!this.empcourant || this.empcourant.identi != id) {
        console.log("Chargement du projet...");
        this.empcourant = await this.movieServ.viewempp(id) || defaultProject;
        console.log("ca le proc:", this.empcourant);
      }
    
      // Charger les commentaires uniquement si nécessaire
     
    }









































    
    imprimerec(): void {
      this.his.dateh=new Date();
      this.his.emp=this.auth.userCourant
      this.his.typeh="Imprime d'écran"
      this.his.descr=this.auth.userCourant+" a fait une imprime d'écran pour employé "+this.empcourant.identi
    this.hisserv.addhis(this.his)
      window.print();
    }
}
