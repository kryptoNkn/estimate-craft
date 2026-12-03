import { FENCE_STYLES, PARTITION_MATERIALS, TEXTURE_TYPES, VERANDA_MATERIALS } from '@/app/constructor/constants';
import { estimateHouseLines, type HousePriceInput } from '@/lib/estimate-house-price';
import type { HouseProjectConfig } from '@/lib/types';

const FOUNDATIONS: Record<string, string> = {
  monolith: 'Монолитная плита',
  pile: 'Сваи',
  tape: 'Лента',
};

function label(list: { id: string; label: string }[], id: string): string {
  return list.find((item) => item.id === id)?.label ?? id;
}

function priceInput(config: HouseProjectConfig): HousePriceInput {
  return {
    floors: config.floors,
    foundationType: config.foundationType,
    rooms: config.rooms,
    partitionMaterial: config.partitionMaterial,
    hasGarage: config.hasGarage,
    garageCars: config.garageCars,
    veranda: config.veranda,
    openingsCount: config.openings.length,
  };
}

export function buildEstimateText(title: string, config: HouseProjectConfig): string {
  const priced = estimateHouseLines(priceInput(config));
  const total = priced.reduce((sum, line) => sum + line.amount, 0);
  const lines = [
    'AURA ARCH',
    'Расчётная смета',
    '',
    `Проект: ${title}`,
    `Этажей: ${config.floors}`,
    `Фасад: ${label(TEXTURE_TYPES, config.textureType)}`,
    `Фундамент: ${FOUNDATIONS[config.foundationType] ?? config.foundationType}`,
    `Комнат: ${config.rooms}`,
    `Перегородки: ${label(PARTITION_MATERIALS, config.partitionMaterial)}`,
    `Проёмов: ${config.openings.length}`,
  ];

  if (config.hasGarage) {
    lines.push(`Гараж: ${config.garageCars} авто`);
  } else {
    lines.push('Гараж: нет');
  }

  if (config.veranda.hasVeranda) {
    lines.push(
      `Терраса: ${config.veranda.width} × ${config.veranda.length} м, ${label(VERANDA_MATERIALS, config.veranda.material)}, ограждение — ${label(FENCE_STYLES, config.veranda.fenceStyle)}`,
    );
  } else {
    lines.push('Терраса: нет');
  }

  if (config.roofType) {
    lines.push(`Крыша: ${config.roofType}`);
  }

  lines.push('', 'Расчёт');
  for (const line of priced) {
    lines.push(`${line.label}: ${line.amount.toLocaleString('ru-RU')} ₽`);
  }
  lines.push(
    `Итого: ${total.toLocaleString('ru-RU')} ₽`,
    '',
    'Сумма собрана из этажности, фундамента, комнат, гаража, террасы и проёмов.',
    'Это расчёт конфигуратора, не рабочая документация и не BIM-модель.',
  );

  return `${lines.join('\n')}\n`;
}

export function downloadTextFile(filename: string, contents: string): void {
  const blob = new Blob([contents], { type: 'text/plain;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  link.click();
  URL.revokeObjectURL(url);
}
