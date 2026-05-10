import { OperationMode, Pattern, Soul } from "./constants";

export interface Message {
  role: "user" | "assistant" | "system";
  content: string;
  image?: string;
}

export interface AppState {
  currentMode: OperationMode;
  geminiKey: string;
  handyKey: string;
  isStealthEnabled: boolean;
  activePattern: string;
  messages: Message[];
  activeSoul: Soul | null;
  hardwareStatus: "READY" | "ERROR" | "PLAYING" | "IDLE";
}
