import { customType } from "drizzle-orm/pg-core";
import { PrettyId } from ".";

export const prettyId = <P extends string>(name: string, prefix: P) =>
  customType<{
    data: PrettyId<P>;
    driverData: string;
    notNull: true;
    default: true;
  }>({
    dataType: () => "uuid",
    toDriver: (value) =>
      (typeof value === "string"
        ? PrettyId.parse(value)
        : value
      ).toUuidString(),
    fromDriver: (value) => PrettyId.fromUuid(prefix, value),
  })(name);
