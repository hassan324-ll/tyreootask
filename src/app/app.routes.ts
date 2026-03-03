import { Routes } from '@angular/router';
import { Navbar } from './components/navbar/navbar';
import { BookJob } from './components/book-job/book-job';

export const routes: Routes = [
    {
      path: '',
      component: BookJob
    },
    {
      path: 'book-job',
      component: BookJob
    }
   
];
