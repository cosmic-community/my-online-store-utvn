'use client'

import { useState } from 'react'

export default function ProductGallery({ 
  images, 
  productName 
}: { 
  images: Array<{ url: string; imgix_url: string }>;
  productName: string 
}) {
  const [selectedIndex, setSelectedIndex] = useState(0)
  
  if (images.length === 0) {
    return (
      <div className="aspect-square bg-card rounded-xl flex items-center justify-center">
        <span className="text-6xl">💻</span>
      </div>
    )
  }

  const selectedImage = images[selectedIndex]

  if (!selectedImage) {
    return null
  }

  return (
    <div>
      <div className="aspect-square bg-card rounded-xl overflow-hidden mb-4">
        <img
          src={`${selectedImage.imgix_url}?w=1200&h=1200&fit=crop&auto=format,compress`}
          alt={productName}
          width={600}
          height={600}
          className="w-full h-full object-cover"
        />
      </div>

      {images.length > 1 && (
        <div className="grid grid-cols-4 gap-2">
          {images.map((img, idx) => (
            <button
              key={idx}
              onClick={() => setSelectedIndex(idx)}
              className={`aspect-square rounded-lg overflow-hidden border-2 transition-colors ${
                idx === selectedIndex ? 'border-primary' : 'border-border hover:border-primary/50'
              }`}
            >
              <img
                src={`${img.imgix_url}?w=200&h=200&fit=crop&auto=format,compress`}
                alt={`${productName} ${idx + 1}`}
                width={100}
                height={100}
                className="w-full h-full object-cover"
              />
            </button>
          ))}
        </div>
      )}
    </div>
  )
}