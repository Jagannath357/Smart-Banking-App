import { Component } from '@angular/core';

@Component({
  selector: 'app-settings',
  templateUrl: './settings.component.html',
  styleUrls: ['./settings.component.css'],
})
export class SettingsComponent {
  bankName: string = 'Smart Banking App';
  email: string = 'support@smartbank.com';
  contact: string = '+91 9876543210';

  saveSettings() {
    alert('Settings Saved Successfully');
  }
}
