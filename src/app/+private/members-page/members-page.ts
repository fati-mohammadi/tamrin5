import { Component, inject, OnInit } from '@angular/core';
import {  MembersService } from './members-service';
import { FormsModule } from '@angular/forms';
import { Thing } from '../../+shared/+base/base-thing';
import { BaseCRUDPage } from '../../+shared/+base/base-page';
import { BaseCrudComponent, column } from "../../+shared/+base/base-crud-component/base-crud-component";

@Component({
  selector: 'app-members-page',
  imports: [FormsModule, BaseCrudComponent],
  templateUrl: './members-page.html',
  styleUrl: './members-page.css',
})
export class MembersPage extends BaseCRUDPage<membersItem> implements OnInit {
  members: membersItem | undefined;

  ngOnInit(): void {
    this.dataRefresh();
  }
  override dataRefresh() {
    throw new Error('Method not implemented.');
  }

  override dataService = inject(MembersService);
  override addprepair(): void {
    this.item={
      name:'',
      family:'',
      code:0,
      phone:0,
    }
  }
  columns:column[]=[
    {field:'id',title:'شناسه'},
    {field:'name',title:'نام'},
    {field:'family',title:'نام خانوادگی'},
    {field:'code',title:'کد ملی'},
    {field:'phone',title:'شماره تماس'}
  ]
}
export interface membersItem extends Thing {
  name: string;
  family: string;
  code: number;
  phone: number;
}