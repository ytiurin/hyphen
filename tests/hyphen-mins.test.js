const createHyphenator = require("../hyphen.js");
const patterns = require("../patterns/en-us.js");

let hyphenate;

beforeAll(() => {
  hyphenate = createHyphenator(patterns, { hyphenChar: "-" });
});

describe("Built-in hyphenmins should work", () => {
  test("Left hyphenMin should be 2", () => {
    expect(hyphenate("slowly")).toBe("slowly");
  });

  test("Right hyphenMin should be 3", () => {
    expect(hyphenate("eventually")).toBe("even-tu-ally");
  });
});
