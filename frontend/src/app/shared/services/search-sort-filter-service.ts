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
  role = signal<string | null>(null);

  filter(tickets: any, filtered: any) {
    filtered.update(() => {
      return tickets().filter((t: ITicket) => {
        return (
          (this.selectedStatus() == '' ? true : t.status == this.selectedStatus()) &&
          (this.selectedPrioriy() == '' ? true : t.priority == this.selectedPrioriy()) &&
          (this.role() !== null
            ? (this.searchInput() == '' ? true : t.title.includes(this.searchInput())) ||
              (this.searchInput() == '' ? true : t.senderFullName.includes(this.searchInput())) ||
              (this.searchInput() == '' ? true : t.senderUsername.includes(this.searchInput()))
            : this.searchInput() == ''
              ? true
              : t.title.includes(this.searchInput()))
        );
      });
    });
    switch (this.selectedSort()) {
      case 'SendDate':
        filtered().sort((a: ITicket, b: ITicket) => {
          return this.selectedOrder() === 'asc'
            ? Number(a?.date) - Number(b?.date)
            : Number(b?.date) - Number(a?.date);
        });
        break;
      case 'closedDate':
        filtered().sort((a: ITicket, b: ITicket) => {
          if (a === b) {
            return 0;
          }
          if (
            a.response === undefined ||
            a.response == null ||
            b.response === undefined ||
            b.response == null
          ) {
            return -1;
          }

          if (this?.selectedOrder() == 'asc') {
            return Number(a?.response.date) - Number(b?.response.date);
          }
          if (this?.selectedOrder() == 'dsce') {
            return Number(a?.response.date) - Number(b?.response.date);
          }
          return 0;
        });

        break;
      case 'priority':
        filtered()
          .sort((a: ITicket, b: ITicket) => {
            if (a.priority === 'urgent' && b.priority !== 'urgent') return -1;

            if (a.priority == 'ordinary' && b.priority !== 'ordinary') return 1;

            return 0;
          })
          .sort((a: ITicket, b: ITicket) => {
            if (this.selectedOrder() === 'asc') {
              if (a.priority == 'urgent' && b.priority == 'urgent')
                return Number(a?.date) - Number(b?.date);
              else if (a.priority == 'ordinary' && b.priority == 'ordinary')
                return Number(a?.date) - Number(b?.date);
            } else {
              if (this.selectedOrder() === 'dsce') {
                if (a.priority == 'urgent' && b.priority == 'urgent')
                  return Number(b?.date) - Number(a?.date);
                else if (a.priority == 'ordinary' && b.priority == 'ordinary')
                  return Number(b?.date) - Number(a?.date);
              }
            }
            return 0;
          });

        break;
      default:
        true;
    }
  }
}
