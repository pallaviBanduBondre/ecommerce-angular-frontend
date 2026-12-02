import { HttpClient } from '@angular/common/http';
import { Injectable, signal, computed } from '@angular/core';
import { Observable } from 'rxjs/internal/Observable';
import { tap } from 'rxjs/internal/operators/tap';

export interface LoginRequest {
  email : string;
  password : string;
}

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  private readonly apiUrl = "http://localhost:8080/api/auth";
  // Private writable signal
  private readonly tokenSignal = signal<string | null>(null);

  // Public readonly signal
  readonly token = this.tokenSignal.asReadonly();

  // Derived authentication state
  readonly isLoggedIn = computed(() => {
    const token = this.tokenSignal();

    if(!token){
      return false;
    }

    try{
      const payloadPart = token.split('.')[1];
      const base64 = payloadPart.replace(/-/g, '+')
                         .replace(/_/g, '/');

                         const payload = JSON.parse(atob(base64));

      return typeof payload.exp === 'number' && payload.exp * 1000 > Date.now();                   
    } catch {
      return false;
    }
  })

  constructor(private http: HttpClient) { }

  login(email:string, password:string):Observable<string>{
    const request: LoginRequest={
      email:email,
      password:password
    };
    return this.http.post(`${this.apiUrl}/login`, request,{responseType:'text'}).pipe(
      tap(token =>{
        this.tokenSignal.set(token);
      })
    );
  }

  getToken(): string | null{
    return this.isLoggedIn()? this.tokenSignal():null;
  }
  

  logout(): void{
    this.tokenSignal.set(null);
  }
}
