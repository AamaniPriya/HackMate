const express = require('express');
const mongoose = require('mongoose');
const User = require('../models/User');
const authMiddleware = require('../middleware/auth');

const router = express.Router();

// Helper to clean a comma-separated skills list or array
function parseSkills(skills) {
  if (Array.isArray(skills)) {
    return skills.map((s) => String(s).trim()).filter(Boolean);
  }
  if (typeof skills === 'string') {
    return skills
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);
  }
  return [];
}

// GET /api/users - Return all students, newest first (no filters or search)
router.get('/', async (req, res) => {
  try {
    // Exclude private fields (password and email) from the public list
    const users = await User.find()
      .select('-password -email')
      .sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      message: `Loaded ${users.length} student(s).`,
      data: { users },
    });
  } catch (err) {
    console.error('Get users error:', err);
    return res.status(500).json({
      success: false,
      message: 'Server error while fetching teammates.',
      data: null,
    });
  }
});

// PUT /api/users/me - Update the logged-in user's profile
// (Defined BEFORE /:id so Express does not treat "me" as an ObjectId)
router.put('/me', authMiddleware, async (req, res) => {
  try {
    const allowedFields = [
      'name',
      'college',
      'course',
      'year',
      'bio',
      'skills',
      'role',
      'github',
      'linkedin',
      'lookingForTeam',
    ];

    const updates = {};
    for (const field of allowedFields) {
      if (req.body[field] !== undefined) {
        if (field === 'skills') {
          updates.skills = parseSkills(req.body.skills);
        } else if (field === 'lookingForTeam') {
          updates.lookingForTeam = Boolean(req.body.lookingForTeam);
        } else {
          updates[field] = String(req.body[field]).trim();
        }
      }
    }

    if (updates.name === '') {
      return res.status(400).json({
        success: false,
        message: 'Name cannot be empty.',
        data: null,
      });
    }

    if (updates.college === '') {
      return res.status(400).json({
        success: false,
        message: 'College cannot be empty.',
        data: null,
      });
    }

    const updatedUser = await User.findByIdAndUpdate(req.user.id, updates, {
      new: true,
      runValidators: true,
    }).select('-password');

    if (!updatedUser) {
      return res.status(404).json({
        success: false,
        message: 'User not found.',
        data: null,
      });
    }

    return res.status(200).json({
      success: true,
      message: 'Profile updated successfully.',
      data: { user: updatedUser },
    });
  } catch (err) {
    console.error('Update profile error:', err);
    return res.status(500).json({
      success: false,
      message: 'Server error while updating profile.',
      data: null,
    });
  }
});

// GET /api/users/:id - Get one student's public profile
router.get('/:id', async (req, res) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid user ID.',
        data: null,
      });
    }

    const user = await User.findById(req.params.id).select('-password -email');
    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User not found.',
        data: null,
      });
    }

    return res.status(200).json({
      success: true,
      message: 'User loaded.',
      data: { user },
    });
  } catch (err) {
    console.error('Get user by id error:', err);
    return res.status(500).json({
      success: false,
      message: 'Server error while fetching user.',
      data: null,
    });
  }
});

module.exports = router;
