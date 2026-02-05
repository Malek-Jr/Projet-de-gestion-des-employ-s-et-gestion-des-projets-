import { Component, OnInit } from '@angular/core';
import { project } from '../model/project.model';
import { ProjectService } from '../services/project.service';
import { employe } from '../model/employe.model';
import { Router } from '@angular/router';
import { ActivatedRoute } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { EmployeService } from '../services/employe.service';
import { historic } from '../model/historic.model';
import { AuthService } from '../services/auth.service';
import { HistoricService } from '../services/historic.service';
import { filter,Subscription } from 'rxjs';
import { TunisiaService } from '../services/tunisia.service';
import { NavigationEnd } from '@angular/router';
import { Task } from '../model/task.model';
import { TaskServiceService } from '../services/task-service.service';
import { ChangeDetectorRef } from '@angular/core';
@Component({
  selector: 'app-updatetask',
  standalone: true,
  imports: [CommonModule,FormsModule,RouterLink],
  templateUrl: './updatetask.component.html',
  styleUrl: './updatetask.component.scss'
})
export class UpdatetaskComponent implements OnInit {

 isDateValid: boolean = true;
  procourant=new project()
  taskcourant=new Task()
  filteredMembers: any[]=[]
  filteredMemberss: any[]=[]
  
  searchTerm: string = '';
  his=new historic();
  id!:number
  subb: Subscription = new Subscription();
  tab_emp!:employe[]
  selectedMembres: string[] = [];
  
  isActive: boolean = false;
  


   constructor(private actRoute:ActivatedRoute,public tu:TunisiaService,public serv:ProjectService,private cdr: ChangeDetectorRef,
    private movieServ:TaskServiceService,private rout:Router,public emp:EmployeService,private auth:AuthService,private hisserv:HistoricService ) {
      this.rout.events.pipe(
        filter(event => event instanceof NavigationEnd)
      ).subscribe((event: NavigationEnd) => {
        // Vérifie si l'URL correspond à "project/updateproject/:id"
        this.isActive = event.url.includes('project/detailsproject/kan');
      });
    
    
      let nn=0
      // Projet par défaut si les données ne sont pas encore disponibles
    const id = +this.actRoute.snapshot.params['id']; // Convertir l'ID en nombre
   this.id=+this.actRoute.snapshot.params['id']; 
    console.log("mebre22222:",this.procourant.membres)
    this.movieServ.tabpro$
    .pipe(
      filter((data) => data && data.length > 0) // Ignore les tableaux vides ou undefined
    )
    .subscribe((data) => {
      console.log("Data non vide :", data);
  
      // Filtrage selon votre condition
      const ze = data.filter((f) => f.id == id);
      console.log("Projet correspondant :", ze);
  
      if (ze.length == 0 && this.isActive) {
        this.rout.navigate(['**']);
      }
  
      // Autre traitement
      const h = data.filter((f) =>f.auteur == this.auth.userCourant  && f.id == id);
      console.log("Projets filtrés selon auteur/membre :", h);
  
      // Vérifiez si des données sont disponibles et effectuez une navigation conditionnelle
      if (!this.auth.testerAdmin() && h.length == 0 && this.isActive) {
        this.rout.navigate(['forbidden']);
      }
    });
  
    
  




let k=new Task
this.loadProject(id, k);  // Charge le projet initialement
      
console.log("ca le id:", id);

// Souscription aux changements dans tabproSubject pour mettre à jour le projet
this.subb = this.movieServ.tabproSubject.subscribe(() => {
  // Ne pas recharger le projet si il est déjà défini
  if (!this.taskcourant || !this.taskcourant.idp || this.taskcourant.id != id ) {
    this.loadProject(id, k); // Charge uniquement si les données sont manquantes ou modifiées
  }
  this.serv.tabpro$.subscribe((data)=>{
    this.procourant=data.filter(f => f.idp==this.taskcourant.idp)[0]
    this.filteredMembers=this.procourant.membres.split(',')
    console.log("ooooooooooooo",this.filteredMembers)
    this.cdr.detectChanges();
  })

  setTimeout(() => {
    // Rafraîchissement conditionnel si le projet est toujours undefined après un délai
    if (!this.taskcourant.auteur || !this.procourant) {
      console.log("Le projet est undefined après un délai, rafraîchissement de la page...");
      window.location.reload();
    }
  },2000); // Délai de 2000ms pour s'assurer que les données sont bien chargées
});}

// Charger les commentaires pour le projet dès le début


// Fonction pour charger le projet
async loadProject(id: number, defaulttask: Task) {
  this.serv.fetchpro()
// Si le projet est déjà chargé, ne pas relancer la demande
if (!this.taskcourant || this.taskcourant.idp != id || !this.procourant) {
  console.log("Chargement du projet...");
  this.taskcourant = await this.movieServ.viewproo(id) || defaulttask;
  console.log("nombreeeeeeeeeeeeee",this.taskcourant.idp)
  
  console.log("ca le tach:", this.taskcourant);
  console.log("ca le proc:", this.procourant);
  if(this.taskcourant.membres!='')
    this.selectedMembres = this.taskcourant.membres.split(',');
  
}

// Charger les tcommentaires uniquement si nécessaire

};


ngOnDestroy(): void {
// Se désabonner pour éviter les fuites de mémoire
if (this.subb) {
  this.subb.unsubscribe();
}
}
























    
    ngOnInit(): void {
      // Appelle fetchUsers() dans le service pour récupérer les utilisateurs dès le début
      
this.serv.fetchpro()
      this.emp.fetchUsers();
  
    
      // S'abonne à l'Observable pour récupérer les utilisateurs au fur et à mesure qu'ils sont chargés
      this.emp.tabEmp$.subscribe((users) => {
        this.tab_emp = users;
        
        this.tab_emp.sort((a, b) => a.nom.localeCompare(b.nom));
       
       
      
        
    console.log("mbbbamaaaaa",this.procourant.membres)
      });
    }
    
    
    validateDates(): void {
      if (this.taskcourant.deadline) {
        const startDate = new Date();
        const endDate = new Date(this.taskcourant.deadline);
        this.isDateValid = endDate >= startDate;
      } else {
        this.isDateValid = true; // Pas de validation si une des deux dates est vide
      }
    }
    
