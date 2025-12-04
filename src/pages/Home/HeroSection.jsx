import { Link } from 'react-router-dom'
import Carousel from '../../components/molecules/Carousel'

/**
 * Modern Hero section with carousel
 */
function HeroSection() {
  // Carousel slides with different content
  const slides = [
    {
      id: 1,
      title: 'Home of Style and Luxury',
      subtitle: 'Discover Premium Eyewear Collection',
      description: 'Elevate your style with our handpicked collection of luxury sunglasses and eyeglasses',
      image: '/images/products/Main-Banner-1.jpg',
      cta: 'Shop Now',
      ctaLink: '/products'
    },
    {
      id: 2,
      title: 'New Arrivals',
      subtitle: 'Latest Trends in Eyewear',
      description: 'Be the first to discover our newest collection of stylish and modern frames',
      image: '/images/products/Main-Banner-2.jpg',
      cta: 'Explore New',
      ctaLink: '/products?new=true'
    },
    {
      id: 3,
      title: 'Limited Time Offer',
      subtitle: 'Up to 50% Off Selected Items',
      description: 'Don\'t miss out on our exclusive deals. Shop now and save big on premium eyewear',
      image: '/images/products/Main-Banner-3-1.jpg',
      cta: 'Shop Sale',
      ctaLink: '/products?sale=true'
    }
  ]

  return (
    <section className="relative h-[600px] md:h-[700px] lg:h-[850px] xl:h-[900px] overflow-hidden bg-white">
      <Carousel
        slides={slides.map((slide) => (
          <div
            key={slide.id}
            className="relative h-full w-full"
            style={{ opacity: 1 }}
          >
            {/* Split Layout: Left Content, Right Image - More space for images */}
            <div className="h-full grid grid-cols-1 lg:grid-cols-[40%_60%]">
              {/* Left Side - Content Area */}
              <div 
                className="relative flex items-center bg-white"
                style={{ 
                  backgroundColor: '#ffffff',
                  minHeight: '100%',
                  opacity: 1,
                  visibility: 'visible'
                }}
              >
                {/* Content */}
                <div 
                  className="relative w-full container mx-auto px-6 md:px-8 lg:px-10 py-12"
                  style={{ 
                    zIndex: 100,
                    opacity: 1,
                    visibility: 'visible'
                  }}
                >
                  <div className="max-w-xl">
                    {/* Subtitle */}
                    <p 
                      style={{ 
                        color: '#374151',
                        fontSize: '18px',
                        fontWeight: 600,
                        marginBottom: '12px',
                        opacity: 1,
                        visibility: 'visible',
                        display: 'block',
                        lineHeight: '1.5'
                      }}
                    >
                      {slide.subtitle}
                    </p>
                    
                    {/* Main Title */}
                    <h1 
                      style={{ 
                        color: '#111827',
                        fontSize: 'clamp(2rem, 5vw, 4.5rem)',
                        fontWeight: 700,
                        marginBottom: '24px',
                        lineHeight: 1.2,
                        opacity: 1,
                        visibility: 'visible',
                        display: 'block',
                        fontFamily: '"Playfair Display", serif'
                      }}
                    >
                      {slide.title}
                    </h1>
                    
                    {/* Description */}
                    <p 
                      style={{ 
                        color: '#4B5563',
                        fontSize: '18px',
                        marginBottom: '40px',
                        lineHeight: 1.6,
                        opacity: 1,
                        visibility: 'visible',
                        display: 'block',
                        maxWidth: '36rem'
                      }}
                    >
                      {slide.description}
                    </p>
                    
                    {/* CTA Buttons */}
                    <div 
                      className="flex flex-col sm:flex-row gap-4"
                      style={{ 
                        opacity: 1,
                        visibility: 'visible'
                      }}
                    >
                      <Link to={slide.ctaLink} className="inline-block">
                        <button
                          style={{
                            backgroundColor: '#1e40af',
                            color: '#ffffff',
                            padding: '16px 32px',
                            fontSize: '18px',
                            fontWeight: 'bold',
                            borderRadius: '8px',
                            border: 'none',
                            cursor: 'pointer',
                            opacity: 1,
                            visibility: 'visible',
                            display: 'inline-block',
                            boxShadow: '0 10px 25px rgba(0,0,0,0.15)'
                          }}
                          onMouseEnter={(e) => e.target.style.opacity = '0.9'}
                          onMouseLeave={(e) => e.target.style.opacity = '1'}
                        >
                          {slide.cta}
                        </button>
                      </Link>
                      <Link to="/products" className="inline-block">
                        <button 
                          style={{
                            border: '2px solid #1F2937',
                            color: '#1F2937',
                            backgroundColor: 'transparent',
                            padding: '16px 32px',
                            fontSize: '18px',
                            fontWeight: 600,
                            borderRadius: '8px',
                            cursor: 'pointer',
                            opacity: 1,
                            visibility: 'visible',
                            display: 'inline-block'
                          }}
                          onMouseEnter={(e) => {
                            e.target.style.backgroundColor = '#1F2937'
                            e.target.style.color = '#ffffff'
                          }}
                          onMouseLeave={(e) => {
                            e.target.style.backgroundColor = 'transparent'
                            e.target.style.color = '#1F2937'
                          }}
                        >
                          Browse All
                        </button>
                      </Link>
                    </div>
                  </div>
                </div>
              </div>

              {/* Right Side - Image Area (More Prominent) */}
              <div 
                className="relative h-full min-h-[300px] lg:min-h-0 bg-white overflow-hidden flex items-center justify-center"
                style={{ opacity: 1 }}
              >
                <img
                  src={slide.image}
                  alt={slide.title}
                  className="w-full h-full object-cover"
                  style={{
                    height: '100%',
                    width: '100%',
                    objectFit: 'cover',
                    objectPosition: 'center',
                  }}
                  loading="eager"
                  onError={(e) => {
                    e.target.src = `https://via.placeholder.com/1200x800/f5f5f5/999999?text=${encodeURIComponent(slide.title)}`
                    e.target.style.objectFit = 'cover'
                  }}
                />
                
                {/* Subtle gradient overlay for depth */}
                <div className="absolute inset-0 bg-gradient-to-l from-white/30 via-transparent to-transparent pointer-events-none"></div>
              </div>
            </div>
          </div>
        ))}
        autoplay={true}
        interval={6000}
        showDots={true}
        showArrows={true}
        className="h-full"
      />
    </section>
  )
}

export default HeroSection
