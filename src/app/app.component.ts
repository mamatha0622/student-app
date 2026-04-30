import { Component, signal } from '@angular/core';
import { StudentComponent } from './student/student.component';

@Component({
  standalone: true,
  selector: 'app-root',
  imports: [StudentComponent],
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class AppComponent {
  protected readonly title = signal('student-app');
}
