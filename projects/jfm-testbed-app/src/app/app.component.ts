import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';

import { JfmSideMenuComponent } from 'jfm-side-menu';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, JfmSideMenuComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css',
})
export class AppComponent {
  title = 'jfm-testbed-app';
}
