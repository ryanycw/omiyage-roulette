export type Locale = 'zh-TW' | 'ja';

export const translations = {
  'zh-TW': {
    // Page
    title: '日本土產輪盤抽獎',
    subtitle: '很高興跟你當朋友',
    loading: '載入中...',
    prizeList: '獎品一覽',

    // NameInput
    enterName: '請輸入你的姓名',
    onceOnly: '每人限抽一次',
    namePlaceholder: '王立堯',
    startDraw: '開始抽獎',

    // Roulette
    spinning: '抽獎中...',
    spinComplete: '抽獎完成！',
    ready: '準備就緒',

    // PrizeReveal
    congratulations: '恭喜您！',
    previousResult: '你之前的抽獎結果',
    onceOnlyNotice: '每人限抽一次',

    // ErrorMessage
    drawEnded: '抽獎結束',
    error: '錯誤',
    retry: '重試',
    allPrizesDrawn: '所有獎品已抽完。',
    thankYou: '感謝你的參與！',

    // Error messages
    errors: {
      NAME_REQUIRED: '請輸入你的姓名',
      ALREADY_DRAWN: '你已經抽過獎了！！',
      NO_PRIZES_LEFT: '所有獎品已抽完',
      NETWORK_ERROR: '網路連線錯誤',
      UNKNOWN_ERROR: '發生錯誤',
    },

    // Language toggle
    switchLanguage: '日本語',

    // PrizeCarousel
    preview: '預覽',
    close: '關閉',
  },
  ja: {
    // Page
    title: 'お土産ルーレット',
    subtitle: '友達になってくれてありがとう',
    loading: '読み込み中...',
    prizeList: '景品一覧',

    // NameInput
    enterName: 'お名前を入力してください',
    onceOnly: '抽選は一人一回限りです',
    namePlaceholder: '大谷 翔平',
    startDraw: '抽選を開始する',

    // Roulette
    spinning: '抽選中...',
    spinComplete: '抽選完了！',
    ready: '準備完了',

    // PrizeReveal
    congratulations: 'おめでとうございます！',
    previousResult: '前回の抽選結果',
    onceOnlyNotice: '抽選は一人一回限りです',

    // ErrorMessage
    drawEnded: '抽選終了',
    error: 'エラー',
    retry: '再試行',
    allPrizesDrawn: '全ての景品が抽選されました。',
    thankYou: 'ご参加ありがとうございました！',

    // Error messages
    errors: {
      NAME_REQUIRED: 'お名前を入力してください',
      ALREADY_DRAWN: 'すでに抽選済みです',
      NO_PRIZES_LEFT: '景品はすべて抽選済みです',
      NETWORK_ERROR: 'ネットワークエラーが発生しました',
      UNKNOWN_ERROR: 'エラーが発生しました',
    },

    // Language toggle
    switchLanguage: '中文',

    // PrizeCarousel
    preview: 'プレビュー',
    close: '閉じる',
  },
} as const;

export interface Translations {
  title: string;
  subtitle: string;
  loading: string;
  prizeList: string;
  enterName: string;
  onceOnly: string;
  namePlaceholder: string;
  startDraw: string;
  spinning: string;
  spinComplete: string;
  ready: string;
  congratulations: string;
  previousResult: string;
  onceOnlyNotice: string;
  drawEnded: string;
  error: string;
  retry: string;
  allPrizesDrawn: string;
  thankYou: string;
  errors: {
    NAME_REQUIRED: string;
    ALREADY_DRAWN: string;
    NO_PRIZES_LEFT: string;
    NETWORK_ERROR: string;
    UNKNOWN_ERROR: string;
  };
  switchLanguage: string;
  preview: string;
  close: string;
}

export function getTranslations(locale: Locale): Translations {
  return translations[locale];
}
