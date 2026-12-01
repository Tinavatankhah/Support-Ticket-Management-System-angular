import { Routes } from '@angular/router';
import { Login } from './features/login/login';
import { NotFound } from './features/not-found/not-found';
import { authGuard } from './guards/auth-guard';
import { User } from './features/user/user';
import { UserHome } from './features/user/pages/user-home/user-home';
import { Form } from './shared/components/form/form';
import { AddTicket } from './features/user/pages/add-ticket/add-ticket';
import { EditTicket } from './features/user/pages/edit-ticket/edit-ticket';

export const routes: Routes = [
  {
    path: '',
    component: Login,
  },
  {
    path: 'dashboard',
    canActivate: [authGuard],
    children: [
      {
        path: '',
        component: UserHome,
      },
      {
        path: 'addResponse',
        component: NotFound,
      },
      {
        path: 'editTicket',
        component: NotFound,
      },
    ],
  },
  {
    path: 'user/:username',
    component: User,
    children: [
      {
        path: '',
        component: UserHome,
      },
      {
        path: 'addTicket',
        component: AddTicket,
      },
      {
        path: 'editTicket/:id',
        component: EditTicket,
      },
    ],
  },
  {
    path: 'idk',
    component: Form,
  },
  {
    path: '**',
    component: NotFound,
  },
];
