import { BaseCRUDService } from "./base-service";
import { Thing } from "./base-thing";

export class BaseCRUDPage<T extends Thing> {
  action: string | undefined;
  state: string = 'list';
  data: T[] = [];
  item: T = {} as T;
  dataService!: BaseCRUDService<T>;

  save() {
    if (this.action === 'add') {
      this.dataService.add(this.item);
    } else if (this.action === 'edit') {
      this.dataService.update(this.item);
    } else if (this.action === 'remove') {
      this.dataService.remove(this.item);
    }
    this.dataRefresh();
    this.state = 'list';
  }

  dataRefresh(): void {
    this.data = this.dataService.list();
  }

  add() {
    this.addprepair();
    this.state = 'form';      
    this.action = 'add';
  }

  addprepair() {
  }

  edit(i: T) {
    this.state = 'form';
    this.item = { ...i };
    this.action = 'edit';
  }

  cancel() { 
    this.state = 'list';
  }

  remove(i: T) {
    this.state = 'form';
    this.item = { ...i };
    this.action = 'remove';
  }
}