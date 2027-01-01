import content from "./content.json" with { type: "json" };

type Lesson = {
  id: string;
  path_id: string;
  title: string;
  summary: string;
  body: string;
  keywords?: string[];
  concepts?: string[];
};

const LESSONS = content.lessons as Record<string, Lesson>;

const BANNER =
  "> Hosted demo, guide mode: no language model answered this turn. OSMA assembled the reply from the sample curriculum in this site. Run OSMA locally with Ollama if you want a conversational mentor.\n\n";

export function guideReply(message: string, openPath?: string | null): { content: string; traces: { name: string; ok: boolean; summary: string }[] } {
  const query = message.trim().toLowerCase();
  if (openPath) {
    return {
      content:
        BANNER +
        `The open sample file is \`${openPath}\`. This hosted demo is read-only and is not a live clone.\n\n` +
        "Ask about building the project, a first issue, or a review. For the real tree, run OSMA locally and clone from Workspace.",
      traces: [{ name: "demo_workspace", ok: true, summary: `Sample file ${openPath}` }],
    };
  }

  const scored = Object.values(LESSONS)
    .map((lesson) => ({ lesson, score: scoreLesson(query, lesson) }))
    .filter((item) => item.score > 0)
    .sort((a, b) => b.score - a.score);

  if (scored.length) {
    const lesson = scored[0].lesson;
    return {
      content: BANNER + `## ${lesson.title}\n\n${lesson.summary}\n\n${lesson.body}`,
      traces: [{ name: "explain_concept", ok: true, summary: `Lesson: ${lesson.title}` }],
    };
  }

  if (query.includes("good first") || query.includes("issue")) {
    return {
      content:
        BANNER +
        "The hosted demo does not call GitHub. Open the Start here lesson on finding work: `/learn/start-here/start-good-first-issues`. Bitcoin Core currently recommends review and testing rather than waiting for a good-first-issue label.",
      traces: [{ name: "find_good_first_issues", ok: true, summary: "Demo: GitHub lookups are off" }],
    };
  }

  return {
    content:
      BANNER +
      "No sample lesson matched. Try “Explain UTXOs”, “How do I build Bitcoin Core?”, “How do ACK and NACK work?”, or open the Start here path.",
    traces: [{ name: "explain_concept", ok: true, summary: "No curriculum match" }],
  };
}

function scoreLesson(query: string, lesson: Lesson): number {
  let score = 0;
  if (query.includes(lesson.id.replaceAll("-", " ")) || query.includes(lesson.id)) score += 12;
  if (query.includes(lesson.title.toLowerCase())) score += 8;
  const terms = [...(lesson.keywords ?? []), ...(lesson.concepts ?? []), lesson.id];
  for (const term of terms) {
    if (term && query.includes(term.toLowerCase())) score += 5;
  }
  return score;
}
