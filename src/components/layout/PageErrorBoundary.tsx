import { Component, type ReactNode } from 'react';
import { Alert, Button, Container } from '@mui/material';

interface Props {
  /** Al cambiar, se vuelve a intentar mostrar el contenido. */
  resetKey: string;
  children: ReactNode;
}

interface State {
  failed: boolean;
}

/** Evita la pantalla en blanco si una página no se descarga o falla. */
export class PageErrorBoundary extends Component<Props, State> {
  state: State = { failed: false };

  static getDerivedStateFromError(): State {
    return { failed: true };
  }

  componentDidUpdate(prev: Props) {
    if (this.state.failed && prev.resetKey !== this.props.resetKey) {
      this.setState({ failed: false });
    }
  }

  render() {
    if (!this.state.failed) return this.props.children;
    return (
      <Container maxWidth="sm" sx={{ py: 10 }}>
        <Alert
          severity="error"
          action={
            <Button
              color="inherit"
              size="small"
              onClick={() => window.location.reload()}
            >
              Recargar
            </Button>
          }
        >
          No pudimos mostrar esta página. Revisa tu conexión y recarga.
        </Alert>
      </Container>
    );
  }
}
