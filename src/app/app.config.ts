import {
  ApplicationConfig,
  importProvidersFrom,
  provideZoneChangeDetection,
} from '@angular/core';
import { provideRouter } from '@angular/router';

import { routes } from './app.routes';
import {
  BrowserModule,
  provideClientHydration,
} from '@angular/platform-browser';
import { provideAnimationsAsync } from '@angular/platform-browser/animations/async';
import { APP_URLS, AppUrls } from './models/app-urls';
import { environment } from '../environments/environment';

import { MatBottomSheetModule } from '@angular/material/bottom-sheet';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatDividerModule } from '@angular/material/divider';
import { MatDialogModule } from '@angular/material/dialog';
import { MatExpansionModule } from '@angular/material/expansion';
import { MatIconModule } from '@angular/material/icon';
import { MatListModule } from '@angular/material/list';
import { MatMenuModule } from '@angular/material/menu';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatSidenavModule } from '@angular/material/sidenav';
import { MatSlideToggleModule } from '@angular/material/slide-toggle';
import { MatToolbarModule } from '@angular/material/toolbar';

export const appConfig: ApplicationConfig = {
  providers: [
    provideZoneChangeDetection({ eventCoalescing: true }),
    provideRouter(routes),
    provideClientHydration(),
    importProvidersFrom(
      // Angular
      BrowserModule,
      // Angular Material
      MatBottomSheetModule,
      MatButtonModule,
      MatCardModule,
      MatDialogModule,
      MatDividerModule,
      MatExpansionModule,
      MatIconModule,
      MatListModule,
      MatMenuModule,
      MatProgressSpinnerModule,
      MatSidenavModule,
      MatSlideToggleModule,
      MatToolbarModule,
    ),
    {
      provide: APP_URLS,
      useValue: {
        accountUrl: environment.accountUrl,
        stratosheetUrl: environment.stratosheetUrl,
        publicUrl: environment.publicUrl,
        hostedUrl: environment.hostedUrl,
      } as AppUrls,
    },
    provideAnimationsAsync(),
  ],
};
