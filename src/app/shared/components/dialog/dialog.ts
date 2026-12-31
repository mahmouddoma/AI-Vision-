import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  ElementRef,
  afterNextRender,
  computed,
  inject,
  input,
  output,
  viewChild,
} from '@angular/core';
import { TranslatePipe } from '@core/i18n/translate.pipe';
import { Icon, IconName } from '@shared/components/icon/icon';

@Component({
  selector: 'app-dialog',
  imports: [TranslatePipe, Icon],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './dialog.html',
  styleUrl: './dialog.css',
})
export class Dialog {
  readonly title = input.required<string>();
  readonly subtitle = input<string | undefined>(undefined);
  readonly icon = input<IconName | undefined>(undefined);
  readonly busy = input(false);
  readonly closed = output<void>();
  private readonly dialog = viewChild.required<ElementRef<HTMLDialogElement>>('dialog');

  readonly resolvedIcon = computed<IconName>(() => {
    if (this.icon()) return this.icon()!;
    const t = (this.title() || '').toLowerCase();
    if (t.includes('site') || t.includes('موقع')) return 'building';
    if (t.includes('camera') || t.includes('كاميرا')) return 'camera';
    if (t.includes('zone') || t.includes('منطق')) return 'zones';
    if (t.includes('status') || t.includes('حالة') || t.includes('نظام') || t.includes('system'))
      return 'server';
    if (
      t.includes('workspace') ||
      t.includes('مساحة') ||
      t.includes('navigation') ||
      t.includes('تنقل')
    )
      return 'overview';
    if (
      t.includes('deactivate') ||
      t.includes('تعطيل') ||
      t.includes('warn') ||
      t.includes('حذف') ||
      t.includes('delete')
    )
      return 'warning';
    return 'edit';
  });

  constructor() {
    let element: HTMLDialogElement | undefined;
    let opener: HTMLElement | null = null;
    afterNextRender(() => {
      opener = document.activeElement instanceof HTMLElement ? document.activeElement : null;
      element = this.dialog().nativeElement;
      if (typeof element.showModal === 'function') {
        element.showModal();
      }
      const firstInput = element.querySelector<HTMLElement>(
        'input:not([disabled]), select:not([disabled]), textarea:not([disabled])',
      );
      if (firstInput) {
        firstInput.focus();
      }
    });
    inject(DestroyRef).onDestroy(() => {
      if (element && typeof element.close === 'function') {
        element.close();
      }
      if (opener?.isConnected) opener.focus();
    });
  }

  dismiss(): void {
    if (!this.busy()) {
      const el = this.dialog().nativeElement;
      if (typeof el.close === 'function') {
        el.close();
      } else {
        this.closed.emit();
      }
    }
  }

  cancel(event: Event): void {
    if (this.busy()) event.preventDefault();
  }

  trapFocus(event: KeyboardEvent): void {
    if (event.key !== 'Tab') return;
    const dialog = this.dialog().nativeElement;
    const elements = Array.from(
      dialog.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), summary, [tabindex="0"]',
      ),
    ).filter((element) => element.getClientRects().length > 0);
    const first = elements[0];
    const last = elements.at(-1);
    if (!first || !last) {
      event.preventDefault();
      dialog.focus();
      return;
    }
    if (event.shiftKey && (document.activeElement === first || document.activeElement === dialog)) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  }
}
