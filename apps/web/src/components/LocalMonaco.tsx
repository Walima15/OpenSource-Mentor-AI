"use client";

import { loader } from "@monaco-editor/react";
import * as monaco from "monaco-editor";

// Use the monaco-editor package already installed in node_modules.
// The default @monaco-editor/react loader fetches the editor from cdn.jsdelivr.net.
loader.config({ monaco });

export { default } from "@monaco-editor/react";
