import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { RouterLink } from '@angular/router';
import { AuthService } from '../services/auth.service';
@Component({
  selector: 'app-renitialiser',
  standalone: true,
  imports: [CommonModule,FormsModule],
  templateUrl: './renitialiser.component.html',
  styleUrl: './renitialiser.component.scss'
})
export class RenitialiserComponent {
  email: string = '';
  password: string = '';
  confirmPassword: string = '';isPasswordVisible1:boolean=false;;isPasswordVisible2:boolean=false

  constructor(private route: ActivatedRoute, private router: Router,public auth:AuthService) {}

  ngOnInit(): void {
    // Récupérer l'email depuis l'URL
    this.route.params.subscribe((params) => {
      this.email = params['email'];
    });
  }
  togglePasswordVisibility(): void {
    this.isPasswordVisible1 = !this.isPasswordVisible1;}

    resetPassword(): void {
      if (this.password !== this.confirmPassword) {
        alert('Les mots de passe ne correspondent pas.');
        return;
      }
    
      // Appel à l'API PHP pour envoyer un email de confirmation avant modification du mot de passe
      fetch('http://localhost/stage2/send-confirmation-reset.php', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: this.email, password: this.password }),
      })
        .then((response) => {
          if (!response.ok) {
            throw new Error('Erreur lors de l\'envoi de l\'email de confirmation.');
          }
          return response.json();
        })
        .then((data) => {
          if (data.success) {
            this.auth.messs='Un email de confirmation a été envoyé. Veuillez vérifier votre boîte de réception.'
           
            this.router.navigate(['/connect']);
          } else {
            alert(data.message || 'Une erreur est survenue.');
          }
        })
        .catch((error) => {
          console.error('Erreur :', error);
          alert('Une erreur est survenue.');
        });
    }
    

}
