import { Component, OnInit, OnDestroy, PLATFORM_ID, Inject } from '@angular/core';
import { isPlatformBrowser, CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatGridListModule } from '@angular/material/grid-list';
import { MatChipsModule } from '@angular/material/chips';
import { MatBadgeModule } from '@angular/material/badge';
import { MatDividerModule } from '@angular/material/divider';
import { RouterLink, RouterModule } from '@angular/router';
export interface NewsItem {
  title: string;
  date: string;
  category: string;
  color: string;
  desc: string;
}

export interface Department {
  name: string;
  code: string;
  students: number;
  icon: string;
  color: string;
  bg: string;
}

export interface GalleryImage {
  url: string;
  caption: string;
  color: string;
}

export interface ImportantLink {
  label: string;
  icon: string;
  color: string;
  url: string;
}

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [
    MatCardModule, MatButtonModule, MatIconModule,
    MatGridListModule, MatChipsModule, MatBadgeModule,
    MatDividerModule, CommonModule, RouterLink
  ],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export class HomeComponent implements OnInit, OnDestroy {
  currentSlide = 0;
  private slideInterval: any;
  private isBrowser: boolean;

  constructor(@Inject(PLATFORM_ID) platformId: object) {
    this.isBrowser = isPlatformBrowser(platformId);
  }

  slides = [
    {
      title: 'Welcome to Gyandeep Institute of Technology',
      subtitle: 'Shaping Engineers, Building Future',
      desc: 'A premier technical institution committed to excellence in education, research and innovation since 1998.',
      bg: 'linear-gradient(135deg, #0a2342 0%, #1a3a6b 60%, #2a5298 100%)',
      icon: '🎓'
    },
    {
      title: 'Admissions Open 2025–26',
      subtitle: 'Be Part of Our Legacy',
      desc: 'Apply now for B.Tech, M.Tech, MCA and MBA programs. Scholarships available for meritorious students.',
      bg: 'linear-gradient(135deg, #1a472a 0%, #2d6a4f 60%, #40916c 100%)',
      icon: '📝'
    },
    {
      title: 'INNOVATE 2025 Tech Fest',
      subtitle: 'March 15–16, 2025',
      desc: 'Join thousands of students for India\'s most exciting college tech festival. Competitions, exhibitions & workshops.',
      bg: 'linear-gradient(135deg, #6d0000 0%, #a00000 60%, #c0392b 100%)',
      icon: '⚡'
    },
    {
      title: '100% Placement Record',
      subtitle: 'Top Companies Hiring Our Graduates',
      desc: 'TCS, Infosys, Wipro, Amazon, Google and 200+ companies visit our campus. Average package: 6.8 LPA.',
      bg: 'linear-gradient(135deg, #1a1a2e 0%, #16213e 60%, #0f3460 100%)',
      icon: '💼'
    }
  ];

  news: NewsItem[] = [
    {
      title: 'Admission Form 2025-26 Now Available Online',
      date: 'March 10, 2025',
      category: 'Admissions',
      color: '#2196F3',
      desc: 'Online admission process for B.Tech, M.Tech, MCA begins. Last date April 30, 2025.'
    },
    {
      title: 'Even Semester Results Declared',
      date: 'March 05, 2025',
      category: 'Results',
      color: '#4CAF50',
      desc: 'Results for 2nd, 4th and 6th semester announced. Check student portal for details.'
    },
    {
      title: 'Tech Fest INNOVATE 2025 Registration Open',
      date: 'Feb 28, 2025',
      category: 'Events',
      color: '#FF9800',
      desc: 'Register for coding contests, robotics, hackathon and 30+ other competitions.'
    },
    {
      title: 'Campus Placement: Amazon Selects 12 Students',
      date: 'Feb 20, 2025',
      category: 'Placement',
      color: '#9C27B0',
      desc: 'Amazon India campus recruitment drive resulted in 12 selections with packages up to 18 LPA.'
    },
    {
      title: 'New AI & Data Science Lab Inaugurated',
      date: 'Feb 15, 2025',
      category: 'Infrastructure',
      color: '#F44336',
      desc: 'State-of-the-art AI lab with NVIDIA GPUs inaugurated by Director Dr. Rajesh Kumar.'
    }
  ];

  departments: Department[] = [
    { name: 'Computer Science & Engineering', code: 'CSE', students: 480, icon: '💻', color: '#2196F3', bg: '#e3f2fd' },
    { name: 'Information Technology', code: 'IT', students: 360, icon: '🌐', color: '#00BCD4', bg: '#e0f7fa' },
    { name: 'Electronics & Communication', code: 'ECE', students: 420, icon: '📡', color: '#FF9800', bg: '#fff3e0' },
    { name: 'Electrical Engineering', code: 'EE', students: 300, icon: '⚡', color: '#FFC107', bg: '#fff8e1' },
    { name: 'Mechanical Engineering', code: 'ME', students: 390, icon: '⚙️', color: '#607D8B', bg: '#eceff1' },
    { name: 'Civil Engineering', code: 'CE', students: 270, icon: '🏗️', color: '#795548', bg: '#efebe9' },
    { name: 'Master of Computer Application', code: 'MCA', students: 120, icon: '🖥️', color: '#9C27B0', bg: '#f3e5f5' },
    { name: 'Master of Business Admin', code: 'MBA', students: 90, icon: '📊', color: '#4CAF50', bg: '#e8f5e9' }
  ];

  galleryItems: GalleryImage[] = [
    { url: '', caption: 'Main Campus Building', color: '#1a3a6b' },
    { url: '', caption: 'Computer Lab', color: '#2d6a4f' },
    { url: '', caption: 'Library', color: '#6d0000' },
    { url: '', caption: 'Sports Ground', color: '#1a1a2e' },
    { url: '', caption: 'Auditorium', color: '#0a2342' },
    { url: '', caption: 'Research Lab', color: '#4a1942' }
  ];

  importantLinks: ImportantLink[] = [
    { label: 'Online Admission', icon: 'app_registration', color: '#2196F3', url: '#' },
    { label: 'Exam Results', icon: 'assessment', color: '#4CAF50', url: '#' },
    { label: 'Syllabus Download', icon: 'download', color: '#FF9800', url: '#' },
    { label: 'Academic Calendar', icon: 'calendar_month', color: '#9C27B0', url: '#' },
    { label: 'Fee Payment', icon: 'payments', color: '#F44336', url: '#' },
    { label: 'Scholarship', icon: 'emoji_events', color: '#FFC107', url: '#' },
    { label: 'AKTU Portal', icon: 'open_in_new', color: '#00BCD4', url: '#' },
    { label: 'Student Login', icon: 'login', color: '#607D8B', url: '/login' }
  ];

  ngOnInit() {
    if (this.isBrowser) {
      this.slideInterval = setInterval(() => {
        this.nextSlide();
      }, 4500);
    }
  }

  ngOnDestroy() {
    if (this.slideInterval) clearInterval(this.slideInterval);
  }

  nextSlide() {
    this.currentSlide = (this.currentSlide + 1) % this.slides.length;
  }

  prevSlide() {
    this.currentSlide = (this.currentSlide - 1 + this.slides.length) % this.slides.length;
  }

  goToSlide(index: number) {
    this.currentSlide = index;
  }
}