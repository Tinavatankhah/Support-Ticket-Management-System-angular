import { Component, inject } from '@angular/core';
import { Button } from 'primeng/button';
import { HttpClientBase } from '../../../../shared/services/http-client-base';
import { ButtonGroup } from 'primeng/buttongroup';

@Component({
  selector: 'app-hide',
  imports: [Button, ButtonGroup],
  templateUrl: './hide.html',
  styleUrl: './hide.css',
})
export class Hide {
  private _httpClientBase = inject(HttpClientBase);
  onhide() {
    this._httpClientBase.adllFilteredTicket.update((tickets) =>
      tickets.map((t) => {
        return { ...t, isShown: t.status == 'closed' ? false : true };
      }),
    );
  }

  onshow() {
    this._httpClientBase.adllFilteredTicket.update((tickets) =>
      tickets.map((t) => {
        return { ...t, isShown: true };
      }),
    );
  }
}
