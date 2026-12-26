import { TestBed } from '@angular/core/testing';
import { WordReveal, wordOpacity } from './word-reveal';

describe('WordReveal', () => {
  it('lights words in order and ends fully lit', () => {
    expect(wordOpacity(0, 0, 10)).toBeCloseTo(0.16);
    expect(wordOpacity(0.5, 0, 10)).toBe(1);
    expect(wordOpacity(0.5, 9, 10)).toBeCloseTo(0.16);
    expect(wordOpacity(1, 9, 10)).toBe(1);
  });

  it('keeps the sentence readable as one text', async () => {
    const fixture = TestBed.createComponent(WordReveal);
    fixture.componentRef.setInput('text', 'Drafting is automated.');
    fixture.componentRef.setInput('driven', true);
    await fixture.whenStable();
    expect(fixture.nativeElement.textContent.trim()).toBe('Drafting is automated.');
  });
});
