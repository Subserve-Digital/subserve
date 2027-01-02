import { Component, Inject, OnInit, PLATFORM_ID, signal } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { Router, RouterOutlet } from '@angular/router';
import { Navbar } from './components/navbar/navbar';
import { Footer } from './components/footer/footer';
import { CookieBannerComponent } from './components/cookie-banner/cookie-banner';
import { AnalyticsService } from './services/analytics';
import { Notification } from './components/notification/notification';


@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Navbar, Footer, CookieBannerComponent, Notification],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App implements OnInit {
  protected readonly title = signal('subserve-web');

  constructor(
    private analytics: AnalyticsService,
    private router: Router,
    @Inject(PLATFORM_ID) private platformId: object
  ) {}

  ngOnInit(): void {
    this.analytics.initRouteTracking();

    if (isPlatformBrowser(this.platformId)) {
      const redirect = sessionStorage.getItem('spa_redirect');
      if (redirect) {
        sessionStorage.removeItem('spa_redirect');
        this.router.navigateByUrl(redirect.startsWith('/') ? redirect : '/');
      }
    }
  }
}