 import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-default-pipe',
  templateUrl: './default-pipe.component.html',
  styleUrls: ['./default-pipe.component.scss']
})
export class DefaultPipeComponent implements OnInit {
  
  constructor() { }

  ngOnInit(): void {
  }


  user = {
  name: 'varsha',
  salary: 55000,
  bonus: 5000,
  joinDate: new Date('2022-06-15'),
  lastLogin: new Date(),
  performance: 0.87,
  department: 'angular development',
  country: 'India'
};

}
