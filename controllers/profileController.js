const profileModel = require('../models/profileModel');

function listProfiles(req, res) { res.json({ data: profileModel.getAll() }); }

function getProfile(req, res, next) {
    const profile = profileModel.getById(req.params.id);
    if (!profile) { const error = new Error('Profile not found'); error.status = 404; return next(error); }
    res.json({ data: profile });
}

function createProfile(req, res) {
    const profile = profileModel.create(req.body);
    res.status(201).json({ message: 'Profile created', data: profile });
}

function updateProfile(req, res, next) {
    const profile = profileModel.update(req.params.id, req.body);
    if (!profile) { const error = new Error('Profile not found'); error.status = 404; return next(error); }
    res.json({ message: 'Profile updated', data: profile });
}

function deleteProfile(req, res, next) {
    const profile = profileModel.remove(req.params.id);
    if (!profile) { const error = new Error('Profile not found'); error.status = 404; return next(error); }
    res.json({ message: 'Profile deleted', data: profile });
}

module.exports = { listProfiles, getProfile, createProfile, updateProfile, deleteProfile };
