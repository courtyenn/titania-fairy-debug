export type ExtensionMessage =
  | ToggleDebugModeMessage
  | DebugModeStateMessage
  | GetDebugStateMessage
  | AiSuggestMessage
  | AiSuggestResultMessage;

export interface ToggleDebugModeMessage {
  action: "TOGGLE_DEBUG_MODE";
}

export interface DebugModeStateMessage {
  action: "DEBUG_MODE_STATE";
  enabled: boolean;
}

export interface GetDebugStateMessage {
  action: "GET_DEBUG_STATE";
}

export interface AiSuggestMessage {
  action: "AI_SUGGEST";
  elementInfo: string;
  patternNames: string[];
}

export interface AiSuggestResultMessage {
  action: "AI_SUGGEST_RESULT";
  suggestions: string;
  error?: string;
}
