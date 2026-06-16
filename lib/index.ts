import { UUID, uuidv7obj } from "uuidv7";
import { base32crockford } from "@scure/base";
import type { InspectContext } from "node:util";

export class PrettyId<P extends string> {
  private constructor(
    readonly prefix: P,
    readonly bytes: Readonly<Uint8Array>,
  ) {}

  static random<P extends string>(prefix: P) {
    return PrettyId.fromUuid(prefix, uuidv7obj());
  }

  static fromBytes<P extends string>(
    prefix: P,
    bytes: Readonly<Uint8Array>,
  ): PrettyId<P> {
    if (bytes.length !== 16) {
      throw new TypeError("not 128-bit length");
    }

    return new PrettyId(prefix, bytes);
  }

  static fromUuid<P extends string>(
    prefix: P,
    uuid: UUID | string,
  ): PrettyId<P> {
    if (typeof uuid === "string") uuid = UUID.parse(uuid);
    return new PrettyId(prefix, uuid.bytes);
  }

  toUuid() {
    return UUID.ofInner(this.bytes);
  }

  toUuidString() {
    return this.toUuid().toString();
  }

  static parse<P extends string>(input: string): PrettyId<string>;
  static parse<P extends string>(input: string, prefix: P): PrettyId<P>;
  static parse<P>(input: string, prefix?: P) {
    const [inputPrefix, id] = input.split("_", 2);
    if (prefix && inputPrefix !== prefix) throw new Error("Incorrect prefix");
    const bytes = base32crockford.decode(id);
    return PrettyId.fromBytes(inputPrefix, bytes);
  }

  toString(): `${P}_${string}` {
    const id = base32crockford.encode(this.bytes).toLowerCase();
    return `${this.prefix}_${id}`;
  }

  toJSON(): `${P}_${string}` {
    return this.toString();
  }

  [Symbol.for("nodejs.util.inspect.custom")](
    depth: number,
    { stylize }: InspectContext,
  ) {
    return `PrettyId { ${stylize(JSON.stringify(this), "string")} }`;
  }

  equals(other: string | PrettyId<string>): boolean {
    if (typeof other === "string") other = PrettyId.parse(other);
    if (this.prefix !== other.prefix) return false;
    return this.compareTo(other as PrettyId<P>) === 0;
  }

  compareTo(other: PrettyId<P>): -1 | 0 | 1 {
    if (this.prefix < other.prefix) return -1;
    if (this.prefix > other.prefix) return 1;

    for (let i = 0; i < 16; i++) {
      const diff = this.bytes[i] - other.bytes[i];
      if (diff !== 0) {
        return Math.sign(diff) as -1 | 1;
      }
    }
    return 0;
  }
}

export function randomPrettyId<P extends string>(prefix: P) {
  return PrettyId.random(prefix).toString();
}
