import { Component, computed, effect, inject, OnInit } from '@angular/core';
import { TicketManagement } from '../../../../shared/components/ticket-management/ticket-management';
import { HttpClientBase } from '../../../../shared/services/http-client-base';
import { ActivatedRoute } from '@angular/router';
import { Hide } from '../hide/hide';
import { SearchSortFilter } from '../../../../shared/components/search-sort-filter/search-sort-filter';

@Component({
  selector: 'app-home',
  imports: [TicketManagement, Hide, SearchSortFilter],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home implements OnInit {
  private _httpClientBase = inject(HttpClientBase);
  tickets = this._httpClientBase.AllTickets;
  filteredData = this._httpClientBase.adllFilteredTicket;
  activatedRoute = inject(ActivatedRoute);
  role = this.activatedRoute.snapshot.queryParamMap.get('role');
  open = computed(() => this.tickets().filter((t) => t.status == 'open').length);
  in_progress = computed(() => this.tickets().filter((t) => t.status == 'in_progress').length);
  closed = computed(() => this.tickets().filter((t) => t.status == 'closed').length);
  all = computed(() => this.tickets().length);
  ngOnInit(): void {
    this._httpClientBase.getData('http://127.0.0.1:8000/tickets').subscribe((data: any) => {
      localStorage.setItem('data', JSON.stringify(data));
      this.tickets.set(data);
      this.filteredData.set(data);
    });
  }
}
