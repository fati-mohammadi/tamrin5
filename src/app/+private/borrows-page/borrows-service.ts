import { Injectable } from '@angular/core';
import { BaseCRUDService } from '../../+shared/+base/base-service';
import { borrowItem } from './borrows-page';
import { Title } from '@angular/platform-browser';

@Injectable({
  providedIn: 'root',
})
export class BorrowsService extends BaseCRUDService<borrowItem> {
   override data=[
  ]
}
