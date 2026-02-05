import { Component,OnInit } from '@angular/core';
import { AuthService } from '../services/auth.service';
import { historic } from '../model/historic.model';
import { CommonModule } from '@angular/common';
import { HistoricService } from '../services/historic.service';
import { RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
@Component({
  selector: 'app-historic',
  standalone: true,
  imports: [RouterLink,CommonModule,FormsModule],
  templateUrl: './historic.component.html',
  styleUrl: './historic.component.scss'
})
export class HistoricComponent {

  tab_his: historic[] = [];
  allhis: historic[] = []; allallh: historic[] = [];
  isAsc: boolean = false;
  page: number = 1; // Page courante
  pageSize: number = 10; // Nombre d'éléments par page
  totalPages: number = 0; 
  constructor(public hrserv: HistoricService) {this.ngOnInit()}
 
  ngOnInit(): void {
    // Appelle fetchUsers() dans le service pour récupérer les utilisateurs dès le début
    this.hrserv.fetchhis();

    // S'abonne à l'Observable pour récupérer les utilisateurs au fur et à mesure qu'ils sont chargés
    this.hrserv.tabhis$.subscribe((users) => {
      this.tab_his = users;
      this.allhis = users;this.allallh = users;
      this.totalPages = Math.ceil(this.allhis.length / this.pageSize); // Calcul du nombre total de pages
      this.updateTabEmp();
      this.tab_his.sort((a, b) => new Date(b.dateh).getTime() - new Date(a.dateh).getTime());
      this.allhis.sort((a, b) => new Date(b.dateh).getTime() - new Date(a.dateh).getTime()); 
      this.allallh.sort((a, b) => new Date(b.dateh).getTime() - new Date(a.dateh).getTime()); 
    });
  }
  updateTabEmp(): void {
    const startIndex = (this.page - 1) * this.pageSize;
    const endIndex = startIndex + this.pageSize;
    this.tab_his = this.allhis.slice(startIndex, endIndex);
  }
  changePage(pageNumber: number): void {
    if (pageNumber >= 1 && pageNumber <= this.totalPages) {
      this.page = pageNumber;
      this.updateTabEmp();
    }}
  
  
  chercher(ab:any){
    const searchTermh = ab.target.value.toLowerCase();
    console.log('Recherche:', searchTermh);
    if (searchTermh =='') {
      this.ngOnInit()
      // Si la recherche est vide, réinitialiser tab_emp à la liste complète des utilisateurs
      
      // Si la recherche est vide, réinitialiser tab_emp à la liste complète des utilisateurs
       // Revenir à la liste complète
    } else {
      this.allhis=this.allallh
      // Sinon, appliquer le filtrage
      this.tab_his = this.allhis.filter(f =>
        f.typeh.toLowerCase().includes(searchTermh.toLowerCase()) ||
        f.descr.toLowerCase().includes(searchTermh.toLowerCase()) ||
        f.dateh.toString().includes(searchTermh.toLowerCase()) 
        
      );
      this.allhis = this.allhis.filter(f =>
        f.typeh.toLowerCase().includes(searchTermh.toLowerCase()) ||
        f.descr.toLowerCase().includes(searchTermh.toLowerCase()) ||
        f.dateh.toString().includes(searchTermh.toLowerCase()) 
      );
  }
  console.log('Filtrage terminé, tab_emp:', this.tab_his);
  
    // Recalcul du nombre de pages
    this.totalPages = Math.ceil(this.tab_his.length / this.pageSize);
    if (this.page > this.totalPages) {
      this.page = 1;
    }
  
    this.updateTabEmp();
}
}


