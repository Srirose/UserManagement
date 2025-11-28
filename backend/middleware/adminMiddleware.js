export const adminOnly = (req, res, next) => {
  try {
    if (!req.user) {
      return res.status(401).json({ message: "Unauthorized: No user token" });
    }

    if (req.user.role !== "admin") {
      return res.status(403).json({ message: "Access Denied: Admins Only" });
    }

    next();
  } catch (error) {
    res.status(500).json({ message: "Server Error" });
  }
};
