module.exports = function (roles) {
    return (req, res, next) => {
        
        if (!roles.includes(req.user.role)) {
            return res.status(403).json({ msg: 'Access is now denied:  You not have the required role.' });
        }
        next();
    };
};