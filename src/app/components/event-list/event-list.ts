import { Component, OnInit, signal } from '@angular/core';
import {IEvent, Event} from '../../services/event'
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-event-list',
  imports: [CommonModule, RouterLink],
  templateUrl: './event-list.html',
  styleUrl: './event-list.css',
})
export class EventList implements OnInit {
   constructor (
    private eventService : Event
   ){}
  ngOnInit(){
    this.loadEvents();
   }
   events = signal<IEvent[]> ([]);

   loadEvents(){
    this.eventService.fetchEvents().subscribe((data)=>{
      this.events.set(data);
    });
   }
   deleteEvent(id:number){
    if(confirm('ban co muon xoa khong?')){
      this.eventService.deleteEvent(id).subscribe(()=>{
        alert('xoa thanh cong');
        this.loadEvents();
      })
    }
   }
   
}
