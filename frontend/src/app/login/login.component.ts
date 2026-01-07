import { Component } from '@angular/core';
import { LoginService } from '../login.service'; 
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent {
  isLogin = true; 
  loginData = { email: '', password: '' };
  signupData = { firstName: '', lastName: '', email: '', password: '', phone: '' };
  errorMessage: string = '';

  constructor(private loginService: LoginService, private router: Router) {}
 
  toggleForm() {
    this.isLogin = !this.isLogin;
    this.errorMessage = '';
  }

  login() {
    this.loginService.login(this.loginData).subscribe(
      (response: any) => {
        console.log('Login successful:', response);
  
        if (response && response.token && response.user) {
          localStorage.setItem('userToken', response.token);
          localStorage.setItem('userEmail', this.loginData.email);
          localStorage.setItem('userId', response.user._id); 
  
          alert('Login successful!');
          this.router.navigate(['/']);
        } else {
          this.errorMessage = 'Login failed: Missing user data.';
        }
      },
      (error: any) => {
        console.error('Login error:', error);
        this.errorMessage = 'Invalid email or password.';
      }
    );
  }

  signup() {
    this.loginService.register(this.signupData).subscribe(
      (response: any) => {
        console.log('Signup successful:', response);
        alert('Signup successful! Please log in.');
        this.isLogin = true; 
      },
      (error: any) => {
        console.error('Signup error:', error);
        this.errorMessage = 'Signup failed. Please try again.';
      }
    );
  }

  
}
