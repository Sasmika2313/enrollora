import { TestBed } from '@angular/core/testing';

import { provideHttpClient } from '@angular/common/http';
import {
  provideHttpClientTesting,
  HttpTestingController,
} from '@angular/common/http/testing';

import { EnrollmentService } from './enrollment.service';

import {
  EnrollmentResponse,
  CancellationResponse,
  CreateEnrollmentRequest,
  CreateCancellationRequest,
} from './enrollment.models';

import { environment } from '../../../environments/environment';


describe('EnrollmentService', () => {

  let service: EnrollmentService;
  let httpTesting: HttpTestingController;

  const apiUrl =
    `${environment.apiUrl}/enrollments`;


  const mockEnrollment: EnrollmentResponse = {

    enrollmentId: 1,

    studentId: 1,

    studentName: 'Test Student',

    studentEmail: 'test@gmail.com',

    courseId: 1,

    courseName: 'Java Programming',

    enrolledAt: '2026-12-01T10:00:00',

    status: 0,

  };


  const mockCancellation: CancellationResponse = {

    cancellationRequestId: 1,

    enrollmentId: 1,

    studentId: 1,

    studentName: 'Test Student',

    studentEmail: 'test@gmail.com',

    courseName: 'Java Programming',

    reason: 'Personal reason',

    status: 0,

    requestedAt: '2026-12-01T10:00:00',

    reviewedAt: null,

    adminRemarks: null,

  };


  beforeEach(() => {

    TestBed.configureTestingModule({

      providers: [

        EnrollmentService,

        provideHttpClient(),

        provideHttpClientTesting(),

      ],

    });


    service =
      TestBed.inject(EnrollmentService);


    httpTesting =
      TestBed.inject(HttpTestingController);

  });


  afterEach(() => {

    httpTesting.verify();

  });


  it('should create the service', () => {

    expect(service).toBeTruthy();

  });


  it('should get all enrollments', () => {

    const mockResponse = {

      items: [mockEnrollment],

      totalRecords: 1,

      pageNumber: 1,

      pageSize: 10,

      totalPages: 1,

    };


    service
      .getEnrollments()
      .subscribe(response => {

        expect(response).toEqual(
          mockResponse,
        );

      });


    const request =
      httpTesting.expectOne(
        request =>
          request.url === apiUrl &&
          request.method === 'GET',
      );


    expect(
      request.request.params.get(
        'pageNumber',
      ),
    ).toBe('1');


    expect(
      request.request.params.get(
        'pageSize',
      ),
    ).toBe('10');


    request.flush(mockResponse);

  });


  it('should get enrollments with all filters', () => {

    const mockResponse = {

      items: [mockEnrollment],

      totalRecords: 1,

      pageNumber: 2,

      pageSize: 5,

      totalPages: 1,

    };


    service
      .getEnrollments(
        2,
        5,
        {
          search: 'Java',

          courseId: 1,

          status: 0,

          fromDate: '2026-01-01',

          toDate: '2026-12-31',

        },
      )
      .subscribe(response => {

        expect(response).toEqual(
          mockResponse,
        );

      });


    const request =
      httpTesting.expectOne(
        request =>
          request.url === apiUrl &&
          request.method === 'GET',
      );


    expect(
      request.request.params.get(
        'pageNumber',
      ),
    ).toBe('2');


    expect(
      request.request.params.get(
        'pageSize',
      ),
    ).toBe('5');


    expect(
      request.request.params.get(
        'search',
      ),
    ).toBe('Java');


    expect(
      request.request.params.get(
        'courseId',
      ),
    ).toBe('1');


    expect(
      request.request.params.get(
        'status',
      ),
    ).toBe('0');


    expect(
      request.request.params.get(
        'fromDate',
      ),
    ).toBe('2026-01-01');


    expect(
      request.request.params.get(
        'toDate',
      ),
    ).toBe('2026-12-31');


    request.flush(mockResponse);

  });


  it('should get my enrollments', () => {

    const mockResponse = {

      items: [mockEnrollment],

      totalRecords: 1,

      pageNumber: 1,

      pageSize: 10,

      totalPages: 1,

    };


    service
      .getMyEnrollments()
      .subscribe(response => {

        expect(response).toEqual(
          mockResponse,
        );

      });


    const request =
      httpTesting.expectOne(
        request =>
          request.url === `${apiUrl}/my` &&
          request.method === 'GET',
      );


    expect(
      request.request.params.get(
        'pageNumber',
      ),
    ).toBe('1');


    expect(
      request.request.params.get(
        'pageSize',
      ),
    ).toBe('10');


    request.flush(mockResponse);

  });


  it('should get enrollments by student', () => {

    const mockResponse = {

      items: [mockEnrollment],

      totalRecords: 1,

      pageNumber: 1,

      pageSize: 10,

      totalPages: 1,

    };


    service
      .getEnrollmentsByStudent(
        1,
      )
      .subscribe(response => {

        expect(response).toEqual(
          mockResponse,
        );

      });


    const request =
      httpTesting.expectOne(
        request =>
          request.url ===
            `${apiUrl}/student/1` &&
          request.method === 'GET',
      );


    expect(
      request.request.params.get(
        'pageNumber',
      ),
    ).toBe('1');


    expect(
      request.request.params.get(
        'pageSize',
      ),
    ).toBe('10');


    request.flush(mockResponse);

  });


  it('should get enrollments by course', () => {

    const mockResponse = {

      items: [mockEnrollment],

      totalRecords: 1,

      pageNumber: 1,

      pageSize: 10,

      totalPages: 1,

    };


    service
      .getEnrollmentsByCourse(
        1,
      )
      .subscribe(response => {

        expect(response).toEqual(
          mockResponse,
        );

      });


    const request =
      httpTesting.expectOne(
        request =>
          request.url ===
            `${apiUrl}/course/1` &&
          request.method === 'GET',
      );


    expect(
      request.request.params.get(
        'pageNumber',
      ),
    ).toBe('1');


    expect(
      request.request.params.get(
        'pageSize',
      ),
    ).toBe('10');


    request.flush(mockResponse);

  });


  it('should create an enrollment', () => {

    const enrollmentRequest: CreateEnrollmentRequest = {

      courseId: 1,

    };


    service
      .createEnrollment(
        enrollmentRequest,
      )
      .subscribe(response => {

        expect(response).toEqual(
          mockEnrollment,
        );

      });


    const request =
      httpTesting.expectOne(
        apiUrl,
      );


    expect(
      request.request.method,
    ).toBe('POST');


    expect(
      request.request.body,
    ).toEqual(
      enrollmentRequest,
    );


    request.flush(mockEnrollment);

  });


  it('should get my cancellation requests', () => {

    const mockResponse = {

      items: [mockCancellation],

      totalRecords: 1,

      pageNumber: 1,

      pageSize: 100,

      totalPages: 1,

    };


    service
      .getMyCancellationRequests()
      .subscribe(response => {

        expect(response).toEqual(
          mockResponse,
        );

      });


    const request =
      httpTesting.expectOne(
        request =>
          request.url ===
            `${environment.apiUrl}/cancellation-requests/my` &&
          request.method === 'GET',
      );


    expect(
      request.request.params.get(
        'pageNumber',
      ),
    ).toBe('1');


    expect(
      request.request.params.get(
        'pageSize',
      ),
    ).toBe('100');


    expect(
      request.request.params.get(
        'sortOrder',
      ),
    ).toBe('desc');


    request.flush(mockResponse);

  });


  it('should create a cancellation request', () => {

    const cancellationRequest: CreateCancellationRequest = {

      reason: 'Personal reason',

    };


    service
      .createCancellationRequest(
        1,
        cancellationRequest,
      )
      .subscribe(response => {

        expect(response).toEqual(
          mockCancellation,
        );

      });


    const request =
      httpTesting.expectOne(
        `${apiUrl}/1/cancellation-request`,
      );


    expect(
      request.request.method,
    ).toBe('POST');


    expect(
      request.request.body,
    ).toEqual(
      cancellationRequest,
    );


    request.flush(mockCancellation);

  });

});