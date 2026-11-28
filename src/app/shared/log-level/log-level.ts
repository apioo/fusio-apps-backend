import {Component, input} from '@angular/core';

@Component({
  selector: 'app-log-level',
  imports: [],
  templateUrl: './log-level.html',
  styleUrl: './log-level.css',
})
export class LogLevel {

  level = input.required<number|undefined>();

}
