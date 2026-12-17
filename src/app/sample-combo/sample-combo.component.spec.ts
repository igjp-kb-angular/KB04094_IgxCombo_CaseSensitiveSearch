import { async, TestBed, ComponentFixture } from '@angular/core/testing';
import { NoopAnimationsModule } from '@angular/platform-browser/animations';
import { SampleComboComponent } from './sample-combo.component';
import { IgxComboModule } from 'igniteui-angular';

describe('SampleComboComponent', () => {
  let component: SampleComboComponent;
  let fixture: ComponentFixture<SampleComboComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [SampleComboComponent],
      imports: [ IgxComboModule, NoopAnimationsModule]
    })
      .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(SampleComboComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
