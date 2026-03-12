import { Routes } from '@angular/router';
import { Login } from './components/login/login';
import { CreateRequest } from './components/create-request/create-request';
import { CustomerRequests } from './components/customer-requests/customer-requests';
import { AdminDashboard } from './components/admin-dashboard/admin-dashboard';
import { AuditLogs } from './components/audit-logs/audit-logs';
import { authGuard } from './guards/auth-guard';

export const routes: Routes = [
  { path: '', redirectTo: 'login', pathMatch: 'full' },
  { path: 'login', component: Login },
  { path: 'create-request', component: CreateRequest, canActivate: [authGuard] },
  { path: 'customer-requests', component: CustomerRequests, canActivate: [authGuard] },
  { path: 'admin', component: AdminDashboard, canActivate: [authGuard] },
  { path: 'audit-logs', component: AuditLogs, canActivate: [authGuard] },
  { path: '**', redirectTo: 'login' }
];