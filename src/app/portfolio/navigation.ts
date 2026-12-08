export const categories = [
  { id: "field", label: "현장 운영" },
  { id: "mobile", label: "모바일·학습" },
  { id: "platform", label: "플랫폼·커머스" },
  { id: "data", label: "AI·데이터" },
];

export const chapters = [
  { id: "profile", title: "프로필", icon: "◉" },
  { id: "projects", title: "프로젝트", icon: "▦" },
  { id: "experience", title: "경력", icon: "▤" },
  { id: "skills", title: "기술 경험", icon: "⌘" },
  { id: "education", title: "학력·교육", icon: "▱" },
];

export const icons: Record<string, string> = {
  "wellness-dive": "🌿", "wellness-admin": "🗃️",
  "wellness-festa": "🎟️", "humanbalance-erp": "🗂️", "balance-fitter": "🏋️",
  "proposal-automation": "📝", "k-lingo": "💬", "mask-hero": "🎮",
  "kmd-delivered": "🛍️", "sober-marathon": "🧭", "ontact-korea": "📦",
  "think-move": "📚", "wellness-shop": "🛒", "semicon-fitness": "🏃",
  "english-moya": "🎧", "autumn-books": "📖",
};

export function fieldQuery(id?: string) {
  return categories.some(c => c.id === id) ? "?field=" + id : "";
}
