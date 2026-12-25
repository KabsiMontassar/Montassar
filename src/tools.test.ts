import assert from "node:assert/strict";
import { test } from "node:test";
import { checkSignature, readToken, sampleSecret, sampleToken, subnet } from "./tools.ts";

const make = (header: unknown, payload: unknown) =>
  [header, payload].map((o) => Buffer.from(JSON.stringify(o)).toString("base64url")).join(".") + ".";

test("reads a token, accents included", () => {
  assert.equal(readToken(make({ alg: "HS256" }, { name: "Zoé ✓" }))?.payload.name, "Zoé ✓");
  for (const bad of ["", "a.b", "a.b.c", "%%.%%.x", make([], {}), make({}, null)]) assert.equal(readToken(bad), null, bad);
});

test("shows the original values, whatever their size or depth", () => {
  const part = (text: string) => Buffer.from(text).toString("base64url");
  const shown = (text: string) => readToken(`${part("{}")}.${part(text)}.`)?.payloadText;
  assert.equal(shown('{"sub":12345678901234567890}'), '{\n  "sub": 12345678901234567890\n}');
  const mixed = { a: [1, { b: "x, {y}: \"z\"" }], c: {}, d: [], e: null };
  assert.equal(shown(JSON.stringify(mixed)), JSON.stringify(mixed, null, 2));
  assert.ok(shown(`{"a":${"[".repeat(5000)}${"]".repeat(5000)}}`));
});

test("warns about dates and the none algorithm", () => {
  const warnings = (h: unknown, p: unknown) => readToken(make(h, p), 1000)?.warnings;
  assert.deepEqual(warnings({ alg: "HS256" }, { exp: 1001 }), []);
  assert.deepEqual(warnings({ alg: "HS256" }, { exp: 1000 }), ["expired"]);
  assert.deepEqual(warnings({ alg: "None" }, {}), ["none", "noExp"]);
  for (const exp of ["1001", null, 1e20]) assert.deepEqual(warnings({ alg: "HS256" }, { exp }), ["badExp"]);
  assert.deepEqual(warnings({ alg: "HS256" }, { exp: 3000, nbf: 2000 }), ["early"]);
});

test("checks a signature", async () => {
  assert.equal(await checkSignature(sampleToken, sampleSecret), true);
  assert.equal(await checkSignature(sampleToken, "wrong"), false);
  // The same bytes for a decoder that ignores the spare bits
  assert.equal(await checkSignature(sampleToken.slice(0, -1) + "p", sampleSecret), false);
  assert.equal(await checkSignature(sampleToken.slice(0, -5) + "*", sampleSecret), false);
  assert.equal(await checkSignature(make({ alg: "RS256" }, {}), "x"), null);
});

test("splits an IPv4 block", () => {
  const { bits, ...block } = subnet("192.168.10.77/26")!;
  assert.deepEqual(block, {
    prefix: 26, network: "192.168.10.64", broadcast: "192.168.10.127", first: "192.168.10.65", last: "192.168.10.126",
    hosts: 62, mask: "255.255.255.192", wildcard: "0.0.0.63",
  });
  assert.equal(bits, "11000000101010000000101001001101");
  assert.equal(subnet("255.255.255.255/32")?.first, "255.255.255.255");
  assert.equal(subnet("10.0.0.1/31")?.hosts, 2);
  assert.equal(subnet("200.1.2.3/0")?.hosts, 4294967294);
  assert.equal(subnet("200.1.2.3/0")?.mask, "0.0.0.0");
  for (const bad of ["", "10.0.0.0", "256.0.0.0/8", "10.0.0.0/33", "10.0.0/8", "a.b.c.d/8"]) assert.equal(subnet(bad), null, bad);
});
