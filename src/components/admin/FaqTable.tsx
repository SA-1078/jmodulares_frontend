import {
  IconButton,
  Paper,
  Switch,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography,
} from '@mui/material';
import DeleteOutlineIcon from '@mui/icons-material/DeleteOutline';
import EditOutlinedIcon from '@mui/icons-material/EditOutlined';
import type { Faq } from '../../types/faq';
import { DEFAULT_FAQ_CATEGORY } from '../../utils/faq';

interface Props {
  faqs: Faq[];
  busy: boolean;
  /** Eliminar está reservado a administradores. */
  canDelete: boolean;
  onToggle: (faq: Faq) => void;
  onEdit: (faq: Faq) => void;
  onDelete: (faq: Faq) => void;
}

export function FaqTable({
  faqs,
  busy,
  canDelete,
  onToggle,
  onEdit,
  onDelete,
}: Props) {
  return (
    <Paper variant="outlined">
      <TableContainer>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Orden</TableCell>
              <TableCell>Pregunta</TableCell>
              <TableCell>Categoría</TableCell>
              <TableCell>Publicada</TableCell>
              <TableCell align="right">Acciones</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {faqs.map((faq) => (
              <TableRow key={faq.id_faq}>
                <TableCell>{faq.orden}</TableCell>
                <TableCell sx={{ minWidth: 260 }}>
                  <Typography variant="subtitle2" fontWeight={700}>
                    {faq.pregunta}
                  </Typography>
                  <Typography
                    variant="body2"
                    color="text.secondary"
                    sx={{
                      display: '-webkit-box',
                      WebkitLineClamp: 2,
                      WebkitBoxOrient: 'vertical',
                      overflow: 'hidden',
                    }}
                  >
                    {faq.respuesta}
                  </Typography>
                </TableCell>
                <TableCell>{faq.categoria || DEFAULT_FAQ_CATEGORY}</TableCell>
                <TableCell>
                  <Switch
                    size="small"
                    color="secondary"
                    checked={faq.activo}
                    disabled={busy}
                    onChange={() => onToggle(faq)}
                    inputProps={{ 'aria-label': `Publicar: ${faq.pregunta}` }}
                  />
                </TableCell>
                <TableCell align="right" sx={{ whiteSpace: 'nowrap' }}>
                  <IconButton
                    aria-label={`Editar: ${faq.pregunta}`}
                    onClick={() => onEdit(faq)}
                  >
                    <EditOutlinedIcon fontSize="small" />
                  </IconButton>
                  {canDelete && (
                    <IconButton
                      color="error"
                      aria-label={`Eliminar: ${faq.pregunta}`}
                      onClick={() => onDelete(faq)}
                    >
                      <DeleteOutlineIcon fontSize="small" />
                    </IconButton>
                  )}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </Paper>
  );
}
