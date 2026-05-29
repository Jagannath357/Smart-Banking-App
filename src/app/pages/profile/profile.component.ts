import { Component, OnInit } from '@angular/core';
import { NgForm } from '@angular/forms';

@Component({
  selector: 'app-profile',
  templateUrl: './profile.component.html',
  styleUrls: ['./profile.component.css'],
})
export class ProfileComponent implements OnInit {
  // Two-way data binding object linked to the template via ngModel
  profileData = {
    fullName: '',
    email: '',
    mobile: '',
    address: '',
  };

  // Lifecycle hook executes automatically when the component loads
  ngOnInit(): void {
    this.loadProfileData();
  }

  /**
   * Fetches saved details from localStorage.
   * If no records exist, fallback defaults are applied.
   */
  loadProfileData(): void {
    const cachedProfile = localStorage.getItem('activeProfile');

    if (cachedProfile) {
      try {
        this.profileData = JSON.parse(cachedProfile);
      } catch (error) {
        console.error('Error parsing profile data from storage:', error);
        this.setDefaultProfile();
      }
    } else {
      this.setDefaultProfile();
    }
  }

  /**
   * Injects mock fallback data if the user has never updated their profile
   */
  private setDefaultProfile(): void {
    this.profileData = {
      fullName: 'John Doe',
      email: 'john.doe@email.com',
      mobile: '+1 (555) 000-0000',
      address: '123 Cyber Avenue, Neo City, 40001',
    };
  }

  /**
   * Validates and submits the updated profile details to localStorage
   * @param form Raw template-driven form context reference
   */
  onUpdateProfile(form: NgForm): void {
    // Fail-safe check in case the submit action bypassed disabled button rules
    if (form.invalid) {
      alert(
        'Transaction Failed: Please resolve all form errors before updating.',
      );
      return;
    }

    // Persist the changes locally
    localStorage.setItem('activeProfile', JSON.stringify(this.profileData));

    alert(
      'Success: Profile details safely updated inside your banking dashboard!',
    );

    // Keeps the inputs synchronized with the freshly saved state without resetting field values
    form.form.markAsPristine();
    form.form.markAsUntouched();
  }
}
