import { Component, inject, OnInit } from '@angular/core';
import { BooksService } from './books-service';
import { FormsModule } from '@angular/forms';
import { Action } from 'rxjs/internal/scheduler/Action';
import { Thing } from '../../+shared/+base/base-thing';
import { BaseCRUDPage } from '../../+shared/+base/base-page';
import { BaseCrudComponent, column } from "../../+shared/+base/base-crud-component/base-crud-component";

@Component({
  selector: 'app-book-page',
  imports: [FormsModule, BaseCrudComponent],
  templateUrl: './book-page.html',
  styleUrl: './book-page.css',
})
export class BookPage extends BaseCRUDPage<BookItem> implements OnInit {



  ngOnInit(): void {
    this.dataRefresh();
    this.item={
      img:'',
      publisher:'',
      title:'',
      writer:'',
      price:0,
    };
  }
  override dataRefresh() {
    throw new Error('Method not implemented.');
  }
  override addprepair(): void {
    this.item={
      publisher:'',
      writer:'',
      title:'',
      img:'',
      price:0,
    };
  }
  
  override dataService = inject(BooksService);
  override state: string = 'list';
  columns:column[]=[
    {field:'id',title:'شناسه'},
    {field:'title',title:'عنوان'},
    {field:'writer',title:'نویسنده'},
    {field:'publisher',title:'ناشر'},
    {field:'price',title:'قیمت'},
  ]
}
export interface BookItem extends Thing  {
  title: string;
  writer: string;
  publisher: string;
  price: number;
  img: string;

}