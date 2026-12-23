import type { PaletteOptions } from '@mui/material/styles';

/** Superficies propias de la tienda, con un valor por tema. */
interface SurfacePalette {
  /** Bloques marrones de la marca: cabecera, portada y pie. */
  brand: string;
  /** Banner de la colección. */
  spotlight: string;
  /** Recuadros suaves dentro de una tarjeta. */
  soft: string;
  /** Avisos y pistas de las barras de progreso. */
  tint: string;
  /** Opción elegida o recuadro que pide atención. */
  selected: string;
  input: string;
  /** Marco de las fotos de producto. */
  photo: string;
  outline: string;
  accentText: string;
  positive: string;
  chartTransfer: string;
}

declare module '@mui/material/styles' {
  interface Palette {
    surface: SurfacePalette;
  }
  interface PaletteOptions {
    surface?: SurfacePalette;
  }
}

export const lightPalette: PaletteOptions = {
  background: { default: '#FAF5EC', paper: '#FFFFFF' },
  primary: {
    main: '#2C1A14',
    light: '#4B3229',
    dark: '#1B0F0B',
    contrastText: '#FAF5EC',
  },
  secondary: {
    main: '#D96B43',
    light: '#E98B68',
    dark: '#B8502C',
    contrastText: '#FFFFFF',
  },
  success: { main: '#25A35A' },
  text: { primary: '#231712', secondary: '#6D5C54' },
  divider: '#EADFD1',
  surface: {
    brand: '#2C1A14',
    spotlight: '#21130E',
    soft: '#FAF5EC',
    tint: '#F5E9D8',
    selected: '#FFF7F1',
    input: '#FFFFFF',
    photo: '#F8EAE2',
    outline: 'rgba(44, 26, 20, 0.28)',
    accentText: '#B8502C',
    positive: '#4F6E36',
    chartTransfer: '#233D7B',
  },
};

export const darkPalette: PaletteOptions = {
  background: { default: '#17100D', paper: '#2A1D18' },
  primary: {
    main: '#F3D9C4',
    light: '#FFE9D9',
    dark: '#DDBFA7',
    contrastText: '#2C1A14',
  },
  secondary: {
    main: '#D96B43',
    light: '#E98B68',
    dark: '#B8502C',
    contrastText: '#FFFFFF',
  },
  success: { main: '#3DBB72' },
  text: { primary: '#F5ECE1', secondary: '#C2AFA3' },
  divider: '#57402F',
  surface: {
    brand: '#4A281B',
    spotlight: '#3A2412',
    soft: '#382820',
    tint: '#4B3527',
    selected: '#4A2A1C',
    input: '#33241D',
    photo: '#6B473B',
    outline: 'rgba(250, 245, 236, 0.32)',
    accentText: '#F0A07F',
    positive: '#A3C585',
    chartTransfer: '#8AA6E8',
  },
};
