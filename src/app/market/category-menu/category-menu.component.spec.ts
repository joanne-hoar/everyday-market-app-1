/// <reference types="jasmine" />
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { CategoryMenuComponent } from './category-menu.component';
import { CategoryMenuItemComponent } from '../category-menu-item/category-menu-item.component';

describe('CategoryMenuComponent', () => {
  let component: CategoryMenuComponent;
  let fixture: ComponentFixture<CategoryMenuComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CategoryMenuComponent, CategoryMenuItemComponent]
    }).compileComponents();

    fixture = TestBed.createComponent(CategoryMenuComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
