import { Box, CircularProgress, Container, Paper } from '@mui/material';
import { Navigate, useNavigate, useSearchParams } from 'react-router-dom';
import { AccountHeader } from '../../components/account/AccountHeader';
import { AccountLinks } from '../../components/account/AccountLinks';
import { AccountNav } from '../../components/account/AccountNav';
import { PasswordSection } from '../../components/account/PasswordSection';
import { ProfileSectionForm } from '../../components/account/ProfileSectionForm';
import { SeoHead } from '../../components/seo/SeoHead';
import { useAuth } from '../../context/AuthContext';
import { useProfileForm } from '../../hooks/useProfileForm';
import { parseAccountSection } from '../../utils/accountProfile';

export function AccountProfilePage() {
  const { user, loading, logout } = useAuth();
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const form = useProfileForm();
  const section = parseAccountSection(searchParams.get('seccion'));

  if (!user) {
    if (!loading) return <Navigate to="/login?redirect=/mi-cuenta" replace />;
    return (
      <Container maxWidth="lg" sx={{ py: 10, textAlign: 'center' }}>
        <CircularProgress color="secondary" />
      </Container>
    );
  }

  return (
    <Container maxWidth="lg" sx={{ py: { xs: 4, md: 6 } }}>
      <SeoHead title="Mi cuenta | JModulares" noindex />
      <AccountHeader user={user} />

      <Box
        sx={{
          display: 'grid',
          gap: { xs: 2, md: 3 },
          alignItems: 'start',
          gridTemplateColumns: { xs: 'minmax(0, 1fr)', md: '260px minmax(0, 1fr)' },
          gridTemplateRows: { md: 'auto 1fr' },
          gridTemplateAreas: {
            xs: '"menu" "panel" "enlaces"',
            md: '"menu panel" "enlaces panel"',
          },
        }}
      >
        <Box sx={{ gridArea: 'menu' }}>
          <AccountNav
            section={section}
            saved={form.saved}
            onChange={(next) =>
              setSearchParams(next === 'datos' ? {} : { seccion: next }, {
                replace: true,
              })
            }
          />
        </Box>
        <Paper
          variant="outlined"
          role="tabpanel"
          id="cuenta-panel"
          aria-labelledby={`cuenta-tab-${section}`}
          sx={{ gridArea: 'panel', p: { xs: 2.5, md: 4 } }}
        >
          {section === 'seguridad' ? (
            <PasswordSection />
          ) : (
            <ProfileSectionForm section={section} email={user.email} form={form} />
          )}
        </Paper>
        <Box sx={{ gridArea: 'enlaces' }}>
          <AccountLinks
            onLogout={() => {
              logout();
              navigate('/');
            }}
          />
        </Box>
      </Box>
    </Container>
  );
}
