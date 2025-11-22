import axios from 'axios'

const getAuthHeader = () => {
  const user = JSON.parse(localStorage.getItem('user'))
  return user?.token ? { Authorization: `Bearer ${user.token}` } : {}
}

export const getComments = async (postId) => {
  const response = await axios.get(`/api/posts/${postId}/comments`)
  return response.data
}

export const createComment = async (postId, content) => {
  const response = await axios.post(
    `/api/posts/${postId}/comments`,
    { content },
    { headers: getAuthHeader() }
  )
  return response.data
}

export const deleteComment = async (commentId) => {
  const response = await axios.delete(`/api/comments/${commentId}`, {
    headers: getAuthHeader()
  })
  return response.data
}
