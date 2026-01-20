// Prize type from database
export interface Prize {
  id: string;
  symbol: string;
  name_en: string;
  name_ja: string;
  image_url: string | null;
  winner_name: string | null;
  won_at: string | null;
}

// API response types
export interface DrawSuccessResponse {
  success: true;
  prize: Prize;
}

export interface DrawErrorResponse {
  success: false;
  error: ErrorCode;
  message: string;
  existingPrize?: Prize;
}

export type DrawResponse = DrawSuccessResponse | DrawErrorResponse;

// Error codes
export type ErrorCode =
  | 'NAME_REQUIRED'
  | 'ALREADY_DRAWN'
  | 'NO_PRIZES_LEFT'
  | 'NETWORK_ERROR'
  | 'UNKNOWN_ERROR';

// localStorage record
export interface DrawRecord {
  name: string;
  prize: Prize;
  drawnAt: string;
}

// App state
export type AppState =
  | { type: 'loading' }
  | { type: 'already_drawn'; record: DrawRecord }
  | { type: 'input' }
  | { type: 'spinning'; name: string }
  | { type: 'reveal'; prize: Prize; name: string }
  | { type: 'error'; code: ErrorCode; existingPrize?: Prize };
