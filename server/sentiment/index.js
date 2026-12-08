import natural from 'natural';

/**
 * Sentiment service for the gift shop.
 *
 * Uses the `natural` npm package to train a logistic regression classifier
 * on a small labelled review corpus, then classifies free text reviews as
 * "positive" or "negative".
 */

const TRAIN_DATA = [
  { text: 'Absolutely beautiful gift, the recipient loved it', label: 'positive' },
  { text: 'Great quality and it arrived very quickly', label: 'positive' },
  { text: 'Exceeded my expectations, wonderful value for money', label: 'positive' },
  { text: 'The packaging was lovely and the product feels premium', label: 'positive' },
  { text: 'Perfect gift for a birthday, very happy with this purchase', label: 'positive' },
  { text: 'Excellent product, I would buy it again for sure', label: 'positive' },
  { text: 'Lovely design and it works exactly as described', label: 'positive' },
  { text: 'Fantastic gift idea, highly recommended to everyone', label: 'positive' },
  { text: 'Terrible quality, it broke after a single use', label: 'negative' },
  { text: 'Very disappointing, not as described in the listing', label: 'negative' },
  { text: 'Poor quality material, feels cheap and flimsy', label: 'negative' },
  { text: 'The item arrived damaged and the packaging was terrible', label: 'negative' },
  { text: 'I hate this product, it was a waste of money', label: 'negative' },
  { text: 'Awful experience, customer service was rude and unhelpful', label: 'negative' },
  { text: 'Broke straight away and the colour is nothing like the photo', label: 'negative' },
  { text: 'Mediocre at best, I expected much more for that price', label: 'negative' },
];

const tokenizer = new natural.WordTokenizer();
// `natural` exposes PorterStemmer as a ready made instance, not a constructor.
const stemmer = natural.PorterStemmer;

const NEUTRAL_THRESHOLD = 0.55;

let classifier = null;

/**
 * Lazily trains the classifier on the review corpus.
 * In natural v8 a document is registered with addDocument() before train()
 * is called.
 */
function getClassifier() {
  if (!classifier) {
    const model = new natural.LogisticRegressionClassifier();

    for (const sample of TRAIN_DATA) {
      model.addDocument(sample.text, sample.label);
    }

    model.train();
    classifier = model;
  }

  return classifier;
}

/**
 * Splits free text into normalised, stemmed tokens.
 */
export function tokenize(text) {
  if (!text) return [];

  return tokenizer
    .tokenize(String(text).toLowerCase())
    .map((token) => stemmer.stem(token))
    .filter((token) => token.length > 2);
}

/**
 * Classifies a review as "positive", "negative" or "neutral" and returns a
 * confidence score for the winning label.
 */
export async function analyzeSentiment(text) {
  const cleaned = String(text || '').trim();

  if (!cleaned) {
    return { sentiment: 'neutral', score: 0, tokens: [] };
  }

  const tokens = tokenize(cleaned);
  const model = getClassifier();
  const classifications = model.getClassifications(cleaned);

  if (!classifications || classifications.length === 0) {
    return { sentiment: 'neutral', score: 0, tokens };
  }

  const best = classifications[0];
  const score = Number(best.value);
  const sentiment = score < NEUTRAL_THRESHOLD ? 'neutral' : best.label;

  return {
    sentiment,
    score: Number(score.toFixed(4)),
    tokens,
  };
}

export default { analyzeSentiment, tokenize };
