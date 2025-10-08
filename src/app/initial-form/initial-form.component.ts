import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup } from '@angular/forms';

@Component({
  selector: 'app-initial-form',
  standalone: false,
  templateUrl: './initial-form.component.html',
  styleUrl: './initial-form.component.css'
})
export class InitialFormComponent implements OnInit{


  //Form controls for website form mirroring
  orderForm: FormGroup = new FormGroup({
    inquiryDate: new FormControl(Date),
    name: new FormControl(""),
    orderedBy: new FormControl(""),
    address: new FormControl(""),
    city: new FormControl(""),
    state: new FormControl(""),
    zipCode: new FormControl(),
    phoneNumber: new FormControl("000-000-0000"),
    projectName: new FormControl(""),
    jobNumber: new FormControl(0),
    homeModel: new FormControl(""),
  });

  //Current date in EST
  //currentDate: Date = Date

  ngOnInit(): void {
    
  }
}
