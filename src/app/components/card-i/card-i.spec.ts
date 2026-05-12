import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CardI } from './card-i';

describe('CardI', () => {
  let component: CardI;
  let fixture: ComponentFixture<CardI>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CardI],
    }).compileComponents();

    fixture = TestBed.createComponent(CardI);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
