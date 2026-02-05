import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
@Component({
  selector: 'app-user',
  standalone: true,
  imports: [CommonModule,FormsModule],
   templateUrl: './user.component.html',
    
  
})
export class UserComponent implements OnInit {
  users: any[] = []; // Tableau pour stocker les utilisateurs

  constructor() {}

  ngOnInit(): void {
    this.fetchUsers(); // Appelle l’API dès le chargement du composant
  }

  fetchUsers(): void {
    fetch('http://localhost/get_user.php') // URL de ton API PHP
      .then((response) => {
        if (!response.ok) {
          throw new Error('Erreur lors de la récupération des données.');
        }
        return response.json(); // Convertit la réponse en JSON
      })
      .then((data) => {
        this.users = data; // Stocke les données dans le tableau
      })
      .catch((error) => {
        console.error('Erreur :', error);
      });
  }
}
