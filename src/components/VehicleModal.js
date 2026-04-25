import React from "react";
import {
  Modal,
  Box,
  Typography,
  Grid,
  Chip,
  LinearProgress,
  IconButton,
  Card,
  CardContent,
} from "@mui/material";
import SpeedIcon from "@mui/icons-material/Speed";
import PersonIcon from "@mui/icons-material/Person";
import PhoneIcon from "@mui/icons-material/Phone";
import LocationOnIcon from "@mui/icons-material/LocationOn";
import AccessTimeIcon from "@mui/icons-material/AccessTime";
import CloseIcon from "@mui/icons-material/Close";
import NearMeIcon from '@mui/icons-material/NearMe';
import BatteryCharging30Icon from '@mui/icons-material/BatteryCharging30';
import LocalShippingIcon from '@mui/icons-material/LocalShipping';

const getStatusStyle = (status) => {
  switch ((status || "").toLowerCase()) {
    case "delivered":
      return {
        label: "DELIVERED",
        sx: { backgroundColor: "#E6F4EA", color: "#1E8E5A" }
      };
    case "idle":
      return {
        label: "IDLE",
        sx: { backgroundColor: "#EAECEF", color: "#5F6368" }
      };
    case "en_route":
      return {
        label: "EN ROUTE",
        sx: { backgroundColor: "#E8F0FE", color: "#1A73E8" }
      };
    default:
      return { label: status, sx: {} };
  }
};

const StatCard = ({ value, label, icon }) => (
  <Card
    variant="outlined"
    sx={{
      borderRadius: 3,
      textAlign: "left",
      height: "100%",
      borderLeft: '5px solid #3b5bdb'
    }}
  >
    <CardContent>
      <Typography
        variant="caption"
        color="text.secondary"
        sx={{
          display: "flex",
          alignItems: "left",
          justifyContent: "flex-start",
          gap: 0.5,
          lineHeight: 1,
          mt: 1,
          color: '#968c8c'
        }}
      >
        {icon}
        {label}
      </Typography>
      <Typography 
        variant="h6" 
        sx={{
          fontWeight: 900,
          fontSize: 16,
        }}>
        {value}
      </Typography>
    </CardContent>
  </Card>
);

const format = (iso) =>
	new Date(iso).toLocaleString("en-GB", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: false
  });

const renderChip = (status) => {
  const { label, sx } = getStatusStyle(status);
  return (
    <Chip
      label={label}
      size="large"
      sx={{
        borderRadius: "999px",
        height: 26,
        fontSize: "12px",
        fontWeight: 600,
        ...sx
      }}
    />
  );
}

const VehicleModal = ({ vehicle, onClose }) => {
  if (!vehicle) return null;

  const { label } = getStatusStyle(vehicle.status);

  return (
    <Modal open={!!vehicle} onClose={onClose}>
      <Box
        sx={{
          width: 700,
          maxHeight: "85vh",
          overflowY: "auto",
          bgcolor: "#fff",
          borderRadius: 4,
          p: 3,
          mx: "auto",
          mt: 5,
          boxShadow: 10,
          position: "relative"
        }}
      >
        {/* Header */}
        <Box 
          sx={{
            p: 2,
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            mb: 2,
            borderBottom: '1px solid #e5e5e5'
          }} 
        >
          <Box>
            <Box sx={{display: "flex", alignItems: "center", gap: 1}}>
              <LocalShippingIcon />
              <Typography sx={{variant: "h6", fontWeight: 700}}>
                {vehicle.vehicleNumber}
              </Typography>
            </Box>
            <Typography sx={{fontSize: 14, color: "text.secondary"}}>
              <PersonIcon sx={{ fontSize: 16 }} /> {vehicle.driverName} • {label}
            </Typography>
          </Box>

          <IconButton onClick={onClose}>
            <CloseIcon />
          </IconButton>
        </Box>

        <Grid container spacing={2}>
          <Grid item size={{ xs: 6 }}>
            <StatCard
              value={renderChip(vehicle.status)}
              label="STATUS"
              icon={<NearMeIcon sx={{ fontSize: 16 }} />}
            />
          </Grid>
          <Grid item size={{ xs: 6 }}>
            <StatCard
              value={`${vehicle.speed} mph`}
              label="CURRENT SPEED"
              icon={<SpeedIcon sx={{ fontSize: 16 }} />}
            />
          </Grid>
          <Grid item size={{ xs: 6 }}>
            <StatCard
              value={vehicle.driverName}
              label="DRIVER"
              icon={<PersonIcon sx={{ fontSize: 16 }} />}
            />
          </Grid>
          <Grid item size={{ xs: 6 }}>
            <StatCard
              value={vehicle.driverPhone}
              label="PHONE"
              icon={<PhoneIcon sx={{ fontSize: 16 }} />}
            />
          </Grid>
          <Grid item size={{ xs: 6 }}>
            <StatCard
              value={vehicle.destination}
              label="DESTINATION"
              icon={<LocationOnIcon sx={{ fontSize: 16 }} />}
            />
          </Grid>
          <Grid item size={{ xs: 6 }}>
            <StatCard
              value={`${vehicle.currentLocation.lat.toFixed(4)}, ${vehicle.currentLocation.lng.toFixed(4)}`}
              label="LOCATION"
              icon={<NearMeIcon sx={{ fontSize: 16 }} />}
            />
          </Grid>
          <Grid item size={{ xs: 6 }}>
            <StatCard
              value={<>
                {vehicle.batteryLevel}%
                <LinearProgress variant="determinate" value={vehicle.batteryLevel} />
              </>}
              label="BATTERY LEVEL"
              icon={<BatteryCharging30Icon sx={{ fontSize: 16 }} />}
            />
          </Grid>
          <Grid item size={{ xs: 6 }}>
            <StatCard
              value={<>
                {vehicle.fuelLevel}%
                <LinearProgress variant="determinate" value={vehicle.fuelLevel} />
              </>}
              label="FUEL LEVEL"
              icon={<BatteryCharging30Icon sx={{ fontSize: 16 }} />}
            />
          </Grid>
          <Grid item size={{ xs: 6 }}>
            <StatCard
              value={format(vehicle.lastUpdated)}
              label="LAST UPDATED"
              icon={<AccessTimeIcon sx={{ fontSize: 16 }} />}
            />
          </Grid>
        </Grid>
      </Box>
    </Modal>
  );
};

export default VehicleModal;