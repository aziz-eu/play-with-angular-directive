import { Directive, input } from '@angular/core';

@Directive({
  selector: 'a[appSafeLink]',
  standalone: true,
  host: {
    '(click)': 'onLeaveingPage($event)',
  },
})
export class SafeLinkDirective {
  appName = input('myapp', { alias: 'appSafeLink' });
  constructor() {
    console.log('This a stractural directive');
  }
  onLeaveingPage(event: MouseEvent) {
    const wantToLeave = window.confirm('Do you want to leave the page');

    if (wantToLeave) {
      const address = (event.target as HTMLAnchorElement).href;
      (event.target as HTMLAnchorElement).href =
        address + '?from=' + this.appName();

      return;
    }
    event.preventDefault();
  }
}
