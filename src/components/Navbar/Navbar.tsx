import AppBar from '@mui/material/AppBar';
import Toolbar from '@mui/material/Toolbar';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import IconButton from '@mui/material/IconButton';
import Badge from '@mui/material/Badge';
import Avatar from '@mui/material/Avatar';
import Divider from '@mui/material/Divider';
import Tooltip from '@mui/material/Tooltip';
import NotificationsNoneOutlinedIcon from '@mui/icons-material/NotificationsNoneOutlined';
import AccountBalanceIcon from '@mui/icons-material/AccountBalance';
import { NAVBAR_CONFIG } from './navbar.config';

const ICON_MAP = {
  notifications: NotificationsNoneOutlinedIcon,
};

export interface NavbarProps {
  userName: string;
}

/**
 * Top navigation bar. Purely presentational - all copy and action
 * configuration comes from navbar.config.ts, and the signed-in user's
 * name is passed in as a prop (later this will come from an auth context).
 */
export function Navbar({ userName }: NavbarProps) {
  const initials = userName
    .split(' ')
    .map((part) => part[0])
    .slice(0, 2)
    .join('')
    .toUpperCase();

  return (
    <AppBar
      position="sticky"
      elevation={0}
      sx={{
        backgroundColor: 'primary.dark',
        borderBottom: '1px solid rgba(255,255,255,0.08)',
      }}
    >
      <Toolbar sx={{ minHeight: 64, gap: 2 }}>
        <Box display="flex" alignItems="center" gap={1.5}>
          <Box
            sx={{
              width: 36,
              height: 36,
              borderRadius: 1,
              backgroundColor: 'secondary.main',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <AccountBalanceIcon sx={{ fontSize: 20, color: 'primary.contrastText' }} />
          </Box>
          <Box>
            <Typography variant="subtitle1" color="primary.contrastText" lineHeight={1.2}>
              {NAVBAR_CONFIG.appName}
            </Typography>
            <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.65)' }}>
              {NAVBAR_CONFIG.instituteName}
            </Typography>
          </Box>
        </Box>

        <Box flexGrow={1} />

        <Box display="flex" alignItems="center" gap={1}>
          {NAVBAR_CONFIG.actions.map((action) => {
            const Icon = ICON_MAP[action.icon as keyof typeof ICON_MAP];
            if (!Icon) return null;
            return (
              <Tooltip key={action.key} title={action.label}>
                <IconButton size="small" sx={{ color: 'primary.contrastText' }}>
                  {action.showBadge ? (
                    <Badge color="error" variant="dot">
                      <Icon fontSize="small" />
                    </Badge>
                  ) : (
                    <Icon fontSize="small" />
                  )}
                </IconButton>
              </Tooltip>
            );
          })}

          <Divider
            orientation="vertical"
            flexItem
            sx={{ borderColor: 'rgba(255,255,255,0.2)', mx: 1 }}
          />

          <Box display="flex" alignItems="center" gap={1}>
            <Avatar sx={{ width: 32, height: 32, fontSize: 13, bgcolor: 'secondary.main' }}>
              {initials}
            </Avatar>
            <Typography variant="body2" color="primary.contrastText">
              {userName}
            </Typography>
          </Box>
        </Box>
      </Toolbar>
    </AppBar>
  );
}
