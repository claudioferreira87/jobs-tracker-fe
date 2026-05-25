import { TestBed } from '@angular/core/testing';
import { jobService } from './jobs';



describe('Jobs', () => {
  let service: jobService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(jobService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
