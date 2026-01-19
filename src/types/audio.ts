import type { Mood } from './enums.js';

/**
 * AudioState represents audio control state
 */
export interface AudioState {
  layout_id: string;
  enabled: boolean;
  music_volume: number;
  sfx_volume: number;
  current_mood: Mood | string;
  auto_mood: boolean;
}

/**
 * AudioCommand represents an audio control command
 */
export interface AudioCommand {
  command: 'play' | 'stop' | 'volume' | 'mood' | 'toggle';
  layout_id: string;
  mood?: Mood | string;
  music_volume?: number;
  sfx_volume?: number;
  enabled?: boolean;
  auto_mood?: boolean;
}
