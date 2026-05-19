import { Component, inject } from '@angular/core';
import {
  FormBuilder,
  ReactiveFormsModule,
  Validators,
  ɵInternalFormsSharedModule,
} from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { Auth } from '../../service/auth';

@Component({
  selector: 'app-login',
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './login.html',
  styleUrl: './login.scss',
})
export class Login {
  readonly fb = inject(FormBuilder);
  readonly auth = inject(Auth);
  readonly route = inject(Router);

  user = this.fb.nonNullable.group({
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required, Validators.minLength(8)]],
  });

  onSubmit() {
    const raw = this.user.getRawValue();

    this.auth.login(raw).subscribe({
      next: (response) => {
        this.auth.setTokens(response.access_token, response.refresh_token);
   
        this.route.navigate(['/']);
      },
      error: (error) => {
        console.log('errorKeys:', error.error.errorKeys);
      },
    });
  }
}
