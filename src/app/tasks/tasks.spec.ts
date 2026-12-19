import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Tasks } from './tasks';

describe('Tasks', () => {
  let component: Tasks;
  let fixture: ComponentFixture<Tasks>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Tasks]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Tasks);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should update the email signal and name model from their inputs', () => {
    fixture.detectChanges();
    const inputs = (fixture.nativeElement as HTMLElement).querySelectorAll('input');

    expect(inputs).toHaveLength(2);
    expect(inputs[0].type).toBe('email');
    expect(inputs[1].name).toBe('nom');

    inputs[0].value = 'personne@example.com';
    inputs[0].dispatchEvent(new Event('input'));
    inputs[1].value = 'Camille';
    inputs[1].dispatchEvent(new Event('input'));

    expect(component.email()).toBe('personne@example.com');
    expect(component.nom()).toBe('Camille');
  });
});
