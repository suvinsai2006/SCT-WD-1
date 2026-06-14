import express from 'express';

const router = express.Router();

// Validate email format
const validateEmail = (email) => {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(email);
};

// Contact form submission
router.post('/contact', (req, res) => {
  try {
    const { name, email, message } = req.body;

    // Validation
    if (!name || !email || !message) {
      return res.status(400).json({
        success: false,
        message: 'All fields are required'
      });
    }

    if (!validateEmail(email)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid email format'
      });
    }

    if (message.length < 10) {
      return res.status(400).json({
        success: false,
        message: 'Message must be at least 10 characters long'
      });
    }

    // Log contact (in production, save to database or send email)
    console.log('📧 New contact submission:', { name, email, message });

    // Simulate processing delay
    setTimeout(() => {
      res.json({
        success: true,
        message: 'Thank you! We\'ll get back to you soon.',
        data: { name, email, timestamp: new Date().toISOString() }
      });
    }, 500);

  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Server error processing your request'
    });
  }
});

// Get contact form status
router.get('/contact/status', (req, res) => {
  res.json({
    success: true,
    status: 'Contact form service is operational',
    timestamp: new Date().toISOString()
  });
});

// Newsletter subscription
router.post('/newsletter', (req, res) => {
  try {
    const { email } = req.body;

    // Validation
    if (!email) {
      return res.status(400).json({
        success: false,
        message: 'Email is required'
      });
    }

    if (!validateEmail(email)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid email format'
      });
    }

    // Log subscription (in production, save to database or email service)
    console.log('📬 New newsletter subscription:', { email, subscribedAt: new Date().toISOString() });

    res.json({
      success: true,
      message: 'Thanks for subscribing! Check your email for updates.',
      data: { email, timestamp: new Date().toISOString() }
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Server error processing your request'
    });
  }
});

export default router;
