/**
 * Hardcoded Directory Map and Project Constants
 */

export const DIRECTORY_MAP = {
  PROJECT_ROOT: "C:\\Users\\Carter\\Documents\\AI",
  KNOWLEDGE_RAG: "C:\\Users\\Carter\\Documents\\AI\\AI_Roleplay_ProjectMemory_Files",
  IDENTITY_SOULS: "C:\\Users\\Carter\\Documents\\AI\\AI_Roleplay_ProjectMemorySouls",
  VISION_GALLERY: "C:\\Users\\Carter\\Documents\\AI\\AI_Roleplay_ProjectImage_Gallery",
  BODY_HANDY: "C:\\Users\\Carter\\Documents\\AI\\handy",
  ALLTALK_VOICES: "alltalk_tts-main\\voices",
};

export const SERVICES = {
  LM_STUDIO: "http://localhost:1234/v1/chat/completions",
  INTIFACE_WS: "ws://localhost:12345",
  ALLTALK_TTS: "http://localhost:7860/tts",
};

export type OperationMode = "FRIEND" | "GAMING" | "HANDY" | "FULL_CHARGE";

export interface Pattern {
  name: string;
  description: string;
  pattern: {
    start: string[];
    loop: string[];
  };
}

export interface Soul {
  name: string;
  voiceClone: string | null;
  persona: string;
  galleryTags?: string[];
}
