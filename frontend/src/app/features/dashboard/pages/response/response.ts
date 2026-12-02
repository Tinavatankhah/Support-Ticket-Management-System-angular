import { Component, inject, OnInit, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { HttpClientBase } from '../../../../shared/services/http-client-base';
import { ActivatedRoute } from '@angular/router';
import { ITicket } from '../../../../shared/models/ticket.model';
import { Location } from '@angular/common';
import { ShowTicket } from '../../components/show-ticket/show-ticket';

@Component({
  selector: 'app-response',
  imports: [ReactiveFormsModule, ShowTicket],
  templateUrl: './response.html',
  styleUrl: './response.css',
})
export class Response implements OnInit{
  fb = inject(FormBuilder);
  location = inject(Location);
  private _htttpclientbase = inject(HttpClientBase);
  activatedRoute = inject(ActivatedRoute);
  id = Number(this.activatedRoute.snapshot.paramMap.get('id'));
  responseForm = this.fb.group({
    title: [''],
    description: [''],
    status: ['in_progress', [Validators.required]],
  });

  oldData = this._htttpclientbase.AllTickets().filter((t) => t.id == this.id);
  newData = signal<ITicket>(this.oldData[0]);
ngOnInit(): void {
      this.responseForm.patchValue({
      title: this.oldData[0]?.title,
      description: this?.oldData[0]?.description,
      status:this?.oldData[0]?.status ? this?.oldData[0]?.status : 'in_progress',})}

  ondescChange() {
    if (this.responseForm.value.title == '') {
      this.responseForm.get('title')?.setValue('');
      this.responseForm.controls['title'].setValidators([Validators.required]);
    }
  }

  ontitleChange() {
    if (this.responseForm.value.description == '') {
      this.responseForm.get('description')?.setValue('');
      this.responseForm.controls['description'].setValidators([Validators.required]);
    }
  }
  onSubmit() {
    if (this.responseForm.value.title && this.responseForm.value.description) {
      this.newData.set({
        ...this.oldData[0],
        status: 'closed',
        response: {
          id: Date.now() * 12,
          title: this.responseForm.value.title,
          description: this.responseForm.value.description,
          date: String(Date.now()),
          isSeen: false,
        },
      });
    }
    if (this.responseForm.value.status) {
      if (this.responseForm.value.description == '' && this.responseForm.value.title == '')
        this.newData.set({ ...this.oldData[0], status: this.responseForm.value.status });
    }

    this._htttpclientbase
      .updataData(`http://127.0.0.1:8000/tickets/${this.id}`, this.newData())
      .subscribe((data: any) => {
        console.log(data);
        if (this.id != null) {
          this._htttpclientbase.AllTickets.update((tickets) =>
            tickets.map((t) => (t.id == this.id ? data : t)),
          );
          this._htttpclientbase.adllFilteredTicket.update((tickets) =>
            tickets.map((t) => (t.id == this.id ? data : t)),
          );
        }
      });
    this.location.back();
  }
}
