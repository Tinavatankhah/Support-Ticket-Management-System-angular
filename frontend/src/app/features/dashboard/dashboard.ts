import { Component, inject } from '@angular/core';
import { ActivatedRoute, RouterLink, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-dashboard',
  imports: [RouterLink, RouterOutlet],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css',
})
export class Dashboard {
  activatedRoute=inject(ActivatedRoute)
  role=this.activatedRoute.snapshot.queryParamMap.get('role')
  clear(){
    localStorage.clear()
  }
}
