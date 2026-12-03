import { HOUSE_PRESETS, type HousePreset } from '@/app/constructor/housePresets';
import { TEXTURE_TYPES } from '@/app/constructor/constants';
import { estimateHousePrice, formatPriceFrom } from '@/lib/estimate-house-price';

export interface SignatureProject {
  slug: string;
  presetId: string;
  name: string;
  image: string;
}

export const SIGNATURE_PROJECTS: SignatureProject[] = [
  {
    slug: 'monomark-01',
    presetId: 'hi-tech',
    name: 'Вилла «Monomark 01»',
    image:
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80',
  },
  {
    slug: 'aura-cliff',
    presetId: 'modern',
    name: 'Резиденция «Aura Cliff»',
    image:
      'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=80',
  },
];

const textureLabel = Object.fromEntries(
  TEXTURE_TYPES.map((item) => [item.id, item.label]),
) as Record<string, string>;

export function findPreset(presetId: string): HousePreset | undefined {
  return HOUSE_PRESETS.find((item) => item.id === presetId);
}

export function stylePresets(): HousePreset[] {
  const featured = new Set(SIGNATURE_PROJECTS.map((item) => item.presetId));
  return HOUSE_PRESETS.filter((item) => !featured.has(item.id));
}

export function projectFacts(preset: HousePreset): string[] {
  const facts = [
    preset.config.floors === 1 ? '1 этаж' : `${preset.config.floors} этажа`,
    textureLabel[preset.config.textureType] ?? preset.config.textureType,
  ];

  if (preset.config.openings.some((item) => item.variant === 'panoramic')) {
    facts.push('Панорамное остекление');
  } else if (preset.config.hasGarage) {
    facts.push(
      preset.config.garageCars === 1
        ? 'Гараж на 1 авто'
        : `Гараж на ${preset.config.garageCars} авто`,
    );
  } else if (preset.config.veranda.hasVeranda) {
    facts.push('Терраса');
  }

  return facts;
}

export function presetPriceLabel(preset: HousePreset): string {
  return formatPriceFrom(
    estimateHousePrice({
      floors: preset.config.floors,
      foundationType: preset.config.foundationType,
      rooms: preset.config.rooms,
      partitionMaterial: preset.config.partitionMaterial,
      hasGarage: preset.config.hasGarage,
      garageCars: preset.config.garageCars,
      veranda: preset.config.veranda,
      openingsCount: preset.config.openings.length,
    }),
  );
}

export function constructorHref(presetId: string, concept?: string): string {
  const params = new URLSearchParams({ preset: presetId });
  if (concept) {
    params.set('concept', concept);
  }
  return `/constructor?${params.toString()}`;
}

export function conceptTitle(presetId: string, concept: string | null): string | null {
  if (!concept) {
    return null;
  }

  const signature = SIGNATURE_PROJECTS.find(
    (item) => item.slug === concept && item.presetId === presetId,
  );

  return signature?.name ?? null;
}
