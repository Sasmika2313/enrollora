import { TestBed } from '@angular/core/testing';
import {
  provideHttpClient,
} from '@angular/common/http';
import {
  provideHttpClientTesting,
  HttpTestingController,
} from '@angular/common/http/testing';

import { AuthService } from './auth.service';
import { TokenService } from './token.service';
import {
  LoginRequest,
  LoginResponse,
  RegisterStudentRequest,
  ApiMessage,
} from './auth.models';

import { environment } from '../../../environments/environment';


describe('AuthService', () => {

  let service: AuthService;
  let httpTesting: HttpTestingController;
  let tokenService: TokenService;

  const apiUrl = `${environment.apiUrl}/auth`;


  beforeEach(() => {

    TestBed.configureTestingModule({

      providers: [
        AuthService,
        TokenService,
        provideHttpClient(),
        provideHttpClientTesting(),
      ],

    });

    service = TestBed.inject(AuthService);

    httpTesting =
      TestBed.inject(HttpTestingController);

    tokenService =
      TestBed.inject(TokenService);

  });


  afterEach(() => {

    httpTesting.verify();

  });


  it('should create the service', () => {

    expect(service).toBeTruthy();

  });


  it('should login successfully and store token and role', () => {

    const loginRequest: LoginRequest = {

      email: 'test@gmail.com',

      password: 'Password123',

    };


    const loginResponse: LoginResponse = {

      token: 'test-token',

      role: 'Student',

      name: 'Test Student',

      email: 'test@gmail.com',

      expiresAt: '2026-12-01T12:00:00',

    };


    service
      .login(loginRequest)
      .subscribe(response => {

        expect(response).toEqual(
          loginResponse,
        );

      });


    const request =
      httpTesting.expectOne(
        `${apiUrl}/login`,
      );


    expect(
      request.request.method,
    ).toBe('POST');


    expect(
      request.request.body,
    ).toEqual(loginRequest);


    request.flush(loginResponse);


    expect(
      tokenService.getToken(),
    ).toBe('test-token');


    expect(
      tokenService.getRole(),
    ).toBe('Student');

  });


  it('should register a student', () => {

    const registerRequest: RegisterStudentRequest = {

      name: 'Test Student',

      email: 'test@gmail.com',

      password: 'Password123',

      department: 'CSE',

      age: 21,

      cgpa: 8.5,

    };


    const response: ApiMessage = {

      message: 'Registration successful',

    };


    service
      .register(registerRequest)
      .subscribe(result => {

        expect(result).toEqual(
          response,
        );

      });


    const request =
      httpTesting.expectOne(
        `${apiUrl}/register`,
      );


    expect(
      request.request.method,
    ).toBe('POST');


    expect(
      request.request.body,
    ).toEqual(registerRequest);


    request.flush(response);

  });


  it('should logout and remove the token', () => {

    tokenService.setToken('test-token');

    expect(
      tokenService.getToken(),
    ).toBe('test-token');


    service.logout();


    expect(
      tokenService.getToken(),
    ).toBeNull();

  });

});