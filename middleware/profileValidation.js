const requiredFields = ['name', 'email', 'title', 'biography'];

function validateProfile(req, res, next) {
    if (!req.body || typeof req.body !== 'object' || Array.isArray(req.body)) {
        return res.status(400).json({ error: 'Request body must be a JSON object' });
    }
    const missing = requiredFields.filter((field) => typeof req.body[field] !== 'string' || req.body[field].trim() === '');
    if (missing.length > 0) return res.status(400).json({ error: 'Missing or empty required fields', fields: missing });
    if (!/^\S+@\S+\.\S+$/.test(req.body.email.trim())) return res.status(400).json({ error: 'Email must be valid' });
    req.body = requiredFields.reduce((profile, field) => { profile[field] = req.body[field].trim(); return profile; }, {});
    next();
}

module.exports = validateProfile;
