// src/app/app.routes.ts
import { Routes } from '@angular/router';
import { HomeComponent } from './pages/home/home';
import { VasServices } from './pages/vas-services/vas-services';
import { About } from './pages/about/about';
import { Contact } from './pages/contact/contact';
import { ProductDetail } from './pages/product-detail/product-detail';
import { ProductComponent } from './pages/product/product';
import { featureDisabledGuard, superAdminGuard, superAdminKeyGuard } from './guards/auth.guard-guard';


export const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'products', component: ProductComponent },
  { path: 'product/:id', component: ProductDetail },
  { path: 'services', component: VasServices },
  { path: 'about', component: About },
  { path: 'contact', component: Contact },

  // Disabled public auth & commerce routes
  { path: 'cart', canMatch: [featureDisabledGuard], loadComponent: () => import('./pages/cart/cart').then(m => m.CartComponent) },
  { path: 'checkout', canMatch: [featureDisabledGuard], loadComponent: () => import('./pages/checkout/checkout').then(m => m.CheckoutComponent) },
  { path: 'orders', canMatch: [featureDisabledGuard], loadComponent: () => import('./pages/orders/orders').then(m => m.Orders) },
  { path: 'login', canMatch: [featureDisabledGuard], loadComponent: () => import('./pages/login/login').then(m => m.Login) },
  { path: 'register', canMatch: [featureDisabledGuard], loadComponent: () => import('./pages/register/register').then(m => m.Register) },
  { path: 'profile', canMatch: [featureDisabledGuard], loadComponent: () => import('./pages/profile/profile').then(m => m.Profile) },

  // Secret-key entry -> Admin Login -> Admin Dashboard
  {
    path: 'login/superadmin/:secretKey',
    canActivate: [superAdminKeyGuard],
    loadComponent: () => import('./pages/admin-login/admin-login').then(m => m.AdminLogin),
  },
  {
    path: 'admin',
    canMatch: [superAdminGuard],
    loadComponent: () => import('./pages/admin/admin').then(m => m.Admin),
  },
];