import { useState, useEffect } from 'react'
import { useParams, useNavigate, Link } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'
import CommentSection from '../components/CommentSection'
import * as postService from '../services/postService'
import './PostDetail.css'

const PostDetail = () => {
  const [post, setPost] = useState(null)
  const [loading, setLoading] = useState(true)
  const { id } = useParams()
  const { user } = useAuth()
  const navigate = useNavigate()

  useEffect(() => {
    loadPost()
  }, [id])

  const loadPost = async () => {
    try {
      const data = await postService.getPost(id)
      setPost(data)
    } catch (error) {
      console.error('Error loading post:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleDelete = async () => {
    if (!window.confirm('Are you sure you want to delete this post?')) return

    try {
      await postService.deletePost(id)
      navigate('/')
    } catch (error) {
      alert('Error deleting post')
    }
  }

  const handleLike = async () => {
    if (!user) {
      navigate('/login')
      return
    }

    try {
      const updatedPost = await postService.likePost(id)
      setPost(updatedPost)
    } catch (error) {
      alert('Error liking post')
    }
  }

  if (loading) {
    return <div className="loading">Loading...</div>
  }

  if (!post) {
    return <div className="error">Post not found</div>
  }

  const isAuthor = user && user._id === post.author?._id

  return (
    <div className="post-detail">
      <article className="post-article">
        {post.image && (
          <img src={post.image} alt={post.title} className="post-detail-image" />
        )}
        <h1>{post.title}</h1>
        <div className="post-detail-meta">
          <span>By {post.author?.username}</span>
          <span>{new Date(post.createdAt).toLocaleDateString()}</span>
        </div>
        {post.tags && post.tags.length > 0 && (
          <div className="post-tags">
            {post.tags.map((tag, index) => (
              <span key={index} className="tag">{tag}</span>
            ))}
          </div>
        )}
        <div className="post-detail-content">
          {post.content}
        </div>
        <div className="post-actions">
          <button onClick={handleLike} className="btn-like">
            ❤️ {post.likes?.length || 0} {post.likes?.includes(user?._id) ? 'Liked' : 'Like'}
          </button>
          {isAuthor && (
            <>
              <Link to={`/edit/${post._id}`} className="btn-edit">
                Edit
              </Link>
              <button onClick={handleDelete} className="btn-delete">
                Delete
              </button>
            </>
          )}
        </div>
      </article>
      <CommentSection postId={id} />
    </div>
  )
}

export default PostDetail
