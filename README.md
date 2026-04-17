# PC Parts Pro

![App Preview](https://imgix.cosmicjs.com/1b90ba00-3a8f-11f1-bfe6-41d09b3fa899-autopilot-photo-1527980965255-d3b416303d12-1776452174229.jpeg?w=1200&h=630&fit=crop&auto=format,compress)

A modern, high-performance PC parts store built with Next.js 16 and Cosmic CMS.

## Features

- 🏠 Beautiful homepage with featured products
- 💻 Complete product catalog
- 🏷️ Category browsing
- ⭐ Customer reviews and ratings
- 📱 Fully responsive design
- 🖼️ Optimized images with imgix
- 🎨 Modern dark theme with neon accents

## Clone this Project

Want to create your own version of this project with all the content and structure? Clone this Cosmic bucket and code repository to get started instantly:

[![Clone this Project](https://img.shields.io/badge/Clone%20this%20Project-29abe2?style=for-the-badge&logo=cosmic&logoColor=white)](https://app.cosmicjs.com/projects/new?clone_bucket=69e281f2e8787a5bd2e1a1a0&clone_repository=69e282f7e8787a5bd2e1a1e4)

## Prompts

This application was built using the following prompts to generate the content structure and code:

### Content Model Prompt

> "Create content models for an online store with products (including images, pricing, description, and inventory status), product categories, and customer reviews.
>
> User instructions: build a pc store"

### Code Generation Prompt

> Build a Next.js application for an online business called "My Online Store". The content is managed in Cosmic CMS with the following object types: categories, products, reviews. Create a beautiful, modern, responsive design with a homepage and pages for each content type.
>
> User instructions: build a pc store

The app has been tailored to work with your existing Cosmic content structure.

## Technologies

- Next.js 16
- React 19
- TypeScript
- Tailwind CSS
- Cosmic CMS SDK

## Getting Started

### Prerequisites
- Bun or Node.js 18+
- A Cosmic account

### Installation

```bash
bun install
bun run dev
```

## Cosmic SDK Examples

```typescript
// Fetch all products
const { objects: products } = await cosmic.objects
  .find({ type: 'products' })
  .depth(1)

// Fetch products by category
const { objects } = await cosmic.objects
  .find({ type: 'products', 'metadata.category': categoryId })
  .depth(1)
```

## Cosmic CMS Integration

This app integrates with three Cosmic object types: products, categories, and reviews.

## Deployment Options

Deploy to Vercel or Netlify with environment variables configured.

<!-- README_END -->