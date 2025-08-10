import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html'
})

export class LoginComponent implements OnInit {
  loginForm!: FormGroup;
  loading = false;
  error: string | null = null;

  constructor(
    private fb: FormBuilder,
    private auth: AuthService,
    private router: Router
  ) {}

  ngOnInit() {
    this.buildForm()

  }

  buildForm(){
    this.loginForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', Validators.required]
    });
  }

  onSubmit() {
     if (this.loginForm.valid) {
      this.loading = true;
      const { email, password } = this.loginForm.value;
      this.auth.login(email, password).subscribe({
        next: () => this.router.navigate(['/']),
        error: () => {
          this.error = 'Credenciales inválidas';
          this.loading = false;
        }
      });
    }
  }
}
