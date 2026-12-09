
import { Component } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { Event } from '../../services/event';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';

@Component({
  selector: 'app-event-edit',
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './event-edit.html',
  styleUrl: './event-edit.css',
})
export class EventEdit {
  eventForm: FormGroup;
  id: number;

  constructor(
    private fb: FormBuilder,
    private eventService: Event,
    private route: ActivatedRoute,
    private router: Router
  ) {
    this.id = Number(this.route.snapshot.paramMap.get('id'));

    this.eventForm = this.fb.group({
      name: '',
      time: '',
      status: true,
      image: '',
      type: ''
    });

    this.eventService.getEventById(this.id).subscribe((data) => {
      const date = new Date(data.time * 1000);
      date.setMinutes(date.getMinutes() - date.getTimezoneOffset());

      this.eventForm.patchValue({
        ...data,
        time: date.toISOString().slice(0, 16)
      });
    });
  }

  onSubmit() {
    const data = {
      ...this.eventForm.value,
      time: new Date(this.eventForm.value.time).getTime() / 1000
    };

    this.eventService.updateEvent(data, this.id).subscribe(() => {
      alert('Sửa sự kiện thành công!');
      this.router.navigate(['/events']);
    });
  }
}
