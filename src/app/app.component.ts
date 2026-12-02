import { Component } from '@angular/core';
@Component({
  selector: 'app-root',
  templateUrl: 'app.component.html',
  styleUrls: ['app.component.scss'],
  standalone: false,
})
export class AppComponent {

  protected readonly appPages = [

    { title: 'Seite 1', url: '/seite1', icon: 'home'     },
    { title: 'Seite 2', url: '/seite2', icon: 'document' },
    { title: 'Seite 3', url: '/seite3', icon: 'document' }

  ];

  constructor() {}
}
