import { Component } from '@angular/core';
import { CategoryMenuComponent } from '../category-menu/category-menu.component';
import { Category } from '../models/category';

@Component({
  selector: 'app-products-page',
  standalone: true,
  imports: [CategoryMenuComponent],
  templateUrl: './products-page.component.html',
  styleUrls: ['./products-page.component.css']
})
export class ProductsPageComponent {
  categoryList: Category[] = [
    { id: 1, name: 'Fresh Fruits', description: 'Organic and fresh fruits' },
    { id: 2, name: 'Vegetables', description: 'Farm fresh vegetables' },
    { id: 3, name: 'Dairy Products', description: 'Milk, cheese, and eggs' },
    { id: 4, name: 'Bakery Items', description: 'Fresh bread and pastries' },
    { id: 5, name: 'Beverages', description: 'Juices, sodas, and more' }
  ];

  onCategorySelected(category: Category): void {
    alert(`You selected: ${category.name}\n${category.description || 'Explore our amazing products!'}`);
  }
}
