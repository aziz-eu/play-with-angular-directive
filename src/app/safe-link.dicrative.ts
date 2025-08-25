import { Directive } from '@angular/core';

@Directive({
  selector: 'a[appSafeLink]',
  standalone: true,
  host: {
    '(click)': 'onLeaveingPage($event)',
  },
})
export class SafeLinkDirective {
  constructor() {
    console.log('This a stractural directive');
  }
  onLeaveingPage(event: MouseEvent) {
    const wantToLeave = window.confirm('Do you want to leave the page');

    if (wantToLeave) {
      return;
    }
    event.preventDefault();
  }
}
