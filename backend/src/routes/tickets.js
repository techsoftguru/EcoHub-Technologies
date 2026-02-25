const express = require('express');
const router = express.Router();
const { Ticket } = require('../models');
const { authenticate, authorize } = require('../middleware/auth');

// @route   GET /api/tickets
// @desc    Get user's tickets
// @access  Private
router.get('/', authenticate, async (req, res) => {
  try {
    const { status, priority, page = 1, limit = 10 } = req.query;
    
    const query = { user: req.user._id };
    if (status) query.status = status;
    if (priority) query.priority = priority;

    const tickets = await Ticket.find(query)
      .limit(limit * 1)
      .skip((page - 1) * limit)
      .sort({ createdAt: -1 });

    const count = await Ticket.countDocuments(query);

    res.json({
      success: true,
      data: {
        tickets,
        pagination: {
          total: count,
          pages: Math.ceil(count / limit),
          page: parseInt(page),
          limit: parseInt(limit)
        }
      }
    });
  } catch (error) {
    console.error('Get tickets error:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching tickets',
      error: error.message
    });
  }
});

// @route   POST /api/tickets
// @desc    Create new ticket
// @access  Private
router.post('/', authenticate, async (req, res) => {
  try {
    const { subject, description, category, priority = 'medium', attachments } = req.body;

    // Generate ticket ID
    const ticketId = `TICKET-${Date.now()}-${Math.random().toString(36).substr(2, 6).toUpperCase()}`;

    const ticket = await Ticket.create({
      ticketId,
      user: req.user._id,
      subject,
      description,
      category,
      priority,
      attachments: attachments || [],
      messages: [{
        sender: req.user._id,
        message: description,
        createdAt: new Date()
      }]
    });

    res.status(201).json({
      success: true,
      message: 'Ticket created successfully',
      data: { ticket }
    });
  } catch (error) {
    console.error('Create ticket error:', error);
    res.status(500).json({
      success: false,
      message: 'Error creating ticket',
      error: error.message
    });
  }
});

// @route   GET /api/tickets/:id
// @desc    Get ticket by ID
// @access  Private
router.get('/:id', authenticate, async (req, res) => {
  try {
    const ticket = await Ticket.findOne({
      _id: req.params.id,
      user: req.user._id
    }).populate('messages.sender', 'firstName lastName role');

    if (!ticket) {
      return res.status(404).json({
        success: false,
        message: 'Ticket not found'
      });
    }

    res.json({
      success: true,
      data: { ticket }
    });
  } catch (error) {
    console.error('Get ticket error:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching ticket',
      error: error.message
    });
  }
});

// @route   POST /api/tickets/:id/messages
// @desc    Add message to ticket
// @access  Private
router.post('/:id/messages', authenticate, async (req, res) => {
  try {
    const { message, attachments } = req.body;

    const ticket = await Ticket.findOne({
      _id: req.params.id,
      user: req.user._id
    });

    if (!ticket) {
      return res.status(404).json({
        success: false,
        message: 'Ticket not found'
      });
    }

    if (ticket.status === 'closed') {
      return res.status(400).json({
        success: false,
        message: 'Cannot add messages to a closed ticket'
      });
    }

    ticket.messages.push({
      sender: req.user._id,
      message,
      attachments: attachments || [],
      createdAt: new Date()
    });

    ticket.status = 'open';
    await ticket.save();

    res.json({
      success: true,
      message: 'Message added successfully',
      data: { ticket }
    });
  } catch (error) {
    console.error('Add message error:', error);
    res.status(500).json({
      success: false,
      message: 'Error adding message',
      error: error.message
    });
  }
});

// @route   PUT /api/tickets/:id/close
// @desc    Close ticket
// @access  Private
router.put('/:id/close', authenticate, async (req, res) => {
  try {
    const { satisfaction, feedback } = req.body;

    const ticket = await Ticket.findOne({
      _id: req.params.id,
      user: req.user._id
    });

    if (!ticket) {
      return res.status(404).json({
        success: false,
        message: 'Ticket not found'
      });
    }

    ticket.status = 'closed';
    if (satisfaction) {
      ticket.satisfaction = {
        rating: satisfaction,
        feedback,
        submittedAt: new Date()
      };
    }
    await ticket.save();

    res.json({
      success: true,
      message: 'Ticket closed successfully',
      data: { ticket }
    });
  } catch (error) {
    console.error('Close ticket error:', error);
    res.status(500).json({
      success: false,
      message: 'Error closing ticket',
      error: error.message
    });
  }
});

// @route   GET /api/tickets/admin/all
// @desc    Get all tickets (admin only)
// @access  Private/Admin
router.get('/admin/all', authenticate, authorize('admin', 'superadmin'), async (req, res) => {
  try {
    const { status, priority, assigned, page = 1, limit = 20 } = req.query;
    
    const query = {};
    if (status) query.status = status;
    if (priority) query.priority = priority;
    if (assigned === 'unassigned') query.assignedTo = null;
    else if (assigned === 'assigned') query.assignedTo = { $ne: null };

    const tickets = await Ticket.find(query)
      .populate('user', 'firstName lastName email')
      .populate('assignedTo', 'firstName lastName')
      .limit(limit * 1)
      .skip((page - 1) * limit)
      .sort({ createdAt: -1 });

    const count = await Ticket.countDocuments(query);

    res.json({
      success: true,
      data: {
        tickets,
        pagination: {
          total: count,
          pages: Math.ceil(count / limit),
          page: parseInt(page),
          limit: parseInt(limit)
        }
      }
    });
  } catch (error) {
    console.error('Get all tickets error:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching tickets',
      error: error.message
    });
  }
});

// @route   PUT /api/tickets/:id/assign
// @desc    Assign ticket to admin (admin only)
// @access  Private/Admin
router.put('/:id/assign', authenticate, authorize('admin', 'superadmin'), async (req, res) => {
  try {
    const { adminId } = req.body;

    const ticket = await Ticket.findById(req.params.id);
    if (!ticket) {
      return res.status(404).json({
        success: false,
        message: 'Ticket not found'
      });
    }

    ticket.assignedTo = adminId;
    ticket.status = 'in-progress';
    await ticket.save();

    res.json({
      success: true,
      message: 'Ticket assigned successfully',
      data: { ticket }
    });
  } catch (error) {
    console.error('Assign ticket error:', error);
    res.status(500).json({
      success: false,
      message: 'Error assigning ticket',
      error: error.message
    });
  }
});

module.exports = router;
