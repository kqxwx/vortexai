export type Language="ru"|"en"|"uk"|"de"|"fr"|"es"|"pl";
export type Theme="midnight"|"galaxy-ice"|"light";
export type SettingsTab="appearance"|"ai"|"language"|"data";
export type ChatMessage={id:string;role:"user"|"assistant";content:string;createdAt:number};
export type Chat={id:string;title:string;messages:ChatMessage[];updatedAt:number};
export type Preferences={theme:Theme;language:Language;model:string;temperature:number;systemPrompt:string;apiKey:string;saveHistory:boolean};
export const DEFAULT_PREFERENCES:Preferences={theme:"midnight",language:"ru",model:"gemini-2.5-flash",temperature:0.7,systemPrompt:"Ты — VORTEX AI. Отвечай ясно, полезно и по делу.",apiKey:"",saveHistory:true};