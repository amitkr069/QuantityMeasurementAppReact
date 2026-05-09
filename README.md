# Quantity Measurement App React

A modern React application for performing quantity measurements, conversions, and comparisons across multiple measurement categories. This frontend provides an intuitive interface for users to work with different units of measurement including length, weight, temperature, and volume.

## Overview

The Quantity Measurement App is a React-based frontend that connects to a backend API to perform unit conversions, value comparisons, and arithmetic operations on measurements. The application features a clean, organized interface with category-based navigation and a calculation history tracker.

## Features

- Unit Conversion: Convert between different units within the same measurement category
- Value Comparison: Compare two measurements to determine their relationship
- Arithmetic Operations: Perform calculations (addition, subtraction, multiplication, division) with measurements
- Multi-Category Support: Switch between different measurement types including Length, Weight, Temperature, and Volume
- Calculation History: View and track all previous calculations and conversions
- Dynamic Unit Loading: Units are fetched from the backend API on application startup
- Responsive Design: Clean, modern user interface built with SCSS

## Tech Stack

- React 19.2.4 - UI framework
- React DOM 19.2.4 - DOM rendering
- SCSS - Styling
- Node.js and npm - Package management


## Components

**SideBar**: Main navigation component that displays all available measurement categories. Users can switch between categories and toggle between the tools view and history view.

**ConversionCard**: Allows users to convert values from one unit to another within the same measurement category. Features input for value, from-unit selection, to-unit selection, and displays the converted result.

**ComparisonCard**: Enables comparison of two measurements to determine their relationship. Takes two values with their respective units and returns a comparison result (equal to, greater than, less than).

**ArithmeticCard**: Supports arithmetic operations on measurements including addition, subtraction, multiplication, and division. Users select two values with units, choose an operation, and receive the calculated result.

**HistoryView**: Displays a log of all previous calculations, conversions, and comparisons performed in the session.


## API Integration

The application connects to a backend API running on `http://localhost:8080`. The following endpoints are used:

- POST `/api/quantity/convert` - Convert a value from one unit to another
- POST `/api/quantity/compare` - Compare two measurements
- POST `/api/quantity/arithmetic` - Perform arithmetic operations on measurements


## Getting Started

1. Ensure the backend API is running on `http://localhost:8080`
2. Install dependencies: `npm install && cd quantity-measurement-app && npm install`
3. Start development server: `npm run dev`
4. Open browser to the displayed URL
5. Select a measurement category from the sidebar
6. Use the cards to perform conversions, comparisons, or calculations
7. Switch to History view to see previous calculations
