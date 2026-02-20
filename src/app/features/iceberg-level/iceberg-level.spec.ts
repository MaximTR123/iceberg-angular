import { ComponentFixture, TestBed } from '@angular/core/testing';

import { IcebergLevel } from './iceberg-level';

describe('IcebergLevel', () => {
  let component: IcebergLevel;
  let fixture: ComponentFixture<IcebergLevel>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [IcebergLevel]
    })
    .compileComponents();

    fixture = TestBed.createComponent(IcebergLevel);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
