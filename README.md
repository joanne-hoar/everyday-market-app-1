# Everyday Market App

This is my submission for **Assignment 1: Front-End Frameworks – Everyday Market App (Angular 17+)**.  
It demonstrates standalone components, `@Input/@Output` event emitters, and modern control flow (`@for`).

## Features Implemented

- ✅ **HeaderComponent** (shared) – displays my name and custom images.
- ✅ **ProductsPageComponent** (market) – contains hard-coded list of **5 categories** (things I like).
- ✅ **CategoryMenuComponent** – uses `@Input` to receive categories and `@for` to render multiple items.
- ✅ **CategoryMenuItemComponent** – uses `@Output` + `EventEmitter` to send click events upward.
- ✅ **Alert on selection** – parent component shows an alert with the chosen category name.

## My 5 Categories

| ID | Name | Description |
|----|------|-------------|
| 1 | Fresh Fruits | Organic and fresh fruits |
| 2 | Vegetables | Farm fresh vegetables |
| 3 | Dairy Products | Milk, cheese, and eggs |
| 4 | Bakery Items | Fresh bread and pastries |
| 5 | Beverages | Juices, sodas, and more |

## How to Run the App

```bash
# 1. Install dependencies (if needed)
npm install

# 2. Start the development server
ng serve

# 3. Open your browser at http://localhost:4200

Project Structure

src/app/
├── shared/header/           # global header component
├── market/
│   ├── products-page/       # parent (holds categoryList)
│   ├── category-menu/       # container (@Input, @for)
│   ├── category-menu-item/  # child (@Output)
│   └── models/category.ts   # Category interface
└── app.component.html       # layout (header + main + footer)

Technologies Used
Angular 17.3.17 (standalone components, no NgModules)

Angular CLI 17

TypeScript

CSS (grid layout, hover effects)

Testing Instructions
Run ng serve to start the application

Navigate to http://localhost:4200

Verify the header displays correctly with your name

Check that all 5 categories are visible in a grid layout

Click on any category card

Verify an alert appears showing the category name you selected

Development server (Angular CLI reference)
Run ng serve for a dev server. Navigate to http://localhost:4200/.
The app will automatically reload if you change any source files.

Build
Run ng build to build the project. The build artifacts will be stored in the dist/ directory.

AI Assistance Documentation
[If you used AI, document it here, e.g.:]

Used AI to help understand @for syntax and file tructure

AI assisted with debugging @Input property binding

All code was written and understood by myself

Issues Found and Resolved
Node.js version compatibility (resolved by installing Node 20.18.0) because i initially install the most recent

Angular CLI installation (resolved by global install)

Conclusion
All features of the Everyday Market App are working as required by the assignment.


