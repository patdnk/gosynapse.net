import { test } from "node:test";
import assert from "node:assert/strict";

import { isFreeEmail } from "./free-email.ts";

test("common consumer domains are free", () => {
  for (const email of [
    "pat@gmail.com",
    "pat@googlemail.com",
    "pat@outlook.com",
    "pat@hotmail.co.uk",
    "pat@live.co.uk",
    "pat@yahoo.co.uk",
    "pat@icloud.com",
    "pat@proton.me",
    "pat@pm.me",
    "pat@btinternet.com",
    "pat@virginmedia.com",
  ]) {
    assert.equal(isFreeEmail(email), true, email);
  }
});

test("matching ignores capitals", () => {
  assert.equal(isFreeEmail("Jane.Hart@GMail.COM"), true);
  assert.equal(isFreeEmail("jane@Outlook.Com"), true);
});

test("only the whole domain counts", () => {
  assert.equal(isFreeEmail("jane@gmail.com.ashgrove.example"), false);
  assert.equal(isFreeEmail("jane@notgmail.com"), false);
  assert.equal(isFreeEmail("jane@mail.gmail.com"), false);
});

test("work addresses are not free", () => {
  assert.equal(isFreeEmail("jane@ashgrove.example"), false);
  assert.equal(isFreeEmail("jane@fernhollow.co.uk"), false);
});

test("text without an address is not free", () => {
  assert.equal(isFreeEmail("gmail.com"), false);
  assert.equal(isFreeEmail(""), false);
});
