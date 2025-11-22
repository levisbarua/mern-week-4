import axios from 'axios'

const API_URL = '/api/posts'

const getAuthHeader = () => {
  const user = JSON.parse(localStorage.getItem('user'))
  return user?.token ? { Authorization: `Bearer ${user.token}` } : {}
}

export const getPosts = async () => {
  const response = await axios.get(API_URL)
  return response.data
}

export const getPost = async (id) => {
  const response = await axios.get(`${API_URL}/${id}`)
  return response.data
}

export const createPost = async (formData) => {
  const response = await axios.post(API_URL, formData, {
    headers: {
      ...getAuthHeader(),
      'Content-Type': 'multipart/form-data'
    }
  })
  return response.data
}

export const updatePost = async (id, formData) => {
  const response = await axios.put(`${API_URL}/${id}`, formData, {
    headers: {
      ...getAuthHeader(),
      'Content-Type': 'multipart/form-data'
    }
  })
  return response.data
}

export const deletePost = async (id) => {
  const response = await axios.delete(`${API_URL}/${id}`, {
    headers: getAuthHeader()
  })
  return response.data
}

export const likePost = async (id) => {
  const response = await axios.put(`${API_URL}/${id}/like`, {}, {
    headers: getAuthHeader()
  })
  return response.data
}
