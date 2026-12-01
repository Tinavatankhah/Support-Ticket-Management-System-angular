import { Component, inject, signal } from '@angular/core';
import { ButtonModule } from 'primeng/button';
import { FloatLabelModule } from 'primeng/floatlabel';
import { InputTextModule } from 'primeng/inputtext';
import { FormsModule } from '@angular/forms';
import { HttpClientBase } from '../../shared/services/http-client-base';
import { IUser } from './models/user.model';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  imports: [ButtonModule, FloatLabelModule, InputTextModule, FormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {
  private _httpClientBase = inject(HttpClientBase);
  router = inject(Router);
  users = signal<IUser[]>([]);
  issuccessful = signal<boolean | null>(null);
  username = '';
  password = '';
  login() {
    this._httpClientBase.getData('http://127.0.0.1:8000/users').subscribe((data) => {
      this.users.set(data as IUser[]);
      this.users().map((u) => {
        if (u.username === this.username && u.password == this.password) {
          this.issuccessful.set(true);
          if (u.role === 'employee') {
            this.router.navigate([`/user/${this.username}`]);
          }
          if (u.role === 'agent' || u.role === 'manager') {
            this.router.navigate([`/dashboard`], {
              queryParams: {
                role: u.role,
              },
            });
          }
        }
      });
      if (!this.issuccessful()) {
        this.router.navigate(['/'], {
          queryParams: {
            issuccessful: false,
          },
        });
        this.issuccessful.set(false);
      }
    });
  }
}
