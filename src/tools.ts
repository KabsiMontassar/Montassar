export const sampleToken =
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiJtb250YXNzYXIiLCJyb2xlIjoiZW5naW5lZXIiLCJpYXQiOjE3NjY2MjA4MDAsImV4cCI6NDEwMjQ0NDgwMH0.fYfwuXfTRb2bdoX03Ct1eK0BTk7g9QzbI2aZ3mpUPYo";
export const sampleSecret = "portfolio";

type Json = Record<string, unknown>;
export type Warning = "none" | "noExp" | "badExp" | "expired" | "early";

const bytes = (part: string) => {
  if (!/^[\w-]*$/.test(part)) throw new Error("not base64url");
  const base64 = part.replace(/-/g, "+").replace(/_/g, "/");
  const binary = atob(base64);
  // atob ignores the spare bits of the last character, so an edited token could pass for the original
  if (btoa(binary).replace(/=+$/, "") !== base64) throw new Error("not canonical");
  return Uint8Array.from(binary, (c) => c.charCodeAt(0));
};
/** Indents the original text: going through JSON.parse would round integers above 2^53. */
const indent = (json: string) => {
  let depth = 0;
  // The indentation stops growing at 40 levels, or a deeply nested token would fill the memory
  const line = () => "\n" + "  ".repeat(Math.min(depth, 40));
  return Array.from(json.matchAll(/"(?:\\.|[^"\\])*"|\{\s*\}|\[\s*\]|[{}[\],:]|[^\s{}[\],:"]+/g), ([part]) => {
    if (part === "{" || part === "[") return depth++, part + line();
    if (part === "}" || part === "]") return depth--, line() + part;
    if (part === ",") return part + line();
    return part === ":" ? ": " : part;
  }).join("");
};
const object = (part: string): { value: Json; text: string } => {
  const text = new TextDecoder("utf-8", { fatal: true }).decode(bytes(part));
  const value = JSON.parse(text);
  if (typeof value !== "object" || value === null || Array.isArray(value)) throw new Error("not an object");
  return { value, text: indent(text) };
};

/** Reads a token without checking its signature. Null when it is not a JWT. */
export function readToken(token: string, now = Date.now() / 1000) {
  const parts = token.trim().split(".");
  if (parts.length !== 3) return null;
  try {
    const { value: header, text: headerText } = object(parts[0]);
    const { value: payload, text: payloadText } = object(parts[1]);
    const warnings: Warning[] = [];
    if (String(header.alg).toLowerCase() === "none") warnings.push("none");
    if (payload.exp === undefined) warnings.push("noExp");
    else if (typeof payload.exp !== "number" || Number.isNaN(new Date(payload.exp * 1000).getTime())) warnings.push("badExp");
    else if (payload.exp <= now) warnings.push("expired");
    if (typeof payload.nbf === "number" && payload.nbf > now) warnings.push("early");
    return { header, payload, headerText, payloadText, warnings };
  } catch {
    return null;
  }
}

/** Checks an HS256, HS384 or HS512 signature. Null when the token uses another algorithm. */
export async function checkSignature(token: string, secret: string) {
  const [head, body, signature] = token.trim().split(".");
  const alg = /^HS(256|384|512)$/.exec(String(readToken(token)?.header.alg));
  if (!alg) return null;
  const text = new TextEncoder();
  const key = await crypto.subtle.importKey("raw", text.encode(secret), { name: "HMAC", hash: `SHA-${alg[1]}` }, false, ["verify"]);
  try {
    return await crypto.subtle.verify("HMAC", key, bytes(signature), text.encode(`${head}.${body}`));
  } catch {
    return false;
  }
}

/** Everything about an IPv4 block such as 192.168.10.0/24. Null when it is not one. */
export function subnet(input: string) {
  const match = /^(\d{1,3})\.(\d{1,3})\.(\d{1,3})\.(\d{1,3})\/(\d{1,2})$/.exec(input.trim());
  if (!match) return null;
  const [a, b, c, d, prefix] = match.slice(1).map(Number);
  if ([a, b, c, d].some((n) => n > 255) || prefix > 32) return null;
  // Plain arithmetic: JavaScript's bit operators work on signed 32-bit numbers
  const size = 2 ** (32 - prefix);
  const address = ((a * 256 + b) * 256 + c) * 256 + d;
  const network = Math.floor(address / size) * size;
  const last = network + size - 1;
  const show = (n: number) => [2 ** 24, 2 ** 16, 2 ** 8, 1].map((unit) => Math.floor(n / unit) % 256).join(".");
  // A /31 is a two-ended link and a /32 a single host: neither gives up addresses to network and broadcast
  const whole = prefix >= 31;
  return {
    prefix,
    network: show(network),
    broadcast: whole ? null : show(last),
    first: show(whole ? network : network + 1),
    last: show(whole ? last : last - 1),
    hosts: whole ? size : size - 2,
    mask: show(2 ** 32 - size),
    wildcard: show(size - 1),
    bits: address.toString(2).padStart(32, "0"),
  };
}
