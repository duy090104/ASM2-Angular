import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { tap } from 'rxjs';
const API = "http://localhost:3000/";
interface ILoginPayload{
  email: string;
  password:string;
}
interface IRegisterPayload extends ILoginPayload{}
interface ILoginResponse {
  accessToken: string;
  user :{
    email:string;
    id:number;
  }
}
@Injectable({
  providedIn: 'root',
})
export class Auth {
  constructor(
    private http: HttpClient
  ){}
  login(payload: ILoginPayload) {
    return this.http.post<ILoginResponse>(API + 'login', payload).pipe(tap({
      next: (data) => {
        localStorage.setItem('accessToken', data.accessToken);
      }
    }));
  }
  register(payload: IRegisterPayload) {
    return this.http.post(API + 'register', payload);
  }

  getToken() {
    return localStorage.getItem('accessToken');
  }

  isLoggedIn() {
    return !!this.getToken();
  }
  isAdmin() {
  return localStorage.getItem('email') === 'admin@gmail.com';
}
}
