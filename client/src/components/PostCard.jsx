import { Link } from 'react-router-dom'
import './PostCard.css'

const PostCard = ({ post }) => {
  const formatDate = (date) => {
    return new Date(date).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    })
  }

  return (
    <div className="post-card">
      {post.image && (
        <img src={post.image} alt={post.title} className="post-image" />
      )}
      <div className="post-content">
        <h2 className="post-title">
          <Link to={`/posts/${post._id}`}>{post.title}</Link>
        </h2>
        <div className="post-meta">
          <span>By {post.author?.username || 'Unknown'}</span>
          <span>{formatDate(post.createdAt)}</span>
        </div>
        <p className="post-excerpt">
          {post.content.substring(0, 150)}...
        </p>
        {post.tags && post.tags.length > 0 && (
          <div className="post-tags">
            {post.tags.map((tag, index) => (
              <span key={index} className="tag">
                {tag}
              </span>
            ))}
          </div>
        )}
        <div className="post-footer">
          <span>❤️ {post.likes?.length || 0} likes</span>
          <Link to={`/posts/${post._id}`} className="read-more">
            Read More →
          </Link>
        </div>
      </div>
    </div>
  )
}

export default PostCard
