import { ERR } from "../constants/errors.js";

export const fail = (code) => {
  const msg = ERR[code] || ERR.UNKNOWN;
  throw new Error(`[ERROR] ${msg}`);
};
