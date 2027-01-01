export const en = {
  brand: "OSMA",
  brandLong: "Open Source Mentor",
  navStart: "Start here",
  navLearn: "Learn",
  navProjects: "Projects",
  navWorkspace: "Workspace",
  navMentor: "Mentor",
  language: "Language",
  langEn: "English",
  langBem: "Bemba",
  langNya: "Nyanja",
  draftBanner:
    "Bemba and Nyanja text is a draft pending native-speaker review. English is the source text.",
  draftFileNote: "DRAFT — pending native-speaker review. Not reviewed by a native speaker.",
  demoBanner:
    "Hosted demo: guide mode, sample lessons, and a read-only sample IDE. No Ollama, no backend, and no live GitHub clone.",
  homeKicker: "Bitcoin and Lightning open source",
  homeTitle: "A local mentor for the work of contributing, starting with developers in Zambia and across Africa.",
  homeLead:
    "OSMA helps you learn the protocol, build the software, and review a patch. You still write the change. It will not open a pull request or ACK code you have not read.",
  homeStart: "Start the learning path",
  homeCurriculum: "Browse the curriculum",
  homeMentor: "Ask the mentor",
  homePrivacyTitle: "What stays on your machine",
  homePrivacy:
    "In the default local install, guide mode calls no model. Chat stays in local SQLite. Ollama, if you opt in, runs on loopback. The hosted demo keeps sample chat in this browser only.",
  footerLicense: "MIT licence",
  learnTitle: "Curriculum",
  learnLead:
    "Start here, then the protocol, Lightning, and the contribution craft Bitcoin projects expect. Each lesson ends in a quiz. Answers stay hidden until you submit.",
  startPathCta: "Open the Start here path",
  quizTitle: "Check yourself",
  quizLead: "The lesson page does not reveal the answers until you submit.",
  quizGrade: "Grade quiz",
  quizNeedAnswers: "Answer every question first.",
  workspaceTitle: "Work in the repository",
  workspaceLead:
    "Pick BDK, rust-bitcoin, Bitcoin Core, or LDK. On a local install OSMA clones a shallow copy onto this computer. The hosted demo opens a labelled sample, read-only tree instead.",
  workspaceClone: "Clone locally",
  workspaceSample: "Open sample IDE",
  workspaceSampleNote: "Sample, read-only. Not a live clone.",
  mentorTitle: "What do you want to learn?",
  mentorLead:
    "Ask about the protocol, a project setup, a first issue, or a pull request. OSMA will teach the step and point at the repository. It will not ACK code for you.",
  send: "Send",
  newSession: "New session",
} as const;

export type MessageKey = keyof typeof en;
export type Messages = Record<MessageKey, string>;
