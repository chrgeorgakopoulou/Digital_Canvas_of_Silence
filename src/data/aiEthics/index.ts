import { LanguageCode } from '../../types/app';
import { AiEthicsLabBundle } from './types';
import { enAiEthics } from './en';
import { elAiEthics } from './el';
import { ptPTAiEthics } from './ptPT';
import { plAiEthics } from './pl';
import { trAiEthics } from './tr';

export const AI_ETHICS_LAB: Record<LanguageCode, AiEthicsLabBundle> = {
  en: enAiEthics,
  el: elAiEthics,
  'pt-PT': ptPTAiEthics,
  pl: plAiEthics,
  tr: trAiEthics,
};
