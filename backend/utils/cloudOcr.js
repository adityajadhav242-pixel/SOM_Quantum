// Optional cloud OCR helper. Currently supports Google Vision when enabled via
// env var `GOOGLE_VISION=true` and credentials available (GOOGLE_APPLICATION_CREDENTIALS).
// Returns { text, confidence, engine }
async function cloudOcr(imagePath) {
  if (!process.env.GOOGLE_VISION) {
    throw new Error('No cloud OCR provider configured');
  }

  try {
    const vision = require('@google-cloud/vision');
    const client = new vision.ImageAnnotatorClient();
    const [result] = await client.documentTextDetection(imagePath);
    const full = result.fullTextAnnotation?.text || (result.textAnnotations && result.textAnnotations[0]?.description) || '';
    // Google Vision does not always provide a single confidence score for full text.
    // We'll approximate confidence by presence of blocks/pages if available.
    let confidence = 70;
    if (result.fullTextAnnotation && result.fullTextAnnotation.pages && result.fullTextAnnotation.pages.length) {
      confidence = 88;
    } else if (result.textAnnotations && result.textAnnotations.length > 0) {
      confidence = 80;
    }

    return { text: full, confidence, engine: 'google' };
  } catch (err) {
    throw new Error('Cloud OCR failed: ' + (err.message || err.toString()));
  }
}

module.exports = { cloudOcr };
