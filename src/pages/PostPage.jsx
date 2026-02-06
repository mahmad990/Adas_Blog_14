import { useParams, Link } from 'react-router-dom'
import { IoTimeOutline, IoCalendarOutline, IoPersonCircleOutline, IoPricetagsOutline } from 'react-icons/io5'
import postsData from '../posts.json'
import '../styles/PostPage.css'

function PostPage() {
  const { slug } = useParams()
  const post = postsData.posts.find(p => p.slug === slug)

  if (!post) {
    return (
      <div className="container" style={{padding: '100px 20px', textAlign: 'center'}}>
        <h1>المقال غير موجود</h1>
        <Link to="/" style={{color: 'var(--accent)'}}>العودة للرئيسية</Link>
      </div>
    )
  }

  return (
    <div className="post-page">
      <article className="post-article">
        <div className="post-header">
          <div className="container">
            <span className="post-category">{post.category}</span>
            <h1>{post.title}</h1>
            <p className="post-excerpt">{post.excerpt}</p>
            
            <div className="post-meta-row">
              <div className="author-info">
                <img src={post.author.avatar} alt={post.author.name} />
                <div>
                  <strong>{post.author.name}</strong>
                  <span>{post.author.role}</span>
                </div>
              </div>
              <div className="meta-items">
                <div className="meta-item">
                  <IoCalendarOutline size={18} />
                  <span>{new Date(post.date).toLocaleDateString('ar')}</span>
                </div>
                <div className="meta-item">
                  <IoTimeOutline size={18} />
                  <span>{post.readTime}</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="post-image">
          <img src={post.image} alt={post.title} />
        </div>

        <div className="post-content-wrapper">
          <div className="container">
            <div className="post-content">
              {post.content.split('\n\n').map((para, idx) => {
                if (para.startsWith('##')) {
                  return <h2 key={idx}>{para.replace('## ', '')}</h2>
                }
                return <p key={idx}>{para}</p>
              })}
            </div>

            {post.tags && post.tags.length > 0 && (
              <div className="post-tags">
                <IoPricetagsOutline size={20} />
                {post.tags.map((tag, idx) => (
                  <span key={idx} className="tag">{tag}</span>
                ))}
              </div>
            )}
          </div>
        </div>
      </article>

      <div className="related-posts">
        <div className="container">
          <h2>مقالات ذات صلة</h2>
          <div className="related-grid">
            {postsData.posts
              .filter(p => p.category === post.category && p.id !== post.id)
              .slice(0, 3)
              .map(related => (
                <Link key={related.id} to={`/post/${related.slug}`} className="related-card">
                  <img src={related.image} alt={related.title} />
                  <h3>{related.title}</h3>
                  <div className="meta-item">
                    <IoTimeOutline size={16} />
                    <span>{related.readTime}</span>
                  </div>
                </Link>
              ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export default PostPage
