import { Injectable, signal } from '@angular/core';
import { ITicket } from '../../../shared/models/ticket.model';

@Injectable({
  providedIn: 'root',
})
export class UserTicketService {
  tickets=signal<ITicket[]>([])
  username=signal("")
  filteredTickets=signal<ITicket[]>([])
}
