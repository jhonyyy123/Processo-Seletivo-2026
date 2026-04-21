const db = require('../database/connection');

// GET ALL
exports.findAll = async () => {
  const [rows] = await db.query('SELECT * FROM books');
  return rows;
};

// GET BY ID
exports.findById = async (id) => {
  const [rows] = await db.query('SELECT * FROM books WHERE id=?', [id]);
  return rows[0];
};

// CREATE
exports.create = async (data) => {
  const { title, author, year, isbn } = data;

  const [result] = await db.query(
    'INSERT INTO books (title, author, year, isbn) VALUES (?, ?, ?, ?)',
    [title, author, year, isbn]
  );

  return { id: result.insertId, ...data };
};

// UPDATE (PUT)
exports.update = async (id, data) => {
  const { title, author, year, isbn, available } = data;

  await db.query(
    `UPDATE books SET title=?, author=?, year=?, isbn=?, available=? WHERE id=?`,
    [title, author, year, isbn, available, id]
  );

  return { id, ...data };
};

// DELETE
exports.delete = async (id) => {
  await db.query('DELETE FROM books WHERE id=?', [id]);
};