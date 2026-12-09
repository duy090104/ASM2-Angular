import { Routes } from '@angular/router';
import { EventList } from './components/event-list/event-list';
import { EventAdd } from './components/event-add/event-add';
import { EventEdit } from './components/event-edit/event-edit';
import { Register } from './components/register/register';
import { Login } from './components/login/login';
import { authGuard } from './guards/auth-guard';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'events',
    pathMatch: 'full'
  },
  {
    path: 'events',
    component: EventList,
  },
  {
    path: 'events/add',
    component: EventAdd,
    canActivate: [authGuard],
  },
  {
    path: 'events/edit/:id',
    component: EventEdit,
    canActivate: [authGuard],
  },
  {
    path: 'register',
    component: Register,
  },
  {
    path: 'login',
    component: Login,
  }
];