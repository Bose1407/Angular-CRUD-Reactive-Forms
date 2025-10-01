import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-reactive-form-ex',
  imports: [ReactiveFormsModule,CommonModule],
  templateUrl: './reactive-form-ex.html',
  styleUrl: './reactive-form-ex.css'
})
export class ReactiveFormEx {

  form = new FormGroup({
    name: new FormControl(''),
    email: new FormControl(''),
    password: new FormControl('')
  });

  onSubmit(){
    console.log(this.form.value);
  }

}
