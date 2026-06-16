import type { Transporter } from "@sveltejs/kit";
import { PrettyId } from ".";

export const PrettyIdTransporter: Transporter<PrettyId<string>, string> = {
  encode: (prettyId) => prettyId.toString(),
  decode: (str) => PrettyId.parse(str),
};
