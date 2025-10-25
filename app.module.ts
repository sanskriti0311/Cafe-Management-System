import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { FormsModule } from '@angular/forms';
import { NgOptimizedImage } from '@angular/common';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { LoginComponent } from './components/login/login.component';
import { HomeComponent } from './components/home/home.component';
import { ErrorComponent } from './components/error/error.component';
import { AdminDashboardComponent } from './components/admin-dashboard/admin-dashboard.component';
import { provideHttpClient } from '@angular/common/http';
import { MenuComponent } from './components/menu/menu.component';
import { FooterComponent } from './components/footer/footer.component';
import { SignupComponent } from './components/signup/signup.component';
import { CafemenuComponent } from './components/cafemenu/cafemenu.component';
import { ContactComponent } from './components/contact/contact.component';
import { AboutusComponent } from './components/aboutus/aboutus.component';
import { AdminLoginComponent } from './components/admin-login/admin-login.component';
import { LogoutComponent } from './components/logout/logout.component';
import { MenuListComponent } from './components/menu-list/menu-list.component';
import { UpdateDishComponent } from './components/update-dish/update-dish.component';
import { OrdersComponent } from './components/orders/orders.component';
import { UpdateOrderComponent } from './components/update-order/update-order.component';
import { ReservationComponent } from './components/reservation/reservation.component';
import { UpdateReservationComponent } from './components/update-reservation/update-reservation.component';
import { ContactListComponent } from './components/contact-list/contact-list.component';
import { UserDashboardComponent } from './components/user-dashboard/user-dashboard.component';
import { UserMenuComponent } from './components/user-menu/user-menu.component';

import { PaymentComponent } from './components/payment/payment.component';
import { MyReservationsComponent } from './components/my-reservations/my-reservations.component';
import { MyOrdersComponent } from './components/my-orders/my-orders.component';
import { BookTableComponent } from './components/book-table/book-table.component';
import { CartitemComponent } from './components/cartitem/cartitem.component';

@NgModule({
  declarations: [
    AppComponent,
    LoginComponent,
    HomeComponent,
    ErrorComponent,
    AdminDashboardComponent,
    MenuComponent,
    FooterComponent,
    SignupComponent,
    CafemenuComponent,
    ContactComponent,
    AboutusComponent,
    AdminLoginComponent,
    LogoutComponent,
    MenuListComponent,
    UpdateDishComponent,
    OrdersComponent,
    UpdateOrderComponent,
    ReservationComponent,
    UpdateReservationComponent,
    ContactListComponent,
    UserDashboardComponent,
    UserMenuComponent,
    PaymentComponent,
    MyReservationsComponent,
    MyOrdersComponent,
    BookTableComponent,
    CartitemComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    FormsModule,
    NgOptimizedImage
  
  ],
  providers: [provideHttpClient()],
  bootstrap: [AppComponent]
})
export class AppModule { }
