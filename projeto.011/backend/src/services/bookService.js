const repo = require('../repositories/bookRepository');
const { validateBook } = require('../utils/validateBook');

exports.create = async (data) => {
  validateBook(data);
  return repo.create(data);
};

exports.getAll = () => repo.findAll();

exports.getById = async (id) => {
  const data = await repo.findById(id);
  if (!data) throw new Error('NOT_FOUND');
  return data;
};

exports.create = async (data) => {
  if (!data.title || !data.author) {
    throw new Error('VALIDATION_ERROR');
  }
  return repo.create(data);
};

exports.update = async (id, data) => {
  const exists = await repo.findById(id);
  if (!exists) throw new Error('NOT_FOUND');

  if (!data.title || !data.author) {
    throw new Error('VALIDATION_ERROR');
  }

  return repo.update(id, data);
};

exports.patch = async (id, data) => {
  const exists = await repo.findById(id);
  if (!exists) throw new Error('NOT_FOUND');

  return repo.update(id, { ...exists, ...data });
};

exports.delete = async (id) => {
  const exists = await repo.findById(id);
  if (!exists) throw new Error('NOT_FOUND');

  await repo.delete(id);
};