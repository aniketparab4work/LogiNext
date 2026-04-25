import React from "react";
import { Button, Typography, Chip } from "@mui/material";
import { styled } from '@mui/material/styles';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell, { tableCellClasses } from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import Paper from '@mui/material/Paper';

const StyledTableCell = styled(TableCell)(({ theme }) => ({
  [`&.${tableCellClasses.head}`]: {
    backgroundColor: theme.palette.action.hover,
    color: theme.palette.common.black,
		fontWeight: 700,
  },
  [`&.${tableCellClasses.body}`]: {
    fontSize: 14,
  },
}));

const StyledTableRow = styled(TableRow)(({ theme }) => ({
  '&:nth-of-type(odd)': {
    backgroundColor: theme.palette.common.white,
  },
  // hide last border
  '&:last-child td, &:last-child th': {
    border: 0,
  },
}));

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

const getStatusLabel = (status) => {
  switch (status) {
    case "delivered":
      return "DELIVERED";
    case "idle":
      return "IDLE";
    case "en_route":
      return "EN ROUTE";
    default:
      return status;
  }
};

const getStatusColor = (status) => {
  switch (status) {
    case "delivered":
      return {
        backgroundColor: "#E6F4EA",
        color: "#62ca0e"
      };
    case "idle":
      return {
        backgroundColor: "#EAECEF",
        color: "#5F6368"
      };
    case "en_route":
      return {
        backgroundColor: "#E8F0FE",
        color: "#1A73E8"
      };
    default:
      return {};
  }
};

const VehicleTable = ({ vehicles, onSelect }) => {
  const safeVehicles = Array.isArray(vehicles) ? vehicles : [];

	return (
		<>
			<Typography
				gutterBottom
				sx={{
					p: 2,
					fontWeight: 700,
				}}
			>
				Vehicles ({safeVehicles.length})
				<Chip
					variant="outlined"
					label="Live"
					size="small"
					color="success"
					sx={{
						borderRadius: "999px",
						height: 26,
						fontSize: "12px",
						fontWeight: 900,
						alignItems: "right",
					}}
				/>
			</Typography>
			
			<TableContainer component={Paper}>
				<Table sx={{ minWidth: 700 }} aria-label="customized table">
					<TableHead>
						<TableRow>
							<StyledTableCell align="center">Vehicle</StyledTableCell>
							<StyledTableCell align="center">Driver</StyledTableCell>
							<StyledTableCell align="center">Status</StyledTableCell>
							<StyledTableCell align="center">Speed</StyledTableCell>
							<StyledTableCell align="center">Destination</StyledTableCell>
							<StyledTableCell align="center">ETA</StyledTableCell>
							<StyledTableCell align="center">Last Update</StyledTableCell>
							<StyledTableCell align="center">Location</StyledTableCell>
						</TableRow>
					</TableHead>
					<TableBody>
						{safeVehicles.map((v) => (
							<StyledTableRow key={v.id}>
								<StyledTableCell align="center">
									<Button variant="text" onClick={() => onSelect(v.id)}>
										{v.vehicleNumber}
									</Button>
								</StyledTableCell>
								<StyledTableCell align="center">{v.driverName}</StyledTableCell>
								<StyledTableCell align="center">
									<Chip
										label={getStatusLabel(v.status)}
										size="small"
										sx={{
											borderRadius: "999px",
											height: 26,
											fontSize: "12px",
											fontWeight: 600,
											...getStatusColor(v.status)
										}}
									/>
								</StyledTableCell>
								<StyledTableCell align="center">
									<Chip
										label={`${v.speed} mph`}
										size="small"
										sx={{
											borderRadius: "999px",
											height: 26,
											fontSize: "12px",
											fontWeight: 600,
											backgroundColor: '#f5f5f5'
										}}
									/>
								</StyledTableCell>
								<StyledTableCell align="center">{v.destination}</StyledTableCell>
								<StyledTableCell align="center">{v?.estimatedArrival ? format(v.estimatedArrival) : "-"}</StyledTableCell>
								<StyledTableCell align="center">{format(v.lastUpdated) || "-"}</StyledTableCell>
								<StyledTableCell align="center">{v.currentLocation.lat.toFixed(4)}, {v.currentLocation.lng.toFixed(4)}</StyledTableCell>
							</StyledTableRow>
						))}
					</TableBody>
				</Table>
			</TableContainer>
		</>

	)
};

export default VehicleTable;
