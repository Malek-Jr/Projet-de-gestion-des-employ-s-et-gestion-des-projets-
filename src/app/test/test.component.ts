import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { saveAs } from 'file-saver';


@Component({
  selector: 'app-test',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './test.component.html',
  styleUrls: ['./test.component.css'],
})
export class TestComponent {
  commentaires: any[] = [];
  commentData = { auteur: '', contenu: '' };
  fichier: File | null = null;

  constructor() {
    this.chargerCommentaires();
  }
  isImage(fichier_nom: string): boolean {
    const extensionsImages = ['.jpg', '.jpeg', '.png', '.gif'];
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
    const fileUrl = `http://localhost/stage2/download.php?fichier=${fichierNom}`;
    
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
  

  
 
  
  
  
  

  // Charger les commentaires depuis le serveur
  chargerCommentaires(): void {
    fetch('http://localhost/stage2/rec.php', {
      method: 'GET', // GET pour récupérer les données
    })
      .then((response) => {
        if (!response.ok) {
          throw new Error('Erreur lors de la récupération des commentaires.');
        }
        return response.json();
      })
      .then((data) => {
        this.commentaires = data;
      })
      .catch((error) => console.error('Erreur :', error));
  }

  // Gérer la sélection du fichier
  onFileSelected(event: any): void {
    this.fichier = event.target.files[0];
  }

  // Ajouter un commentaire avec pièce jointe
  ajouterCommentaire(): void {
    const formData = new FormData();
    formData.append('auteur', this.commentData.auteur);
    formData.append('contenu', this.commentData.contenu);
    if (this.fichier) {
      formData.append('fichier', this.fichier);
    }

    fetch('http://localhost/stage2/aj.php', {
      method: 'POST',
      body: formData, // Envoie FormData sans définir Content-Type (géré automatiquement)
    })
      .then((response) => {
        if (!response.ok) {
          throw new Error('Erreur lors de l\'ajout du commentaire.');
        }
        return response.json();
      })
      .then((data) => {
        console.log(data);
        if (!data.error) {
          this.commentData = { auteur: '', contenu: '' };
          this.fichier = null;
          this.chargerCommentaires(); // Recharger les commentaires après ajout
        } else {
          console.error(data.error);
        }
      })
      .catch((error) => console.error('Erreur :', error));
  }
}
