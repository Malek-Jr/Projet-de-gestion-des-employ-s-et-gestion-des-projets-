import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { BehaviorSubject } from 'rxjs';
import { Task } from '../model/task.model';
import { CommentService } from './comment.service';
@Injectable({
  providedIn: 'root'
})
export class TaskServiceService {
  public tabproSubject = new BehaviorSubject<Task[]>([]);  // Déclaration du BehaviorSubject avec le type Task[]
  tabpro$ = this.tabproSubject.asObservable();  // Observable pour la souscription
public message:string
  constructor(public com:CommentService) {this.message=""}

  // Récupération des tâches depuis l'API PHP
  getTasks(): void {
    fetch('http://127.0.0.1:8000/api/task')  // URL de ton API PHP
      .then((response) => {
        if (!response.ok) {
          throw new Error('Erreur lors de la récupération des données.');
        }
        return response.json();  // Récupérer la réponse en JSON
      })
      .then((data: Task[]) => {  // Cast des données reçues en type Task[]
        this.tabproSubject.next(data);  // Mise à jour du BehaviorSubject avec les nouvelles tâches
      })
      .catch((error) => console.error('Erreur :', error));  // Gestion des erreurs
  }
async viewproo(n: number): Promise<Task | null> {
    // Attend que fetchpro() termine son exécution
    await this.getTasks();
    
    // Attend que fetchcom(n) termine son exécution
    await this.com.fetchcom(n);
  
    const currentData = this.tabproSubject.value;
  
    if (currentData && currentData.length > 0) {
      console.log(currentData)
      // Si les données sont déjà chargées, retourne directement le projet correspondant
      return currentData.find((f) => f.id == n) || null;
    } else {
      // Si les données ne sont pas encore disponibles, retourne null
      return null;
    }
  }
  addtask(f: Task): void {
      fetch('http://127.0.0.1:8000/api/task', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(f),
      })
        .then((response) => response.json())
        .then((data) => {
          console.log(data);
          if (!data.error) {
            this.getTasks(); // Recharge les utilisateurs après ajout
          } else {
            console.error(data.error);
          }
        })
        .catch((error) => console.error('Erreur :', error));
    }
  // Mise à jour d'une tâche via l'API PHP
  updateTask(task: Task): void {
    console.log("aaaaaaaaaaa",task)
    fetch(`http://127.0.0.1:8000/api/task/${task.id}`, {  // URL de ton API PHP pour la mise à jour
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(task),  // Conversion de la tâche en JSON
    })
      .then((response) => response.json())
      .then((data) => {
        console.log('Tâche mise à jour:', data);
      })
      .catch((error) => console.error('Erreur lors de la mise à jour de la tâche:', error));
  }
  deltask(t:number,d:number){
    fetch('http://127.0.0.1:8000/api/task', {
      method: 'DELETE',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({id:t,idp:d}),
    })
      .then((response) => response.json())
      .then((data) => {
        console.log(data);
        this.getTasks(); // Recharge les utilisateurs après suppression
      })
      .catch((error) => console.error('Erreur :', error));
  }
  }
