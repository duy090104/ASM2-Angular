
import { Component } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { Auth } from '../../services/auth';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  imports: [ReactiveFormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {
  userForm: FormGroup;

  constructor(
    private fb: FormBuilder,
    private authService: Auth,
    private router: Router
  ) {
    this.userForm = this.fb.group({
      email: '',
      password: ''
    });
  }

  onSubmit() {
    this.authService.login(this.userForm.value).subscribe({
      next: () => {
        this.router.navigate(['/events']);
      }
    });
  }
}
