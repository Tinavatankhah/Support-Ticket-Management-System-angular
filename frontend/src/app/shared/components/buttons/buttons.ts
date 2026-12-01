import { Component } from '@angular/core';
import { ButtonModule } from 'primeng/button';
import { ButtonGroup } from 'primeng/buttongroup';


@Component({
  selector: 'app-buttons',
  imports: [ButtonModule,ButtonGroup],
  templateUrl: './buttons.html',
  styleUrl: './buttons.css',
})
export class Buttons {}
