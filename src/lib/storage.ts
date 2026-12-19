import {DEFAULT_PREFERENCES,type Chat,type Preferences} from "../types";
const PREFS="vortex.preferences.v2",CHATS="vortex.chats.v2";
export function readPreferences():Preferences{try{const raw=localStorage.getItem(PREFS);if(!raw)return DEFAULT_PREFERENCES;const value:unknown=JSON.parse(raw);if(!value||typeof value!=="object")return DEFAULT_PREFERENCES;return {...DEFAULT_PREFERENCES,...value as Partial<Preferences>};}catch{return DEFAULT_PREFERENCES;}}
export function writePreferences(value:Preferences):void{try{localStorage.setItem(PREFS,JSON.stringify(value));}catch{/* storage unavailable */}}
export function readChats(enabled:boolean):Chat[]{if(!enabled)return [];try{const value:unknown=JSON.parse(localStorage.getItem(CHATS)??"[]");return Array.isArray(value)?value as Chat[]:[];}catch{return [];}}
export function writeChats(chats:Chat[],enabled:boolean):void{try{if(enabled)localStorage.setItem(CHATS,JSON.stringify(chats));else localStorage.removeItem(CHATS);}catch{/* storage unavailable */}}
export function clearChats():void{try{localStorage.removeItem(CHATS);}catch{/* ignore */}}
export function resetPreferences():void{try{localStorage.removeItem(PREFS);}catch{/* ignore */}}
export function safeExport(p:Preferences):string{const {apiKey:_secret,...safe}=p;return JSON.stringify({version:2,preferences:safe},null,2);}