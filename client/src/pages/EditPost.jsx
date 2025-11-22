import { useState, useEffect } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import * as postService from '../services/postService'
import './PostForm.css'

const EditPost = () => {
  const [title, setTitle] = useState('')
  const [content, setContent] = useState('')
  const [tags, setTags] = useState('')
  const [image, setImage] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const { id } = useParams()
  const navigate = useNavigate()

  useEffect(() => {
    loadPost()
  }, [id])

  const loadPost = async () => {
    try {
      const post = await postService.getPost(id)
      setTitle(post.title)
      setContent(post.content)
      setTags(post.tags?.join(', ') || '')
    } catch (error) {
      setError('Error loading post')
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)

    try {
      const formData = new FormData()
      formData.append('title', title)
      formData.append('content', content)
      if (tags) {
        formData.append('tags', JSON.stringify(tags.split(',').map(t => t.trim())))
      }
      if (image) {
        formData.append('image', image)
      }

      await postService.updatePost(id, formData)
      navigate(`/posts/${id}`)
    } catch (err) {
      setError(err.response?.data?.message || 'Error updating post')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="post-form-container">
      <h1>Edit Post</h1>
      {error && <div className="error-message">{error}</div>}
      <form onSubmit={handleSubmit} className="post-form">
        <div className="form-group">
          <label>Title</label>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
          />
        </div>
        <div className="form-group">
          <label>Content</label>
          <textarea
            value={content}
            onChange={(e) => setContent(e.target.value)}
            rows="10"
            required
          />
        </div>
        <div className="form-group">
          <label>Tags (comma separated)</label>
          <input
            type="text"
            value={tags}
            onChange={(e) => setTags(e.target.value)}
            placeholder="react, nodejs, mongodb"
          />
        </div>
        <div className="form-group">
          <label>New Image (optional)</label>
          <input
            type="file"
            accept="image/*"
            onChange={(e) => setImage(e.target.files[0])}
          />
        </div>
        <button type="submit" disabled={loading} className="btn-submit">
          {loading ? 'Updating...' : 'Update Post'}
        </button>
      </form>
    </div>
  )
}

export default EditPost
