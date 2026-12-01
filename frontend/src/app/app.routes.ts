import { Routes } from '@angular/router';
import { Login } from './features/login/login';
import { NotFound } from './features/not-found/not-found';
import { authGuard } from './guards/auth-guard';
import { User } from './features/user/user';
import { UserHome } from './features/user/pages/user-home/user-home';
import { Form } from './shared/components/form/form';
import { AddTicket } from './features/user/pages/add-ticket/add-ticket';
import { EditTicket } from './features/user/pages/edit-ticket/edit-ticket';
import { Manager } from './features/manager/manager';
import { Dashboard } from './features/dashboard/dashboard';
import { Home } from './features/dashboard/components/home/home';

export const routes: Routes = [
  {
    path: '',
    component: Login,
  },
  {
    path: 'dashboard',
    canActivate: [authGuard],
    component:Dashboard,
    children: [
      {
        path: '',
        component: Home,
      },
      {
        path: 'addResponse',
        component: NotFound,
      },
      {
        path: 'editTicket/:id',
        component: EditTicket,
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
    path: '**',
    component: NotFound,
  },
];
