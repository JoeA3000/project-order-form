import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  standalone: false,
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'calculator-new';

  arrayToTestDirective: number[] = [1,2,3,4,5];
  
}
