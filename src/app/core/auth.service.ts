import { Injectable, PLATFORM_ID, Inject } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { Router } from '@angular/router';

export interface Student {
  name: string;
  email: string;
  course: string;
  rollNo: string;
  year: string;
  avatar: string;
}

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly STORAGE_KEY = 'college_user';

  private mockStudents: { email: string; password: string; profile: Student }[] = [
    {
      email: 'student@college.edu',
      password: 'password123',
      profile: {
        name: 'Arjun Sharma',
        email: 'student@college.edu',
        course: 'B.Tech Computer Science Engineering',
        rollNo: 'CSE2021001',
        year: '3rd Year',
        avatar: 'AS'
      }
    },
    {
      email: 'rahul@college.edu',
      password: 'pass123',
      profile: {
        name: 'Rahul Verma',
        email: 'rahul@college.edu',
        course: 'B.Tech Electronics & Communication',
        rollNo: 'ECE2022045',
        year: '2nd Year',
        avatar: 'RV'
      }
    }
  ];

  private isBrowser: boolean;

  constructor(
    private router: Router,
    @Inject(PLATFORM_ID) platformId: object
  ) {
    this.isBrowser = isPlatformBrowser(platformId);
  }

  login(email: string, password: string): boolean {
    const match = this.mockStudents.find(
      s => s.email === email && s.password === password
    );
    if (match && this.isBrowser) {
      localStorage.setItem(this.STORAGE_KEY, JSON.stringify(match.profile));
      return true;
    }
    return !!match;
  }

  logout(): void {
    if (this.isBrowser) {
      localStorage.removeItem(this.STORAGE_KEY);
    }
    this.router.navigate(['/login']);
  }

  isLoggedIn(): boolean {
    if (!this.isBrowser) return false;
    return !!localStorage.getItem(this.STORAGE_KEY);
  }

  getCurrentUser(): Student | null {
    if (!this.isBrowser) return null;
    const data = localStorage.getItem(this.STORAGE_KEY);
    return data ? JSON.parse(data) : null;
  }
}