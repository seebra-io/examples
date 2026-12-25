-- Drivers: championship points (after dropped scores before 1991, with sprints since 2021).
-- Teams: race points summed from the results (no sprints). HHI = 10,000 x sum of squared shares.
WITH dtot AS (SELECT SUM(share * share) AS h, MAX(share) AS top, COUNT(*) AS n, SUM(points) AS total FROM data),
dr AS (SELECT driver, points, share FROM data),
tm AS (SELECT team, CAST(SUM(points) AS DOUBLE) AS pts FROM data1 GROUP BY team),
ttot AS (SELECT SUM(pts) AS total, COUNT(*) AS n FROM tm),
tsh AS (SELECT tm.team, tm.pts, tm.pts / ttot.total AS share FROM tm CROSS JOIN ttot),
th AS (SELECT SUM(share * share) AS h, MAX(share) AS top FROM tsh)
SELECT 'Drivers (championship points)' AS level, dr.driver AS leader, dr.points AS leader_points, dtot.total AS all_points,
       ROUND(100 * dr.share, 1) AS leader_share_pct, ROUND(10000 * dtot.h, 0) AS hhi, ROUND(1.0 / dtot.h, 2) AS effective_n,
       dtot.n AS competitors
FROM dr JOIN dtot ON dr.share = dtot.top
UNION ALL
SELECT 'Teams (race points)' AS level, tsh.team AS leader, tsh.pts AS leader_points, ttot.total AS all_points,
       ROUND(100 * tsh.share, 1) AS leader_share_pct, ROUND(10000 * th.h, 0) AS hhi, ROUND(1.0 / th.h, 2) AS effective_n,
       ttot.n AS competitors
FROM tsh JOIN th ON tsh.share = th.top CROSS JOIN ttot