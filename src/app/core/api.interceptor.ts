// src/app/core/api.interceptor.ts
import { HttpInterceptorFn, HttpResponse, HttpErrorResponse } from '@angular/common/http';
import { map, catchError } from 'rxjs/operators';
import { throwError } from 'rxjs';

export const apiInterceptor: HttpInterceptorFn = (req, next) => {
  return next(req).pipe(
    map(event => {
      if (event instanceof HttpResponse) {
        const body = event.body;
        // If backend returns { code, message, data } -> unwrap to return only data
        if (body && typeof body === 'object' && 'data' in body && 'message' in body) {
          return event.clone({ body: (body as any).data });
        }
      }
      return event;
    }),
    catchError((err: HttpErrorResponse) => {
      // Normalize error message returned by backend
      const backend = err.error;
      let msg = 'Request failed';
      if (backend) {
        if (typeof backend === 'string') msg = backend;
        else if (backend?.message) msg = Array.isArray(backend.message) ? backend.message.join(', ') : backend.message;
        else msg = JSON.stringify(backend);
      } else msg = err.message;

      return throwError(() => new Error(msg));
    })
  );
};
