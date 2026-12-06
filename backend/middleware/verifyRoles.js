const verifyAdmin = (req, res, next) => {
    // Check if the role attached by verifyJWT is an admin
    if (req.role !== "admin") {
        return res.status(403).json({ message: "Access denied. Admin rights required." });
    }
    next();
};

export default verifyAdmin;