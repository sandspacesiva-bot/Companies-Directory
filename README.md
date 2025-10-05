# Companies Directory - React Frontend

A simple React JavaScript application that displays a directory of companies with filtering and pagination features.

## Features

- **Company List**: Display companies in a clean card layout
- **Search**: Search companies by name, industry, location, or description
- **Filtering**: Filter by industry, location, and company size
- **Pagination**: Navigate through companies with pagination
- **Responsive Design**: Works on desktop and mobile devices
- **Bootstrap**: Responsive and clean UI components

## Technologies Used

- React 19.2.0
- Bootstrap 5.3.3
- React-Bootstrap 2.10.0
- JavaScript (ES6+)
- HTML5 & CSS3

## Project Structure

```
src/
├── App.jsx              # Main application component
├── CompanyCard.js       # Individual company card component
├── Filter.js           # Filter controls component
├── data/
│   └── mockCompanies.js # Company data (12 companies)
├── index.jsx           # Application entry point
├── App.test.jsx        # Basic component test
└── setupTests.js       # Test environment setup
```

## Getting Started

1. Install dependencies:
   ```bash
   npm install
   ```

2. Start the development server:
   ```bash
   npm start
   ```

3. Open [http://localhost:3000](http://localhost:3000) to view it in the browser.

## How to Use

1. **Search**: Use the search box to find companies by name, industry, location, or description
2. **Filter**: Use the dropdown menus to filter by industry, location, or company size
3. **Navigate**: Use pagination to browse through all companies
4. **View Details**: Each company card shows key information including industry, location, size, and description

## Sample Data

The application includes 12 sample companies across various industries:
- Technology
- Energy
- Healthcare
- Finance
- Education
- Retail
- Agriculture
- Media
- Logistics
- Cybersecurity
- Food & Beverage
- Automotive

]