import { HttpInterceptorFn } from '@angular/common/http';

export const authInterceptor: HttpInterceptorFn = (req, next) => {

  if (typeof window === 'undefined') {
    return next(req);
  }

  const username = sessionStorage.getItem('username');
  const password = sessionStorage.getItem('password');

  if (username && password) {

    const authHeader = 'Basic ' + btoa(username + ':' + password);

    const cloned = req.clone({
      setHeaders: {
        Authorization: authHeader
      }
    });

    return next(cloned);
  }

  return next(req);
};