import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  standalone: true,
  selector: 'app-student',
  imports: [FormsModule],
  templateUrl: './student.component.html',
  styleUrls: ['./student.component.css']
})
export class StudentComponent {

  student = {
    name: 'Mamatha',
    age: 21,
    course: 'Angular',
    marks: 75
  };

  submit() {
    alert('Student details submitted!');
  }
}
