import { Component, inject, OnInit } from '@angular/core';
import { ButtonModule } from 'primeng/button';
import { TicketManagement } from '../../../../shared/components/ticket-management/ticket-management';
import { HttpClientBase } from '../../../../shared/services/http-client-base';
@Component({
  selector: 'app-user-home',
  imports: [ButtonModule, TicketManagement],
  templateUrl: './user-home.html',
  styleUrl: './user-home.css',
})
export class UserHome implements OnInit{
  private _httpClientBase = inject(HttpClientBase);
  ngOnInit(): void {
    this._httpClientBase.getData("").subscribe(()=>{

    })
  }
}
