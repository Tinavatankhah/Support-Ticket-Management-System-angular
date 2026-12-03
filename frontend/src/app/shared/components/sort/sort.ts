import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { UserTicketService } from '../../../features/user/services/user-ticket-service';
import { HttpClientBase } from '../../services/http-client-base';
import { ActivatedRoute } from '@angular/router';
import { SearchSortFilterService } from '../../services/search-sort-filter-service';

@Component({
  selector: 'app-sort',
  imports: [FormsModule],
  templateUrl: './sort.html',
  styleUrl: './sort.css',
})
export class Sort {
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

  selectedSort = this.searchSortService.selectedSort;
  selectedOrder = this.searchSortService.selectedOrder;
  sort() {
    this.searchSortService.filter(this.Tickets, this.filteredTickets);
  }
}
