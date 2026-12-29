import { describe, expect, it } from 'vitest';
import { applyBrandPalette, type BrandPalette } from './brandColor';

const GREEN: BrandPalette = {
  50: '#ecfdf3', 100: '#d1fadf', 500: '#12b76a', 600: '#039855', 700: '#027a48',
  dark: { text: '#32d583', strong: '#6ce9a6', fg: '#47cd89', light: '#053321', secondary: '#074d31' },
};

describe('applyBrandPalette', () => {
  it('sets every brand primitive on the root element', () => {
    const root = document.createElement('div');
    expect(applyBrandPalette(GREEN, root)).toBe(true);
    expect(root.style.getPropertyValue('--bds-brand-600')).toBe('#039855');
    expect(root.style.getPropertyValue('--bds-brand-dark-fg')).toBe('#47cd89');
  });

  it('clears them again when called with null', () => {
    const root = document.createElement('div');
    applyBrandPalette(GREEN, root);
    expect(applyBrandPalette(null, root)).toBe(true);
    expect(root.style.getPropertyValue('--bds-brand-600')).toBe('');
  });

  it('rejects a palette with a value that is not a 6-digit hex colour and changes nothing', () => {
    const root = document.createElement('div');
    expect(applyBrandPalette({ ...GREEN, 600: 'red; background: url(x)' }, root)).toBe(false);
    expect(root.style.getPropertyValue('--bds-brand-600')).toBe('');
  });
});
