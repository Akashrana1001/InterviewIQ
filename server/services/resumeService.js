const fs = require('fs');
const pdf = require('pdf-parse');

const parseResume = async (filePath) => {
  try {
    const dataBuffer = fs.readFileSync(filePath);
    const data = await pdf(dataBuffer);

    // Clean up temporary file
    fs.unlinkSync(filePath);

    return data.text;
  } catch (error) {
    console.error('Error parsing PDF:', error);
    throw new Error('Failed to parse resume PDF.');
  }
};

module.exports = { parseResume };
