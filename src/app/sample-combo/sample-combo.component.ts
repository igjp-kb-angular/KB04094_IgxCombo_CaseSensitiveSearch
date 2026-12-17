import { Component, OnInit, ViewChild } from '@angular/core';
import { IgxComboComponent  } from 'igniteui-angular';
import { localData  } from './local-data';

@Component({
  selector: 'app-sample-combo',
  templateUrl: './sample-combo.component.html',
  styleUrls: ['./sample-combo.component.scss']
})

export class SampleComboComponent implements OnInit {

  public localData = localData;

  constructor() { }

  public ngOnInit() { }
}
