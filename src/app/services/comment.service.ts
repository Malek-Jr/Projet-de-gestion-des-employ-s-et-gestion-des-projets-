import { Injectable } from '@angular/core';
import { comment } from '../model/comment.model';
import { cfile } from '../model/cfile.model';
import { BehaviorSubject } from 'rxjs';
import { ProjectComponent } from '../project/project.component';
import { OnInit } from '@angular/core';
import { from, EMPTY, Observable,of } from 'rxjs';
import { catchError } from 'rxjs/operators';

@Injectable({
  providedIn: 'root'
})
export class CommentService {
  private tabcomsubject = new BehaviorSubject<comment[]>([]); // Subject pour gérer les utilisateurs
  public tabcom$ = this.tabcomsubject.asObservable(); // Observable que les composants peuvent s'abonner
  public message: string;nb:number=0
  constructor( ) {this.message=""}
 
  // Méthode pour récupérer les utilisateurs depuis l'API
  fetchcom(n: number): Observable<void> {
    return from(
      fetch(`http://127.0.0.1:8000/api/comments/${n}`, {
        method: 'GET',
        headers: { 'Content-Type': 'application/json' }
        
      })
        .then((response) => {
          if (!response.ok) {
            throw new Error('Erreur lors de la récupération des données.');
          }
          return response.json();
        })
        .then((data) => {
          this.tabcomsubject.next(data); // Mets à jour les données
        })
    ).pipe(
      catchError((error) => {
        console.error('Erreur :', error);
        return EMPTY; // Observable vide en cas d'erreur
      })
    );
  }
  fetchcomt(n: number,a:number): Observable<void> {
    return from(
      fetch('http://127.0.0.1:8000/api/comments/tache1', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ idp: n,ty:a }),
      })
        .then((response) => {
          if (!response.ok) {
            throw new Error('Erreur lors de la récupération des données.');
          }
          return response.json();
        })
        .then((data) => {
          this.tabcomsubject.next(data); // Mets à jour les données
        })
    ).pipe(
      catchError((error) => {
        console.error('Erreur :', error);
        return EMPTY; // Observable vide en cas d'erreur
      })
    );
  }
  

  // Méthode pour ajouter un utilisateur
  addcom(formData: FormData) {
    const url ='http://127.0.0.1:8000/api/comments'; // Remplacez par le chemin correct
  
    fetch(url, {
      method: 'POST',
      body: formData, // Utilisation de FormData pour envoyer les données et le fichier
    })
      .then((response) => response.json())
      .then((data) => {
        console.log('Réponse du serveur :', data);
        if (!data.error) {
          // Logique après l'ajout réussi, par exemple, recharge les données
        } else {
          console.error('Erreur:', data.error);
        }
      })
      .catch((error) => {
        console.error('Erreur lors de l\'ajout du commentaire :', error);
      });
  }
  addcomt(formData: FormData) {
    const url = 'http://127.0.0.1:8000/api/comments/tache'; // Remplacez par le chemin correct
  
    fetch(url, {
      method: 'POST',
      body: formData, // Utilisation de FormData pour envoyer les données et le fichier
    })
      .then((response) => response.json())
      .then((data) => {
        console.log('Réponse du serveur :', data);
        if (!data.error) {
          // Logique après l'ajout réussi, par exemple, recharge les données
        } else {
          console.error('Erreur:', data.error);
        }
      })
      .catch((error) => {
        console.error('Erreur lors de l\'ajout du commentaire :', error);
      });
  }
  
  
  

  // Méthode pour supprimer un utilisateur
  delcom(f: number,j:number): void {
    fetch('http://127.0.0.1:8000/api/comments', {
      method: 'DELETE',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({idp:j,idc:f}),
    })
      .then((response) => response.json())
      .then((data) => {
        console.log(data);
        this.fetchcom(j); // Recharge les utilisateurs après suppression
      })
      .catch((error) => console.error('Erreur :', error));
  }
  delcomt(f: number,j:number): void {
    fetch('http://127.0.0.1:8000/api/comments/tache', {
      method: 'DELETE',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({idp:j,idc:f}),
    })
      .then((response) => response.json())
      .then((data) => {
        console.log(data);
        this.fetchcom(j); // Recharge les utilisateurs après suppression
      })
      .catch((error) => console.error('Erreur :', error));
  }

  // Méthode pour visualiser un utilisateur spécifique par ID
  viewcom(n: number): any   {
    return this.tabcomsubject.value.find((f) => f.idc == n)||0;
  }






  getnbcom(n: number): Observable<number> {
    return from(
      fetch('http://127.0.0.1:8000/api/comments/count', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ idp: n }),
      })
        .then((response) => {
          if (!response.ok) {
            throw new Error('Erreur lors de la récupération des données.');
          }
          return response.json();
        })
        .then((data) => {
          return data.nb_comments || 0; // Retourne le nombre de commentaires ou 0 si absent
        })
    ).pipe(
      catchError((error) => {
        console.error('Erreur :', error);
        return of(0); // Retourne 0 en cas d'erreur
      })
    );
  }
  
  



 
  }
  

