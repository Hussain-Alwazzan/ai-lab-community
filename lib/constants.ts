export const SKOOL_URL = "TODO_SKOOL_URL";

export const PRICING_TIERS = [
  {
    name: "Founding Member",
    price: "7 KD",
    period: "/month",
    spots: 30,
    label: "First 30 spots",
    highlight: true,
  },
  {
    name: "Early Builder",
    price: "12 KD",
    period: "/month",
    spots: 45,
    label: "Next 45 spots",
    highlight: false,
  },
  {
    name: "Standard",
    price: "18 KD",
    period: "/month",
    spots: null,
    label: "After that",
    highlight: false,
  },
] as const;
