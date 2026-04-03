const {
  analyzeTicket,
  classifyCategory,
  determinePriority,
} = require("../analyzers/ticketAnalyzer");

describe("ticket analyzer classification", () => {
  test("classifies billing tickets from refund keyword", () => {
    const result = classifyCategory("I need a refund for a payment issue");

    expect(result.category).toBe("Billing");
    expect(result.matchedCategoryKeywords).toEqual(expect.arrayContaining(["refund", "payment"]));
  });

  test("falls back to Other when no category matches", () => {
    const result = classifyCategory("Just saying hello to the support team");

    expect(result.category).toBe("Other");
    expect(result.matchedCategoryKeywords).toEqual([]);
  });
});

describe("ticket analyzer priority logic", () => {
  test("assigns P0 to urgent downtime tickets", () => {
    const priority = determinePriority({
      message: "Our checkout is down and this is urgent",
      category: "Technical",
      urgency: true,
    });

    expect(priority).toBe("P0");
  });

  test("enforces refund rule to minimum P1", () => {
    const result = analyzeTicket("Please process my refund when possible");

    expect(result.category).toBe("Billing");
    expect(["P0", "P1"]).toContain(result.priority);
    expect(result.priority).toBe("P1");
  });

  test("assigns P1 to high technical issues", () => {
    const priority = determinePriority({
      message: "The dashboard throws an error for every user",
      category: "Technical",
      urgency: false,
    });

    expect(priority).toBe("P1");
  });
});
