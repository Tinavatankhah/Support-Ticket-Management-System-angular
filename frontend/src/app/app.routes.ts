import { Routes } from '@angular/router';
import { Login } from './features/login/login';
import { NotFound } from './features/not-found/not-found';
import { authGuard } from './guards/auth-guard';

import { UserHome } from './features/user/pages/user-home/user-home';
import { AddTicket } from './features/user/pages/add-ticket/add-ticket';
import { EditTicket } from './features/user/pages/edit-ticket/edit-ticket';
import { Home } from './features/dashboard/components/home/home';
import { Response } from './features/dashboard/pages/response/response';
import { Display } from './features/dashboard/pages/display/display';
import { Unread } from './features/user/pages/unread/unread';
import { authLoginGuard } from './guards/auth-login-guard';

export const routes: Routes = [
  {
    path: '',
    component: Login,
    // canActivate:[authLoginGuard]
  },
  // {
  //   path: '',
  //   redirectTo: 'user/:username',
  //   pathMatch: 'full',
  // },
  {
    path: 'dashboard',
    canActivate: [authGuard],
    loadComponent: () => import('./features/dashboard/dashboard').then((c) => c.Dashboard),

    children: [
      {
        path: '',
        component: Home,
      },
      {
        path: 'response/:id',
        component: Response,
      },
      {
        path: 'editTicket/:id',
        component: Response,
      },
      {
        path: 'display/:id',
        component: Display,
      },
    ],
  },
  {
    path: 'user/:username',
    loadComponent: () => import('./features/user/user').then((c) => c.User),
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
      {
        path: 'display/:id',
        component: Display,
      },
      {
        path: 'unread',
        component: Unread,
      },
    ],
  },
  {
    path: '**',
    component: NotFound,
  },
];
