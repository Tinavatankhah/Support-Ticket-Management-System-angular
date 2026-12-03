import { Component, computed, inject } from '@angular/core';
import { UserTicketService } from '../../../features/user/services/user-ticket-service';
import { HttpClientBase } from '../../services/http-client-base';
import { ActivatedRoute } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { SearchSortFilterService } from '../../services/search-sort-filter-service';

@Component({
  selector: 'app-filter',
  imports: [FormsModule],
  templateUrl: './filter.html',
  styleUrl: './filter.css',
})
export class Filter {
  userTicketService = inject(UserTicketService);
  _httpclientbase = inject(HttpClientBase);
  activatedRoute = inject(ActivatedRoute);
  searchSortService = inject(SearchSortFilterService);
  selectedStatus = this.searchSortService.selectedStatus;
  selectedPrioriy = this.searchSortService.selectedPrioriy;
  role = this.activatedRoute.snapshot.queryParamMap.get('role');
  Tickets = this.role == null ? this.userTicketService.tickets : this._httpclientbase.AllTickets;
  filteredTickets =
    this.role == null
      ? this.userTicketService.filteredTickets
      : this._httpclientbase.adllFilteredTicket;

  filter() {
    this.searchSortService.filter(this.Tickets, this.filteredTickets);
  }
}
