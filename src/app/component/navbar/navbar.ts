import { Component, inject } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { Auth } from '../../service/auth';

@Component({
  selector: 'app-navbar',
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './navbar.html',
  styleUrl: './navbar.scss',
})
export class Navbar {
  readonly apiUrl = inject(Auth);

  isLoggedIn() {
    return this.apiUrl.isLoggedIn();
  }
  logout() {
    this.apiUrl.removeTokens();
  }
}
