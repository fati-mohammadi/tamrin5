import { Injectable } from '@angular/core';
import { membersItem } from './members-page';
import { BaseCRUDService } from '../../+shared/+base/base-service';

@Injectable({
  providedIn: 'root',
})
export class MembersService extends BaseCRUDService<membersItem> {
  override data: membersItem[] = [
      { id: 1, name: 'مهسا ', family: 'احمدی', code: 3859621475, phone: 935864215, },
      { id: 2, name: 'علی ', family: 'موسوی  ', code: 38965421056, phone:986253147 },
      { id: 3, name: 'مریم ', family: 'حسینی ', code: 38965420169, phone:9183081838},
      { id: 4, name: 'سیما', family: 'مهرابی ', code: 39520678942, phone:9021674339 },
      { id: 5, name: 'زهرا ', family: ' ملکی', code: 398562145628, phone:9123046985 }  
    ];
    override edit(destination: membersItem, sourse: membersItem): void {
      destination.family=sourse.family;
      destination.name=sourse.name;
      destination.phone=sourse.phone;
      destination.code=sourse.code;
    }
  
}
