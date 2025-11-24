import { Component, inject, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-ajout-admin',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './ajout-admin.html',
  styleUrls: ['./ajout-admin.css']
})
export class AjoutAdmin implements OnInit {
  ajoutAdminForm!: FormGroup;

  private fb: FormBuilder = inject(FormBuilder);
  private http: HttpClient = inject(HttpClient);
  private router: Router = inject(Router);

  ngOnInit(): void {
    this.ajoutAdminForm = this.fb.group({
      username: ['', [
        Validators.required,
        Validators.pattern('^[A-Z][a-z]+\\s[A-Z][a-z]+$') // Deux mots avec majuscules initiales
      ]],
      password: ['', [
        Validators.required,
        Validators.pattern('^[0-9]{1,4}$') // Chiffres max 4
      ]],
      photo: ['', Validators.required]
    });
  }

  
  get username() { return this.ajoutAdminForm.get('username'); }
  get password() { return this.ajoutAdminForm.get('password'); }
  get photo() { return this.ajoutAdminForm.get('photo'); }

  isUsernameInvalid() { return this.username?.invalid && this.username?.touched; }
  isPasswordInvalid() { return this.password?.invalid && this.password?.touched; }
  isPhotoInvalid() { return this.photo?.invalid && this.photo?.touched; }

  // Soumission du formulaire
  onSubmit() {
    if (this.ajoutAdminForm.valid) {
      const newAdmin = this.ajoutAdminForm.value;
      this.http.post('http://localhost:3001/admins', newAdmin)
  .subscribe(() => {
    alert('Admin ajouté avec succès !');
    this.ajoutAdminForm.reset();
    this.router.navigate(['/profil']);
  });
    } else {
      this.ajoutAdminForm.markAllAsTouched(); //marque tous les contrôles du formulaire comme "touched"
    }
  }

  retourProfil() {
    this.router.navigate(['/profil']);
  }
}
