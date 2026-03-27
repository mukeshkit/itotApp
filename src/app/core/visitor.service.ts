import { Injectable, PLATFORM_ID, Inject } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';

@Injectable({ providedIn: 'root' })
export class VisitorService {
  private readonly totalKey = 'college_total_visitors';
  private readonly todayKey = 'college_today_visitors';
  private readonly dateKey = 'college_visit_date';

  private isBrowser: boolean;

  constructor(@Inject(PLATFORM_ID) platformId: object) {
    this.isBrowser = isPlatformBrowser(platformId);
    if (this.isBrowser) {
      this.trackVisit();
    }
  }

  private trackVisit(): void {
    const today = new Date().toDateString();
    const storedDate = localStorage.getItem(this.dateKey);

    let total = parseInt(localStorage.getItem(this.totalKey) || '1', 10);
    let todayCount = parseInt(localStorage.getItem(this.todayKey) || '0', 10);

    if (storedDate !== today) {
      todayCount = 1;
      localStorage.setItem(this.dateKey, today);
    } else {
      todayCount++;
    }

    total++;
    localStorage.setItem(this.totalKey, total.toString());
    localStorage.setItem(this.todayKey, todayCount.toString());
  }

  getTotalVisitors(): number {
    if (!this.isBrowser) return 1;
    return parseInt(localStorage.getItem(this.totalKey) || '1', 10);
  }

  getTodayVisitors(): number {
    if (!this.isBrowser) return 1;
    return parseInt(localStorage.getItem(this.todayKey) || '1', 10);
  }
}