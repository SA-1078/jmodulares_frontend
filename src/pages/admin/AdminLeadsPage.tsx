import { useEffect, useState } from 'react';
import {
  Alert,
  IconButton,
  MenuItem,
  Paper,
  Select,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography,
} from '@mui/material';
import DeleteOutlineIcon from '@mui/icons-material/DeleteOutline';
import type { Lead } from '../../types/models';
import { fetchLeadsApi, updateLeadStatusApi } from '../../api/admin.api';
import { deleteLeadApi } from '../../api/admin-entities.api';
import { useAdminAction } from '../../hooks/useAdminAction';

export function AdminLeadsPage() {
  const [leads, setLeads] = useState<Lead[]>([]);
  const { error, run } = useAdminAction();

  const load = async () => {
    const res = await fetchLeadsApi();
    setLeads(res.items);
  };

  useEffect(() => {
    void load().catch(() => {});
  }, []);

  const handleDelete = async (id: number) => {
    if (!window.confirm('¿Eliminar este lead de CRM?')) return;
    const ok = await run(
      () => deleteLeadApi(id),
      'No se pudo eliminar el lead.',
    );
    if (ok) await load().catch(() => {});
  };

  const handleStatusChange = async (id: number, estado: string) => {
    const ok = await run(
      () => updateLeadStatusApi(id, estado),
      'No se pudo cambiar el estado del lead.',
    );
    if (ok) await load().catch(() => {});
  };

  return (
    <Stack spacing={3}>
      <Typography variant="h3">Leads y Cotizaciones Corporativas</Typography>
      {error && <Alert severity="error">{error}</Alert>}
      <Paper variant="outlined">
        <TableContainer>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>Cliente / Empresa</TableCell>
                <TableCell>Contacto</TableCell>
                <TableCell>Solicitud</TableCell>
                <TableCell>Estado</TableCell>
                <TableCell align="right">Acciones</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {leads.map((lead) => (
                <TableRow key={lead.id_lead}>
                  <TableCell>{lead.nombre}</TableCell>
                  <TableCell>
                    <Typography variant="body2">{lead.telefono}</Typography>
                    <Typography variant="caption" color="text.secondary">
                      {lead.email}
                    </Typography>
                  </TableCell>
                  <TableCell sx={{ whiteSpace: 'pre-line', minWidth: 240 }}>
                    {lead.mensaje}
                  </TableCell>
                  <TableCell>
                    <Select
                      size="small"
                      value={lead.estado}
                      onChange={(e) =>
                        void handleStatusChange(lead.id_lead, e.target.value)
                      }
                    >
                      {['NUEVO', 'CONTACTADO', 'COTIZADO', 'CERRADO'].map((st) => (
                        <MenuItem key={st} value={st}>
                          {st}
                        </MenuItem>
                      ))}
                    </Select>
                  </TableCell>
                  <TableCell align="right">
                    <IconButton
                      color="error"
                      onClick={() => void handleDelete(lead.id_lead)}
                    >
                      <DeleteOutlineIcon fontSize="small" />
                    </IconButton>
                  </TableCell>
                </TableRow>
              ))}
              {leads.length === 0 && (
                <TableRow>
                  <TableCell colSpan={5} align="center">
                    No hay leads registrados todavía.
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </TableContainer>
      </Paper>
    </Stack>
  );
}
