import { Injectable } from '@angular/core';
import { project } from '../model/project.model';
import { BehaviorSubject } from 'rxjs';
import { ProjectComponent } from '../project/project.component';
import { OnInit } from '@angular/core';
import { map } from 'rxjs/operators';
import { CommentService } from './comment.service';
@Injectable({
  providedIn: 'root'
})
export class ProjectService {

  public a!:project[]
  public tabproSubject = new BehaviorSubject<project[]>([]); // Subject pour gérer les utilisateurs
  public tabpro$ = this.tabproSubject.asObservable(); // Observable que les composants peuvent s'abonner
  public message: string;
  public pro=new project();
  constructor(public com:CommentService) {this.message=""}
 
  // Méthode pour récupérer les utilisateurs depuis l'API
  fetchpro(): void {

    fetch('http://127.0.0.1:8000/api/project') // URL de ton API PHPng
      .then((response) => {
        if (!response.ok) {
          throw new Error('Erreur lors de la récupération des données.');
        }
        return response.json();
      })
      .then((data) => {
        this.tabproSubject.next(data); // Mets à jour le tableau des utilisateurs
      })
      .catch((error) => console.error('Erreur :', error));
  }

  // Méthode pour ajouter un utilisateur
  addpro(f: project): void {
    fetch('http://127.0.0.1:8000/api/project', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(f),
    })
      .then((response) => response.json())
      .then((data) => {
        console.log(data);
        if (!data.error) {
          this.fetchpro(); // Recharge les utilisateurs après ajout
        } else {
          console.error(data.error);
        }
      })
      .catch((error) => console.error('Erreur :', error));
  }

  // Méthode pour supprimer un utilisateur
  delpro(f: number): void {
    fetch(`http://127.0.0.1:8000/api/project/${f}`, {
      method: 'DELETE',
      headers: { 'Content-Type': 'application/json' },
     
    })
      .then((response) => response.json())
      .then((data) => {
        console.log(data);
        this.fetchpro(); // Recharge les utilisateurs après suppression
      })
      .catch((error) => console.error('Erreur :', error));
  }
  viewpro(n: number): any   {
     
    return this.tabproSubject.value.find((f) => f.idp === n)||0;
  }

  // Méthode pour visualiser un utilisateur spécifique par ID
  async viewproo(n: number): Promise<project | null> {
    // Attend que fetchpro() termine son exécution
    await this.fetchpro();
    
    // Attend que fetchcom(n) termine son exécution
    await this.com.fetchcom(n);
  
    const currentData = this.tabproSubject.value;
  
    if (currentData && currentData.length > 0) {
      console.log(currentData)
      // Si les données sont déjà chargées, retourne directement le projet correspondant
      return currentData.find((f) => f.idp == n) || null;
    } else {
      // Si les données ne sont pas encore disponibles, retourne null
      return null;
    }
  }
  
  
  
  existpro(n:number):number{
    let v = this.tabproSubject.value;  // Récupérer les utilisateurs actuels
  let k = v.filter(f => f.idp == n);  // Filtrer les utilisateurs par identifiant
  console.log(k.length);  // Affiche la longueur du tableau filtré
  return k.length
  }
  nbpro(){
    console.log(this.tabproSubject.value.length)
    return this.tabproSubject.value.length
  }
   getActiveComponent(routeSnapshot: any): string {
    if (routeSnapshot && routeSnapshot.component) {
      return routeSnapshot.component.name; // Récupère le nom du composant
    }

    for (const child of routeSnapshot.children) {
      const activeComponent = this.getActiveComponent(child);
      if (activeComponent) {
        return activeComponent;
      }
    }

    return 'Aucun composant trouvé'; // Valeur par défaut si aucun composant n'est trouvé
  }

 

  // Méthode pour éditer un utilisateur
  editpro(f: project): void {
    fetch(`http://127.0.0.1:8000/api/project/${f.idp}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(f),
    })
      .then((response) => response.json())
      .then((data) => {
        console.log(data);
        this.fetchpro(); // Recharge les utilisateurs après suppression
      })
      .catch((error) => console.error('Erreur :', error));
  }
  
  }



