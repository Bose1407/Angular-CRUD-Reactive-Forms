import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { PostComponent } from './post/post';
import { ReactiveFormEx } from './reactive-form-ex/reactive-form-ex';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet,PostComponent,ReactiveFormEx],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('CrudExample');
}
