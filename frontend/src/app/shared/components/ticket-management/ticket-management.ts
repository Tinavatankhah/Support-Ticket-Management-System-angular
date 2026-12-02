import { Component, inject, Input } from '@angular/core';
import { Buttons } from '../buttons/buttons';
import { ITicket } from '../../models/ticket.model';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { UserTicketService } from '../../../features/user/services/user-ticket-service';

@Component({
  selector: 'app-ticket-management',
  imports: [Buttons, CommonModule, RouterLink],
  templateUrl: './ticket-management.html',
  styleUrl: './ticket-management.css',
})
export class TicketManagement {
  activatedRoute = inject(ActivatedRoute);
  role = this.activatedRoute.snapshot.queryParamMap.get('role');
  @Input({ required: true }) tickets!: ITicket[];
  userTicketService = inject(UserTicketService);
  username = this.userTicketService.username();
}
