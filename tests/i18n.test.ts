import { test } from "node:test";
import assert from "node:assert/strict";
import { I18N, PAGINA } from "../src/pagina.ts";

test("three languages with identical key sets", () => {
  const keys = (lang: string) => Object.keys(I18N[lang]).sort();
  assert.deepEqual(keys("pt"), keys("en"));
  assert.deepEqual(keys("es"), keys("en"));
  assert.ok(keys("en").length >= 20);
});

test("page has selector, saved preference and English default", () => {
  for (const want of ["localStorage", 'data-lang="en"', 'data-lang="pt"', 'data-lang="es"',
                      'localStorage.getItem(KEY)||"en"']) {
    assert.ok(PAGINA.includes(want), want);
  }
});
