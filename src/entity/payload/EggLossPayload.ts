export type EggLossPayload = {
  eggSize: string;
  /** "broken" | "eaten" | "given away" */
  reason: string;
  quantity: number;
};
