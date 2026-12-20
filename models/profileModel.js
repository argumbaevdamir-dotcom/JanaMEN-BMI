const profiles = [
    {
        id: 1,
        name: 'Damir Argumbaev',
        email: 'damir@example.com',
        title: 'Student Developer',
        biography: 'A student building practical web applications with Node.js and Express.'
    }
];

let nextId = 2;

function getAll() { return profiles; }
function getById(id) { return profiles.find((profile) => profile.id === Number(id)); }
function create(data) {
    const profile = { id: nextId++, ...data };
    profiles.push(profile);
    return profile;
}
function update(id, data) {
    const profile = getById(id);
    if (!profile) return undefined;
    Object.assign(profile, data);
    return profile;
}
function remove(id) {
    const index = profiles.findIndex((profile) => profile.id === Number(id));
    if (index === -1) return undefined;
    return profiles.splice(index, 1)[0];
}

module.exports = { getAll, getById, create, update, remove };
