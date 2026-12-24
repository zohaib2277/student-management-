const fail = (res, errors) =>
  res.status(400).json({ success: false, message: 'Validation failed', errors });

const validateId = (req, res, next) => {
  const id = Number(req.params.id);
  if (!Number.isInteger(id) || id < 1 || id > 2147483647) {
    return fail(res, ['ID must be a positive integer']);
  }
  next();
};

const validateStudent = (req, res, next) => {
  const body = req.body || {};
  const text = (v) => (typeof v === 'string' ? v.trim() : '');
  const errors = [];

  const data = {
    name: text(body.name),
    email: text(body.email).toLowerCase(),
    phone: text(body.phone) || null,
    course: text(body.course) || null,
    teacherName: text(body.teacherName) || null,
    age: body.age === undefined || body.age === null || body.age === '' ? null : Number(body.age)
  };

  if (!data.name || data.name.length > 100) errors.push('Name is required (max 100 characters)');
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email) || data.email.length > 150) {
    errors.push('A valid email is required');
  }
  if (data.phone && !/^\+?[0-9\s-]{7,20}$/.test(data.phone)) errors.push('Phone number is invalid');
  if (data.age !== null && (!Number.isInteger(data.age) || data.age < 1 || data.age > 120)) {
    errors.push('Age must be a whole number from 1 to 120');
  }
  if (data.course && data.course.length > 100) errors.push('Course is too long');

  if (data.teacherName && data.teacherName.length > 100) errors.push('Teacher name is too long');

  if (errors.length) return fail(res, errors);
  req.body = data; // only allowed fields reach the controller
  next();
};

module.exports = { validateId, validateStudent };
