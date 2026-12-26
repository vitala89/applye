import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { en } from './i18n/messages/en';
import { Landing } from './landing';

describe('Landing', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Landing],
      providers: [provideRouter([])],
    }).compileComponents();
  });

  it('renders the augmentation hero line', async () => {
    const fixture = TestBed.createComponent(Landing);
    await fixture.whenStable();
    const text =
      (fixture.nativeElement as HTMLElement).querySelector('.hero__title')?.textContent ?? '';
    expect(text).toContain('Drafting is automated');
    expect(text).toContain('Submitting is not');
  });

  it('answers every question in the markup, not only the open one', async () => {
    const fixture = TestBed.createComponent(Landing);
    await fixture.whenStable();
    const answers = (fixture.nativeElement as HTMLElement).querySelectorAll('.faq details p');
    expect([...answers].map((a) => a.textContent)).toEqual(en.faq.items.map((i) => i.a));
  });

  it('shows the finished scene when it cannot pin', async () => {
    const fixture = TestBed.createComponent(Landing);
    await fixture.whenStable();
    const shown = (fixture.nativeElement as HTMLElement).querySelectorAll('.window__view.is-shown');
    expect(shown).toHaveLength(1);
    expect(shown[0].textContent).toContain('Applye stops here.');
  });
});
