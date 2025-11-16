import { Component, OnInit } from '@angular/core';
import { AlertService } from '../services/alert.service';
import { Alert } from '../models/alert.model';

@Component({
  selector: 'app-alert-list',
  templateUrl: './alert-list.component.html',
  standalone: false
})
export class AlertListComponent implements OnInit {
  alerts: Alert[] = [];

  constructor(private alertService: AlertService) {}

  ngOnInit() {
    this.loadAlerts();
    setInterval(() => this.loadAlerts(), 5000);
  }

  loadAlerts() {
    this.alertService.getAlerts().subscribe(data => {
      this.alerts = data;
    });
  }

  approve(id: number) {
    this.alertService.approve(id).subscribe(() => this.loadAlerts());
  }

  reject(id: number) {
    this.alertService.reject(id).subscribe(() => this.loadAlerts());
  }

  viewRunbook(name?: string) {
    if (name) alert(`Runbook: ${name}`);
  }
}
