import { Injectable, NestInterceptor, ExecutionContext, CallHandler, Req } from '@nestjs/common';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';

@Injectable()
export class AppInterceptor implements NestInterceptor {



intercept(context:ExecutionContext, next:CallHandler): Observable<any> {
    const ctx = context.switchToHttp();
    const request = ctx.getRequest();
    if (request.body) {
        request.body.name = "this is the name";
        request.body.age = 20;
    }
    return next.handle().pipe(map(data => {
        // You can modify the response data here if needed
       data = 'data from interceptor';
        return data;
    }));
    // Instead of mutating the request body directly, modify the response data
}


/*   intercept(context: ExecutionContext, next: any): Observable<any> {
    console.log('Before...');
    return next.handle().pipe(
      map((data) => {
        console.log('After...');
        return data;
      }),
    );
  } */


}





































