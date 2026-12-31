import { TestBed } from '@angular/core/testing';
import { Icon } from './icon';

describe('Icon', () => {
  it('renders an inline aria-hidden SVG with matching viewBox and path', () => {
    const fixture = TestBed.createComponent(Icon);
    fixture.componentRef.setInput('name', 'camera');
    fixture.detectChanges();

    const host = fixture.nativeElement as HTMLElement;
    const svg = host.querySelector('svg');
    const path = host.querySelector('path');

    expect(host.getAttribute('name')).toBe('camera');
    expect(svg?.getAttribute('aria-hidden')).toBe('true');
    expect(svg?.getAttribute('viewBox')).toMatch(/^0 0 \d+ \d+$/);
    expect(path?.getAttribute('d')).toBeTruthy();
  });
});
