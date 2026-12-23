import { useEffect, useState } from 'react';
import { InputAdornment, TextField } from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';

const TYPING_PAUSE_MS = 350;

interface Props {
  value: string;
  onChange: (value: string) => void;
}

/** Espera a que se deje de escribir para no pedir el catálogo en cada tecla. */
export function CatalogSearchField({ value, onChange }: Props) {
  const [text, setText] = useState(value);

  useEffect(() => {
    // Conserva el espacio que se acaba de escribir entre dos palabras.
    setText((prev) => (prev.trim() === value ? prev : value));
  }, [value]);

  useEffect(() => {
    const next = text.trim();
    if (next === value) return;
    const timer = window.setTimeout(() => onChange(next), TYPING_PAUSE_MS);
    return () => window.clearTimeout(timer);
  }, [text, value, onChange]);

  return (
    <TextField
      size="small"
      fullWidth
      placeholder="Buscar silla, malla, cuero, SKU..."
      value={text}
      onChange={(e) => setText(e.target.value)}
      sx={{ '& .MuiOutlinedInput-root': { borderRadius: 999 } }}
      slotProps={{
        htmlInput: { 'aria-label': 'Buscar en el catálogo', maxLength: 100 },
        input: {
          startAdornment: (
            <InputAdornment position="start">
              <SearchIcon fontSize="small" color="action" />
            </InputAdornment>
          ),
        },
      }}
    />
  );
}
