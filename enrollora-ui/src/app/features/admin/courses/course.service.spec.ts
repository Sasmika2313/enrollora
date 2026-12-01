import {
  TestBed,
} from '@angular/core/testing';

import {
  provideHttpClient,
} from '@angular/common/http';

import {
  provideHttpClientTesting,
  HttpTestingController,
} from '@angular/common/http/testing';

import {
  CourseService,
} from './course.service';

import {
  CourseResponse,
  SaveCourseRequest,
} from './course.models';

import {
  environment,
} from '../../../../environments/environment';


describe('CourseService', () => {

  let service: CourseService;
  let httpTesting: HttpTestingController;

  const apiUrl =
    `${environment.apiUrl}/courses`;


  const mockCourse: CourseResponse = {
    courseId: 1,
    courseName: 'Java Programming',
    duration: '3 Months',
    fees: 5000,
    capacity: 30,
    enrolledCount: 20,
    availableSeats: 10,
    isActive: true,
  };


  beforeEach(() => {

    TestBed.configureTestingModule({

      providers: [
        CourseService,
        provideHttpClient(),
        provideHttpClientTesting(),
      ],

    });

    service =
      TestBed.inject(CourseService);

    httpTesting =
      TestBed.inject(HttpTestingController);

  });


  afterEach(() => {

    httpTesting.verify();

  });


  it('should create the service', () => {

    expect(service).toBeTruthy();

  });


  it('should get paginated courses', () => {

    const mockResponse = {
      items: [mockCourse],
      totalRecords: 1,
      pageNumber: 1,
      pageSize: 10,
      totalPages: 1,
    };


    service
      .getCourses()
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


  it('should apply all course filters', () => {

    const mockResponse = {
      items: [mockCourse],
      totalRecords: 1,
      pageNumber: 1,
      pageSize: 10,
      totalPages: 1,
    };


    service
      .getCourses(
        2,
        5,
        {
          search: 'Java',
          isActive: true,
          availability: 'available',
          minFees: 1000,
          maxFees: 10000,
          minCapacity: 10,
          maxCapacity: 50,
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
        'isActive',
      ),
    ).toBe('true');


    expect(
      request.request.params.get(
        'availability',
      ),
    ).toBe('available');


    expect(
      request.request.params.get(
        'minFees',
      ),
    ).toBe('1000');


    expect(
      request.request.params.get(
        'maxFees',
      ),
    ).toBe('10000');


    expect(
      request.request.params.get(
        'minCapacity',
      ),
    ).toBe('10');


    expect(
      request.request.params.get(
        'maxCapacity',
      ),
    ).toBe('50');


    request.flush(mockResponse);

  });


  it('should get a course by id', () => {

    service
      .getCourseById(1)
      .subscribe(response => {

        expect(response).toEqual(
          mockCourse,
        );

      });


    const request =
      httpTesting.expectOne(
        `${apiUrl}/1`,
      );


    expect(
      request.request.method,
    ).toBe('GET');


    request.flush(mockCourse);

  });


  it('should create a course', () => {

    const requestData: SaveCourseRequest = {

      courseName: 'Angular',

      duration: '4 Months',

      fees: 6000,

      capacity: 40,

      isActive: true,

    };


    service
      .createCourse(requestData)
      .subscribe(response => {

        expect(response).toEqual(
          mockCourse,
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
    ).toEqual(requestData);


    request.flush(mockCourse);

  });


  it('should update a course', () => {

    const requestData: SaveCourseRequest = {

      courseName: 'Advanced Java',

      duration: '4 Months',

      fees: 7000,

      capacity: 35,

      isActive: true,

    };


    service
      .updateCourse(
        1,
        requestData,
      )
      .subscribe(response => {

        expect(response).toEqual(
          mockCourse,
        );

      });


    const request =
      httpTesting.expectOne(
        `${apiUrl}/1`,
      );


    expect(
      request.request.method,
    ).toBe('PUT');


    expect(
      request.request.body,
    ).toEqual(requestData);


    request.flush(mockCourse);

  });


  it('should deactivate a course', () => {

    const mockResponse = {
      message: 'Course deactivated successfully.',
    };


    service
      .deactivateCourse(1)
      .subscribe(response => {

        expect(response).toEqual(
          mockResponse,
        );

      });


    const request =
      httpTesting.expectOne(
        `${apiUrl}/1`,
      );


    expect(
      request.request.method,
    ).toBe('DELETE');


    request.flush(mockResponse);

  });

});