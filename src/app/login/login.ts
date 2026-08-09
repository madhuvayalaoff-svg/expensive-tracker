import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  imports: [FormsModule, CommonModule],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {
email = '';
  password = '';

  rememberMe = signal(false);
  showPassword = signal(false);

  constructor(private router: Router) {}

  togglePassword(): void {
    this.showPassword.update(value => !value);
  }

  toggleRemember(): void {
    this.rememberMe.update(value => !value);
  }

  login(): void {

    if (!this.email || !this.password) {
      alert('Please enter email and password');
      return;
    }

    console.log('Email:', this.email);
    console.log('Password:', this.password);
    console.log('Remember Me:', this.rememberMe());

    // Later:
    // Call Spring Boot API here

    // this.router.navigate(['/home']);
  }

  forgotPassword(): void {
    console.log('Forgot password clicked');
  }

  createAccount(): void {
    this.router.navigate(['/register']);
  }

}
