import { Component, EventEmitter, input, Input, Output, output } from '@angular/core';
import { EventDispatcher } from '@angular/core/primitives/event-dispatch';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'my-crud',
  imports: [FormsModule],
  templateUrl: './base-crud-component.html',
  styleUrl: './base-crud-component.css',
})
export class BaseCrudComponent {
[x: string]: any;
  @Input() myaction:string='list';
  @Output() onAdd=new EventEmitter;
  @Output() oncancel=new EventEmitter;
  @Input() columns:column[]=[];
  @Input() data:any[]=[];
  @Output() onEdit=new EventEmitter<any>;
  @Output() onRemove=new EventEmitter<any>;
  @Output() onSave=new EventEmitter;
}
export interface column{
  title:string;
  field:string;
}