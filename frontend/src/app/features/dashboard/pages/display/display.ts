import { Component, inject, OnInit } from '@angular/core';
import { ShowTicket } from '../../components/show-ticket/show-ticket';
import { HttpClientBase } from '../../../../shared/services/http-client-base';
import { ActivatedRoute } from '@angular/router';
import { UserTicketService } from '../../../user/services/user-ticket-service';
import { ITicket } from '../../../../shared/models/ticket.model';

@Component({
  selector: 'app-display',
  imports: [ShowTicket],
  templateUrl: './display.html',
  styleUrl: './display.css',
})
export class Display implements OnInit {
  private _httpClientService = inject(HttpClientBase);
  private _uts = inject(UserTicketService);
  activatedRoute = inject(ActivatedRoute);
  id = this.activatedRoute.snapshot.params['id'];
  tickets = this._uts.username() ? this._uts.tickets() : this._httpClientService.AllTickets();
  ticket = this.tickets.filter((t) => t.id == this.id)[0];

  ngOnInit(): void {
    if (this._uts.username() && this.ticket.response != undefined) {
      const newData: ITicket = {
        ...this.ticket,
        response: { ...this.ticket.response, isSeen: true },
      };

      this._httpClientService
        .updataData(`http://127.0.0.1:8000/tickets/${this.id}`, newData)
        .subscribe((data) => {
          console.log(data)
          this._uts.tickets.update((all: ITicket[]): ITicket[] => {
            return all.map((t) =>
              t.id == this.id && t.response !== undefined
                ? { ...t, response: { ...t.response, isSeen: true } }
                : t,
            );
          });
          this._uts.filteredTickets.update((all: ITicket[]): ITicket[] => {
            return all.map((t) =>
              t.id == this.id && t.response !== undefined
                ? { ...t, response: { ...t.response, isSeen: true } }
                : t,
            );
          });
        });
    }
  }
}
