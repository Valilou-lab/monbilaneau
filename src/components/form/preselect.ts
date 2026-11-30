import type { NeedId } from "./types";

/** Window event used by the solution cards to pre-tick a need in question 1. */
export const PRESELECT_NEED_EVENT = "mbe:preselect-need";

export function preselectNeed(need: NeedId) {
  window.dispatchEvent(new CustomEvent<NeedId>(PRESELECT_NEED_EVENT, { detail: need }));
}
