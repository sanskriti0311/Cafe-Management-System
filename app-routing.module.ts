import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { HomeComponent } from './components/home/home.component';
import { LoginComponent } from './components/login/login.component';
import { AdminDashboardComponent } from './components/admin-dashboard/admin-dashboard.component';
import { SignupComponent } from './components/signup/signup.component';
import { CafemenuComponent } from './components/cafemenu/cafemenu.component';
import { ContactComponent } from './components/contact/contact.component';
import { AboutusComponent } from './components/aboutus/aboutus.component';
import { AdminLoginComponent } from './components/admin-login/admin-login.component';

import { LogoutComponent } from './components/logout/logout.component';
import { ContactListComponent } from './components/contact-list/contact-list.component';
import { MenuListComponent } from './components/menu-list/menu-list.component';
import { OrdersComponent } from './components/orders/orders.component';
import { ReservationComponent } from './components/reservation/reservation.component';
import { UpdateDishComponent } from './components/update-dish/update-dish.component';
import { UpdateReservationComponent } from './components/update-reservation/update-reservation.component';
import { ErrorComponent } from './components/error/error.component';
import { UserDashboardComponent } from './components/user-dashboard/user-dashboard.component';
import { UserMenuComponent } from './components/user-menu/user-menu.component';
import { RouteGuardService } from './services/route-guard.service';

import { MyOrdersComponent } from './components/my-orders/my-orders.component';
import { MyReservationsComponent } from './components/my-reservations/my-reservations.component';
import { BookTableComponent } from './components/book-table/book-table.component';
import { CartitemComponent } from './components/cartitem/cartitem.component';
import { PaymentComponent } from './components/payment/payment.component';
import { UpdateOrderComponent } from './components/update-order/update-order.component';

// const adminRoutes : Routes =[
//   { path: '', component: AdminDashboardComponent }, // Default admin route
//   {path:'admin-dashboard/:username', component:AdminDashboardComponent},
//   { path:'menu-list', component: MenuListComponent },
//   { path: 'update-dish/:id', component: UpdateDishComponent },
//   { path: 'order', component: OrdersComponent },
//   { path: 'reservation', component: ReservationComponent },
//   { path: 'update-reservation/:reservationId', component: UpdateReservationComponent },
//   { path: 'contact-list', component: ContactListComponent },
// ];

// const userRoutes : Routes=[
//   {path :'', component:UserDashboardComponent},
//   {path:'user-dashboard', component:UserDashboardComponent},

// ];
const routes: Routes = [
  {path:'', component:HomeComponent},//default
  {path:'home', component:HomeComponent},
  {path:'login', component:LoginComponent},
  {path:'signup/:id', component: SignupComponent},
  {path:'cafemenu',component:CafemenuComponent},
  {path:'contact',component:ContactComponent},
  {path:'aboutus', component:AboutusComponent},
  {path:'admin-login',component:AdminLoginComponent},
  {path:'logout', component:LogoutComponent},
  
  //admin--------
  {path:'admin-dashboard/:username', component:AdminDashboardComponent},
  {path:'menu-list',component:MenuListComponent},
  {path:'update-dish/:id',component:UpdateDishComponent},
  {path:'order',component:OrdersComponent},
  {path:'update-order/:orderId',component:UpdateOrderComponent},
  {path:'reservation', component:ReservationComponent},
  {path:'update-reservation/:reservationId',component: UpdateReservationComponent},
  {path:'contact-list', component:ContactListComponent},
 //Parent path for all admin-related routes
  //user-----
  {path:'user-dashboard/:email', component:UserDashboardComponent},
  {path:'user-menu', component:UserMenuComponent},

  {path:'addtocart',component:CartitemComponent},
  {path:'my-orders',component:MyOrdersComponent},
  {path:'my-reservations',component:MyReservationsComponent},
  {path:'book-table',component:BookTableComponent},
  {path:'payment', component:PaymentComponent},
 
  //error
  //{path:'**', component:ErrorComponent}
];



@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
