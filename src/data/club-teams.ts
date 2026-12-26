export const TEAM_NAMES = {
  elan: "F.C.ELAN",
  diego: "F.C.DIEGO",
  oneheart: "ONE HEART",
  masters: "F.C.DIEGO MASTERS",
} as const;

export type ClubTeam = keyof typeof TEAM_NAMES;
