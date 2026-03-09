import { describe, it, expect } from "vitest";
import prettier from "prettier";
import plugin from "../src/index.js";

const format = async (code) => {
  return await prettier.format(code, {
    parser: "yaml",
    plugins: [plugin],
  });
};

describe("prettier-yaml-sort", () => {
  it("should sort mapping keys alphabetically", async () => {
    const input = `
z: 1
a: 2
m: 3
`;
    const expected = `a: 2
m: 3
z: 1
`;
    const output = await format(input);
    expect(output).toBe(expected);
  });

  it("should handle nested mappings", async () => {
    const input = `
root:
  z: 1
  a: 2
`;
    const expected = `root:
  a: 2
  z: 1
`;
    const output = await format(input);
    expect(output).toBe(expected);
  });
});
