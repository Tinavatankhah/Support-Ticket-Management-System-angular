import { Component, Input } from '@angular/core';
import { ITicket, ITicketResponse } from '../../../../shared/models/ticket.model';

@Component({
  selector: 'app-show-ticket',
  imports: [],
  templateUrl: './show-ticket.html',
  styleUrl: './show-ticket.css',
})
export class ShowTicket {
  @Input({ required: true }) ticket!: ITicket | ITicketResponse;
}
