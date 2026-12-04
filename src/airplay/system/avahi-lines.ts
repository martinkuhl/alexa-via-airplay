import { AVAHI_LOG_FILTER, AVAHI_NSS_WARNING, AVAHI_OTHER_STACK } from "../constants.ts";

export function showAvahiLine(line: string, sharedMdnsExpected: boolean): boolean {
  if (AVAHI_NSS_WARNING.test(line)) return false;
  if (sharedMdnsExpected && AVAHI_OTHER_STACK.test(line)) return false;
  return AVAHI_LOG_FILTER.test(line);
}
