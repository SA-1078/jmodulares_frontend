/** Botón redondo sobre la foto de una tarjeta de producto. */
export const cardActionSx = (active: boolean) => ({
  bgcolor: active ? '#2C1A14' : 'rgba(255, 255, 255, 0.94)',
  color: active ? '#F3C8A8' : '#2C1A14',
  boxShadow: '0 2px 8px rgba(44, 26, 20, 0.18)',
  '&:hover': { bgcolor: active ? '#4B3229' : '#FFFFFF' },
  '&.Mui-disabled': {
    bgcolor: 'rgba(255, 255, 255, 0.7)',
    color: 'rgba(44, 26, 20, 0.35)',
  },
});
