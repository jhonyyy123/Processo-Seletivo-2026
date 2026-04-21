exports.validateBook = (data) => {
  if (!data.title || !data.author) {
    const error = new Error('VALIDATION_ERROR');
    throw error;
  }
};