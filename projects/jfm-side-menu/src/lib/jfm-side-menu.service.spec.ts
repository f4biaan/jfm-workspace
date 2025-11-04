import { TestBed } from '@angular/core/testing';

import { JfmSideMenuService } from './jfm-side-menu.service';

describe('JfmSideMenuService', () => {
  let service: JfmSideMenuService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(JfmSideMenuService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
