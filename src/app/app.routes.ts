import { Routes } from '@angular/router';
import { FailedComponent } from './failed/failed.component';
import { HomeComponent } from './views/home/home.component';
import { ProfileComponent } from './views/profile/profile.component';
import { CreateVehicleComponent } from './views/vehicles/create-vehicle/create-vehicle.component';
import { ListVehicleComponent } from './views/vehicles/list-vehicle/list-vehicle.component';
import { EditVehicleComponent } from './views/vehicles/edit-vehicle/edit-vehicle.component';
import { MsalGuard } from '@azure/msal-angular';

export const routes: Routes = [
  {
    path: 'vehicles/create',
    component: CreateVehicleComponent,
    canActivate: [MsalGuard],
  },
  {
    path: 'vehicles',
    component: ListVehicleComponent,
    canActivate: [MsalGuard],
  },
    {
    path: 'vehicles/edit/:id',
    component: EditVehicleComponent,
    canActivate: [MsalGuard],
  },
  {
    path: 'profile',
    component: ProfileComponent,
    canActivate: [MsalGuard],
  },
  {
    path: '',
    component: HomeComponent,
  },
  {
    path: 'login-failed',
    component: FailedComponent,
  },
];
