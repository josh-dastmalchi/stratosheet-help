import { Routes } from '@angular/router';
import { LayoutComponent } from './components/layout/layout.component';
import { LandingComponent } from './components/landing/landing.component';
import { DocsLayoutComponent } from './components/docs/docs-layout/docs-layout.component';
import { WhatIsStratosheetComponent } from './components/docs/getting-started/what-is-stratosheet/what-is-stratosheet.component';
import { KeyConceptsComponent } from './components/docs/getting-started/key-concepts/key-concepts.component';
import { TableOverviewComponent } from './components/docs/tables/table-overview/table-overview.component';

import { TableViewComponent } from './components/docs/views/table-view/table-view.component';
import { CalendarViewComponent } from './components/docs/views/calendar-view/calendar-view.component';
import { KanbanViewComponent } from './components/docs/views/kanban-view/kanban-view.component';
import { AutomationOverviewComponent } from './components/docs/automations/automation-overview/automation-overview.component';
import { TableCreationComponent } from './components/docs/tables/table-creation/table-creation.component';
import { TableColumnsComponent } from './components/docs/tables/table-columns/table-columns.component';
import { ViewOverviewComponent } from './components/docs/views/view-overview/view-overview.component';
import { AutomationCreationComponent } from './components/docs/automations/automation-creation/automation-creation.component';
import { AutomationActionsComponent } from './components/docs/automations/automation-actions/automation-actions.component';

export const routes: Routes = [
  {
    path: '',
    component: LayoutComponent,
    children: [
      { path: '', component: LandingComponent, title: 'Help | Stratosheet' },
      {
        path: 'docs',
        component: DocsLayoutComponent,
        children: [
          {
            path: '',
            component: WhatIsStratosheetComponent,
            title: 'What is Stratosheet | Documentation | Stratosheet',
            pathMatch: 'full',
          },
          {
            path: 'getting-started/key-concepts',
            component: KeyConceptsComponent,
            title: 'Key Concepts | Documentation | Stratosheet',
          },

          {
            path: 'tables/overview',
            component: TableOverviewComponent,
            title: 'Tables Overview | Documentation | Stratosheet',
          },
          {
            path: 'tables/creating-a-table',
            component: TableCreationComponent,
            title: 'Creating a Table | Documentation | Stratosheet',
          },
          {
            path: 'tables/columns',
            component: TableColumnsComponent,
            title: 'Table Columns | Documentation | Stratosheet',
          },
          {
            path: 'views/overview',
            component: ViewOverviewComponent,
            title: 'Views Overview | Documentation | Stratosheet',
          },
          {
            path: 'views/table',
            component: TableViewComponent,
            title: 'Table View | Documentation | Stratosheet',
          },
          {
            path: 'views/calendar',
            component: CalendarViewComponent,
            title: 'Calendar View | Documentation | Stratosheet',
          },
          {
            path: 'views/kanban',
            component: KanbanViewComponent,
            title: 'Kanban View | Documentation | Stratosheet',
          },
          {
            path: 'automations/overview',
            component: AutomationOverviewComponent,
            title: 'Automations Overview | Documentation | Stratosheet',
          },
          {
            path: 'automations/creating-an-automation',
            component: AutomationCreationComponent,
            title: 'Creating an Automation | Documentation | Stratosheet',
          },
          {
            path: 'automations/automation-actions',
            component: AutomationActionsComponent,
            title: 'Automation Actions | Documentation | Stratosheet',
          },
        ],
      },
    ],
  },
];
