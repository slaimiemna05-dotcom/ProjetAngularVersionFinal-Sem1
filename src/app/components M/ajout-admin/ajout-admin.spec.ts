import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AjoutAdmin } from './ajout-admin';

describe('AjoutAdmin', () => {
  let component: AjoutAdmin;
  let fixture: ComponentFixture<AjoutAdmin>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AjoutAdmin]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AjoutAdmin);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
