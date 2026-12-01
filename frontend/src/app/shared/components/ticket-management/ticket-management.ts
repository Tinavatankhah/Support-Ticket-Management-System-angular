import { Component, Input } from '@angular/core';
import { Buttons } from '../buttons/buttons';
import { ITicket } from '../../models/ticket.model';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-ticket-management',
  imports: [Buttons,CommonModule],
  templateUrl: './ticket-management.html',
  styleUrl: './ticket-management.css',
})
export class TicketManagement {
  @Input({ required: true }) tickets!: ITicket[];
}
