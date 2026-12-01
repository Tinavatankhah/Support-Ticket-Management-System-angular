import { Component, inject } from '@angular/core';
import { Form } from '../../../../shared/components/form/form';
import { UserTicketService } from '../../services/user-ticket-service';
import { HttpClientBase } from '../../../../shared/services/http-client-base';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-edit-ticket',
  imports: [Form],
  templateUrl: './edit-ticket.html',
  styleUrl: './edit-ticket.css',
})
export class EditTicket {
  activatedRoute = inject(ActivatedRoute);
  id: number | null = Number(this.activatedRoute.snapshot.paramMap.get('id'));

  private _httpclientbase = inject(HttpClientBase);
  userTicketService = inject(UserTicketService);
  Tickets = this.userTicketService
    ? this.userTicketService.tickets
    : this._httpclientbase.AllTickets;
  filteredTicket =
    this.userTicketService.username != null
      ? this.userTicketService.filteredTickets
      : this._httpclientbase.adllFilteredTicket;
  oldValue = this.Tickets().filter((f) => f.id == this.id);
  update(newData: { title: string; description: string; priority: string }) {
    if (this.id !== null) {
      const updatedValue = { ...this.oldValue[0], ...newData };
      console.log(updatedValue);
      this._httpclientbase
        .updataData(`http://127.0.0.1:8000/tickets/${this.id}`, updatedValue)
        .subscribe((data: any) => {
          this.Tickets.update((tickets) => tickets.map((t) => (t.id == this.id ? data : t)));
          this.filteredTicket.update((tickets) => tickets.map((t) => (t.id == this.id ? data : t)));
          console.log(data);
        });
    }
  }
}
