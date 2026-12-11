'use client';

import React from 'react';
import HouseCanvas from './HouseCanvas';
import { OpeningItem } from './OpeningsManager';
import { VerandaProps } from './house/VerandaStructure';
import type { RoofType } from './house/parts/RoofPart';

interface HouseCanvasWrapperProps {
  activeTab: string;
  floors: number;
  floorColors: string[];
  foundationType: string;
  rooms: number;
  partitionMaterial: string;
  hasGarage: boolean;
  garageCars: number;
  textureType: string;
  floorTextureTypes?: string[];
  roofType?: RoofType;
  architecturalStyle?: string;
  jointColor?: string;
  veranda: VerandaProps;
  setVeranda?: React.Dispatch<React.SetStateAction<VerandaProps>>;
  openings: OpeningItem[];
  setOpenings: React.Dispatch<React.SetStateAction<OpeningItem[]>>;
}

export default function HouseCanvasWrapper(props: HouseCanvasWrapperProps) {
  return <HouseCanvas {...props} />;
}