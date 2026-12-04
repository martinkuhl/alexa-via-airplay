import assert from "node:assert/strict";
import { test } from "node:test";
import { showAvahiLine } from "../../../src/airplay/system/avahi-lines.ts";

const NSS = "WARNING: No NSS support for mDNS detected, consider installing nss-mdns!";
const OTHER_V4 =
  "*** WARNING: Detected another IPv4 mDNS stack running on this host. This makes mDNS unreliable and is thus not recommended. ***";
const OTHER_V6 = OTHER_V4.replace("IPv4", "IPv6");

test("the NSS warning is always hidden", () => {
  assert.equal(showAvahiLine(NSS, false), false);
  assert.equal(showAvahiLine(NSS, true), false);
});

test("other-stack warnings are hidden only when shared mDNS is expected", () => {
  for (const line of [OTHER_V4, OTHER_V6]) {
    assert.equal(showAvahiLine(line, false), true);
    assert.equal(showAvahiLine(line, true), false);
  }
});

test("other lines follow the log filter", () => {
  assert.equal(showAvahiLine("Server startup complete. Host name is x.local.", true), true);
  assert.equal(showAvahiLine("bind() failed: Address in use", true), true);
  assert.equal(showAvahiLine("Registering new address record for 10.0.0.2 on eth0.", true), false);
});
