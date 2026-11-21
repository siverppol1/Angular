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

  it('should contain one task with the expected properties', () => {
    expect(component.tasks).toHaveLength(1);
    expect(component.tasks[0]).toEqual({
      id: 0,
      title: 'T1',
      dueDate: '2025-11-13',
    });
  });

  it('should render the task title and formatted date', () => {
    fixture.detectChanges();
    const text = (fixture.nativeElement as HTMLElement).textContent ?? '';

    expect(text).toContain('T1');
    expect(text).toContain('13/11/2025');
  });
});
