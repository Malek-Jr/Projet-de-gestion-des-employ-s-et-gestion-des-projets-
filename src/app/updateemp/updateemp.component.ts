import { Component, OnInit } from '@angular/core';
import { employe } from '../model/employe.model';
import { EmployeService } from '../services/employe.service';
import { Router } from '@angular/router';
import { ActivatedRoute } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { AuthService } from '../services/auth.service';
import { HistoricService } from '../services/historic.service';
import { historic } from '../model/historic.model';
import { filter, Subscription,take } from 'rxjs';
import { TunisiaService } from '../services/tunisia.service';
@Component({
  selector: 'app-updateemp',
  standalone: true,
  imports: [CommonModule,FormsModule,RouterLink],
  templateUrl: './updateemp.component.html',
  styleUrl: './updateemp.component.scss'
})
export class UpdateempComponent implements OnInit {
  modificationEffectuee: boolean = false;
  idd:string='';
  empcourant=new employe();
  isPasswordVisible: boolean = false;
his=new historic()
sube: Subscription = new Subscription();
  constructor(private actRoute:ActivatedRoute,public t:TunisiaService,
    public movieServ:EmployeService,private rout:Router,private auth:AuthService,private hisserv:HistoricService ) {
    
      this.empcourant=this.movieServ.viewemp(this.actRoute.snapshot.params['id']);
      this.idd=this.empcourant.identi
      console.log("succes de modif de "+this.empcourant.nom);
      

    }


    isCINValid(): boolean {
      return /^\d{8}$/.test(this.empcourant.identi);  // Vérifie si la chaîne contient exactement 8 chiffres
    }


    ngOnInit(): void {

  
  
  
  
  
  
        let k = new employe();  // Projet par défaut si les données ne sont pas encore disponibles
        let nn=0
        // Projet par défaut si les données ne sont pas encore disponibles
      var id = this.actRoute.snapshot.params['id'].toString(); // Convertir l'ID en nombre
      this.movieServ.fetchUsers(); // Charger les utilisateurs
      this.movieServ.tabEmp$
      .pipe(
        filter((data) => data && data.length > 0), // Ignore les tableaux vides ou undefined
        take(1) // Prend seulement la première émission et se termine
      )
      .subscribe((data) => {
        console.log("Data non vide :", data);
    
        var ze = data.filter((f) => f.identi === id);
        console.log("Projet correspondant :", ze);
    
        if (ze.length === 0 && !this.modificationEffectuee) {
          this.rout.navigate(['**'])
        }
    
        // Autre traitement
        
      });
    
      
    
   
    
        // Appel asynchrone à viewproo pour récupérer le projet
        this.loadProject(id, k);  // Charge le projet initialement
        
        console.log("ca le id:", id);
      
        // Souscription aux changements dans tabproSubject pour mettre à jour le projet
        this.sube = this.movieServ.tabEmpSubject.subscribe(() => {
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
        if (!this.empcourant || this.empcourant.identi !== id) {
          console.log("Chargement du projet...");
          this.empcourant = await this.movieServ.viewempp(id) || defaultProject;
          console.log("ca le proc:", this.empcourant);
        }
      
        // Charger les commentaires uniquement si nécessaire
       
      }





























































    afficherMessage() {
      // Si le message est défini, le montre pendant 5 secondes
      setTimeout(() => {
        this.movieServ.message2 = '';  // Vide le message après 5 secondes
      }, 5000);  // 5000ms = 5 secondes
    }
    togglePasswordVisibility(): void {
      this.isPasswordVisible = !this.isPasswordVisible;}
    modifemp()
    {if((this.movieServ.existemp(this.empcourant.identi)==0 && this.idd!=this.empcourant.identi )||(this.movieServ.existemp(this.empcourant.identi)==1 && this.idd==this.empcourant.identi ) ){
      this.empcourant.datemodif=this.t.getDateTunisie()
      this.his.dateh=new Date();
      this.his.emp=this.auth.userCourant
      this.his.typeh="Modification d'un employé"
      this.his.descr=this.auth.userCourant+" a modifié le employé "+this.empcourant.identi
    this.hisserv.addhis(this.his)
      this.movieServ.editemp(this.empcourant);
      
      this.movieServ.message1="Employé modifié avec succès!"
      this.modificationEffectuee = true;
     this.rout.navigate(['employe']);
    }else{
      this.movieServ.message2="Employé existant!";
      this.afficherMessage()
     
    
    }
      
    }
  }

