// lib/aiHelper.ts

export type AIAnalysis = {
  urgency: "Low" | "Medium" | "High" | "Critical";
  suggestedTags: string[];
  category: string;
  sentimentScore: number;
};

export const analyzeRequest = (text: string): AIAnalysis => {
  const input = text.toLowerCase();
  
  // 1. ADVANCED URGENCY DETECTION
  let urgency: AIAnalysis["urgency"] = "Low";
  const highKeywords = ["urgent", "deadline", "tomorrow", "tonight", "asap", "due", "exam", "demo"];
  const criticalKeywords = ["broken", "error", "crashing", "help now", "emergency"];

  if (criticalKeywords.some(word => input.includes(word))) {
    urgency = "Critical";
  } else if (highKeywords.some(word => input.includes(word))) {
    urgency = "High";
  } else if (input.length > 10) {
    urgency = "Medium";
  }

  // 2. SMART CATEGORY & TAG SUGGESTIONS
  const tags: string[] = [];
  let category = "General";

  const mappings = [
    { key: ["css", "responsive", "tailwind", "flexbox", "grid", "frontend"], tag: "Frontend", cat: "Web Dev" },
    { key: ["react", "nextjs", "hydration", "hooks", "state"], tag: "Next.js", cat: "Web Dev" },
    { key: ["figma", "ui", "ux", "design", "layout", "color", "typography"], tag: "Design", cat: "UI/UX" },
    { key: ["firebase", "database", "auth", "backend", "api", "firestore"], tag: "Firebase", cat: "Backend" },
    { key: ["python", "data", "ml", "ai", "analysis"], tag: "Data Science", cat: "AI/ML" }
  ];

  mappings.forEach(({ key, tag, cat }) => {
    if (key.some(word => input.includes(word))) {
      tags.push(tag);
      category = cat;
    }
  });

  // 3. SENTIMENT / EFFORT SCORE (0 to 100)
  // Higher score for detailed descriptions
  const sentimentScore = Math.min(Math.floor((text.length / 200) * 100), 100);

  return { 
    urgency, 
    suggestedTags: [...new Set(tags)], // Remove duplicates
    category,
    sentimentScore 
  };
};