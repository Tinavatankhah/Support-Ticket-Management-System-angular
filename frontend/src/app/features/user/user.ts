import { Component, inject } from '@angular/core';
import { RouterOutlet, RouterLinkWithHref, ActivatedRoute } from '@angular/router';
import { Button } from 'primeng/button';

@Component({
  selector: 'app-user',
  imports: [RouterOutlet, RouterLinkWithHref, Button],
  templateUrl: './user.html',
  styleUrl: './user.css',
})
export class User {
  activatedRoute = inject(ActivatedRoute);
  username=this.activatedRoute.snapshot.paramMap.get('username')
}
