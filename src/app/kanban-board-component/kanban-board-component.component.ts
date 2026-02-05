import { Component,OnInit } from '@angular/core';
import { Task } from '../model/task.model';
import { TaskServiceService } from '../services/task-service.service';
import { CdkDragDrop } from '@angular/cdk/drag-drop';
import { moveItemInArray } from '@angular/cdk/drag-drop';
import { transferArrayItem } from '@angular/cdk/drag-drop';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { DragDropModule } from '@angular/cdk/drag-drop';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { historic } from '../model/historic.model';
import { AuthService } from '../services/auth.service';
import { HistoricService } from '../services/historic.service';
import { Title } from '@angular/platform-browser';

@Component({
  selector: 'app-kanban-board-component',
  standalone: true,
  imports: [CommonModule,FormsModule,DragDropModule,RouterLink],
  templateUrl: './kanban-board-component.component.html',
  styleUrl: './kanban-board-component.component.scss'
})
export class KanbanBoardComponentComponent implements OnInit {

  tasks: Task[] = [];  // Tableau des tâches global
  todo: Task[] = [];   // Tâches dans 'To Do'
  doing: Task[] = [];  // Tâches dans 'Doing'
  done: Task[] = [];   // Tâches dans 'Done'
id!:number;
his=new historic();
  constructor(private taskService: TaskServiceService,private router:Router,public actRoute:ActivatedRoute,public authServ:AuthService,public hisserv:HistoricService,public taskserv:TaskServiceService) {}

  ngOnInit(): void {setTimeout(() => {
    const id = +this.actRoute.snapshot.params['id'];
    this.id=+this.actRoute.snapshot.params['id'];
    this.taskService.getTasks();  // Récupérer les tâches depuis l'API PHP
    this.taskService.tabpro$.subscribe((tasks: Task[]) => {
      // Séparer les tâches en fonction de leur statut
      this.todo = tasks.filter(task => task.statuss === 'A faire' && task.idp==id);
      this.doing = tasks.filter(task => task.statuss === 'En cours'&& task.idp==id);
      this.done = tasks.filter(task => task.statuss === 'Terminé'&& task.idp==id);
    });
    this.afficherMessage(); }, 2000);  // 5000ms = 5 secondes
  }
  
  afficherMessage() {
    // Si le message est défini, le montre pendant 5 secondes
    setTimeout(() => {
      this.taskserv.message = ''; 
       // Vide le message après 5 secondes
    }, 5000);  // 5000ms = 5 secondes
  }
  goToTaskDetail(taskId: number,idp:number): void {
    this.router.navigate(['/project/detailsproject/kan/',idp,'task',taskId]);
}
  
    drop(event: CdkDragDrop<Task[]>, newStatus:string): void {
      const task = event.item.data;

      // Vérifie si la tâche a été déplacée dans une autre colonne
      if (event.previousContainer.id !== event.container.id) {
          switch (event.container.id) {
              case 'todoList':
                  newStatus = 'A faire';
                  break;
              case 'doingList':
                  newStatus = 'En cours';
                  break;
              case 'doneList':
                  newStatus = 'Terminé';
                  break;
          }
  
          task.statuss = newStatus;  // Mise à jour du statut
          transferArrayItem(
              event.previousContainer.data,
              event.container.data,
              event.previousIndex,
              event.currentIndex
          );
  
          this.taskService.updateTask(task);  // Mise à jour en base de données
      } else {
          moveItemInArray(event.container.data, event.previousIndex, event.currentIndex);
      }
  
      console.log("Nouvelle colonne cible :", event.container.id);
      console.log("Ancienne colonne source :", event.previousContainer.id);
      console.log("Après mise à jour : ", task);
  }
supptask(t:Task){

  let rep=confirm("etes vous sur de vouloir supprimer ce projet ?");
  if (rep){
    this.his.dateh=new Date();
    this.his.emp=this.authServ.userCourant
    this.his.typeh="Suppresion d'un projet"
    this.his.descr=this.authServ.userCourant+" a supprimé la tache "+t.title
  this.hisserv.addhis(this.his)
    this.taskserv.message="projet supprimé avec succès!"
  this.taskserv.deltask(t.id,t.idp);
  console.log("suppression avec succes:"+t.title);
  this.afficherMessage()
  }
}

}