    modifpro()
    {
      let v:string=''
      this.taskcourant.datemodif=this.tu.getDateTunisie()
      this.taskcourant.membres=''
      if(this.selectedMembres.length!=0){
       for(let j=0;j<this.selectedMembres.length-1;j++){
         v+=this.selectedMembres[j]+','
       }
       v+=this.selectedMembres[this.selectedMembres.length-1]
       this.taskcourant.membres=v;}
      
      this.his.dateh=new Date();
      this.his.emp=this.auth.userCourant
      this.his.typeh="Modification d'un projet"
      this.his.descr=this.auth.userCourant+" a modifié le projet "+this.taskcourant.title
    this.hisserv.addhis(this.his)
      this.movieServ.updateTask(this.taskcourant);
      
      this.movieServ.message="projet modifié avec succès!"
     this.rout.navigate(['/project/detailsproject/kan/'+this.taskcourant.idp]);
    }
    filterMembers() {
      this.filteredMemberss = this.filteredMembers.filter((m) =>
        m.toLowerCase().includes(this.searchTerm.toLowerCase())
      );
    }
    
    // Gérer la sélection des membres
    onCheckboxChange(event: any, member: string) {
      if (event.target.checked) {
        // Ajouter le membre sélectionné
        if (!this.selectedMembres.includes(member)) {
          this.selectedMembres.push(member);
        }
      } else {
        // Retirer le membre désélectionné
        this.removeMember(member);
      }
    }
    removeMember(member: string) {
      this.selectedMembres = this.selectedMembres.filter((m) => m !== member);
    }
      
    
  
}

