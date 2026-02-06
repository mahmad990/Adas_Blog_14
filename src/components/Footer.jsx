import { Link } from 'react-router-dom'
import { IoCamera, IoLogoTwitter, IoLogoGithub, IoLogoLinkedin, IoLogoYoutube } from 'react-icons/io5'
import postsData from '../posts.json'
import '../styles/Footer.css'

function Footer() {
  const { siteInfo } = postsData
  const year = new Date().getFullYear()

  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-content">
          <div className="footer-section">
            <div className="footer-logo">
              <IoCamera size={32} />
              <span>{siteInfo.name}</span>
            </div>
            <p>{siteInfo.description}</p>
          </div>

          <div className="footer-section">
            <h3>الفئات</h3>
            <ul>
              {postsData.categories.map((cat, idx) => (
                <li key={idx}>
                  <Link to={`/category/${cat.name}`}>{cat.name}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer-section">
            <h3>تابعنا</h3>
            <div className="social-links">
              <a href={siteInfo.social.twitter} target="_blank" rel="noopener noreferrer">
                <IoLogoTwitter size={24} />
              </a>
              <a href={siteInfo.social.github} target="_blank" rel="noopener noreferrer">
                <IoLogoGithub size={24} />
              </a>
              <a href={siteInfo.social.linkedin} target="_blank" rel="noopener noreferrer">
                <IoLogoLinkedin size={24} />
              </a>
              <a href={siteInfo.social.youtube} target="_blank" rel="noopener noreferrer">
                <IoLogoYoutube size={24} />
              </a>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© {year} {siteInfo.name}. جميع الحقوق محفوظة</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
