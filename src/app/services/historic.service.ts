import { Injectable } from '@angular/core';
import { historic } from '../model/historic.model';
import { BehaviorSubject } from 'rxjs';
import { HistoricComponent } from '../historic/historic.component';
import { OnInit } from '@angular/core';
@Injectable({
  providedIn: 'root'
})
export class HistoricService {
  private tabhissubject = new BehaviorSubject<historic[]>([]); // Subject pour gérer les utilisateurs
  public tabhis$ = this.tabhissubject.asObservable(); // Observable que les composants peuvent s'abonner
  
  constructor( ) {}
 
  // Méthode pour récupérer les utilisateurs depuis l'API
  fetchhis(): void {
    fetch('http://127.0.0.1:8000/api/historic') // URL de ton API PHPng
      .then((response) => {
        if (!response.ok) {
          throw new Error('Erreur lors de la récupération des données.');
        }
        return response.json();
      })
      .then((data) => {
        this.tabhissubject.next(data); // Mets à jour le tableau des utilisateurs
      })
      .catch((error) => console.error('Erreur :', error));
  }

  // Méthode pour ajouter un utilisateur
  addhis(f: historic): void {
    fetch('http://127.0.0.1:8000/api/historic', {
      method: 'POST',
     
      headers: { 
        'Content-Type': 'application/json',
        
      },
      body: JSON.stringify(f),
    })
    .then(response => {
      if (!response.ok) throw new Error('Erreur réseau');
      return response.json();
    })
    .then(data => {
      console.log(data);
      if (!data.error) {
        this.fetchhis();
      } else {
        console.error(data.error);
      }
    })
    .catch(error => console.error('Erreur :', error));
  }
  

  
 
}
