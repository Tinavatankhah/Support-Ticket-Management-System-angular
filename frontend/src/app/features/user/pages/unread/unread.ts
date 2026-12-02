import { Component, inject } from '@angular/core';
import { TicketManagement } from '../../../../shared/components/ticket-management/ticket-management';
import { UserTicketService } from '../../services/user-ticket-service';

@Component({
  selector: 'app-unread',
  imports: [TicketManagement],
  templateUrl: './unread.html',
  styleUrl: './unread.css',
})
export class Unread {
  private _userTicketService=inject(UserTicketService)
  Tickets=this._userTicketService.tickets().filter((t)=>t.response?.isSeen==false)
}
