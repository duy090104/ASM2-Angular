
import { Component } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { Event } from '../../services/event';
import { Router, RouterLink } from '@angular/router';

@Component({
  selector: 'app-event-add',
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './event-add.html',
  styleUrl: './event-add.css',
})
export class EventAdd {
  eventForm: FormGroup;

  constructor(
    private fb: FormBuilder,
    private eventService: Event,
    private router: Router
  ) {
    this.eventForm = this.fb.group({
      name: '',
      time: '',
      status: true,
      image: '',
      type: ''
    });
  }

  onSubmit() {
    const data = {
      ...this.eventForm.value,
      time: new Date(this.eventForm.value.time).getTime() / 1000
    };

    this.eventService.createEvent(data).subscribe(() => {
      alert('Thêm sự kiện thành công!');
      this.router.navigate(['/events']);
    });
  }
}
