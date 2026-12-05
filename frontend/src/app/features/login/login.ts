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
    this._httpClientBase
      .getLogin('http://127.0.0.1:8000/login', this.username, this.password)
      .subscribe((data: any) => {
        const token = data['accessToken'];
        localStorage.setItem('token', token);
        localStorage.setItem('username',data.user['username'])
        this._httpClientBase.currentUserName.set(data.user['fullName']);
        if (data.user['username'] === this.username) {
          this.issuccessful.set(true);
          if (data.user['role'] === 'employee') {
            this.router.navigate([`/user/${this.username}`]);
          }
          if (data.user['role'] === 'agent' || data.user['role'] === 'manager') {
            this.router.navigate([`/dashboard`], {
              queryParams: {
                role: data.user['role'],
              },
            });
          }
        }

        if (!this.issuccessful()) {
          this.router.navigate(['/'], {
            queryParams: {
              issuccessful: false,
            },
          });
        }
      });
    if (this.issuccessful() == null) {
      this.issuccessful.set(false);
    }
  }
}
