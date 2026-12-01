import { TestBed } from '@angular/core/testing';

import { provideHttpClient } from '@angular/common/http';
import {
  provideHttpClientTesting,
  HttpTestingController,
} from '@angular/common/http/testing';

import { StudentService } from './student.service';

import {
  StudentResponse,
  StudentFilter,
  UpdateStudentRequest,
} from './student.models';

import { ApiMessage } from '../../../core/auth/auth.models';

import { environment } from '../../../../environments/environment';


describe('StudentService', () => {

  let service: StudentService;
  let httpTesting: HttpTestingController;

  const apiUrl = `${environment.apiUrl}/students`;


  const mockStudent: StudentResponse = {
    studentId: 1,
    name: 'Test Student',
    email: 'test@gmail.com',
    department: 'CSE',
    age: 21,
    cgpa: 8.5,
    status: 1,
    registeredAt: '2026-01-01T10:00:00',
    reviewedAt: null,
  };


  beforeEach(() => {

    TestBed.configureTestingModule({

      providers: [
        StudentService,
        provideHttpClient(),
        provideHttpClientTesting(),
      ],

    });

    service = TestBed.inject(StudentService);

    httpTesting =
      TestBed.inject(HttpTestingController);

  });


  afterEach(() => {

    httpTesting.verify();

  });


  it('should create the service', () => {

    expect(service).toBeTruthy();

  });


  it('should get paginated students', () => {

    const mockResponse = {
      items: [mockStudent],
      totalRecords: 1,
      pageNumber: 1,
      pageSize: 10,
      totalPages: 1,
    };


    service
      .getStudents()
      .subscribe(response => {

        expect(response).toEqual(mockResponse);

      });


    const request =
      httpTesting.expectOne(
        request =>
          request.url === apiUrl &&
          request.method === 'GET',
      );


    expect(
      request.request.params.get('pageNumber'),
    ).toBe('1');


    expect(
      request.request.params.get('pageSize'),
    ).toBe('10');


    request.flush(mockResponse);

  });


  it('should apply all student filters', () => {

    const filters: StudentFilter = {

      search: 'Test',

      status: 1,

      department: 'CSE',

      minAge: 18,

      maxAge: 25,

      minCgpa: 7,

      maxCgpa: 10,

    };


    const mockResponse = {
      items: [mockStudent],
      totalRecords: 1,
      pageNumber: 2,
      pageSize: 5,
      totalPages: 1,
    };


    service
      .getStudents(2, 5, filters)
      .subscribe(response => {

        expect(response).toEqual(mockResponse);

      });


    const request =
      httpTesting.expectOne(
        request =>
          request.url === apiUrl &&
          request.method === 'GET',
      );


    expect(
      request.request.params.get('pageNumber'),
    ).toBe('2');


    expect(
      request.request.params.get('pageSize'),
    ).toBe('5');


    expect(
      request.request.params.get('search'),
    ).toBe('Test');


    expect(
      request.request.params.get('status'),
    ).toBe('1');


    expect(
      request.request.params.get('department'),
    ).toBe('CSE');


    expect(
      request.request.params.get('minAge'),
    ).toBe('18');


    expect(
      request.request.params.get('maxAge'),
    ).toBe('25');


    expect(
      request.request.params.get('minCgpa'),
    ).toBe('7');


    expect(
      request.request.params.get('maxCgpa'),
    ).toBe('10');


    request.flush(mockResponse);

  });


  it('should get a student by id', () => {

    service
      .getStudentById(1)
      .subscribe(response => {

        expect(response).toEqual(mockStudent);

      });


    const request =
      httpTesting.expectOne(
        `${apiUrl}/1`,
      );


    expect(
      request.request.method,
    ).toBe('GET');


    request.flush(mockStudent);

  });


  it('should approve a student', () => {

    const response: ApiMessage = {

      message: 'Student approved successfully',

    };


    service
      .approveStudent(1)
      .subscribe(result => {

        expect(result).toEqual(response);

      });


    const request =
      httpTesting.expectOne(
        `${apiUrl}/1/approve`,
      );


    expect(
      request.request.method,
    ).toBe('PUT');


    expect(
      request.request.body,
    ).toEqual({});


    request.flush(response);

  });


  it('should reject a student', () => {

    const response: ApiMessage = {

      message: 'Student rejected successfully',

    };


    service
      .rejectStudent(1)
      .subscribe(result => {

        expect(result).toEqual(response);

      });


    const request =
      httpTesting.expectOne(
        `${apiUrl}/1/reject`,
      );


    expect(
      request.request.method,
    ).toBe('PUT');


    expect(
      request.request.body,
    ).toEqual({});


    request.flush(response);

  });


  it('should update a student', () => {

    const studentData: UpdateStudentRequest = {

      name: 'Updated Student',

      email: 'updated@gmail.com',

      department: 'IT',

      age: 22,

      cgpa: 9,

    };


    service
      .updateStudent(1, studentData)
      .subscribe(response => {

        expect(response).toEqual(mockStudent);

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
    ).toEqual(studentData);


    request.flush(mockStudent);

  });


  it('should delete a student', () => {

    service
      .deleteStudent(1)
      .subscribe(response => {

        expect(response).toBeNull();

      });


    const request =
      httpTesting.expectOne(
        `${apiUrl}/1`,
      );


    expect(
      request.request.method,
    ).toBe('DELETE');


    request.flush(null);

  });

});