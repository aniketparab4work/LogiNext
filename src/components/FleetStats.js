import React from "react";
import { Grid, Card, CardContent, Typography, Box } from "@mui/material";
import SpeedIcon from '@mui/icons-material/Speed';
import AccessTimeIcon from '@mui/icons-material/AccessTime';
import PeopleAltIcon from '@mui/icons-material/PeopleAlt';
import TrendingUpIcon from '@mui/icons-material/TrendingUp';

const renderValue = (value, key) => {
  if (key === "average_speed") return `${value} mph`;
  if (key === "timestamp") {
  if (!value) return "--:--";
    const date = new Date(value);
    const hours = date.getHours().toString().padStart(2, '0');
    const minutes = date.getMinutes().toString().padStart(2, '0');
    return `${hours}:${minutes}`;
    }
  return value;
};

function getTimeAgo(timestamp) {
  if (!timestamp) return "--:-- ago";
  const now = new Date();
  const date = new Date(timestamp);
  const diff = Math.floor((now - date) / 1000); // seconds
  if (diff < 60) return `${diff}s ago`;
  if (diff < 3600) return `${Math.floor(diff/60)}m ago`;
  return `${Math.floor(diff/3600)}h ago`;
}

const FleetStats = ({ stats }) => {
  if (!stats) return null;
  return (
    <Box sx={{ 
        my: 2,
        p: 2,
        borderTop: '1px solid #e5e5e5',
    }}>
      <Typography variant="subtitle1" fontWeight={700} sx={{ mb: 1, display: 'flex', alignItems: 'center' }}>
        <b>
          <AccessTimeIcon color="action" sx={{ verticalAlign: "middle", mr: 1 }} />
          Fleet Statistics
        </b>
      </Typography>
      <Grid container spacing={2}>
        <Grid item size={{ xs: 6 }}>
          <Card variant="outlined" sx={{ minWidth: 120, textAlign: 'center', borderRadius: 3 }}>
            <CardContent>
              <Typography variant="h4" fontWeight={700}>{stats.total || 0}</Typography>
              <Typography
                variant="caption"
                color="text.secondary"
                sx={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: 0.5,
                    lineHeight: 1,
                    mt: 1
                }}
                >
                <PeopleAltIcon sx={{ fontSize: 16 }} />
                TOTAL FLEET
                </Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid item size={{ xs: 6 }}>
          <Card variant="outlined" sx={{ minWidth: 120, textAlign: 'center', borderRadius: 3 }}>
            <CardContent>
              <Typography variant="h4" fontWeight={700}>{stats.average_speed || 0}</Typography>
              <Typography
                variant="caption"
                color="text.secondary"
                sx={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: 0.5,
                    lineHeight: 1,
                    mt: 1
                }}
                >
                <TrendingUpIcon fontSize="small" sx={{ mr: 0.5 }} /> AVG SPEED
              </Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid item size={{ xs: 6 }}>
          <Card variant="outlined" sx={{ minWidth: 120, textAlign: 'center', borderRadius: 3 }}>
            <CardContent>
              <Typography variant="h4" fontWeight={700}>{stats.en_route || 0}</Typography>
              <Typography
                variant="caption"
                color="text.secondary"
                sx={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: 0.5,
                    lineHeight: 1,
                    mt: 1
                }}
                >
                <SpeedIcon fontSize="small" sx={{ mr: 0.5 }} /> MOVING
              </Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid item size={{ xs: 6 }}>
          <Card variant="outlined" sx={{ minWidth: 120, textAlign: 'center', borderRadius: 3 }}>
            <CardContent>
              <Typography variant="h4" fontWeight={700}>{renderValue(stats.timestamp, 'timestamp')}</Typography>
              <Typography
                variant="caption"
                color="text.secondary"
                sx={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: 0.5,
                    lineHeight: 1,
                    mt: 1
                }}
                >
                <AccessTimeIcon fontSize="small" sx={{ mr: 0.5 }} /> LAST UPDATE
              </Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid item size={{ xs: 12 }}>
          <Box mt={2}>
            <Typography variant="caption" color="textSecondary" display="flex" alignItems="center">
              <AccessTimeIcon fontSize="small" sx={{ verticalAlign: "middle", mr: 0.5 }} />
              {stats.timestamp ? `Updated ${getTimeAgo(stats.timestamp)} • Next update in ~3 minutes` : "Updated --:--"}
            </Typography>
          </Box>
        </Grid>
      </Grid>
    </Box>
  );
};

export default FleetStats;