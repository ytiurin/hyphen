const createHyphenator = require("../hyphen.js");
const patternsDe = require("../patterns/de-1996.js");
const patternsEs = require("../patterns/es.js");
const patternsRu = require("../patterns/ru.js");

describe("Punctuation marks should not be a part of the word", () => {
  test("Spanish inverted marks", () => {
    const hyphenate = createHyphenator(patternsEs, { hyphenChar: "-" });

    expect(hyphenate("¡Atención! ¿Alguien?")).toBe("¡Aten-ción! ¿Al-guien?");
  });

  test("Russian quotation marks", () => {
    const hyphenate = createHyphenator(patternsRu, { hyphenChar: "-" });

    expect(hyphenate("«Россия» и «армия»")).toBe("«Рос-сия» и «ар-мия»");
  });

  test("German quotation marks", () => {
    const hyphenate = createHyphenator(patternsDe, { hyphenChar: "-" });

    expect(hyphenate("»Unabhängigkeit«")).toBe("»Un-ab-hän-gig-keit«");
  });
});
