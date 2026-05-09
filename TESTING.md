# Everyday Market App - Testing Document

## Test Information

- **Student Name**: [Olabisi Afolabi]
- **Date**: May 10, 2026
- **Browser**: Chrome
- **Angular Version**: 17.3.17

## Screenshots

### Screenshot 1: Main Application View

![Main App](screenshot1.png)
*Figure 1: Everyday Market App showing header and 5 categories*

### Screenshot 2: Alert Popup When Clicking Category

![Alert Popup](screenshot2.png)
*Figure 2: Alert displayed when clicking "Fresh Fruits" category*

## Test Steps Performed

| Test # | Test Description | Expected Result | Actual Result | Status |
|--------|-----------------|----------------|---------------|--------|
| 1 | Run `ng serve` and open browser | App loads at localhost:4200 | App loaded successfully | ✅ PASS |
| 2 | Verify header displays correctly | Shows title with name and images | Header displays properly | ✅ PASS |
| 3 | Verify all 5 categories visible | 5 category cards in grid layout | All 5 categories visible | ✅ PASS |
| 4 | Click "Fresh Fruits" category | Alert shows "You selected: Fresh Fruits" | Alert appeared correctly | ✅ PASS |
| 5 | Click "Vegetables" category | Alert shows "You selected: Vegetables" | Alert appeared correctly | ✅ PASS |
| 6 | Click "Dairy Products" category | Alert shows "You selected: Dairy Products" | Alert appeared correctly | ✅ PASS |
| 7 | Click "Bakery Items" category | Alert shows "You selected: Bakery Items" | Alert appeared correctly | ✅ PASS |
| 8 | Click "Beverages" category | Alert shows "You selected: Beverages" | Alert appeared correctly | ✅ PASS |
| 9 | Test hover effect on category cards | Card lifts up and shows arrow | Hover effect works | ✅ PASS |
| 10 | Test responsive design | Grid adjusts on smaller screen | Responsive layout works | ✅ PASS |
| 11 | Check browser console for errors | No red error messages | Console is clean | ✅ PASS |

## Commands Used for Testing

```bash
# Check Node version
node --version
# Output: v20.18.0

# Check Angular version
ng version
# Output: Angular CLI: 17.3.17

# Install dependencies
npm install

# Start development server
ng serve

# Application running at: http://localhost:4200
