import type { ChronicleContent, Language } from '@/types/chronicle';
import { CHRONICLE_CONTENT_EN } from './en';
import { CHRONICLE_CONTENT_ID } from './id';

export const CHRONICLE_CONTENT: Record<Language, ChronicleContent> = {
  en: CHRONICLE_CONTENT_EN,
  id: CHRONICLE_CONTENT_ID,
};
