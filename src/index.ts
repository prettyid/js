import { uuidv7obj } from "uuidv7";
import {
  base32crockford,
} from "@scure/base";

export function randomPrettyId(prefix: string): string {
  const uuid = uuidv7obj();
  const id = base32crockford.encode(uuid.bytes).toLowerCase();
  return `${prefix}_${id}`;
}
