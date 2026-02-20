import { ComponentFixture, TestBed } from '@angular/core/testing';

import { IcebergContainer } from './iceberg-container';

describe('IcebergContainer', () => {
  let component: IcebergContainer;
  let fixture: ComponentFixture<IcebergContainer>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [IcebergContainer]
    })
    .compileComponents();

    fixture = TestBed.createComponent(IcebergContainer);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
