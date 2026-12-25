SELECT decade, SUM(races) AS races, SUM(pole_wins) AS pole_wins,
       ROUND(100 * SUM(pole_wins) / SUM(races), 1) AS pole_to_win_pct,
       ROUND(AVG(top_driver_share_pct), 1) AS mean_top_driver_share_pct,
       ROUND(AVG(hhi_teams), 0) AS mean_hhi_teams
FROM (SELECT season - MOD(season, 10) AS decade, races, pole_wins, top_driver_share_pct, hhi_teams FROM data) AS x
GROUP BY decade
ORDER BY decade