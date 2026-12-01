import { Routes } from '@angular/router';
import { Login } from './features/login/login';
import { NotFound } from './features/not-found/not-found';
import { authGuard } from './guards/auth-guard';
import { User } from './features/user/user';
import { UserHome } from './features/user/pages/user-home/user-home';

export const routes: Routes = [
  {
    path: '',
    component: Login,
  },
  {
    path: 'user/:username',
    component: NotFound,
    canActivate: [authGuard],
  },
  {
    path: 'dashboard',
    component: NotFound,
  },
  {
    path: 'idk',
    component: User,
    children: [
      {
        path: '',
        component: UserHome,
      },
      {
        path: 'addTicket',
        component: NotFound,
      },{
        path:'editTicket',
        component:NotFound
      }
    ],
  },
  {
    path: '**',
    component: NotFound,
  },
];
