import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ActivatedRoute, Router } from '@angular/router';
import { of, throwError } from 'rxjs';

import { Login } from './login';
import { AuthService } from '../../../core/auth/auth.service';

describe('Login', () => {
  let component: Login;
  let fixture: ComponentFixture<Login>;

  let authServiceMock: {
    login: ReturnType<typeof vi.fn>;
  };

  let routerMock: {
    navigate: ReturnType<typeof vi.fn>;
  };

  beforeEach(async () => {
    authServiceMock = {
      login: vi.fn()
    };

    routerMock = {
      navigate: vi.fn()
    };

    await TestBed.configureTestingModule({
      imports: [Login],
      providers: [
        {
          provide: AuthService,
          useValue: authServiceMock
        },
        {
          provide: Router,
          useValue: routerMock
        },
        {
          provide: ActivatedRoute,
          useValue: {}
        }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(Login);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should initialize login request with empty values', () => {
    expect(component.loginRequest.email).toBe('');
    expect(component.loginRequest.password).toBe('');
    expect(component.isLoading).toBe(false);
    expect(component.errorMessage).toBe('');
  });

  it('should navigate administrator to admin dashboard after successful login', () => {
    authServiceMock.login.mockReturnValue(
      of({
        role: 'Administrator'
      })
    );

    component.loginRequest = {
      email: 'admin@test.com',
      password: 'password'
    };

    component.onLogin();

    expect(authServiceMock.login).toHaveBeenCalledWith({
      email: 'admin@test.com',
      password: 'password'
    });

    expect(component.isLoading).toBe(false);

    expect(routerMock.navigate).toHaveBeenCalledWith([
      '/admin/dashboard'
    ]);
  });

  it('should navigate student to student dashboard after successful login', () => {
    authServiceMock.login.mockReturnValue(
      of({
        role: 'Student'
      })
    );

    component.onLogin();

    expect(component.isLoading).toBe(false);

    expect(routerMock.navigate).toHaveBeenCalledWith([
      '/student/dashboard'
    ]);
  });

  it('should show detail error message when login fails', () => {
    authServiceMock.login.mockReturnValue(
      throwError(() => ({
        error: {
          detail: 'Invalid email or password'
        }
      }))
    );

    component.onLogin();

    expect(component.errorMessage).toBe(
      'Invalid email or password'
    );

    expect(component.isLoading).toBe(false);
  });

  it('should show message error when detail is not available', () => {
    authServiceMock.login.mockReturnValue(
      throwError(() => ({
        error: {
          message: 'Login failed'
        }
      }))
    );

    component.onLogin();

    expect(component.errorMessage).toBe('Login failed');
    expect(component.isLoading).toBe(false);
  });

  it('should show default error message when no error message is available', () => {
    authServiceMock.login.mockReturnValue(
      throwError(() => ({
        error: {}
      }))
    );

    component.onLogin();

    expect(component.errorMessage).toBe(
      'Something went wrong. Please try again.'
    );

    expect(component.isLoading).toBe(false);
  });

  it('should clear previous error before login', () => {
    authServiceMock.login.mockReturnValue(
      of({
        role: 'Student'
      })
    );

    component.errorMessage = 'Previous error';

    component.onLogin();

    expect(component.errorMessage).toBe('');
    expect(component.isLoading).toBe(false);
  });
});