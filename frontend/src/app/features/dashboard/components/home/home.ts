import { Component, inject, OnInit } from '@angular/core';
import { TicketManagement } from '../../../../shared/components/ticket-management/ticket-management';
import { HttpClientBase } from '../../../../shared/services/http-client-base';
import { Search } from '../../../../shared/components/search/search';
import { ActivatedRoute } from '@angular/router';
import { Hide } from '../hide/hide';
import { Filter } from '../../../../shared/components/filter/filter';
import { SearchSortFilter } from '../../../../shared/components/search-sort-filter/search-sort-filter';

@Component({
  selector: 'app-home',
  imports: [TicketManagement, Search, Hide, Filter, SearchSortFilter],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home implements OnInit {
  private _httpClientBase = inject(HttpClientBase);
  tickets = this._httpClientBase.AllTickets;
  filteredData = this._httpClientBase.adllFilteredTicket;
  activatedRoute = inject(ActivatedRoute);
  role = this.activatedRoute.snapshot.queryParamMap.get('role');
  open: number = 0;
  in_progress: number = 0;
  closed: number = 0;
  all:number=0;
  ngOnInit(): void {
    this._httpClientBase.getData('http://127.0.0.1:8000/tickets').subscribe((data: any) => {
      this.tickets.set(data);
      this.filteredData.set(data);
      this.open = this.tickets().filter((t) => t.status == 'open').length;
      this.in_progress = this.tickets().filter((t) => t.status == 'in_progress').length;
      this.closed = this.tickets().filter((t) => t.status == 'closed').length;
      this.all=this.tickets().length;
    });
  }
}
