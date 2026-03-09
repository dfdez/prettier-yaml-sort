import { parsers } from "prettier/parser-yaml.js";

const getKeyName = (node) => {
  if (!node || !node.children || node.children.length === 0) return "";
  const keyNode = node.children[0];
  if (!keyNode) return "";

  // Handle different potential AST structures for keys
  if (keyNode.value !== undefined) return String(keyNode.value);
  if (keyNode.children && keyNode.children.length > 0) {
    const firstChild = keyNode.children[0];
    if (firstChild.value !== undefined) return String(firstChild.value);
  }
  return "";
};

const walkYaml = (node) => {
  if (!node) return;

  if (node.type === "mapping") {
    if (node.children && node.children.length > 1) {
      node.children.sort((a, b) => {
        const keyA = getKeyName(a);
        const keyB = getKeyName(b);
        return keyA.localeCompare(keyB, undefined, {
          numeric: true,
          sensitivity: "base",
        });
      });
    }
  }

  if (node.children) {
    node.children.forEach(walkYaml);
  }
};

const sortKeys = (ast) => {
  walkYaml(ast);
  return ast;
};

export default {
  parsers: {
    yaml: {
      ...parsers.yaml,
      parse: (text, options) => {
        const ast = parsers.yaml.parse(text, options);
        sortKeys(ast);
        return ast;
      },
    },
  },
};
