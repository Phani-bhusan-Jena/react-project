# Paradise Nursery Shopping Application

A beautiful, responsive e-commerce application for a plant nursery built with React, TypeScript, and Tailwind CSS.

## Features

### Landing Page
- Beautiful hero section with botanical garden background
- Company information and description
- "Get Started" button linking to the product listing page

### Product Listing Page
- 9 houseplants organized into 4 categories:
  - Indoor Plants (Monstera, Snake Plant, Fiddle Leaf Fig)
  - Aromatic Plants (Lavender, Rosemary)
  - Flowering Plants (Peace Lily, Orchid)
  - Succulents (Aloe Vera, Jade Plant)
- Category filter buttons to browse by plant type
- Each plant card displays:
  - Professional product image
  - Plant name and category
  - Description
  - Price
  - "Add to Cart" button
- Header with shopping cart icon showing dynamic item count
- Navigation between pages

### Shopping Cart Page
- Display all items in cart with thumbnails
- Shows unit price and total price for each plant type
- Quantity controls (increase/decrease buttons)
- Delete button for each item
- Prominent display of:
  - Total number of items
  - Total cost
  - Continue Shopping button
  - Checkout button
- Empty cart state with link back to products
- Responsive design for all screen sizes

## Technology Stack

- **React** - UI library
- **TypeScript** - Type safety
- **Tailwind CSS** - Styling with custom design system
- **React Router** - Navigation
- **Lucide React** - Icons
- **Shadcn/ui** - UI components
- **Sonner** - Toast notifications
- **Context API** - State management
- **Local Storage** - Cart persistence

## Design System

The application features a nature-inspired design system with:
- Green color palette (HSL-based)
- Smooth animations and transitions
- Responsive layouts
- Card shadows and hover effects
- Professional typography
- Accessible color contrast

## Getting Started

1. Clone the repository
2. Install dependencies: `npm install`
3. Run the development server: `npm run dev`
4. Open your browser to the local development URL

## Project Structure

```
src/
├── assets/          # Plant images
├── components/      # Reusable components
│   ├── Header.tsx
│   ├── PlantCard.tsx
│   └── ui/         # Shadcn components
├── contexts/       # React Context
│   └── CartContext.tsx
├── data/           # Plant data
│   └── plants.ts
├── pages/          # Page components
│   ├── Landing.tsx
│   ├── Products.tsx
│   ├── Cart.tsx
│   └── NotFound.tsx
└── App.tsx         # Main app component
```

## Features Implementation

✅ Landing page with hero section and company info
✅ Product listing with 9 plants in 4 categories
✅ Category filtering
✅ Shopping cart with full CRUD operations
✅ Dynamic cart icon with item count
✅ Quantity controls (increase/decrease)
✅ Remove items from cart
✅ Total price calculation
✅ Persistent cart (localStorage)
✅ Toast notifications for user feedback
✅ Responsive design
✅ Professional product images
✅ Clean navigation between pages

## Made with Lovable

This project was created using [Lovable](https://lovable.dev), an AI-powered web development platform.
