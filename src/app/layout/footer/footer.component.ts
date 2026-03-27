import { Component, OnInit } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { MatDividerModule } from '@angular/material/divider';
import { RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { VisitorService } from '../../core/visitor.service';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [MatIconModule, MatDividerModule, RouterLink, CommonModule],
  templateUrl: './footer.component.html',
  styleUrl: './footer.component.css'
})
export class FooterComponent implements OnInit {
  totalVisitors = 0;
  todayVisitors = 0;
  currentYear = new Date().getFullYear();

  constructor(private visitorService: VisitorService) {}

  ngOnInit() {
    this.totalVisitors = this.visitorService.getTotalVisitors();
    this.todayVisitors = this.visitorService.getTodayVisitors();
  }
}