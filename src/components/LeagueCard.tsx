
import React, { useState } from 'react';
import axios from 'axios';
import {
  Card,
  CardContent,
  Typography,
  CardActionArea,
  CardMedia
} from '@mui/material';

type Props = {
  league: {
    idLeague: string;
    strLeague: string;
    strSport: string;
    strLeagueAlternate: string;
  };
};

const badgeCache: Record<string, string> = {};

const LeagueCard: React.FC<Props> = ({ league }) => {
  const [badge, setBadge] = useState<string | null>(null);

  const handleClick = async () => {
    if (badgeCache[league.idLeague]) {
      setBadge(badgeCache[league.idLeague]);
      return;
    }

    try {
      const res = await axios.get(
        `https://www.thesportsdb.com/api/v1/json/3/search_all_seasons.php?badge=1&id=${league.idLeague}`
      );
      const badgeUrl = res.data.seasons?.[0]?.strSeasonBadge;
      if (badgeUrl) {
        badgeCache[league.idLeague] = badgeUrl;
        setBadge(badgeUrl);
      }
    } catch (error) {
      console.error('Failed to fetch badge', error);
    }
  };

  return (
    <Card>
      <CardActionArea onClick={handleClick}>
        {badge && (
          <CardMedia
            component="img"
            height="120"
            image={badge}
            alt="Season badge"
          />
        )}
        <CardContent>
          <Typography variant="h6">{league.strLeague}</Typography>
          <Typography variant="body2" color="text.secondary">
            {league.strSport}
          </Typography>
          {league.strLeagueAlternate && (
            <Typography variant="caption" color="text.secondary">
              Alt: {league.strLeagueAlternate}
            </Typography>
          )}
        </CardContent>
      </CardActionArea>
    </Card>
  );
};

export default LeagueCard;
