import { Component } from '@angular/core';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  standalone: false
})
export class DashboardComponent {
  stats = { active: 1, resolved: 12, runbooks: 8 };
}
