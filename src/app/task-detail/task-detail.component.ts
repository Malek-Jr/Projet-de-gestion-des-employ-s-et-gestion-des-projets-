import { Component,OnInit,ChangeDetectionStrategy} from '@angular/core';
import { RouterLink } from '@angular/router';
import { Task } from '../model/task.model';
import { ProjectService } from '../services/project.service';
import { Router } from '@angular/router';
import { ActivatedRoute } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { comment } from '../model/comment.model';
import { AuthService } from '../services/auth.service';
import { CommentService } from '../services/comment.service';
import { historic } from '../model/historic.model';
import { HistoricService } from '../services/historic.service';
import { EmailService } from '../services/email.service';
import { ChangeDetectorRef } from '@angular/core';
import { Subscription,filter,take } from 'rxjs';
import { TunisiaService } from '../services/tunisia.service';
import { NavigationEnd } from '@angular/router';
import { TaskServiceService } from '../services/task-service.service';

@Component({
  selector: 'app-task-detail',
  standalone: true,
  imports: [RouterLink,FormsModule,CommonModule],
  templateUrl: './task-detail.component.html',
  styleUrl: './task-detail.component.scss'
})
export class TaskDetailComponent {

 isActive:boolean=false
  isSubmitting = false;
  taskcourant=new Task();
  newcom=new comment();
  cont:string=''
  his=new historic()
  d!:number
  commentaires !:comment[]
  sub: Subscription = new Subscription();
  contentText: string = '';
  contentHtml: string = ''; // Contenu HTML de la zone de commentaire
  attachedFiles: File[] = [];
  constructor(public tun:TunisiaService,private cdr: ChangeDetectorRef,private actRoute:ActivatedRoute,private notificationService:EmailService,
    public movieServ:TaskServiceService,private rout:Router,public auth:AuthService,public comserv:CommentService,private hisserv:HistoricService ) {
    
     
      
        this.rout.events.pipe(
              filter(event => event instanceof NavigationEnd)
            ).subscribe((event: NavigationEnd) => {
              // Vérifie si l'URL correspond à "project/updateproject/:id"
              this.isActive = event.url.includes('project/detailsproject/kan/task');
            });

    }
    afficherMessage() {
      // Si le message est défini, le montre pendant 5 secondes
      setTimeout(() => {
        this.movieServ.message = '';  // Vide le message après 5 secondes
      }, 5000);  // 5000ms = 5 secondes
      
    }
    ngOnInit(): void {

     
    
      let k = new Task();  // Projet par défaut si les données ne sont pas encore disponibles
      let nn=0
      // Projet par défaut si les données ne sont pas encore disponibles
    const id = +this.actRoute.snapshot.params['id']; // Convertir l'ID en nombre
   this.d=+this.actRoute.snapshot.params['idp'];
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
      const h = data.filter(
        (f) =>
          (f.auteur == this.auth.userCourant || f.membres.includes(this.auth.userCourant)) && f.id == id
      );
      console.log("Projets filtrés selon auteur/membre :", h);
  
      // Vérifiez si des données sont disponibles et effectuez une navigation conditionnelle
      if (!this.auth.testerAdmin() && h.length == 0 && this.isActive) {
        this.rout.navigate(['forbidden']);
      }
    });
  
    
  
 
  
      // Appel asynchrone à viewproo pour récupérer le projet
      this.loadProject(id, k);  // Charge le projet initialement
      
      console.log("ca le id:", id);
    
      // Souscription aux changements dans tabproSubject pour mettre à jour le projet
      this.sub = this.movieServ.tabproSubject.subscribe(() => {
        // Ne pas recharger le projet si il est déjà défini
        if (!this.taskcourant || !this.taskcourant.idp || this.taskcourant.id !== id) {
          this.loadProject(id, k); // Charge uniquement si les données sont manquantes ou modifiées
        }
    
        setTimeout(() => {
          // Rafraîchissement conditionnel si le projet est toujours undefined après un délai
          if (!this.taskcourant.auteur) {
            console.log("Le projet est undefined après un délai, rafraîchissement de la page...");
            window.location.reload();
          }
         
        }, 3000); // Délai de 2000ms pour s'assurer que les données sont bien chargées
      });
    
      // Charger les commentaires pour le projet dès le début
      setTimeout(() => {
        this.comserv.fetchcomt(this.taskcourant.idp,this.taskcourant.id).subscribe(() => {
          this.comserv.tabcom$
            .pipe(take(1)) // Prendre uniquement la première émission
            .subscribe((users) => {
              this.commentaires = users;
              console.log("Données mises à jour :", this.commentaires);
            });
        });},3500)
    }
    
    // Fonction pour charger le projet
    async loadProject(id: number, defaultProject: Task) {
      // Si le projet est déjà chargé, ne pas relancer la demande
      if (!this.taskcourant || this.taskcourant.id != id) {
        console.log("Chargement du projet...");
        this.taskcourant = await this.movieServ.viewproo(id) || defaultProject;
        console.log("ca le proc:", this.taskcourant);
      }
    
      // Charger les commentaires uniquement si nécessaire
      this.comserv.fetchcomt(id,this.taskcourant.id);
    
      // S'abonne à l'Observable pour récupérer les utilisateurs au fur et à mesure qu'ils sont chargés
      this.comserv.tabcom$.subscribe((users) => {
        this.commentaires = users;
      });
    }
    
    ngOnDestroy(): void {
      // Se désabonner pour éviter les fuites de mémoire
      if (this.sub) {
        this.sub.unsubscribe();
      }
    }
    
  

      // Appelle fetchUsers() dans le service pour récupérer les utilisateurs dès le début
      
      
    
    ajouterCommentaire() {
      if (!this.contentText.trim() && this.attachedFiles.length===0) {
       return // Empêche l'exécution si la soumission est déjà en cours
      }
      
    
      
        // Extraction du texte sans les fichiers attachés
        const contentTextWithoutFile = this.contentText.replace(/Fichier joint : .+/g, '').trim();
        this.newcom.auteur=this.auth.userCourant
        this.newcom.contenu=contentTextWithoutFile
        this.newcom.datepub=this.tun.getDateTunisie()
        this.newcom.idp=this.taskcourant.idp
        this.newcom.idt=this.taskcourant.id
        // Préparation des données à envoyer (FormData)
        const formData = new FormData();
        formData.append('idt', this.newcom.idt.toString());
        formData.append('auteur', this.newcom.auteur);
        formData.append('contenu', contentTextWithoutFile);  // Texte sans fichier
        formData.append('datepub', this.newcom.datepub.toISOString());
        formData.append('idp', this.newcom.idp.toString());
        formData.append('idd', this.taskcourant.id.toString());
        // Ajouter les fichiers joints si existants
        this.attachedFiles.forEach((file) => {
          formData.append('fichier', file);
        });
        formData.forEach((value, key) => {
          console.log(key, value);
        });
        // Envoi des données via HTTP
        this.comserv.addcomt(formData);
    
        
    
        // Mise à jour des objets pour l'enregistrement en base de données
        this.his.dateh = new Date();
        this.his.emp=this.auth.userCourant
        this.his.typeh = "Publication d'un commentaire";
        this.his.descr = this.auth.userCourant + " a publié un commentaire dans " + this.taskcourant.title;
        this.hisserv.addhis(this.his);
    
        // Mise à jour du commentaire avec le texte (contenu) et les fichiers joints (url_f)
        this.newcom.auteur = this.auth.userCourant;
        this.newcom.contenu = contentTextWithoutFile;  // Texte sans fichier
        this.newcom.fichier_nom = this.attachedFiles.length ? this.attachedFiles.map(file => URL.createObjectURL(file)).join(',') : '';
        this.newcom.idp = this.taskcourant.idp;
        this.newcom.datepub = new Date();
    
        // Réinitialiser les champs après l'enregistrement
        this.contentText = ""; // Réinitialise le champ de texte
      
        this.attachedFiles = []; // Réinitialise les fichiers joints
        this.movieServ.message = "Commentaire publié avec succès!";
        
        this.afficherMessage();
        setTimeout(() => {
        this.comserv.fetchcomt(this.taskcourant.idp,this.taskcourant.id).subscribe(() => {
          this.comserv.tabcom$
            .pipe(take(1)) // Prendre uniquement la première émission
            .subscribe((users) => {
              this.commentaires = users;
              console.log("Données mises à jour :", this.commentaires);
            });
        });
        
        
    
    
      // URL pour la notification
      const currentPort = window.location.port; // Récupère le port actuel
const baseUrl = `${window.location.protocol}//${window.location.hostname}:${currentPort}`;
const commentPageUrl = `${baseUrl}/project/detailsproject/kan/task/${this.taskcourant.idp/this.taskcourant.id}`;

    console.log("lien:",commentPageUrl)
      // Envoi de la notification
      this.notificationService.sendCommentNotification(this.taskcourant.title,this.taskcourant.auteur,this.taskcourant.deadline,this.taskcourant.deadline, this.taskcourant.idp, this.taskcourant.membres,this.newcom.auteur, commentPageUrl)
        .then((response) => {
          console.log('Notification envoyée :', response.message);
          
        })
        .catch((error) => {
          console.error('Erreur d’envoi de notification :', error);
          alert('Une erreur est survenue lors de l’envoi des notifications.');
        });},3500);
        
    
       
      
      // S'abonne à l'Observable pour récupérer les utilisateurs au fur et à mesure qu'ils sont chargés
      
      
    }
    fileUrl(file: File): string {
      return URL.createObjectURL(file); // Génère un lien pour prévisualiser le fichier
    }
    
    
   
  
    // Fonction pour obtenir l'URL de l'image ou du fichier
    getFileUrl(file: string): string {
      // Si le fichier est un binaire (base64), on le retourne directement pour l'afficher ou le télécharger
      return `data:application/octet-stream;base64,${file}`;
    }
    removeFile(index: number): void {
      this.attachedFiles.splice(index, 1);
      
    }
    
    
      

    onFileSelected(event: any): void {
      const file = event.target.files[0];  // Prend uniquement le premier fichier sélectionné
      if (file) {
        this.attachedFiles = [file];
        event.target.value = ''; // Remplace la liste des fichiers par un seul fichier
      }
    }
    
    
    isImage(fichier_nom: string): boolean {
      const extensionsImages = ['.jpg', '.jpeg', '.png', '.gif'];
      return extensionsImages.some(ext => fichier_nom.toLowerCase().endsWith(ext));
    }
    isexcel(fichier_nom: string): boolean {
      const extensionsImages = ['.xlsx'];
      return extensionsImages.some(ext => fichier_nom.toLowerCase().endsWith(ext));
    }
    ispower(fichier_nom: string): boolean {
      const extensionsImages = ['.pptx'];
      return extensionsImages.some(ext => fichier_nom.toLowerCase().endsWith(ext));
    }

    ispdf(fichier_nom: string): boolean {
      const extensionsImages = ['.pdf'];
      return extensionsImages.some(ext => fichier_nom.toLowerCase().endsWith(ext));
    }
    isword(fichier_nom: string): boolean {
      const extensionsImages = ['.docx'];
      return extensionsImages.some(ext => fichier_nom.toLowerCase().endsWith(ext));
    }
    downloadImage(fichierNom: string) {
      const fileUrl = `http://localhost/stage2/projlaravel/down.php?fichier=${fichierNom}&id=${this.taskcourant.idp}&idd=${this.taskcourant.id}`;
      
      fetch(fileUrl)
        .then(response => {
          if (!response.ok) {
            throw new Error('Erreur lors du téléchargement');
          }
          return response.blob();
        })
        .then(blob => {
          const url = window.URL.createObjectURL(blob);
          const a = document.createElement('a');
          a.href = url;
          a.download = fichierNom; // Nom du fichier téléchargé
          a.click();
          window.URL.revokeObjectURL(url);
        })
        .catch(error => {
          console.error('Erreur lors du téléchargement du fichier :', error);
        });
    }
    
      // Soumission des données
    
     
    
    
      getContenuAvecRetourALaLigne(a:string) {
        
        return a.replace(/\n/g, '<br>');
      }
      imprimerec(): void {
        this.his.emp=this.auth.userCourant
        this.his.dateh=new Date();
      this.his.typeh="Imprime d'écran"
      this.his.descr=this.auth.userCourant+" a fait une imprime d'écran pour projet "+this.taskcourant.title
    this.hisserv.addhis(this.his)
        window.print();
      }
      deleteComment(n:number,p:number){
       
        let rep=confirm("etes vous sur de vouloir supprimer ce commentaire ?");
    if (rep){
      this.his.dateh=new Date();
      this.his.emp=this.auth.userCourant
      this.his.typeh="Suppresion d'un commentaire"
      this.his.descr=this.auth.userCourant+" a supprimé un commentaire dans "+this.taskcourant.title
    this.hisserv.addhis(this.his)
      this.movieServ.message="commentaire supprimé avec succès!"
        this.comserv.delcomt(n,p);
        this.afficherMessage()
      }}
    }

