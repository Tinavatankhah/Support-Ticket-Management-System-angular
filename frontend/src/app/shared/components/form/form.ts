import { Location } from '@angular/common';
import { Component, EventEmitter, inject, Input, OnInit, Output } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { SelectModule } from 'primeng/select';
import { ITicket } from '../../models/ticket.model';

@Component({
  selector: 'app-form',
  imports: [SelectModule, ReactiveFormsModule],
  templateUrl: './form.html',
  styleUrl: './form.css',
})
export class Form implements OnInit {
  @Output() NewTicketValue = new EventEmitter();
  @Input() oldValue!: ITicket;
  location = inject(Location);
  fb = inject(FormBuilder);

  ticketForm = this.fb.group({
    title: ['', [Validators.required, Validators.maxLength(20),Validators.minLength(4)]],
    description: ['', [Validators.required, Validators.minLength(10),Validators.maxLength(200)]],
    priority: [''],
  });
  ngOnInit(): void {
    this.ticketForm.patchValue({
      title: this.oldValue?.title,
      description: this?.oldValue?.description,
      priority: this?.oldValue?.priority ? this?.oldValue?.priority : 'ordinary',
    });
  }
  onSubmit() {
    console.log(this.oldValue?.title ? this.oldValue?.title : '');
    this.NewTicketValue.emit(this.ticketForm.value);
    this.location.back();
  }
}
