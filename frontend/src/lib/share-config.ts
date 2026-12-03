import type { HouseProjectConfig } from '@/lib/types';

export interface SharedHouse {
  title: string;
  config: HouseProjectConfig;
}

function toBase64Url(value: string): string {
  const bytes = new TextEncoder().encode(value);
  let binary = '';
  bytes.forEach((byte) => {
    binary += String.fromCharCode(byte);
  });
  return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/g, '');
}

function fromBase64Url(value: string): string {
  const padded = value.replace(/-/g, '+').replace(/_/g, '/');
  const pad = padded.length % 4 === 0 ? '' : '='.repeat(4 - (padded.length % 4));
  const binary = atob(padded + pad);
  const bytes = Uint8Array.from(binary, (char) => char.charCodeAt(0));
  return new TextDecoder().decode(bytes);
}

function isConfig(value: unknown): value is HouseProjectConfig {
  if (!value || typeof value !== 'object') {
    return false;
  }
  const config = value as HouseProjectConfig;
  return (
    typeof config.floors === 'number'
    && Number.isFinite(config.floors)
    && config.floors >= 1
    && config.floors <= 5
    && typeof config.hasGarage === 'boolean'
    && typeof config.textureType === 'string'
    && typeof config.foundationType === 'string'
    && typeof config.rooms === 'number'
    && typeof config.partitionMaterial === 'string'
    && Array.isArray(config.floorColors)
    && Array.isArray(config.openings)
    && !!config.veranda
    && typeof config.veranda.hasVeranda === 'boolean'
    && typeof config.veranda.width === 'number'
    && typeof config.veranda.length === 'number'
  );
}

export function encodeSharedHouse(title: string, config: HouseProjectConfig): string {
  return toBase64Url(JSON.stringify({ title, config }));
}

export function decodeSharedHouse(value: string): SharedHouse | null {
  try {
    const parsed = JSON.parse(fromBase64Url(value)) as Partial<SharedHouse>;
    if (!parsed || typeof parsed.title !== 'string' || !isConfig(parsed.config)) {
      return null;
    }
    const title = parsed.title.trim().slice(0, 80);
    return { title: title || 'Мой дом', config: parsed.config };
  } catch {
    return null;
  }
}
