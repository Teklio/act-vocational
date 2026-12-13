import type { IconType } from "react-icons";
import { FaGem, FaShoePrints, FaSprayCan, FaUtensils } from "react-icons/fa";
import { GiNeedleDrill, GiSewingNeedle } from "react-icons/gi";

export const programmeIcons: Record<string, IconType> = {
  stitch: GiSewingNeedle,
  embroidery: GiNeedleDrill,
  jewel: FaGem,
  mat: FaShoePrints,
  soap: FaSprayCan,
  pickle: FaUtensils,
};
