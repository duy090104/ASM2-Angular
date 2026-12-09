import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

const API ="http://localhost:3000/";
export interface IEvent{
  id: number;
  name:string;
  time:number;
  status:boolean;
  image:string;
  type:string;
}
@Injectable({
  providedIn: 'root',
})

export class Event {
  constructor(
    private http: HttpClient
  ){}
  fetchEvents(): Observable<IEvent[]>{
    return this.http.get<IEvent[]>(API+"events");
  }
  getEventById(id:number): Observable<IEvent>{
    return this.http.get<IEvent>(API+"events/" +id);
  }
  createEvent(event:Omit<IEvent,'id'>): Observable<IEvent>{
    return this.http.post<IEvent>(API+"events",event);
  }
  updateEvent(event:Omit<IEvent,'id'>, id:number): Observable<IEvent>{
    return this.http.put<IEvent>(API+"events/" +id,event);
  }
  deleteEvent(id:number): Observable<IEvent>{
    return this.http.delete<IEvent>(API+"events/" +id);
  }
}
