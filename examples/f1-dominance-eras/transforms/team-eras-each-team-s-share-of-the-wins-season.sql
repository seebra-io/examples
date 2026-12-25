WITH w AS (SELECT season, rnd, team_id, team, team_url, 1.0 / shared AS share FROM data),
r AS (SELECT season, COUNT(DISTINCT rnd) AS races FROM w GROUP BY season),
tw AS (SELECT season, team_id, team, team_url, SUM(share) AS wins FROM w GROUP BY season, team_id, team, team_url),
tt AS (SELECT team_id, SUM(wins) AS career_wins, MIN(season) AS first_win, MAX(season) AS last_win,
              COUNT(*) AS seasons_with_wins FROM tw GROUP BY team_id)
SELECT tw.season, tw.team, tw.team_url, tw.wins, r.races, ROUND(100 * tw.wins / r.races, 1) AS win_share_pct,
       tt.career_wins, tt.first_win, tt.last_win, tt.seasons_with_wins
FROM tw JOIN r ON tw.season = r.season JOIN tt ON tw.team_id = tt.team_id
WHERE tt.career_wins >= 10
ORDER BY tt.career_wins DESC, tw.season