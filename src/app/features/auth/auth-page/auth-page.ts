import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Auth } from '@core/auth/auth.service';
import { TranslatePipe } from '@core/i18n/translate.pipe';

@Component({
  selector: 'app-auth',
  imports: [RouterLink, TranslatePipe],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './auth-page.html',
  styleUrl: './auth-page.css',
})
export class AuthPage {
  readonly auth = inject(Auth);
}
