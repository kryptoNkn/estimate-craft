export interface HousePriceInput {
  floors: number;
  foundationType: string;
  rooms: number;
  partitionMaterial: string;
  hasGarage: boolean;
  garageCars: number;
  veranda: {
    hasVeranda: boolean;
    width: number;
    length: number;
  };
  openingsCount: number;
}

export interface PriceLine {
  label: string;
  amount: number;
}

const FOUNDATION_LINES: Record<string, { label: string; amount: number }> = {
  monolith: { label: 'Фундамент, монолитная плита', amount: 1500000 },
  pile: { label: 'Фундамент, сваи', amount: 800000 },
  tape: { label: 'Фундамент, лента', amount: 1100000 },
};

const PARTITION_LINES: Record<string, { label: string; amount: number }> = {
  brick: { label: 'Перегородки, кирпич', amount: 120000 },
  gasblock: { label: 'Перегородки, газобетон', amount: 80000 },
};

export function estimateHouseLines(input: HousePriceInput): PriceLine[] {
  const lines: PriceLine[] = [
    { label: `Коробка, ${input.floors} эт.`, amount: input.floors * 4200000 },
  ];

  const foundation = FOUNDATION_LINES[input.foundationType];
  if (foundation) {
    lines.push(foundation);
  }

  lines.push({ label: `Комнаты, ${input.rooms}`, amount: input.rooms * 180000 });

  const partition = PARTITION_LINES[input.partitionMaterial];
  if (partition) {
    lines.push(partition);
  }

  if (input.hasGarage) {
    lines.push({
      label: `Гараж, ${input.garageCars} авто`,
      amount: 900000 + input.garageCars * 350000,
    });
  }

  if (input.veranda.hasVeranda) {
    lines.push({
      label: `Терраса, ${input.veranda.width} × ${input.veranda.length} м`,
      amount: 450000 + Math.floor(input.veranda.width * input.veranda.length * 80000),
    });
  }

  if (input.openingsCount > 0) {
    lines.push({
      label: `Проёмы, ${input.openingsCount}`,
      amount: input.openingsCount * 45000,
    });
  }

  return lines;
}

export function estimateHousePrice(input: HousePriceInput): number {
  return estimateHouseLines(input).reduce((sum, line) => sum + line.amount, 0);
}

export function formatPriceFrom(value: number): string {
  return `от ${value.toLocaleString('ru-RU')} ₽`;
}
