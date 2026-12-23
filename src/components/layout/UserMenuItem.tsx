import type { ReactNode } from 'react';
import { ListItemButton, ListItemIcon, ListItemText } from '@mui/material';

interface Props {
  icon: ReactNode;
  label: string;
  onClick: () => void;
  iconColor?: string;
  textColor?: string;
  bold?: boolean;
  hoverColor?: string;
  children?: ReactNode;
}

export function UserMenuItem({
  icon,
  label,
  onClick,
  iconColor = 'rgba(250, 245, 236, 0.85)',
  textColor,
  bold = false,
  hoverColor = 'rgba(250, 245, 236, 0.08)',
  children,
}: Props) {
  return (
    <ListItemButton
      onClick={onClick}
      sx={{ px: 2.25, py: 1.1, '&:hover': { bgcolor: hoverColor } }}
    >
      <ListItemIcon sx={{ minWidth: 36, color: iconColor }}>{icon}</ListItemIcon>
      <ListItemText
        primary={label}
        primaryTypographyProps={{
          fontSize: '0.9rem',
          fontWeight: bold ? 600 : undefined,
          color: textColor,
        }}
      />
      {children}
    </ListItemButton>
  );
}
