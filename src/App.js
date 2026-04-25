import React, { useEffect, useState } from "react";
import { Typography, Button, CircularProgress, Box, Grid, Card, CardContent } from "@mui/material";
import FleetStats from "./components/FleetStats";
import VehicleTable from "./components/VehicleTable";
import VehicleModal from "./components/VehicleModal";
import { fetchVehicles, fetchVehicleById, fetchVehiclesByStatus, fetchStatistics } from "./api";
import MonitorHeartIcon from '@mui/icons-material/MonitorHeart';
import WifiIcon from '@mui/icons-material/Wifi';

const WS_URL = "wss://case-study-26cf.onrender.com";

function App() {
  const [vehicles, setVehicles] = useState([]);
  const [stats, setStats] = useState({});
  const [loading, setLoading] = useState(true);
  const [selectedVehicle, setSelectedVehicle] = useState(null);
  const [filter, setFilter] = useState("all");

  useEffect(() => {
    const loadData = async () => {
      const [vehiclesData, statsData] = await Promise.all([
        fetchVehicles(),
        fetchStatistics(),
      ]);
      setVehicles(vehiclesData.data);
      setStats(statsData.data);
      setLoading(false);
    };
    loadData();
  }, []);

  useEffect(() => {
    const ws = new WebSocket(WS_URL);
    ws.onmessage = (event) => {
      const updatedVehicle = JSON.parse(event.data);
      setVehicles((prev) => {
        const prevArray = Array.isArray(prev) ? prev : [];
        return prevArray.map((v) => (v.id === updatedVehicle.id ? updatedVehicle : v));
      });
    };
    return () => ws.close();
  }, []);

  const handleFilter = async (status) => {
    setFilter(status);
    setLoading(true);
    const data = await fetchVehiclesByStatus(status);
    setVehicles(data.data);
    setLoading(false);
  };

  const openVehicleModal = async (id) => {
    const data = await fetchVehicleById(id);
    setSelectedVehicle(data.data);
  };


  console.log("selectedVehicle:", selectedVehicle);
  return (
    <>
      <Typography variant="h4" gutterBottom>
        Fleet Tracking Dashboard
      </Typography>

      <Grid container py={2} >
        <Grid item size={{ xs: 12, md: 4 }} className="main-grid">
          <Box sx={{
            my: 2,
            p: 2
          }}
          >
          <Card
            variant="outlined"
            sx={{
              borderRadius: 3,
              textAlign: "center",
              height: "100%",
              marginBottom: 3
            }}
          >
            <CardContent>
              <Typography
                variant="caption"
                color="text.secondary"
                sx={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: 0.5,
                    lineHeight: 1,
                    mt: 1,
                    fontSize: 20,
                    color: '#62ca0e'
                }}
                >
                <WifiIcon sx={{ fontSize: 20, mr: 1 }} />
                Live Updates Active
                </Typography>
            </CardContent>
          </Card>
          <Typography variant="subtitle1" fontWeight={700} sx={{ mb: 1, display: 'flex', alignItems: 'center' }}>
            <b>
              <MonitorHeartIcon color="primary" sx={{ verticalAlign: "middle", mr: 1 }} />
              Filter by Status
            </b>    
          </Typography>
          <Grid 
            container 
            spacing={1} 
            sx={{ 
              mb: 3,
            }}
          >
            <Grid size={6}>
              <Button
                  fullWidth
                  variant="outlined"
                  sx={{
                    justifyContent: 'flex-start',
                    borderColor: filter === "all" ? 'primary.main' : 'grey.300',
                    color: 'text.primary',
                    fontWeight: filter === "all" ? 700 : 400,
                    borderWidth: 2,
                    background: filter === "all" ? 'rgba(0,0,0,0.02)' : 'transparent',
                    boxShadow: filter === "all" ? '0 0 0 2px #1976d2' : 'none',
                    textAlign: 'left',
                    pl: 1.5,
                    py: 1.2,
                    borderRadius: 2
                  }}
                  onClick={async () => {
                    setFilter("all");
                    setLoading(true);
                    const data = await fetchVehicles();
                    setVehicles(data.data);
                    setLoading(false);
                  }}
                  startIcon={<Box sx={{ width: 10, height: 10, bgcolor: 'grey.500', borderRadius: '50%' }} />}
                >
                  All (<b style={{ fontWeight: 700 }}>{stats.total || 0}</b>)
                </Button>
            </Grid>
            <Grid size={6}>
              <Button
                  fullWidth
                  variant="outlined"
                  sx={{
                    justifyContent: 'flex-start',
                    borderColor: filter === "idle" ? 'grey.700' : 'grey.300',
                    color: 'text.primary',
                    fontWeight: filter === "idle" ? 700 : 400,
                    borderWidth: 2,
                    background: filter === "idle" ? 'rgba(0,0,0,0.02)' : 'transparent',
                    boxShadow: filter === "idle" ? '0 0 0 2px #757575' : 'none',
                    textAlign: 'left',
                    pl: 1.5,
                    py: 1.2,
                    borderRadius: 2
                  }}
                  onClick={() => handleFilter("idle")}
                  startIcon={<Box sx={{ width: 10, height: 10, bgcolor: 'grey.700', borderRadius: '50%' }} />}
                >
                  Idle (<b style={{ fontWeight: 700 }}>{stats.idle || 0}</b>)
                </Button>
            </Grid>
            <Grid size={6}>
              <Button
                  fullWidth
                  variant="outlined"
                  sx={{
                    justifyContent: 'flex-start',
                    borderColor: filter === "en_route" ? 'primary.main' : 'grey.300',
                    color: 'text.primary',
                    fontWeight: filter === "en_route" ? 700 : 400,
                    borderWidth: 2,
                    background: filter === "en_route" ? 'rgba(33,150,243,0.08)' : 'transparent',
                    boxShadow: filter === "en_route" ? '0 0 0 2px #1976d2' : 'none',
                    textAlign: 'left',
                    pl: 1.5,
                    py: 1.2,
                    borderRadius: 2
                  }}
                  onClick={() => handleFilter("en_route")}
                  startIcon={<Box sx={{ width: 10, height: 10, bgcolor: 'primary.main', borderRadius: '50%' }} />}
                >
                  En Route (<b style={{ fontWeight: 700 }}>{stats.en_route || 0}</b>)
                </Button>
            </Grid>
            <Grid size={6}>
              <Button
                  fullWidth
                  variant="outlined"
                  sx={{
                    justifyContent: 'flex-start',
                    borderColor: filter === "delivered" ? 'success.main' : 'grey.300',
                    color: 'text.primary',
                    fontWeight: filter === "delivered" ? 700 : 400,
                    borderWidth: 2,
                    background: filter === "delivered" ? 'rgba(76,175,80,0.08)' : 'transparent',
                    boxShadow: filter === "delivered" ? '0 0 0 2px #2e7d32' : 'none',
                    textAlign: 'left',
                    pl: 1.5,
                    py: 1.2,
                    borderRadius: 2
                  }}
                  onClick={() => handleFilter("delivered")}
                  startIcon={<Box sx={{ width: 10, height: 10, bgcolor: '#62ca0e', borderRadius: '50%' }} />}
                >
                  Delivered (<b style={{ fontWeight: 700 }}>{stats.delivered || 0}</b>)
                </Button>
            </Grid>
          </Grid>
          </Box>
          
          
          <FleetStats stats={stats} />
        </Grid>
        <Grid item size={{ xs: 12, md: 8 }} className="main-grid">
          {loading ? (
            <CircularProgress />
          ) : (
            <VehicleTable vehicles={vehicles} onSelect={openVehicleModal} />
          )}
        </Grid>
      </Grid>
      
      <VehicleModal vehicle={selectedVehicle} onClose={() => setSelectedVehicle(null)} />
    </>
  );
}

export default App;
