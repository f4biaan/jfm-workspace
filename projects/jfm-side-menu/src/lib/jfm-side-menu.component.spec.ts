import { ComponentFixture, TestBed } from '@angular/core/testing';

import { JfmSideMenuComponent } from './jfm-side-menu.component';

describe('JfmSideMenuComponent', () => {
  let component: JfmSideMenuComponent;
  let fixture: ComponentFixture<JfmSideMenuComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [JfmSideMenuComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(JfmSideMenuComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
