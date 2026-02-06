import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PerfilScreen } from './perfil-screen';

describe('PerfilScreen', () => {
  let component: PerfilScreen;
  let fixture: ComponentFixture<PerfilScreen>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PerfilScreen]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PerfilScreen);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
