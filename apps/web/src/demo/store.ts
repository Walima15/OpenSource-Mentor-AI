import type { ChatMessage, Conversation } from "@/lib/api";

const KEY = "osma-demo-conversations";

type Stored = {
  conversations: Conversation[];
  messages: Record<string, ChatMessage[]>;
};

function empty(): Stored {
  return { conversations: [], messages: {} };
}

function read(): Stored {
  if (typeof window === "undefined") return empty();
  try {
    const raw = window.localStorage.getItem(KEY);
    if (!raw) return empty();
    const parsed = JSON.parse(raw) as Stored;
    if (!parsed || !Array.isArray(parsed.conversations) || typeof parsed.messages !== "object") {
      return empty();
    }
    return parsed;
  } catch {
    return empty();
  }
}

function write(store: Stored) {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(KEY, JSON.stringify(store));
}

export function listConversations(): Conversation[] {
  return read().conversations;
}

export function getMessages(id: string): ChatMessage[] | null {
  const store = read();
  if (!store.conversations.some((item) => item.id === id)) return null;
  return store.messages[id] ?? [];
}

export function deleteConversation(id: string) {
  const store = read();
  store.conversations = store.conversations.filter((item) => item.id !== id);
  delete store.messages[id];
  write(store);
}

export function appendTurn(
  conversationId: string | undefined,
  title: string,
  user: ChatMessage,
  assistant: ChatMessage,
): string {
  const store = read();
  const id = conversationId && store.messages[conversationId] ? conversationId : crypto.randomUUID();
  const now = new Date().toISOString();
  const existing = store.conversations.find((item) => item.id === id);
  if (existing) {
    existing.updated_at = now;
  } else {
    store.conversations.unshift({ id, title: title.slice(0, 80), updated_at: now });
  }
  store.messages[id] = [...(store.messages[id] ?? []), user, assistant];
  write(store);
  return id;
}
