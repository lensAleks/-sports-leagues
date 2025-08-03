
import React from 'react';
import LeagueCard from './LeagueCard';
import { Grid } from '@mui/material';

type League = {
  idLeague: string;
  strLeague: string;
  strSport: string;
  strLeagueAlternate: string;
};

const LeagueList: React.FC<{ leagues: League[] }> = ({ leagues }) => {
  return (
    <Grid container spacing={2}>
      {leagues.map((league) => (
        // @ts-ignore
        <Grid item xs={12} sm={6} md={4} key={league.idLeague}>
          <LeagueCard league={league} />
        </Grid>
      ))}
    </Grid>
  );
};

export default LeagueList;
