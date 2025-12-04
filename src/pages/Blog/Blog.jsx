import { Link } from 'react-router-dom'
import Button from '../../components/atoms/Button'

/**
 * Blog page component
 */
function Blog() {
  const blogPosts = [
    {
      id: 1,
      title: 'How to Choose the Right Eyeglass Frames',
      excerpt: 'A comprehensive guide to finding frames that complement your face shape and personal style.',
      date: 'December 10, 2024',
      category: 'Style Guide',
    },
    {
      id: 2,
      title: 'Caring for Your Sunglasses',
      excerpt: 'Tips and tricks to keep your sunglasses looking new and protecting your investment.',
      date: 'December 5, 2024',
      category: 'Care Tips',
    },
    {
      id: 3,
      title: '2024 Eyewear Trends',
      excerpt: 'Discover the latest trends in eyewear fashion for this year.',
      date: 'November 28, 2024',
      category: 'Trends',
    },
  ]

  return (
    <div className="container mx-auto px-4 py-12">
      <h1 className="text-4xl font-bold mb-4">Blog</h1>
      <p className="text-xl text-gray-600 mb-12">
        Stay updated with the latest in eyewear fashion, care tips, and style guides
      </p>

      <div className="max-w-4xl">
        {blogPosts.length === 0 ? (
          <div className="bg-white border rounded-lg p-8 text-center">
            <p className="text-gray-600">No blog posts available yet.</p>
            <p className="text-gray-600 mt-2">Check back soon for exciting content!</p>
          </div>
        ) : (
          <div className="space-y-6">
            {blogPosts.map((post) => (
              <article key={post.id} className="bg-white border rounded-lg p-8">
                <div className="flex items-center gap-3 mb-3">
                  <span className="px-3 py-1 bg-accent/10 text-accent text-sm font-semibold rounded-full">
                    {post.category}
                  </span>
                  <span className="text-gray-500 text-sm">{post.date}</span>
                </div>
                <h2 className="text-2xl font-semibold mb-3">{post.title}</h2>
                <p className="text-gray-600 mb-4">{post.excerpt}</p>
                <Button variant="outline" size="sm">
                  Read More
                </Button>
              </article>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

export default Blog

