import { Component, inject } from '@angular/core';
import { RouterOutlet, RouterLinkWithHref, ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-user',
  imports: [RouterOutlet, RouterLinkWithHref],
  templateUrl: './user.html',
  styleUrl: './user.css',
})
export class User {
  activatedRoute = inject(ActivatedRoute);
  username = this.activatedRoute.snapshot.paramMap.get('username');
  clear() {
    localStorage.clear();
  }
}
