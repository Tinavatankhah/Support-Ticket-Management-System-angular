import { Component, inject, OnInit, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { HttpClientBase } from '../../../../shared/services/http-client-base';
import { ActivatedRoute } from '@angular/router';
import { ITicket } from '../../../../shared/models/ticket.model';
import { Location } from '@angular/common';
import { ShowTicket } from '../../components/show-ticket/show-ticket';
import { Button } from 'primeng/button';

@Component({
  selector: 'app-response',
  imports: [ReactiveFormsModule, ShowTicket, Button],
  templateUrl: './response.html',
  styleUrl: './response.css',
})
export class Response implements OnInit {
  fb = inject(FormBuilder);
  location = inject(Location);
  private _htttpclientbase = inject(HttpClientBase);
  activatedRoute = inject(ActivatedRoute);
  id = Number(this.activatedRoute.snapshot.paramMap.get('id'));
  responseForm = this.fb.group({
    title: ['', [Validators.required, Validators.maxLength(20), Validators.minLength(4)]],
    description: ['', [Validators.required, Validators.minLength(10), Validators.maxLength(200)]],
    status: ['in_progress', [Validators.required]],
  });

  oldData = this._htttpclientbase.AllTickets().filter((t) => t.id == this.id);
  newData = signal<ITicket>(this.oldData[0]);
  ngOnInit(): void {
    if (this.oldData[0]?.response) {
      this.responseForm.patchValue({
        title: this.oldData[0]?.response?.title,
        description: this?.oldData[0]?.response?.description,
        status: this?.oldData[0]?.status,
      });
    }
    this.onStatus();
  }
  onStatus() {
    if (this.responseForm.controls['status'].value != 'closed') {
      if (
        this.responseForm.controls.description.value == '' &&
        this.responseForm.controls.title.value == ''
      ) {
        this.responseForm.controls['title'].clearValidators();
        this.responseForm.controls['description'].clearValidators();
      }
      if (
        this.responseForm.controls.description.value != '' ||
        this.responseForm.controls.title.value != ''
      ) {
        this.ondescChange();
        this.ontitleChange();
      }
    } else {
      this.responseForm.controls['title'].setValidators([
        Validators.required,
        Validators.maxLength(20),
        Validators.minLength(4),
      ]);
      this.responseForm.controls['description'].setValidators([
        Validators.required,
        Validators.minLength(10),
        Validators.maxLength(200),
      ]);
    }

    this.responseForm.controls['title'].updateValueAndValidity();
    this.responseForm.controls['description'].updateValueAndValidity();
  }
  ondescChange() {
    if (this.responseForm.value.title == '') {
      this.responseForm.get('title')?.setValue('');
      this.responseForm.controls['title'].setValidators([
        Validators.required,
        Validators.maxLength(20),
        Validators.minLength(4),
      ]);
    }
  }

  ontitleChange() {
    if (this.responseForm.value.description == '') {
      this.responseForm.get('description')?.setValue('');
      this.responseForm.controls['description'].setValidators([
        Validators.required,
        Validators.minLength(10),
        Validators.maxLength(200),
      ]);
    }
  }

  onSubmit() {
    if (this.responseForm.valid) {
              console.log(this.responseForm.value.status)
      if (this.responseForm.value.status == 'open') {

        this.newData.set({
          ...this.oldData[0],
          response: undefined,
          status: this.responseForm.value.status,
        });
      }
      if (this.responseForm.value.status == 'in_progress') {
        if (this.responseForm.value.description == '' && this.responseForm.value.title == '')
          if (this.oldData[0].response) {
            this.newData.set({
              ...this.oldData[0],
              response: undefined,
              status: this.responseForm.value.status,
            });
          } else {
            this.newData.set({
              ...this.oldData[0],
              response: undefined,
              status: this.responseForm.value.status,
            });
          }
      }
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
      console.log(this.newData());
      this._htttpclientbase
        .updataData(`http://127.0.0.1:8000/tickets/${this.id}`, this.newData())
        .subscribe((data: any) => {
          if (this.id != null) {
            this._htttpclientbase.AllTickets.update((tickets) =>
              tickets.map((t) => (t.id == this.id ? data : t)),
            );
            this._htttpclientbase.adllFilteredTicket.update((tickets) =>
              tickets.map((t) => (t.id == this.id ? data : t)),
            );
          }
          this.location.back();
        });
    }
  }
}
