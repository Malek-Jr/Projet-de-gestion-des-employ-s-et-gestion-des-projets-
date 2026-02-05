
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { EmailService } from '../services/email.service';
import { AuthService } from '../services/auth.service';
import { Router } from '@angular/router';
import { RouterLink } from '@angular/router';
@Component({
  selector: 'app-mdp',
  standalone: true,
  imports: [FormsModule, CommonModule,RouterLink],
  templateUrl: './mdp.component.html',
  styleUrls: ['./mdp.component.scss'] // Correction du mot clé `styleUrls`
})
export class MdpComponent {
  email!: string;
mess:string=''
  constructor(private auttt:EmailService,public au:AuthService,public router:Router) {} // `not` est maintenant privé pour respecter les bonnes pratiques



resetPassword() {
  if (!this.email) {
    alert('Veuillez saisir une adresse email.');
    return;
  }

  // Appel au backend pour vérifier l'existence de l'email
  fetch('http://localhost/stage2/check-email.php', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email: this.email }),
  })
    .then((response: Response) => { // Ajout du type `Response`
      if (!response.ok) {
        throw new Error('Erreur lors de la vérification de l\'email.');
      }
      return response.json();
    })
    .then((data: { exists: boolean }) => { // Ajout du type pour `data`
      if (data.exists) {
        // Email trouvé, envoyer l'email de réinitialisation
        

        // Construction de l'URL pour la réinitialisation
        const baseUrl = `${window.location.protocol}//${window.location.host}`;
        const resetUrl = `${baseUrl}/renitialiser/${this.email}`;

        console.log('Lien de réinitialisation:', resetUrl);

        // Envoi de la notification
       this.auttt.sendnotifica(this.email,resetUrl)
          .then((response: { message: string }) => { // Typage de `response`
            console.log('Notification envoyée :', response.message);
            this.au.messs="Un email de réinitialisation a été envoyé avec succès."
            this.router.navigate(['/connect']);
          })
          .catch((error: unknown) => { // Typage de l'erreur
            console.error('Erreur d’envoi de notification :', error);
            
            alert('Une erreur est survenue lors de l’envoi de l’email.');
          });
      } else {
        // Email non trouvé
        this.mess="Cet email n\'existe pas dans notre base de données !"
        
      }
    })
    .catch((error: unknown) => { // Typage de l'erreur
      console.error('Erreur :', error);
      alert('Une erreur est survenue. Veuillez réessayer.');
    });
}}
