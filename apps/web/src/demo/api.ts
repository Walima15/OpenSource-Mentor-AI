import { ApiError } from "../lib/api";
import content from "./content.json" with { type: "json" };
import { guideReply } from "./guide";
import { demoWorkspaceId } from "./mode";
import { sampleFile, sampleTree } from "./sampleWorkspace";
import { appendTurn, deleteConversation, getMessages, listConversations } from "./store";

type Json = Record<string, unknown>;

const lessons = content.lessons as Record<string, Json>;
const quizzes = content.quizzes as Record<
  string,
  { prompt: string; choices: string[]; answer: number; explanation: string }[]
>;
const guides = content.project_guides as Record<string, Json>;
const ideProjects = content.ide_projects as Array<Json & { slug: string }>;

function fail(status: number, detail: string): never {
  throw new ApiError(status, detail);
}

function parseBody(init?: RequestInit): Json {
  if (!init?.body || typeof init.body !== "string") return {};
  try {
    return JSON.parse(init.body) as Json;
  } catch {
    fail(400, "Invalid JSON");
  }
}

function slugFromWorkspace(id: string): string | null {
  if (!id.startsWith("demo-")) return null;
  const slug = id.slice(5);
  return ideProjects.some((item) => item.slug === slug) ? slug : null;
}

export async function demoApi<T>(path: string, init?: RequestInit): Promise<T> {
  const method = (init?.method || "GET").toUpperCase();
  const [rawPath, rawQuery] = path.split("?");
  const query = new URLSearchParams(rawQuery || "");
  const parts = rawPath.split("/").filter(Boolean);

  if (parts[0] === "health") {
    return { status: "ok", llm_configured: false, github_token_configured: false, model: null, demo: true } as T;
  }

  if (parts[0] !== "api" || parts[1] !== "v1") fail(404, "Not found");

  if (parts[2] === "curriculum" && parts[3] === "paths" && method === "GET") {
    if (!parts[4]) return { paths: content.paths } as T;
    const found = (content.paths as Array<{ id: string }>).find((item) => item.id === parts[4]);
    if (!found) fail(404, "Learning path not found");
    return found as T;
  }

  if (parts[2] === "curriculum" && parts[3] === "lessons" && parts[4]) {
    const lesson = lessons[parts[4]];
    if (!lesson) fail(404, "Lesson not found");
    if (parts[5] === "quiz" && method === "POST") {
      const key = quizzes[parts[4]];
      const answers = parseBody(init).answers;
      if (!Array.isArray(answers) || answers.length !== key.length) fail(422, "Could not grade that quiz");
      let score = 0;
      const results = key.map((question, index) => {
        const given = Number(answers[index]);
        const correct = given === question.answer;
        if (correct) score += 1;
        return {
          prompt: question.prompt,
          correct,
          explanation: question.explanation,
          correct_choice: question.choices[question.answer],
        };
      });
      return { score, total: key.length, results } as T;
    }
    if (method === "GET") return lesson as T;
  }

  if (parts[2] === "projects" && method === "GET") {
    if (!parts[3]) return { projects: content.projects } as T;
    const guide = guides[parts[3]];
    if (!guide) fail(404, "Project not found");
    if (parts[4] === "issues") {
      return {
        issues: [],
        note: "The hosted demo does not call GitHub. Open the Start here lesson on finding issues, or run OSMA locally to search live labels.",
      } as T;
    }
    return guide as T;
  }

  if (parts[2] === "conversations") {
    if (method === "GET" && !parts[3]) return { conversations: listConversations() } as T;
    if (method === "GET" && parts[3]) {
      const messages = getMessages(parts[3]);
      if (!messages) fail(404, "Conversation not found");
      return { messages } as T;
    }
    if (method === "DELETE" && parts[3]) {
      deleteConversation(parts[3]);
      return undefined as T;
    }
  }

  if (parts[2] === "chat" && method === "POST") {
    const body = parseBody(init);
    const message = String(body.message || "").trim();
    if (!message) fail(422, "message is empty");
    const openPath = typeof body.open_path === "string" ? body.open_path : null;
    const reply = guideReply(message, openPath);
    const now = new Date().toISOString();
    const user = {
      id: crypto.randomUUID(),
      role: "user" as const,
      content: message,
      tool_trace: [],
      created_at: now,
    };
    const assistant = {
      id: crypto.randomUUID(),
      role: "assistant" as const,
      content: reply.content,
      tool_trace: reply.traces,
      created_at: now,
    };
    const conversationId = appendTurn(
      typeof body.conversation_id === "string" ? body.conversation_id : undefined,
      message,
      user,
      assistant,
    );
    return { conversation_id: conversationId, mode: "guide", message: assistant } as T;
  }

  if (parts[2] === "workspaces") {
    if (parts[3] === "projects" && method === "GET") {
      return { projects: ideProjects, recommended_model: content.recommended_model } as T;
    }
    if (!parts[3] && method === "GET") {
      return {
        workspaces: ideProjects.map((project) => workspaceInfo(project.slug)),
      } as T;
    }
    if (!parts[3] && method === "POST") {
      const slug = String(parseBody(init).project || "");
      if (!ideProjects.some((item) => item.slug === slug)) fail(400, "Unknown project");
      return workspaceInfo(slug) as T;
    }
    const slug = slugFromWorkspace(parts[3] || "");
    if (!slug) fail(404, "Workspace not found");
    if (!parts[4] && method === "GET") return workspaceInfo(slug) as T;
    if (parts[4] === "tree" && method === "GET") {
      return {
        entries: sampleTree(slug).map((file) => ({ path: file.path, type: "file" as const })),
      } as T;
    }
    if (parts[4] === "file" && method === "GET") {
      const filePath = query.get("path") || "";
      const file = sampleFile(slug, filePath);
      if (!file) fail(404, "File not found");
      return {
        path: file.path,
        binary: false,
        truncated: false,
        text: file.text,
        sha256: "demo",
      } as T;
    }
    if (parts[4] === "file" && method === "POST") {
      fail(403, "The hosted demo IDE is read-only. Run OSMA locally to edit a clone.");
    }
    if (parts[4] === "search" && method === "POST") {
      const needle = String(parseBody(init).query || "").toLowerCase();
      const matches: { path: string; line: number; text: string }[] = [];
      for (const file of sampleTree(slug)) {
        const lines = file.text.split("\n");
        lines.forEach((line, index) => {
          if (line.toLowerCase().includes(needle)) {
            matches.push({ path: file.path, line: index + 1, text: line.slice(0, 160) });
          }
        });
      }
      return { matches: matches.slice(0, 30) } as T;
    }
    if (parts[4] === "edits") {
      if (method === "GET") return { edits: [] } as T;
      fail(403, "The hosted demo IDE is read-only.");
    }
  }

  fail(404, "Not found");
}

function workspaceInfo(slug: string) {
  const project = ideProjects.find((item) => item.slug === slug);
  if (!project) fail(404, "Workspace not found");
  return {
    id: demoWorkspaceId(slug),
    slug: project.slug,
    name: project.name,
    owner: project.owner,
    repo: project.repo,
    summary: project.summary,
    language: project.language,
    contributing: project.contributing,
    setup_steps: project.setup_steps,
    test_steps: project.test_steps,
    checklist: project.checklist,
    recommended_model: project.recommended_model,
    clone_note: "Hosted demo: sample, read-only tree. This is not a live clone.",
    issue_hint: project.issue_hint,
    learn_links: project.learn_links,
    file_chars: project.file_chars,
  };
}
