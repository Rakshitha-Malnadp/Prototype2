import { Routes } from '@angular/router';
import { LoginComponent } from './login/login.component';
import { JobComponent } from './job/job.component';
import { OrderComponent } from './orders/order/order.component';
import { JobListComponent } from './job-list/job-list.component';
import { JobTimerComponent } from './job-timer/job-timer.component';

export const routes: Routes = [
  { path: 'login', component: LoginComponent },
  { path: 'job', component: JobComponent },
  {path:'order',component:OrderComponent},
  {path:'job-list',component:JobListComponent},
  {path:'timer',component:JobTimerComponent},
];
