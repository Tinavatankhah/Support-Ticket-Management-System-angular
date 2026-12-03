import { Injectable, signal } from '@angular/core';
import { ITicket } from '../models/ticket.model';

@Injectable({
  providedIn: 'root',
})
export class SearchSortFilterService {
  searchInput = signal<string>('');
  selectedStatus = signal<string>('');
  selectedPrioriy = signal<string>('');
  selectedSort = signal<string>('');
  selectedOrder = signal<string>('desc');
  filter(tickets: any, filtered: any) {
    filtered.update(() => {
      return tickets().filter((t: ITicket) => {
        return (
          (this.selectedStatus() == '' ? true : t.status == this.selectedStatus()) &&
          (this.selectedPrioriy() == '' ? true : t.priority == this.selectedPrioriy()) &&
          (this.searchInput() == '' ? true : t.title.includes(this.searchInput())) &&
          (this.searchInput() == '' ? true : t.title.includes(this.searchInput()))
        );
      });
    });
    switch (this.selectedSort()) {
      case 'SendDate':
        filtered().sort((a: any, b: any) => {
          return this.selectedOrder() === 'asc'
            ? Number(a?.date) - Number(b?.date)
            : Number(b?.date) - Number(a?.date);
        });
        break;
      case 'closedDate':
        filtered().sort((a: any, b: any) => {
          return this.selectedOrder() === 'asc'
            ? Number(a?.response.date) - Number(b?.response.date)
            : Number(b?.response.date) - Number(a?.response.date);
        });
        console.log(filtered);
        break;
      default:
        true;
    }
  }
}
