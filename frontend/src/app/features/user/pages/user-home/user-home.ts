import { Component, computed, inject, OnInit } from '@angular/core';
import { ButtonModule } from 'primeng/button';
import { TicketManagement } from '../../../../shared/components/ticket-management/ticket-management';
import { HttpClientBase } from '../../../../shared/services/http-client-base';
import { UserTicketService } from '../../services/user-ticket-service';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { SearchSortFilter } from '../../../../shared/components/search-sort-filter/search-sort-filter';
@Component({
  selector: 'app-user-home',
  imports: [ButtonModule, TicketManagement, RouterLink, SearchSortFilter],
  templateUrl: './user-home.html',
  styleUrl: './user-home.css',
})
export class UserHome implements OnInit {
  activatedRoute = inject(ActivatedRoute);
  username = this.activatedRoute.snapshot.paramMap.get('username');
  private _httpClientBase = inject(HttpClientBase);
  userTicketService = inject(UserTicketService);

  totalUnseenResponse = computed(
    () => this.userTicketService.tickets().filter((t) => t.response?.isSeen == false).length,
  );

  ngOnInit(): void {
    this._httpClientBase
      .getData(`http://127.0.0.1:8000/tickets?sender_username=${this.username}`)
      .subscribe((data: any) => {
        localStorage.setItem('data', JSON.stringify(data));
        this.userTicketService.tickets.set(data);
        this.userTicketService.filteredTickets.set(data);
      });
    if (this.username != null) {
      this.userTicketService.username.set(this.username);
    }
  }
}
