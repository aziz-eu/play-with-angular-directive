import {
  Directive,
  effect,
  input,
  inject,
  TemplateRef,
  ViewContainerRef,
} from '@angular/core';
import { Permission } from './permision.model';
import { AuthService } from './auth.service';

@Directive({
  selector: '[appAuth]',
  standalone: true,
})
export class AuthDirective {
  userType = input.required<Permission>({ alias: 'appAuth' });
  private authService = inject(AuthService);
  private tepmpateRef = inject(TemplateRef);
  private viewContainerRef = inject(ViewContainerRef);

  constructor() {
    effect(() => {
      console.log('OK');
      if (this.userType() === this.authService.activePermission()) {
        this.viewContainerRef.createEmbeddedView(this.tepmpateRef);
      } else {
        this.viewContainerRef.clear();
      }
    });
  }
}
