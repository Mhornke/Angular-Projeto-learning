import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MeuPortifolio } from './meu-portifolio';

describe('MeuPortifolio', () => {
  let component: MeuPortifolio;
  let fixture: ComponentFixture<MeuPortifolio>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MeuPortifolio],
    }).compileComponents();

    fixture = TestBed.createComponent(MeuPortifolio);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
