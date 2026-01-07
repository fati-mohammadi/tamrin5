import { Thing } from "./base-thing";

export class BaseCRUDService<T extends Thing>{
     remove(item:T) {
        this.data=this.data.filter(m=>m.id!=item.id);
      }
      protected data: T[] = [ ];
      list() {
        return [...this.data];
      }
      add(item: T) {
        item.id=Math.max(...this.data.map(m=>Number(m.id)))+1;
    
        this.data.push(item);
      }
      update(item:T){
         const index=this.data.findIndex(b=>b.id==item.id);
         if(index!=-1){
          this.edit(this.data[index],item)
         }
      }
      edit(destination:T,sourse:T){

      }
    }
        //  this.data[index].title=item.title;
        //   this.data[index].writer=item.writer;
        //   this.data[index].publisher=item.publisher;
        //   this.data[index].price=item.price;
        //   this.data[index].img=item.img;
   

