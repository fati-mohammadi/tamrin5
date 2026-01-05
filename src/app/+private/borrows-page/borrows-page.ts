import { Component, OnInit } from '@angular/core';
import { Thing } from '../../+shared/+base/base-thing';
import { BookItem } from '../book-page/book-page';
import { membersItem } from '../members-page/members-page';
import { BaseCRUDPage } from '../../+shared/+base/base-page';

@Component({
  selector: 'app-borrows-page',
  imports: [],
  templateUrl: './borrows-page.html',
  styleUrl: './borrows-page.css',
})
export class BorrowsPage extends BaseCRUDPage<borrowItem> implements OnInit {
  ngOnInit(): void {
    this.dataRefrsh();
  }
  override data=[
    
  ]
}

export interface borrowItem extends Thing{
  borrowDate:Date;
  returnDate?:Date;
  book:BookItem;
  member:membersItem;
}
