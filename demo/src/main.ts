import { Component } from '@angular/core';
import { bootstrapApplication } from '@angular/platform-browser';
import { NgxIconBlurComponent } from 'ngx-icon-blur';

@Component({
  selector: 'app-root',
  imports: [NgxIconBlurComponent],
  template: `
    <h1>ngx-icon-blur demo</h1>
    <p>A frosted-glass background, generated from the icon itself.</p>

    <div class="icons">
      @for (type of types; track type) {
        <figure>
          <ngx-icon-blur
            [source]="icon"
            [name]="'Demo icon'"
            [type]="type"
            [size]="120"
            [padding]="12"
          ></ngx-icon-blur>
          <figcaption>{{ type }}</figcaption>
        </figure>
      }
    </div>
  `,
  styles: [`
    .icons { display: flex; gap: 2rem; flex-wrap: wrap; }
    figure { margin: 0; text-align: center; font-family: sans-serif; }
  `],
})
export class App {
  // Served from demo/public: StackBlitz previews block cross-origin images without CORP headers.
  icon = 'icon.svg';
  types = ['ROUNDED', 'SQUARE', 'CIRCLE'];
}

bootstrapApplication(App);
