import { ChangeEvent, FormEvent, useEffect, useState } from 'react';
import {
  Alert,
  Box,
  Button,
  Divider,
  Grid2 as Grid,
  Paper,
  Stack,
  TextField,
  Typography,
} from '@mui/material';
import CloudUploadOutlinedIcon from '@mui/icons-material/CloudUploadOutlined';
import { useStoreConfig } from '../../context/StoreConfigContext';
import { updateStoreConfigApi } from '../../api/admin.api';
import { uploadProductImage } from '../../api/catalog.api';
import { ShippingCouponsSection } from '../../components/admin/ShippingCouponsSection';
import { StoreConfigGate } from '../../components/admin/StoreConfigGate';
import { AdminLegalSettingsCard } from '../../components/admin/AdminLegalSettingsCard';
import {
  IMAGE_ACCEPT,
  IMAGE_UPLOAD_ERROR,
  useAdminAction,
} from '../../hooks/useAdminAction';

export function AdminSettingsPage() {
  const { config, refreshConfig } = useStoreConfig();
  const [nombreTienda, setNombreTienda] = useState('');
  const [slogan, setSlogan] = useState('');
  const [cintillo, setCintillo] = useState('');
  const [whatsapp, setWhatsapp] = useState('');
  const [email, setEmail] = useState('');
  const [direccion, setDireccion] = useState('');
  const [horario, setHorario] = useState('');
  const [iva, setIva] = useState('15');
  const [envioGratis, setEnvioGratis] = useState('0');

  const [heroBadge, setHeroBadge] = useState('');
  const [heroTitulo, setHeroTitulo] = useState('');
  const [heroSubtitulo, setHeroSubtitulo] = useState('');
  const [heroImg, setHeroImg] = useState('');
  const [heroCtaTexto, setHeroCtaTexto] = useState('');
  const [heroCtaUrl, setHeroCtaUrl] = useState('/tienda');

  const [banco, setBanco] = useState('');
  const [tipoCuenta, setTipoCuenta] = useState('');
  const [numeroCuenta, setNumeroCuenta] = useState('');
  const [titular, setTitular] = useState('');
  const [rucCedula, setRucCedula] = useState('');

  const [instagram, setInstagram] = useState('');
  const [facebook, setFacebook] = useState('');
  const [tiktok, setTiktok] = useState('');

  const [uploading, setUploading] = useState(false);
  const [saved, setSaved] = useState(false);
  const { error, busy, run } = useAdminAction();

  useEffect(() => {
    setNombreTienda(config.nombre_tienda || '');
    setSlogan(config.slogan || '');
    setCintillo(config.cintillo_superior || '');
    setWhatsapp(config.whatsapp_numero || '');
    setEmail(config.email_contacto || '');
    setDireccion(config.direccion_local || '');
    setHorario(config.horario_atencion || '');
    setIva(String(config.iva_porcentaje ?? 15));
    setEnvioGratis(String(config.envio_gratis_desde ?? 0));

    setHeroBadge(config.banners_home?.hero_badge || '');
    setHeroTitulo(config.banners_home?.hero_titulo || '');
    setHeroSubtitulo(config.banners_home?.hero_subtitulo || '');
    setHeroImg(config.banners_home?.hero_imagen_url || '');
    setHeroCtaTexto(config.banners_home?.hero_cta_texto || '');
    setHeroCtaUrl(config.banners_home?.hero_cta_url || '/tienda');

    setBanco(config.datos_bancarios?.banco || '');
    setTipoCuenta(config.datos_bancarios?.tipo_cuenta || '');
    setNumeroCuenta(config.datos_bancarios?.numero_cuenta || '');
    setTitular(config.datos_bancarios?.titular || '');
    setRucCedula(config.datos_bancarios?.ruc_cedula || '');

    setInstagram(config.redes_sociales?.instagram || '');
    setFacebook(config.redes_sociales?.facebook || '');
    setTiktok(config.redes_sociales?.tiktok || '');
  }, [config]);

  const handleHeroUpload = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const input = e.target;
    setSaved(false);
    setUploading(true);
    await run(
      async () => setHeroImg(await uploadProductImage(file)),
      IMAGE_UPLOAD_ERROR,
    );
    setUploading(false);
    input.value = '';
  };

  const handleSave = async (e: FormEvent) => {
    e.preventDefault();
    setSaved(false);
    const payload = {
      nombre_tienda: nombreTienda,
      slogan,
      cintillo_superior: cintillo,
      email_contacto: email,
      direccion_local: direccion,
      horario_atencion: horario,
      iva_porcentaje: Number(iva),
      envio_gratis_desde: Number(envioGratis),
      banners_home: {
        hero_badge: heroBadge,
        hero_titulo: heroTitulo,
        hero_subtitulo: heroSubtitulo,
        hero_imagen_url: heroImg,
        hero_cta_texto: heroCtaTexto,
        hero_cta_url: heroCtaUrl,
      },
      datos_bancarios: {
        banco,
        tipo_cuenta: tipoCuenta,
        numero_cuenta: numeroCuenta,
        titular,
        ruc_cedula: rucCedula,
      },
      redes_sociales: { instagram, facebook, tiktok },
    };
    const ok = await run(
      () => updateStoreConfigApi(payload),
      'No se pudo guardar la configuración.',
    );
    if (!ok) return;
    await refreshConfig();
    setSaved(true);
  };

  return (
    <Stack spacing={4}>
      <Typography variant="h3">Configuración de Tienda, Envíos y Cupones</Typography>

      <StoreConfigGate>
        <Paper variant="outlined" sx={{ p: 3.5 }}>
          <Typography variant="h5" sx={{ mb: 2 }}>
            Ajustes generales, Banner Home y Datos Bancarios
          </Typography>
          {saved && (
            <Alert severity="success" sx={{ mb: 2 }}>
              Configuración guardada y aplicada en la tienda.
            </Alert>
          )}
          <Box component="form" onSubmit={handleSave}>
            <Grid container spacing={2}>
              <Grid size={{ xs: 12, sm: 4 }}>
                <TextField fullWidth label="Nombre de tienda" slotProps={{ htmlInput: { maxLength: 120 } }} value={nombreTienda} onChange={(e) => setNombreTienda(e.target.value)} />
              </Grid>
              <Grid size={{ xs: 12, sm: 8 }}>
                <TextField fullWidth label="Slogan" slotProps={{ htmlInput: { maxLength: 250 } }} value={slogan} onChange={(e) => setSlogan(e.target.value)} />
              </Grid>
              <Grid size={{ xs: 12 }}>
                <TextField fullWidth label="Cintillo promocional superior" slotProps={{ htmlInput: { maxLength: 250 } }} value={cintillo} onChange={(e) => setCintillo(e.target.value)} />
              </Grid>
              <Grid size={{ xs: 12, sm: 4 }}>
                <TextField
                  fullWidth
                  disabled
                  label="WhatsApp (variable WHATSAPP_NUMBER)"
                  value={whatsapp || 'No configurado en .env'}
                  helperText="Se controla únicamente desde WHATSAPP_NUMBER en el servidor (.env / Vercel)."
                />
              </Grid>
              <Grid size={{ xs: 12, sm: 4 }}>
                <TextField fullWidth label="Correo de contacto" slotProps={{ htmlInput: { maxLength: 150 } }} value={email} onChange={(e) => setEmail(e.target.value)} />
              </Grid>
              <Grid size={{ xs: 12, sm: 4 }}>
                <TextField fullWidth label="Horario de atención" slotProps={{ htmlInput: { maxLength: 150 } }} value={horario} onChange={(e) => setHorario(e.target.value)} />
              </Grid>
              <Grid size={{ xs: 12, sm: 6 }}>
                <TextField fullWidth label="Dirección del local" slotProps={{ htmlInput: { maxLength: 250 } }} value={direccion} onChange={(e) => setDireccion(e.target.value)} />
              </Grid>
              <Grid size={{ xs: 6, sm: 3 }}>
                <TextField fullWidth type="number" label="IVA (%)" value={iva} onChange={(e) => setIva(e.target.value)} />
              </Grid>
              <Grid size={{ xs: 6, sm: 3 }}>
                <TextField fullWidth type="number" label="Envío gratis desde ($)" value={envioGratis} onChange={(e) => setEnvioGratis(e.target.value)} />
              </Grid>

              <Grid size={{ xs: 12 }}>
                <Divider sx={{ my: 1 }}>Portada (Hero Home)</Divider>
              </Grid>
              <Grid size={{ xs: 12, sm: 4 }}>
                <TextField fullWidth label="Etiqueta superior Hero" value={heroBadge} onChange={(e) => setHeroBadge(e.target.value)} />
              </Grid>
              <Grid size={{ xs: 12, sm: 8 }}>
                <TextField fullWidth label="Título principal Hero" value={heroTitulo} onChange={(e) => setHeroTitulo(e.target.value)} />
              </Grid>
              <Grid size={{ xs: 12 }}>
                <TextField fullWidth multiline rows={2} label="Subtítulo Hero" value={heroSubtitulo} onChange={(e) => setHeroSubtitulo(e.target.value)} />
              </Grid>
              <Grid size={{ xs: 12, sm: 8 }}>
                <TextField fullWidth label="URL imagen Hero" value={heroImg} onChange={(e) => setHeroImg(e.target.value)} />
              </Grid>
              <Grid size={{ xs: 12, sm: 4 }}>
                <Button component="label" variant="outlined" fullWidth startIcon={<CloudUploadOutlinedIcon />} disabled={uploading} sx={{ height: 56 }}>
                  {uploading ? 'Subiendo...' : 'Subir imagen Hero'}
                  <input type="file" hidden accept={IMAGE_ACCEPT} onChange={handleHeroUpload} />
                </Button>
              </Grid>
              <Grid size={{ xs: 6 }}>
                <TextField fullWidth label="Texto botón CTA" value={heroCtaTexto} onChange={(e) => setHeroCtaTexto(e.target.value)} />
              </Grid>
              <Grid size={{ xs: 6 }}>
                <TextField fullWidth label="Ruta botón CTA" value={heroCtaUrl} onChange={(e) => setHeroCtaUrl(e.target.value)} />
              </Grid>

              <Grid size={{ xs: 12 }}>
                <Divider sx={{ my: 1 }}>Datos Bancarios (Transferencia) y Redes</Divider>
              </Grid>
              <Grid size={{ xs: 12, sm: 4 }}>
                <TextField fullWidth label="Banco" value={banco} onChange={(e) => setBanco(e.target.value)} />
              </Grid>
              <Grid size={{ xs: 12, sm: 4 }}>
                <TextField fullWidth label="Tipo de cuenta" value={tipoCuenta} onChange={(e) => setTipoCuenta(e.target.value)} />
              </Grid>
              <Grid size={{ xs: 12, sm: 4 }}>
                <TextField fullWidth label="Número de cuenta" value={numeroCuenta} onChange={(e) => setNumeroCuenta(e.target.value)} />
              </Grid>
              <Grid size={{ xs: 12, sm: 6 }}>
                <TextField fullWidth label="Titular" value={titular} onChange={(e) => setTitular(e.target.value)} />
              </Grid>
              <Grid size={{ xs: 12, sm: 6 }}>
                <TextField fullWidth label="RUC / Cédula" value={rucCedula} onChange={(e) => setRucCedula(e.target.value)} />
              </Grid>
              <Grid size={{ xs: 12, sm: 4 }}>
                <TextField fullWidth label="Instagram URL" value={instagram} onChange={(e) => setInstagram(e.target.value)} />
              </Grid>
              <Grid size={{ xs: 12, sm: 4 }}>
                <TextField fullWidth label="Facebook URL" value={facebook} onChange={(e) => setFacebook(e.target.value)} />
              </Grid>
              <Grid size={{ xs: 12, sm: 4 }}>
                <TextField fullWidth label="TikTok URL" value={tiktok} onChange={(e) => setTiktok(e.target.value)} />
              </Grid>
              <Grid size={{ xs: 12 }}>
                {error && (
                  <Alert severity="error" sx={{ mb: 2 }}>
                    {error}
                  </Alert>
                )}
                <Button type="submit" variant="contained" color="secondary" size="large" disabled={busy}>
                  Guardar configuración completa
                </Button>
              </Grid>
            </Grid>
          </Box>
        </Paper>

        <ShippingCouponsSection />
        <AdminLegalSettingsCard />
      </StoreConfigGate>
    </Stack>
  );
}
