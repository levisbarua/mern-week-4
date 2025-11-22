import { useState, useEffect } from 'react'
import { useAuth } from '../hooks/useAuth'
import * as commentService from '../services/commentService'
import './CommentSection.css'

const CommentSection = ({ postId }) => {
  const [comments, setComments] = useState([])
  const [content, setContent] = useState('')
  const [loading, setLoading] = useState(false)
  const { user } = useAuth()

  useEffect(() => {
    loadComments()
  }, [postId])

  const loadComments = async () => {
    try {
      const data = await commentService.getComments(postId)
      setComments(data)
    } catch (error) {
      console.error('Error loading comments:', error)
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!content.trim()) return

    setLoading(true)
    try {
      const newComment = await commentService.createComment(postId, content)
      setComments([newComment, ...comments])
      setContent('')
    } catch (error) {
      alert('Error creating comment')
    } finally {
      setLoading(false)
    }
  }

  const handleDelete = async (commentId) => {
    if (!window.confirm('Delete this comment?')) return

    try {
      await commentService.deleteComment(commentId)
      setComments(comments.filter(c => c._id !== commentId))
    } catch (error) {
      alert('Error deleting comment')
    }
  }

  return (
    <div className="comment-section">
      <h3>Comments ({comments.length})</h3>
      
      {user && (
        <form onSubmit={handleSubmit} className="comment-form">
          <textarea
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder="Write a comment..."
            rows="3"
            required
          />
          <button type="submit" disabled={loading}>
            {loading ? 'Posting...' : 'Post Comment'}
          </button>
        </form>
      )}

      <div className="comments-list">
        {comments.map(comment => (
          <div key={comment._id} className="comment">
            <div className="comment-header">
              <strong>{comment.author?.username}</strong>
              <span className="comment-date">
                {new Date(comment.createdAt).toLocaleDateString()}
              </span>
            </div>
            <p className="comment-content">{comment.content}</p>
            {user && user._id === comment.author?._id && (
              <button
                onClick={() => handleDelete(comment._id)}
                className="btn-delete-comment"
              >
                Delete
              </button>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}

export default CommentSection
