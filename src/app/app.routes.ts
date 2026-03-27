import { Routes } from '@angular/router';
import { HomeComponent } from './screen/home/home.component';
import { AboutComponent } from './screen/about/about.component';
import { ContactComponent } from './screen/contact/contact.component';
import { AdministrationComponent } from './screen/administration/administration.component';
import { StudentsComponent } from './screen/students/students.component';
import { ProgramsComponent } from './screen/programs/programs.component';
import { LoginComponent } from './screen/login/login.component';
import { DashboardComponent } from './screen/dashboard/dashboard.component';
import { AuthGuard } from './core/auth.guard';

export const routes: Routes = [
    { path: '', redirectTo: 'home', pathMatch: 'full' },
    { path: 'home', component: HomeComponent },
    { path: 'about', component: AboutComponent },
    { path: 'administration', component: AdministrationComponent },
    { path: 'students', component: StudentsComponent },
    { path: 'programs', component: ProgramsComponent },
    { path: 'contact', component: ContactComponent },
    { path: 'login', component: LoginComponent },
    { path: 'dashboard', component: DashboardComponent, canActivate: [AuthGuard] },
    { path: '**', redirectTo: 'home' }
  ];
