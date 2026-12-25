-- A shared drive (1950s) gives each driver half a win. The Herfindahl-Hirschman index (HHI) is the sum of the
-- squared shares of the season's wins, times 10,000: 10,000 = one winner took every race; 1/HHI is the
-- "effective number" of winners. Pole-to-win: races won from grid slot 1.
-- Each CTE names its season key differently (r_season, d_season, ...): polars-sql loses a qualified column
-- when both sides of a join share its name.
WITH w AS (
  SELECT season, rnd, driver, team, grid, 1.0 / shared AS share FROM data
),
r AS (
  SELECT season AS r_season, COUNT(DISTINCT rnd) AS races,
         SUM(CASE WHEN grid = 1 THEN share ELSE 0.0 END) AS pole_wins
  FROM w GROUP BY season
),
dw AS (SELECT season, driver, SUM(share) AS wins FROM w GROUP BY season, driver),
tw AS (SELECT season, team, SUM(share) AS wins FROM w GROUP BY season, team),
dh AS (
  SELECT dw.season AS d_season, SUM((dw.wins / r.races) * (dw.wins / r.races)) AS d_h, MAX(dw.wins) AS d_top, COUNT(*) AS d_n
  FROM dw JOIN r ON dw.season = r.r_season GROUP BY dw.season
),
th AS (
  SELECT tw.season AS t_season, SUM((tw.wins / r.races) * (tw.wins / r.races)) AS t_h, MAX(tw.wins) AS t_top, COUNT(*) AS t_n
  FROM tw JOIN r ON tw.season = r.r_season GROUP BY tw.season
),
dtop AS (
  SELECT dw.season AS dt_season, STRING_AGG(dw.driver, ' & ') AS top_driver
  FROM dw JOIN dh ON dw.season = dh.d_season AND dw.wins = dh.d_top GROUP BY dw.season
),
ttop AS (
  SELECT tw.season AS tt_season, STRING_AGG(tw.team, ' & ') AS top_team
  FROM tw JOIN th ON tw.season = th.t_season AND tw.wins = th.t_top GROUP BY tw.season
)
SELECT r.r_season AS season, r.races, dh.d_n AS winners, th.t_n AS winning_teams,
       dtop.top_driver, dh.d_top AS top_driver_wins, ROUND(100 * dh.d_top / r.races, 1) AS top_driver_share_pct,
       ttop.top_team, th.t_top AS top_team_wins, ROUND(100 * th.t_top / r.races, 1) AS top_team_share_pct,
       ROUND(10000 * dh.d_h, 0) AS hhi_drivers, ROUND(10000 * th.t_h, 0) AS hhi_teams,
       ROUND(1.0 / dh.d_h, 2) AS effective_winners, ROUND(1.0 / th.t_h, 2) AS effective_teams,
       r.pole_wins, ROUND(100 * r.pole_wins / r.races, 1) AS pole_to_win_pct,
       CONCAT('https://en.wikipedia.org/wiki/', CAST(r.r_season AS VARCHAR), '_Formula_One_World_Championship') AS link
FROM r
JOIN dh ON r.r_season = dh.d_season
JOIN th ON r.r_season = th.t_season
JOIN dtop ON r.r_season = dtop.dt_season
JOIN ttop ON r.r_season = ttop.tt_season
ORDER BY season