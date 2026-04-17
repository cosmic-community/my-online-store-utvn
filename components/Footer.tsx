import Link from 'next/link'

export default function Footer() {
  return (
    <footer className="bg-card border-t border-border mt-16">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <span className="text-2xl">💻</span>
              <span className="text-xl font-bold">
                <span className="text-primary">PC</span> Parts Pro
              </span>
            </div>
            <p className="text-muted text-sm">Premium PC components for gaming and professional builds.</p>
          </div>

          <div>
            <h3 className="font-semibold mb-4">Shop</h3>
            <ul className="space-y-2 text-sm">
              <li><Link href="/products" className="text-muted hover:text-primary">All Products</Link></li>
              <li><Link href="/categories" className="text-muted hover:text-primary">Categories</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-4">Company</h3>
            <ul className="space-y-2 text-sm">
              <li><Link href="/reviews" className="text-muted hover:text-primary">Reviews</Link></li>
              <li><a href="#" className="text-muted hover:text-primary">About Us</a></li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-4">Support</h3>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="text-muted hover:text-primary">Contact</a></li>
              <li><a href="#" className="text-muted hover:text-primary">Shipping</a></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-border mt-8 pt-8 text-center text-sm text-muted">
          <p>&copy; {new Date().getFullYear()} PC Parts Pro. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}