import { Link } from 'react-router-dom'
import { IoTimeOutline, IoPersonOutline, IoBookmarkOutline } from 'react-icons/io5'
import postsData from '../posts.json'
import '../styles/Home.css'

function Home() {
  const { posts, categories } = postsData
  const featuredPosts = posts.filter(p => p.featured)
  const latestPosts = posts.slice(0, 12)

  return (
    <div className="home">
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <h1>مدونة <span>عدسة</span></h1>
          <p>اكتشف أسرار التصوير الفوتوغرافي مع أفضل المقالات والنصائح</p>
        </div>
      </section>

      {/* Categories */}
      <section className="categories-section">
        <div className="container">
          <h2>الفئات</h2>
          <div className="categories-grid">
            {categories.map((cat, idx) => (
              <Link 
                key={idx} 
                to={`/category/${cat.name}`}
                className={`category-card ${cat.color}`}
              >
                <h3>{cat.name}</h3>
                <span>{cat.count} مقال</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Posts */}
      {featuredPosts.length > 0 && (
        <section className="featured-section">
          <div className="container">
            <h2>المقالات المميزة</h2>
            <div className="featured-grid">
              {featuredPosts.slice(0, 3).map(post => (
                <Link key={post.id} to={`/post/${post.slug}`} className="featured-card">
                  <div className="featured-image">
                    <img src={post.image} alt={post.title} />
                    <span className="category-badge">{post.category}</span>
                  </div>
                  <div className="featured-content">
                    <h3>{post.title}</h3>
                    <p>{post.excerpt}</p>
                    <div className="post-meta">
                      <div className="meta-item">
                        <IoPersonOutline size={16} />
                        <span>{post.author.name}</span>
                      </div>
                      <div className="meta-item">
                        <IoTimeOutline size={16} />
                        <span>{post.readTime}</span>
                      </div>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Latest Posts */}
      <section className="posts-section">
        <div className="container">
          <h2>أحدث المقالات</h2>
          <div className="posts-grid">
            {latestPosts.map(post => (
              <Link key={post.id} to={`/post/${post.slug}`} className="post-card">
                <div className="post-image">
                  <img src={post.image} alt={post.title} />
                  <span className="category-badge">{post.category}</span>
                </div>
                <div className="post-content">
                  <h3>{post.title}</h3>
                  <p>{post.excerpt}</p>
                  <div className="post-meta">
                    <div className="meta-item">
                      <IoPersonOutline size={16} />
                      <span>{post.author.name}</span>
                    </div>
                    <div className="meta-item">
                      <IoTimeOutline size={16} />
                      <span>{post.readTime}</span>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}

export default Home
