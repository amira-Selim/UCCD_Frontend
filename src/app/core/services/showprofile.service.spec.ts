import { TestBed } from '@angular/core/testing';

import { ShowprofileService } from './showprofile.service';

describe('ShowprofileService', () => {
  let service: ShowprofileService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ShowprofileService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
