import { Component, inject } from '@angular/core';
import { Form } from '../../../../shared/components/form/form';
import { ITicket } from '../../../../shared/models/ticket.model';
import { HttpClientBase } from '../../../../shared/services/http-client-base';
import { UserTicketService } from '../../services/user-ticket-service';

@Component({
  selector: 'app-add-ticket',
  imports: [Form],
  templateUrl: './add-ticket.html',
  styleUrl: './add-ticket.css',
})
export class AddTicket {
  private _httpclientbase = inject(HttpClientBase);

  userTicketService = inject(UserTicketService);
  Tickets = this.userTicketService.tickets;

  add(newData: { title: string; description: string; priority: string }) {
    const newTicket: ITicket = {
      id: Date.now() * 2,
      senderFullName: this._httpclientbase.currentUserName(),
      senderUsername: this.userTicketService.username(),
      status: 'open',
      isShown: true,
      date: Date.now().toString(),
      ...newData,
    };

    this._httpclientbase
      .addData('http://127.0.0.1:8000/tickets', newTicket)
      .subscribe((data: any) => {
        this.userTicketService.tickets.update((t) => [...t, data]);
        this.userTicketService.filteredTickets.update((t) => [...t, data]);
      });
  }
}
