import { Component, inject, Input } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { ButtonModule } from 'primeng/button';
import { ButtonGroup } from 'primeng/buttongroup';
import { HttpClientBase } from '../../services/http-client-base';
import { ITicket } from '../../models/ticket.model';
import { UserTicketService } from '../../../features/user/services/user-ticket-service';

@Component({
  selector: 'app-buttons',
  imports: [ButtonModule, ButtonGroup, RouterLink],
  templateUrl: './buttons.html',
  styleUrl: './buttons.css',
})
export class Buttons {
  @Input() ticket!: ITicket;
private _userTicketService=inject(UserTicketService)
  activatedRoute = inject(ActivatedRoute);
  private _httpClientBase = inject(HttpClientBase);
  username = this._userTicketService.username();
  role = this.activatedRoute.snapshot.queryParamMap.get('role');
  allTickets =
    this.username != null ? inject(UserTicketService).tickets : this._httpClientBase.AllTickets;

  filteredTicket =
    this.username != null
      ?this._userTicketService.filteredTickets
      : this._httpClientBase.adllFilteredTicket;
  onDelete() {
    this._httpClientBase
      .deleteData(`http://127.0.0.1:8000/tickets/${this.ticket.id}`)
      .subscribe((data: any) => {
        this.allTickets.set(this.allTickets().filter((t) => t.id != this.ticket.id));
        this.filteredTicket.set( this.filteredTicket().filter((t) => t.id != this.ticket.id));
        console.log( this.filteredTicket().filter((t) => t.id != data.id))
      });
  }
}
