import { Component, inject } from '@angular/core';
import { Meta } from '@angular/platform-browser';
import { NavigationEnd, Router, RouterModule } from '@angular/router';
import { CanonicalLinkService } from './services/canonical-link.service';
import { environment } from '../environments/environment';

@Component({
  selector: 'app-root',
  imports: [RouterModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss',
})
export class AppComponent {
  private meta = inject(Meta);
  private router = inject(Router);

  constructor() {
    const canonicalLinkService = inject(CanonicalLinkService);

    if (environment.hideFromRobots) {
      this.meta.updateTag({ name: 'robots', content: 'noindex' });
    }
    this.router.events.subscribe((value) => {
      if (value instanceof NavigationEnd)
        canonicalLinkService.setCanonicalUrl();
    });
  }
}
