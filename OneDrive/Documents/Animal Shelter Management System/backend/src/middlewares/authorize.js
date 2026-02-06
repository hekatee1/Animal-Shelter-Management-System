const authorize = (...allowedRoles) => (req, res, next) => {
  // If user is not authenticated, treat them as 'visitor' role if 'visitor' is allowed
  const userRole = req.user ? req.user.role : 'visitor';

  if (!allowedRoles.includes(userRole)) {
    return res.status(403).json({ success: false, message: 'Access denied' });
  }
  return next();
};

module.exports = authorize;

