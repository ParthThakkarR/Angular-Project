import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BreadsweetsComponent } from './breadsweets.component';

describe('BreadsweetsComponent', () => {
  let component: BreadsweetsComponent;
  let fixture: ComponentFixture<BreadsweetsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BreadsweetsComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(BreadsweetsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
