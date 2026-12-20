import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { getTopics } from "../src/lib/content";
import { editorChallenges } from "../src/lib/paths";

const rules = readFileSync(new URL("../public/_redirects", import.meta.url), "utf8")
  .split("\n")
  .filter((line) => line && !line.startsWith("#"))
  .map((line) => line.split(" "));

describe("the redirects", () => {
  it("send a lesson with no challenge for the code editor to its challenge list", () => {
    const lessons = getTopics("en")
      .flatMap((topic) => topic.lessons)
      .filter((lesson) => lesson.challenges.length > 0 && editorChallenges(lesson).length === 0)
      .map(({ topic, slug }) => [
        `/:lang/plugging-it-in/${topic}/${slug}/`,
        `/:lang/topics/${topic}/${slug}/programming/`,
        "301",
      ]);
    expect(lessons.length).toBeGreaterThan(0);
    expect(rules).toEqual(expect.arrayContaining(lessons));
  });

  it("stay within Cloudflare's limit of 100 rules with a splat or placeholder", () => {
    expect(rules.filter(([from]) => /[*:]/.test(from)).length).toBeLessThanOrEqual(100);
  });
});
