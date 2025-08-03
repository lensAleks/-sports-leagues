
import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Container, Typography, Box } from '@mui/material';
import Filters from './components/Filters';
import LeagueList from './components/LeagueList';

type League = {
  idLeague: string;
  strLeague: string;
  strSport: string;
  strLeagueAlternate: string;
};

function App() {
  const [leagues, setLeagues] = useState<League[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedSport, setSelectedSport] = useState('');

  useEffect(() => {
    axios.get('https://www.thesportsdb.com/api/v1/json/3/all_leagues.php')
      .then(res => {
        setLeagues(res.data.leagues || []);
      })
      .catch(err => {
        console.error('Error fetching leagues:', err);
      });
  }, []);

  const filtered = leagues.filter((league) =>
    league.strLeague.toLowerCase().includes(searchTerm.toLowerCase()) &&
    (selectedSport ? league.strSport === selectedSport : true)
  );

  return (
    <Container sx={{ py: 4 }}>
      <Typography variant="h4" gutterBottom>
        Sports Leagues
      </Typography>
      <Filters
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
        selectedSport={selectedSport}
        setSelectedSport={setSelectedSport}
        leagues={leagues}
      />
      <Box mt={3}>
        <LeagueList leagues={filtered} />
      </Box>
    </Container>
  );
}

export default App;
