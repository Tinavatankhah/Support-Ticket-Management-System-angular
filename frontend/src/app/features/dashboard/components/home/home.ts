import { Component, inject, OnInit } from '@angular/core';
import { TicketManagement } from '../../../../shared/components/ticket-management/ticket-management';
import { HttpClientBase } from '../../../../shared/services/http-client-base';

@Component({
  selector: 'app-home',
  imports: [TicketManagement],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home implements OnInit {
  private _httpClientBase = inject(HttpClientBase);
  tickets = this._httpClientBase.AllTickets;
  filteredData = this._httpClientBase.adllFilteredTicket;
  ngOnInit(): void {
    this._httpClientBase.getData('http://127.0.0.1:8000/tickets').subscribe((data: any) => {
      this.tickets.set(data);

      this.filteredData.set(data);
    });
  }
}
