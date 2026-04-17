import { getAllReviews } from '@/lib/cosmic'
import ReviewCard from '@/components/ReviewCard'

export default async function ReviewsPage() {
  const reviews = await getAllReviews()

  return (
    <div className="container mx-auto px-4 py-12 animate-fade-in">
      <div className="mb-8">
        <h1 className="text-4xl md:text-5xl font-bold mb-4">Customer Reviews</h1>
        <p className="text-muted text-lg">See what our customers are saying</p>
      </div>

      {reviews.length === 0 ? (
        <div className="text-center py-16">
          <p className="text-muted text-lg">No reviews yet.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {reviews.map((review) => (
            <ReviewCard key={review.id} review={review} showProduct />
          ))}
        </div>
      )}
    </div>
  )
}