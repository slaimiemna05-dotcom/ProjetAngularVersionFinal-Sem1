import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { Admin } from '../../service/admin';
import { AuthentifierService } from '../../service/authentifier-service';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-profil',
  imports: [RouterLink, RouterLinkActive, CommonModule, FormsModule],
  templateUrl: './profil.html',
  styleUrls: ['./profil.css'],
})
export class Profil implements OnInit {
  usernameActuel = localStorage.getItem('usernameActuel');
  photo = "";
  showProfileMenu = false;
  nouveauMdp = '';
  confirmerMdp = '';
  afficherMdp = false;

  adminService: Admin = inject(Admin);
  private router: Router = inject(Router);
  auth: AuthentifierService = inject(AuthentifierService);

  ngOnInit() {
    if (this.usernameActuel) {
      this.adminService.getPhoto(this.usernameActuel).subscribe(data => {
        this.photo = data;
      });
    }
  }

  deconnecter() {
    this.auth.deconnected();
    this.router.navigate(['/authentifier']);
  }

  ajouterAdmin() {
    if (this.auth.isAdminConnected()) {
      this.router.navigate(['/ajout-admin']);
    } else {
      alert('Vous devez être connecté pour ajouter un admin !');
    }
  }

  afficherModifierMdp() {
    this.afficherMdp = true;
  }

  validerMdp() {
    if (!this.nouveauMdp || !this.confirmerMdp) {
      alert('Veuillez remplir les deux champs !');
      return;
    }
    if (this.nouveauMdp !== this.confirmerMdp) {
      alert('Les mots de passe ne correspondent pas !');
      return;
    }
    this.adminService.modifierMdp(this.nouveauMdp);
    this.nouveauMdp = '';
    this.confirmerMdp = '';
    this.afficherMdp = false;
  }
}
