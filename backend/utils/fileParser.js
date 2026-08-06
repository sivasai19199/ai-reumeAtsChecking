const fs = require('fs');
const pdfParse = require('pdf-parse');
const mammoth = require('mammoth');

const parseFile = async (filePath, mimeType) => {
  if (filePath.endsWith('.pdf')) {
    const dataBuffer = fs.readFileSync(filePath);
    const parsed = await pdfParse(dataBuffer);
    return parsed.text;
  } else if (filePath.endsWith('.docx')) {
    const result = await mammoth.extractRawText({ path: filePath });
    return result.value;
  }
  throw new Error('Unsupported file extension.');
};

module.exports = { parseFile };