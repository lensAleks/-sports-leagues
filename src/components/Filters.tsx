
import React from 'react';
import { TextField, MenuItem} from '@mui/material';
import Grid from '@mui/material/Grid';


type Props = {
  searchTerm: string;
  setSearchTerm: (value: string) => void;
  selectedSport: string;
  setSelectedSport: (value: string) => void;
  leagues: { strSport: string }[];
};

const Filters: React.FC<Props> = ({ searchTerm, setSearchTerm, selectedSport, setSelectedSport, leagues }) => {
  const sportOptions = Array.from(new Set(leagues.map(l => l.strSport)));

  return (
    
    <Grid container spacing={2}>
    {/* @ts-ignore */}
      <Grid item xs={12} sm={6}>
        <TextField
          fullWidth
          label="Search Leagues"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </Grid>
      {/* @ts-ignore */}
      <Grid item xs={12} sm={6}>
        <TextField
          fullWidth
          select
          label="Filter by Sport"
          sx={{ width: 150 }}
          value={selectedSport}
          onChange={(e) => setSelectedSport(e.target.value)}
        >
          <MenuItem value="">All Sports</MenuItem>
          {sportOptions.map(sport => (
            <MenuItem key={sport} value={sport}>{sport}</MenuItem>
          ))}
        </TextField>
      </Grid>
    </Grid>
  );
};

export default Filters;
