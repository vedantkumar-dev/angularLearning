import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CreatTaskReactive } from './creat-task-reactive';

describe('CreatTaskReactive', () => {
  let component: CreatTaskReactive;
  let fixture: ComponentFixture<CreatTaskReactive>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CreatTaskReactive]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CreatTaskReactive);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
