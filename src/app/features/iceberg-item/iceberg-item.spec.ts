import { ComponentFixture, TestBed } from '@angular/core/testing';

import { IcebergItem } from './iceberg-item';

describe('IcebergItem', () => {
  let component: IcebergItem;
  let fixture: ComponentFixture<IcebergItem>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [IcebergItem]
    })
    .compileComponents();

    fixture = TestBed.createComponent(IcebergItem);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
