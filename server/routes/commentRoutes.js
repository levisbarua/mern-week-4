const express = require('express');
const router = express.Router();
const {
  getComments,
  createComment,
  deleteComment
} = require('../controllers/commentController');
const { protect } = require('../middleware/auth');

router.route('/posts/:postId/comments')
  .get(getComments)
  .post(protect, createComment);

router.delete('/comments/:id', protect, deleteComment);

module.exports = router;
