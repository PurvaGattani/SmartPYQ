import { describe, it } from "node:test";
import assert from "node:assert/strict";

import {
  getDisplayNameFromEmail,
  getInitials,
  validateRbuEmail
} from "../src/utils/authSession.js";

describe("validateRbuEmail", () => {
  it("accepts @rbunagpur.in and @rknec.edu addresses with normalization", () => {
    const res1 = validateRbuEmail("  Purva.Gattani@RbuNagpur.in ");
    assert.equal(res1.valid, true);
    assert.equal(res1.email, "purva.gattani@rbunagpur.in");
    assert.equal(res1.domain, "rbunagpur.in");

    const res2 = validateRbuEmail("student@rknec.edu");
    assert.equal(res2.valid, true);
    assert.equal(res2.domain, "rknec.edu");
  });

  it("rejects personal domains and malformed emails", () => {
    assert.equal(validateRbuEmail("user@gmail.com").valid, false);
    assert.equal(validateRbuEmail("user@rknec.in").valid, false);
    assert.equal(validateRbuEmail("invalid-email").valid, false);
    assert.equal(validateRbuEmail("").valid, false);
  });
});

describe("display helpers", () => {
  it("formats display names and initials cleanly", () => {
    assert.equal(getDisplayNameFromEmail("purva.gattani@rbunagpur.in"), "Purva Gattani");
    assert.equal(getInitials("Purva Gattani"), "PG");
    assert.equal(getInitials("Alice"), "AL");
  });
});
