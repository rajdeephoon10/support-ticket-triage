const CATEGORY_KEYWORDS = {
  Billing: ["refund", "payment", "charged"],
  Technical: ["error", "bug", "crash"],
  Account: ["login", "password", "account"],
  "Feature Request": ["feature", "request", "improve"],
};

const URGENCY_KEYWORDS = ["urgent", "asap", "immediately", "down"];
const HIGH_ISSUE_KEYWORDS = ["error", "bug", "crash", "failed", "blocked"];

const PRIORITY_RANK = {
  P0: 0,
  P1: 1,
  P2: 2,
  P3: 3,
};

function normalizeMessage(message) {
  return message.toLowerCase();
}

function getMatchedKeywords(text, keywords) {
  return keywords.filter((keyword) => text.includes(keyword));
}

function classifyCategory(message) {
  const normalized = normalizeMessage(message);

  let bestCategory = "Other";
  let bestMatches = [];

  Object.entries(CATEGORY_KEYWORDS).forEach(([category, keywords]) => {
    const matches = getMatchedKeywords(normalized, keywords);

    if (matches.length > bestMatches.length) {
      bestCategory = category;
      bestMatches = matches;
    }
  });

  if (normalized.includes("refund")) {
    bestCategory = "Billing";
    bestMatches = Array.from(new Set([...bestMatches, "refund"]));
  }

  return {
    category: bestCategory,
    matchedCategoryKeywords: bestMatches,
  };
}

function detectUrgency(message) {
  const normalized = normalizeMessage(message);
  return getMatchedKeywords(normalized, URGENCY_KEYWORDS);
}

function determinePriority({ message, category, urgency }) {
  const normalized = normalizeMessage(message);

  if (urgency || normalized.includes("system down") || normalized.includes("down")) {
    return "P0";
  }

  const hasHighIssue = HIGH_ISSUE_KEYWORDS.some((keyword) => normalized.includes(keyword));

  if (normalized.includes("refund")) {
    return hasHighIssue ? "P0" : "P1";
  }

  if (hasHighIssue) {
    return "P1";
  }

  if (category === "Billing" || category === "Account" || category === "Feature Request") {
    return "P2";
  }

  return "P3";
}

function ensureMinimumPriority(currentPriority, minimumPriority) {
  return PRIORITY_RANK[currentPriority] > PRIORITY_RANK[minimumPriority]
    ? minimumPriority
    : currentPriority;
}

function calculateConfidence({
  categoryKeywordMatches,
  urgencyKeywordMatches,
  message,
  category,
}) {
  const normalized = normalizeMessage(message);
  let score = 0.2;

  score += Math.min(categoryKeywordMatches.length * 0.2, 0.4);
  score += Math.min(urgencyKeywordMatches.length * 0.15, 0.3);

  if (category !== "Other") {
    score += 0.1;
  }

  if (normalized.includes("refund")) {
    score += 0.15;
  }

  return Math.min(Number(score.toFixed(2)), 0.99);
}

function analyzeTicket(message) {
  const { category, matchedCategoryKeywords } = classifyCategory(message);
  const urgencyKeywordMatches = detectUrgency(message);
  const urgency = urgencyKeywordMatches.length > 0;
  let priority = determinePriority({ message, category, urgency });

  if (normalizeMessage(message).includes("refund")) {
    priority = ensureMinimumPriority(priority, "P1");
  }

  const keywords = Array.from(
    new Set([...matchedCategoryKeywords, ...urgencyKeywordMatches]),
  );

  const confidence = calculateConfidence({
    categoryKeywordMatches: matchedCategoryKeywords,
    urgencyKeywordMatches,
    message,
    category,
  });

  return {
    category,
    priority,
    keywords,
    urgency,
    confidence,
  };
}

module.exports = {
  CATEGORY_KEYWORDS,
  URGENCY_KEYWORDS,
  analyzeTicket,
  classifyCategory,
  determinePriority,
};
