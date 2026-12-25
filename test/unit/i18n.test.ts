import { existsSync, readdirSync, readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vite-plus/test";
import { REFERENCE_KEYS } from "../../layers/base/shared/utils/reference-keys";

const layersDir = fileURLToPath(new URL("../../layers/", import.meta.url));

function flatten(value: unknown, prefix = ""): [string, unknown][] {
  if (typeof value !== "object" || value === null) return [[prefix, value]];
  return Object.entries(value).flatMap(([key, child]) =>
    flatten(child, prefix ? `${prefix}.${key}` : key),
  );
}

function readMessages(path: string) {
  return new Map(flatten(JSON.parse(readFileSync(path, "utf8"))));
}

const localeDirs = readdirSync(layersDir)
  .map((layer) => `${layersDir}${layer}/i18n/locales/`)
  .filter((dir) => existsSync(dir));

describe("i18n messages", () => {
  it.each(localeDirs)("has the same non-empty keys in en and pt (%s)", (dir) => {
    const en = readMessages(`${dir}en.json`);
    const pt = readMessages(`${dir}pt.json`);

    expect(new Set(pt.keys())).toEqual(new Set(en.keys()));
    expect([...en.values(), ...pt.values()]).not.toContain("");
  });

  it.each(["en", "pt"])("labels every reference key in %s", (locale) => {
    const messages = readMessages(`${layersDir}base/i18n/locales/${locale}.json`);
    const expected = Object.entries(REFERENCE_KEYS).flatMap(([group, keys]) =>
      keys.map((key) => `${group}.${key}`),
    );

    expect(expected.filter((key) => !messages.has(key))).toEqual([]);
  });
});
