import { Injectable } from '@angular/core';
import { employe } from '../model/employe.model';
import { BehaviorSubject } from 'rxjs';
import { EmployeComponent } from '../employe/employe.component';
import { OnInit } from '@angular/core';
import { anomalie } from '../model/anomalie';
@Injectable({
  providedIn: 'root',
})
export class EmployeService {
  anomalies!:anomalie[]
  // Tableau des utilisateurs sous forme d'Observable
  public tabEmpSubject = new BehaviorSubject<employe[]>([]); // Subject pour gérer les utilisateurs
  public tabEmp$ = this.tabEmpSubject.asObservable(); // Observable que les composants peuvent s'abonner
  public message1: string;public message2: string;
  constructor( ) {this.message1="";this.message2=""}
 
  // Méthode pour récupérer les utilisateurs depuis l'API
  fetchUsers(): void {
    fetch('http://127.0.0.1:8000/api/employe') // URL de ton API PHPng
      .then((response) => {
        if (!response.ok) {
          throw new Error('Erreur lors de la récupération des données.');
        }
        return response.json();
      })
      .then((data) => {
        this.tabEmpSubject.next(data); // Mets à jour le tableau des utilisateurs
        
      })
      .catch((error) => console.error('Erreur :', error));
  }

  // Méthode pour ajouter un utilisateur
  addemp(f: employe): void {
    fetch('http://127.0.0.1:8000/api/employe', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(f),
    })
      .then((response) => response.json())
      .then((data) => {
        console.log(data);
        if (!data.error) {
          this.fetchUsers(); // Recharge les utilisateurs après ajout
        } else {
          console.error(data.error);
        }
      })
      .catch((error) => console.error('Erreur :', error));
  }

  // Méthode pour supprimer un utilisateur
  delemp(f: number): void {
    fetch(`http://127.0.0.1:8000/api/employe/${f}`, {
      method: 'DELETE',
      headers: { 'Content-Type': 'application/json' }
      
    })
      .then((response) => response.json())
      .then((data) => {
        console.log(data);
        this.fetchUsers(); // Recharge les utilisateurs après suppression
      })
      .catch((error) => console.error('Erreur :', error));
  }

  // Méthode pour visualiser un utilisateur spécifique par ID
  viewemp(n: string): any   {
    return this.tabEmpSubject.value.find((f) => f.identi == n)||0;
  }
  getano() {
    fetch('http://localhost:5001/detect-anomalies')
      .then(response => response.json())
      .then(data => {
        console.log("Anomalies détectées :", data);
        this.anomalies = data;  // Assigner les anomalies à une variable
      })
      .catch(error => console.error("Erreur lors de la détection :", error));
  }
  
  
  ajjacti(id:string):void{
    fetch('http://127.0.0.1:8000/api/employe/activite', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id: id }),
    })
      .then((response) => response.json())
      .then((data) => {
        console.log("hereeeeeeee",data);
        if (!data.error) {
           // Recharge les utilisateurs après ajout
        } else {
          console.error(data.error);
        }
      })
      .catch((error) => console.error('Erreur :', error));
      
  }
  







































async viewempp(n: string): Promise<employe | null> {
    // Attend que fetchpro() termine son exécution
    await this.fetchUsers();
    
    // Attend que fetchcom(n) termine son exécution
    
  
    const currentData = this.tabEmpSubject.value;
  
    if (currentData && currentData.length > 0) {
      console.log(currentData)
      // Si les données sont déjà chargées, retourne directement le projet correspondant
      return currentData.find((f) => f.identi == n) || null;
    } else {
      // Si les données ne sont pas encore disponibles, retourne null
      return null;
    }
  }




























  existemp(n:string):number{
    let v = this.tabEmpSubject.value;  // Récupérer les utilisateurs actuels
  let k = v.filter(f => f.identi === n);  // Filtrer les utilisateurs par identifiant
  console.log("alooo aloooo",k);  // Affiche la longueur du tableau filtré
  return k.length
  }
  nbemp(){
    console.log(this.tabEmpSubject.value.length)
    return this.tabEmpSubject.value.length
  }
 

  // Méthode pour éditer un utilisateur
  editemp(f: employe): void {
    fetch(`http://127.0.0.1:8000/api/employe/${f.id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json'  },
      body: JSON.stringify(f),
    })
      .then((response) => response.json())
      .then((data) => {
        console.log(data);
        this.fetchUsers(); // Recharge les utilisateurs après suppression
      })
      .catch((error) => console.error('Erreur :', error));
  }
  }

