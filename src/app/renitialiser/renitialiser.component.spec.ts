import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RenitialiserComponent } from './renitialiser.component';

describe('RenitialiserComponent', () => {
  let component: RenitialiserComponent;
  let fixture: ComponentFixture<RenitialiserComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RenitialiserComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(RenitialiserComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
