# Shopping Frontend

This is a shopping website frontend built with React and TypeScript. The application allows users to browse products, add them to a cart, and proceed to checkout.

## Project Structure

```
shopping-frontend
├── public
│   └── index.html          # Main HTML file
├── src
│   ├── index.tsx          # Entry point for the React application
│   ├── App.tsx            # Main App component
│   ├── components          # Reusable components
│   │   ├── Header.tsx     # Header component
│   │   ├── Footer.tsx     # Footer component
│   │   └── ProductCard.tsx # Product card component
│   ├── pages              # Application pages
│   │   ├── Home.tsx       # Home page
│   │   ├── Product.tsx    # Product detail page
│   │   ├── Cart.tsx       # Shopping cart page
│   │   └── Checkout.tsx    # Checkout page
│   ├── hooks              # Custom hooks
│   │   └── useCart.ts     # Hook for managing cart state
│   ├── contexts           # Context API for state management
│   │   └── CartContext.tsx # Cart context
│   ├── services           # API service functions
│   │   └── api.ts         # API calls
│   ├── store              # Global state management
│   │   └── index.ts       # Store setup
│   ├── styles             # CSS styles
│   │   ├── globals.css     # Global styles
│   │   └── components.css   # Component-specific styles
│   ├── types              # TypeScript types
│   │   └── index.d.ts     # Type definitions
│   └── utils              # Utility functions
│       └── formatCurrency.ts # Currency formatting function
├── package.json           # NPM configuration
├── tsconfig.json          # TypeScript configuration
├── vite.config.ts         # Vite configuration
├── .gitignore             # Git ignore file
└── README.md              # Project documentation
```

## Getting Started

To get started with the project, follow these steps:

1. Clone the repository:
   ```
   git clone <repository-url>
   ```

2. Navigate to the project directory:
   ```
   cd shopping-frontend
   ```

3. Install the dependencies:
   ```
   npm install
   ```

4. Start the development server:
   ```
   npm run dev
   ```

5. Open your browser and go to `http://localhost:3000` to view the application.

## Features

- Browse products and view details
- Add products to the shopping cart
- View and manage items in the cart
- Checkout process with payment and shipping information

## Contributing

Contributions are welcome! Please open an issue or submit a pull request for any improvements or bug fixes.

## License

This project is licensed under the MIT License. See the LICENSE file for details.