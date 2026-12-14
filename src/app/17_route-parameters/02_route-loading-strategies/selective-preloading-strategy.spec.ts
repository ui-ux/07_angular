import { Route } from '@angular/router';
import { describe, expect, it, vi } from 'vitest';
import { of } from 'rxjs';
import { SelectivePreloadingStrategy } from './selective-preloading-strategy';

describe('SelectivePreloadingStrategy', () => {
  const strategy = new SelectivePreloadingStrategy();

  it('loads a route marked with preload true', () => {
    const load = vi.fn(() => of('loaded'));
    const route: Route = { path: 'reports', data: { preload: true } };

    expect(strategy.preload(route, load)).toBeDefined();
    expect(load).toHaveBeenCalledOnce();
  });

  it('does not load a route without preload true', () => {
    const load = vi.fn(() => of('loaded'));
    const route: Route = { path: 'reports' };

    expect(strategy.preload(route, load)).toBeDefined();
    expect(load).not.toHaveBeenCalled();
  });
});
