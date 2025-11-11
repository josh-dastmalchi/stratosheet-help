import { Component, inject } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatMenuModule } from '@angular/material/menu';
import { MatToolbar } from '@angular/material/toolbar';
import { RouterLink } from '@angular/router';
import { APP_URLS, AppUrls } from '../../models/app-urls';

@Component({
  selector: 'app-header',
  imports: [
    MatButtonModule,
    MatIconModule,
    MatMenuModule,
    MatToolbar,
    RouterLink,
  ],
  templateUrl: './header.component.html',
  styleUrl: './header.component.scss',
})
export class HeaderComponent {
  public publicUrl: string;

  /** Inserted by Angular inject() migration for backwards compatibility */

  constructor() {
    const appUrls = inject<AppUrls>(APP_URLS);

    this.publicUrl = appUrls.publicUrl;
  }
}
