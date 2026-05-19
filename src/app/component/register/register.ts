import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Auth } from '../../service/auth';
import { userRegister } from '../../../mtavari';
import { Router } from '@angular/router';

@Component({
  selector: 'app-register',
  imports: [ReactiveFormsModule],
  templateUrl: './register.html',
  styleUrl: './register.scss',
})
export class Register {
  readonly fb = inject(FormBuilder);
  readonly auth = inject(Auth);
  readonly route = inject(Router);

  user = this.fb.nonNullable.group({
    firstName: ['', Validators.required],
    lastName: ['', Validators.required],
    age: [0, Validators.required],
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required, Validators.minLength(8)]],
    address: [''],
    phone: [''],
    zipcode: [''],
    avatar: [''],
    gender: ['MALE' as 'MALE' | 'FEMALE'],
  });

  onSubmit() {
    if (this.user.invalid) {
      this.user.markAllAsTouched();
      return;
    }

    const raw = this.user.getRawValue();
    const userDetails: userRegister = {
      ...raw,
      age: Number(raw.age),
    };

    this.auth.register(userDetails).subscribe({
      next: () => {
        this.route.navigate(['/login']);
      },
      error: (error) => {
        console.log('შეცდომის დეტალი:', error.error); // ← ეს მთავარია
      },
    });
  }
}
