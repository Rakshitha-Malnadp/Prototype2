import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { IncButtonModule } from '@incadea/carbon-components-angular';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthComponent } from '../auth/auth/auth.component';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, IncButtonModule, FormsModule, HttpClientModule,AuthComponent],
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss']
})
export class LoginComponent {
  username: string = '';
  password: string = '';

  constructor(private http: HttpClient, private router: Router) {}

  login(username: string, password: string) {
    const url = '/api/Mock/login'; // Use relative URL for proxy
    this.http.get(url, {
      params: {
        username: username,
        password: password
      },
      observe: 'response', // Observe the full HTTP response
      responseType: 'text' // Handle non-JSON responses
    }).subscribe(response => {
      console.log('Full Response:', response);
      if (response.body === 'false') {
        alert('Invalid credentials');
      } else {
        alert('Login successful!');
        // Removed navigation to JobComponent
      }
    }, error => {
      console.error('Login error:', error);
      console.error('Error Details:', error.error); // Log the error details
      alert('An error occurred during login.');
    });
  }
}
