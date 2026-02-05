import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DetailsprojectComponent } from './detailsproject.component';

describe('DetailsprojectComponent', () => {
  let component: DetailsprojectComponent;
  let fixture: ComponentFixture<DetailsprojectComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DetailsprojectComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DetailsprojectComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
