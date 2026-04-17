import Link from 'next/link'

export default function Header() {
  return (
    <header className="sticky top-0 z-40 bg-background/80 backdrop-blur-md border-b border-border">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <Link href="/" className="flex items-center gap-2">
            <span className="text-2xl">💻</span>
            <span className="text-xl font-bold">
              <span className="text-primary">PC</span> Parts Pro
            </span>
          </Link>

          <nav className="hidden md:flex items-center gap-8">
            <Link href="/" className="hover:text-primary transition-colors">Home</Link>
            <Link href="/products" className="hover:text-primary transition-colors">Products</Link>
            <Link href="/categories" className="hover:text-primary transition-colors">Categories</Link>
            <Link href="/reviews" className="hover:text-primary transition-colors">Reviews</Link>
          </nav>

          <Link href="/products" className="btn-primary text-sm">
            Shop Now
          </Link>
        </div>
      </div>
    </header>
  )
}