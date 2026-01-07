import { Injectable } from '@angular/core';
import { BookItem } from './book-page';
import { BaseCRUDService } from '../../+shared/+base/base-service';

@Injectable({
  providedIn: 'root',
})
export class BooksService extends BaseCRUDService<BookItem> {
  override data: BookItem[] = [
    { id: 1, title: 'کیمیاگر', writer: 'پائولوکوئیلو', publisher: 'حسین نعیمی', price: 280000, img: "/images/1.jpg" },
    { id: 2, title: 'هری پاتر', writer: 'جی کی رولینگ', publisher: 'فهیمه شاه محمدی', price: 200000, img: '/images/2.jpg' },
    { id: 3, title: 'معجزه شکرگزاری', writer: 'راندا برن', publisher: 'الهام امیری زاده', price: 340000, img: '/images/3.jpg' },
    { id: 4, title: 'تکه هایی از یک کل منسجم', writer: 'پونه مقیمی', publisher: 'رضا احدی', price: 860000, img: '/images/4.jpg' },
    { id: 5, title: 'کتابخانه نیمه شب', writer: 'مت هیگ', publisher: 'محمد نورانی', price: 950000, img: '/images/5.jpg' },
    { id: 6, title: '  سفر به پاریس', writer: 'جوجو مویز', publisher: 'میلاد عباسی', price: 740000, img: '/images/6.jpg' },
    { id: 7, title: '  شازده کوچولو', writer: 'کاترین وودز', publisher: 'میثم احمدی', price: 250000, img: '/images/7.jpg' },
    { id: 8, title: '  سفر به فضا', writer: 'محیا اسدی', publisher: 'علی امینی', price: 360000, img: '/images/8.jpg' },


  ];
      override edit(destination: BookItem, sourse: BookItem): void {
        destination.price=sourse.price;
        destination.publisher=sourse.publisher;
        destination.img=sourse.img;
        destination.title=sourse.title;
        destination.writer=sourse.writer;
      }
  
  }


