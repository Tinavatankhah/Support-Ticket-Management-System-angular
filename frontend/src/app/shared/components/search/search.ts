import { Component, computed, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { IconFieldModule } from 'primeng/iconfield';

import { InputTextModule } from 'primeng/inputtext';
import { HttpClientBase } from '../../services/http-client-base';
import { UserTicketService } from '../../../features/user/services/user-ticket-service';
import { Button } from 'primeng/button';
import { ActivatedRoute } from '@angular/router';
import { SearchSortFilterService } from '../../services/search-sort-filter-service';
@Component({
  selector: 'app-search',
  imports: [IconFieldModule, InputTextModule, FormsModule, Button],
  templateUrl: './search.html',
  styleUrl: './search.css',
})
export class Search {
  private userTicketService = inject(UserTicketService);
  private _httpclientbase = inject(HttpClientBase);
  activatedRoute = inject(ActivatedRoute);
  private _searchSortService = inject(SearchSortFilterService);
  role = this.activatedRoute.snapshot.queryParamMap.get('role');
  Tickets = this.role == null ? this.userTicketService.tickets : this._httpclientbase.AllTickets;
  filteredTickets =
    this.role == null
      ? this.userTicketService.filteredTickets
      : this._httpclientbase.adllFilteredTicket;

  searchInput = this._searchSortService.searchInput;
  search() {
    this._searchSortService.role.set(this.role)
    this._searchSortService.filter(this.Tickets, this.filteredTickets);
  }
}
