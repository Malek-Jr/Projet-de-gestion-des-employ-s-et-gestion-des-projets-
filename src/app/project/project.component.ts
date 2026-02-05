import { Component,OnInit } from '@angular/core';
import { project } from '../model/project.model';
import { AuthService } from '../services/auth.service';
import { map } from 'rxjs';
import { CommonModule } from '@angular/common';
import { ProjectService } from '../services/project.service';
import { Observable } from 'rxjs';

import { RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { historic } from '../model/historic.model';
import { HistoricService } from '../services/historic.service';
import { CommentService } from '../services/comment.service';
@Component({
  selector: 'app-project',
  standalone: true,
  imports: [CommonModule,FormsModule,RouterLink],
  templateUrl: './project.component.html',
  styleUrl: './project.component.scss'
})
export class ProjectComponent {
  
his=new historic()
nbCommentsMap: { [idp: number]: number } = {};
  isAsc: boolean = false;
  allallp: project[] = [];
  tab_pro: project[] = [];
  allpro: project[] = [];
  page: number = 1; // Page courante
  pageSize: number = 7; // Nombre d'éléments par page
  totalPages: number = 0; 
  constructor(public proserv: ProjectService,public authServ : AuthService,private hisserv:HistoricService,public comm:CommentService) {this.afficherMessage();this.ngOnInit()}
  afficherMessage() {
    // Si le message est défini, le montre pendant 5 secondes
    setTimeout(() => {
      this.proserv.message = '';  // Vide le message après 5 secondes
    }, 5000);  // 5000ms = 5 secondes
  }
  

getnb(idp: number): void {
  if (this.nbCommentsMap[idp] !== undefined) {
    console.log(`Cache : ${this.nbCommentsMap[idp]}`);
    return; // Utiliser la valeur en cache si elle est déjà chargée
  }

  this.comm.getnbcom(idp).subscribe({
    next: (nbComments) => {
      this.nbCommentsMap[idp] = nbComments;
      
    },
    error: (err) => {
      console.error('Erreur lors de la récupération des commentaires :', err);
    },
  });
}

  ngOnInit(): void {

   







    // Appelle fetchUsers() dans le service pour récupérer les utilisateurs dès le début
    this.proserv.fetchpro();

    // S'abonne à l'Observable pour récupérer les utilisateurs au fur et à mesure qu'ils sont chargés
    this.proserv.tabpro$.subscribe((users) => {
      this.tab_pro = users;
      this.allpro = users; this.allallp = users;
      this.tab_pro.forEach((item) => {
        this.getnb(item.idp);
      }); 
      if(!this.authServ.testerAdmin()){
        
        this.tab_pro=this.allpro.filter(f =>
          f.auteurp==this.authServ.userCourant|| f.membres.includes(this.authServ.userCourant))
          this.allpro=this.tab_pro
        this.allallp=this.tab_pro }
          this.totalPages = Math.ceil(this.allpro.length / this.pageSize); // Calcul du nombre total de pages
      this.updateTabpro();
          this.tab_pro.sort((a, b) => new Date(b.datecrep).getTime() - new Date(a.datecrep).getTime());
          this.allpro.sort((a, b) => new Date(b.datecrep).getTime() - new Date(a.datecrep).getTime());
          this.allallp.sort((a, b) => new Date(b.datecrep).getTime() - new Date(a.datecrep).getTime());
          this.proserv.a=this.allpro
    });
    

    
  }
  updateTabpro(): void {
    const startIndex = (this.page - 1) * this.pageSize;
    const endIndex = startIndex + this.pageSize;
    this.tab_pro = this.allpro.slice(startIndex, endIndex);
  }
  changePage(pageNumber: number): void {
    if (pageNumber >= 1 && pageNumber <= this.totalPages) {
      this.page = pageNumber;
      this.updateTabpro();
    }}
  trier()
  {
    this.isAsc = !this.isAsc;
    if(this.isAsc==true)
    this.tab_pro.sort((a, b) => a.nomp.localeCompare(b.nomp));
  else{this.tab_pro.sort((a, b) => new Date(b.datecrep).getTime() - new Date(a.datecrep).getTime());}
  }
  supppro(f:project){
    let rep=confirm("etes vous sur de vouloir supprimer ce projet ?");
    if (rep){
      this.his.dateh=new Date();
      this.his.emp=this.authServ.userCourant
      this.his.typeh="Suppresion d'un projet"
      this.his.descr=this.authServ.userCourant+" a supprimé le projet "+f.nomp
    this.hisserv.addhis(this.his)
      this.proserv.message="projet supprimé avec succès!"
    this.proserv.delpro(f.idp);
    console.log("suppression avec succes:"+f.nomp);
    this.afficherMessage()
    }
  }
  chercherp(a:any){
   
    const searchTermh = a.target.value.toLowerCase();
    console.log('Recherche:', searchTermh);
    if (searchTermh =='') {
      this.ngOnInit()  // Revenir à la liste complète
    } else {
      this.allpro=this.allallp
      // Sinon, appliquer le filtrage
      this.tab_pro = this.allpro.filter(f =>
        f.nomp.toLowerCase().includes(searchTermh.toLowerCase()) ||
        f.auteurp.toLowerCase().includes(searchTermh.toLowerCase()) ||
        f.etat.toLowerCase().includes(searchTermh.toLowerCase()) ||f.dated.toString().includes(searchTermh)||f.datef.toString().includes(searchTermh) || f.membres.split(',').length.toString()==searchTermh
        
      );
      this.allpro = this.allpro.filter(f =>
        f.nomp.toLowerCase().includes(searchTermh.toLowerCase()) ||
        f.auteurp.toLowerCase().includes(searchTermh.toLowerCase()) ||
        f.etat.toLowerCase().includes(searchTermh.toLowerCase()) ||f.dated.toString().includes(searchTermh)||f.datef.toString().includes(searchTermh) || f.membres.split(',').length.toString()==searchTermh
      );
     
  }

  console.log('Filtrage terminé, tab_emp:', this.tab_pro);
  
  // Recalcul du nombre de pages
  this.totalPages = Math.ceil(this.tab_pro.length / this.pageSize);
  if (this.page > this.totalPages) {
    this.page = 1;
  }

  this.updateTabpro();
}




}


