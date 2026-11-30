export type Language = 'en' | 'ru' | 'zh';
export type LanguageDict<T = string> = Record<Language, T>;