import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { ICON_REGISTRY, IconName } from './icon-registry';

export type { IconName };

@Component({
  selector: 'app-icon',
  host: {
    '[attr.name]': 'name()',
  },
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './icon.html',
  styleUrl: './icon.css',
})
export class Icon {
  readonly name = input.required<IconName>();
  readonly definition = computed(() => ICON_REGISTRY[this.name()].icon);
  readonly viewBox = computed(() => `0 0 ${this.definition()[0]} ${this.definition()[1]}`);
  readonly path = computed(() => {
    const data = this.definition()[4];
    return Array.isArray(data) ? data.join(' ') : data;
  });
}
