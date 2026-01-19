import type { HttpClient } from '../http.js';
import type { Mood } from '../types/enums.js';
import type { AudioState, AudioCommand } from '../types/audio.js';

/**
 * AudioService provides audio control functionality
 */
export class AudioService {
  constructor(private readonly http: HttpClient) {}

  /**
   * Send an audio command
   */
  async sendCommand(command: AudioCommand): Promise<void> {
    await this.http.post<void>('/ui/audio/command', command);
  }

  /**
   * Start audio playback
   */
  async play(layoutId: string): Promise<void> {
    await this.sendCommand({
      command: 'play',
      layout_id: layoutId,
    });
  }

  /**
   * Stop audio playback
   */
  async stop(layoutId: string): Promise<void> {
    await this.sendCommand({
      command: 'stop',
      layout_id: layoutId,
    });
  }

  /**
   * Set the audio mood
   */
  async setMood(layoutId: string, mood: Mood | string): Promise<void> {
    await this.sendCommand({
      command: 'mood',
      layout_id: layoutId,
      mood,
    });
  }

  /**
   * Set the music and/or SFX volume
   */
  async setVolume(
    layoutId: string,
    musicVolume?: number,
    sfxVolume?: number
  ): Promise<void> {
    await this.sendCommand({
      command: 'volume',
      layout_id: layoutId,
      music_volume: musicVolume,
      sfx_volume: sfxVolume,
    });
  }

  /**
   * Set only the music volume
   */
  async setMusicVolume(layoutId: string, volume: number): Promise<void> {
    await this.setVolume(layoutId, volume, undefined);
  }

  /**
   * Set only the SFX volume
   */
  async setSfxVolume(layoutId: string, volume: number): Promise<void> {
    await this.setVolume(layoutId, undefined, volume);
  }

  /**
   * Enable audio for a layout
   */
  async enable(layoutId: string): Promise<void> {
    await this.sendCommand({
      command: 'toggle',
      layout_id: layoutId,
      enabled: true,
    });
  }

  /**
   * Disable audio for a layout
   */
  async disable(layoutId: string): Promise<void> {
    await this.sendCommand({
      command: 'toggle',
      layout_id: layoutId,
      enabled: false,
    });
  }

  /**
   * Enable automatic mood selection
   */
  async enableAutoMood(layoutId: string): Promise<void> {
    await this.sendCommand({
      command: 'toggle',
      layout_id: layoutId,
      auto_mood: true,
    });
  }

  /**
   * Disable automatic mood selection
   */
  async disableAutoMood(layoutId: string): Promise<void> {
    await this.sendCommand({
      command: 'toggle',
      layout_id: layoutId,
      auto_mood: false,
    });
  }

  /**
   * Get audio states for all layouts
   */
  async getStates(): Promise<AudioState[]> {
    return this.http.get<AudioState[]>('/ui/audio');
  }
}
