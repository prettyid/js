import { customType } from "drizzle-orm/pg-core";
import { PrettyId } from ".";

export const prettyId = <P extends string>(prefix: P) =>
  customType<{
    data: PrettyId<P>;
    driverData: string;
    notNull: true;
    default: true;
  }>({
    dataType: () => "uuid",
    toDriver: (value) => value.toUuidString(),
    fromDriver: (value) => PrettyId.fromUuid(prefix, value),
  });
