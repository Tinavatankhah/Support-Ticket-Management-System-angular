import { Component, computed, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { IconFieldModule } from 'primeng/iconfield';

import { InputTextModule } from 'primeng/inputtext';
import { HttpClientBase } from '../../services/http-client-base';
import { UserTicketService } from '../../../features/user/services/user-ticket-service';
import { Button } from 'primeng/button';
import { ActivatedRoute } from '@angular/router';
@Component({
  selector: 'app-search',
  imports: [IconFieldModule, InputTextModule, FormsModule, Button],
  templateUrl: './search.html',
  styleUrl: './search.css',
})
export class Search {
  userTicketService = inject(UserTicketService);
  _httpclientbase = inject(HttpClientBase);
  activatedRoute=inject(ActivatedRoute)
  role=this.activatedRoute.snapshot.queryParamMap.get('role');
  Tickets = this.role ==null
    ? this.userTicketService.tickets
    : this._httpclientbase.AllTickets;
  filteredTickets = this.role ==null
    ? this.userTicketService.filteredTickets
    : this._httpclientbase.adllFilteredTicket;

  searchInput = '';
  search() {
    this.filteredTickets.update(
      computed(() => this.Tickets().filter((t) => t.title.includes(this.searchInput))),
    );
    
  }
}
