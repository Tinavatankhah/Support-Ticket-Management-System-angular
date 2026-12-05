import { HttpClient } from '@angular/common/http';
import { effect, inject, Injectable, signal } from '@angular/core';
import { ITicket } from '../models/ticket.model';

@Injectable({
  providedIn: 'root',
})
export class HttpClientBase {
  private _httpClient = inject(HttpClient);
  data = localStorage.getItem('data');
  AllTickets = signal<ITicket[]>(this.data ? JSON.parse(this.data) : []);
  adllFilteredTicket = signal<ITicket[]>([]);
  currentUserName = signal<string>('');
  constructor() {
    effect(() => {
      localStorage.setItem('data', JSON.stringify(this.AllTickets()));
    });
  }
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
