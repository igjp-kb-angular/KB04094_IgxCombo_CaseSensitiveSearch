import { ChangeDetectionStrategy, Component } from '@angular/core';
import {
  IgxComboComponent,
  IgxComboFooterDirective,
  IgxComboHeaderDirective,
  IgxComboItemDirective,
} from '@infragistics/igniteui-angular/combo';
import { localData } from './local-data';

@Component({
  selector: 'app-home',
  templateUrl: './home.html',
  styleUrl: './home.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [IgxComboComponent, IgxComboItemDirective, IgxComboHeaderDirective, IgxComboFooterDirective],
})
export class Home {
  protected readonly localData = localData;
}
