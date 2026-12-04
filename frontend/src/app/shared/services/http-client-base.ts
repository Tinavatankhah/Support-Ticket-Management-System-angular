import { HttpClient } from '@angular/common/http';
import { inject, Injectable, signal } from '@angular/core';
import { ITicket } from '../models/ticket.model';
import { catchError, pipe, throwError } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class HttpClientBase {
  private _httpClient = inject(HttpClient);
  AllTickets = signal<ITicket[]>([]);
  adllFilteredTicket = signal<ITicket[]>([]);
  currentUserName=signal<string>("")
  getLogin(url: string, username: string, password: string) {
    return this._httpClient.post(url, { username, password });
  }
  getData(url: string) {
    return this._httpClient.get(url);
  }
  addData(url: string, body: ITicket) {
    return this._httpClient.post(url, body);
  }
  deleteData(url: string) {
    return this._httpClient.delete(url);
  }
  updataData(url: string, body: ITicket) {
    return this._httpClient.put(url, body);
  }
}
