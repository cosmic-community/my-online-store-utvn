import Link from 'next/link'
import { Category } from '@/types'
import { getMetafieldValue } from '@/lib/cosmic'

export default function CategoryCard({ category }: { category: Category }) {
  const name = getMetafieldValue(category.metadata?.name) || category.title
  const description = getMetafieldValue(category.metadata?.description)
  const image = category.metadata?.category_image

  return (
    <Link href={`/categories/${category.slug}`} className="group">
      <div className="card h-full relative overflow-hidden">
        <div className="relative aspect-video bg-background overflow-hidden">
          {image ? (
            <img
              src={`${image.imgix_url}?w=800&h=450&fit=crop&auto=format,compress`}
              alt={name}
              width={400}
              height={225}
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
            />
          ) : (
            <div className="w-full h-full bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center">
              <span className="text-6xl">🏷️</span>
            </div>
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent" />
        </div>
        
        <div className="p-5">
          <h3 className="text-xl font-bold mb-2 group-hover:text-primary transition-colors">
            {name}
          </h3>
          {description && (
            <p className="text-muted text-sm line-clamp-2">{description}</p>
          )}
          <div className="mt-3 text-primary text-sm font-medium">
            Browse Products →
          </div>
        </div>
      </div>
    </Link>
  )
}