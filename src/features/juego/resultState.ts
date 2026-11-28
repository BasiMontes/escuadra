import type { AttemptResult } from '@platform/domain/types';

/** Datos que la pantalla de juego deja a la de resultado. */
export interface ResultState { result: AttemptResult, hints: string[] }
