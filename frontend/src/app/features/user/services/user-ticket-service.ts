import { Injectable, signal } from '@angular/core';
import { ITicket } from '../../../shared/models/ticket.model';

@Injectable({
  providedIn: 'root',
})
export class UserTicketService {
  data = localStorage.getItem('data');
  tickets = signal<ITicket[]>(this.data ? JSON.parse(this.data) : []);
  storedUsername=localStorage.getItem('username')
  username = signal<string>(this.storedUsername?this.storedUsername:"");
  filteredTickets = signal<ITicket[]>([]);
}
