import { useEffect, useState } from 'react';
import {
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

export function AdminLeadsPage() {
  const [leads, setLeads] = useState<Lead[]>([]);

  const load = async () => {
    const res = await fetchLeadsApi();
    setLeads(res.items);
  };

  useEffect(() => {
    void load().catch(() => {});
  }, []);

  const handleDelete = async (id: number) => {
    if (!window.confirm('¿Eliminar este lead de CRM?')) return;
    await deleteLeadApi(id);
    await load();
  };

  return (
    <Stack spacing={3}>
      <Typography variant="h3">Leads y Cotizaciones Corporativas</Typography>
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
                  <TableCell>{lead.mensaje}</TableCell>
                  <TableCell>
                    <Select
                      size="small"
                      value={lead.estado}
                      onChange={(e) =>
                        void updateLeadStatusApi(lead.id_lead, e.target.value).then(
                          load,
                        )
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
