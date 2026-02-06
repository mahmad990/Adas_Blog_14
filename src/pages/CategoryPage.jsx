import { useParams, Link } from 'react-router-dom'
import { IoTimeOutline, IoPersonOutline } from 'react-icons/io5'
import postsData from '../posts.json'
import '../styles/CategoryPage.css'

function CategoryPage() {
  const { name } = useParams()
  const posts = postsData.posts.filter(p => p.category === name)
  const category = postsData.categories.find(c => c.name === name)

  return (
    <div className="category-page">
      <div className="category-header">
        <div className="container">
          <h1>{name}</h1>
          <p>{posts.length} مقال في هذه الفئة</p>
        </div>
      </div>

      <div className="container">
        <div className="posts-grid">
          {posts.map(post => (
            <Link key={post.id} to={`/post/${post.slug}`} className="post-card">
              <div className="post-image">
                <img src={post.image} alt={post.title} />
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
    </div>
  )
}

export default CategoryPage
