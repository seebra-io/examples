SELECT package,
       SUM(downloads_30d) AS downloads_30d,
       ROUND(SUM(CASE WHEN status = 'end of life' THEN downloads_30d ELSE 0 END) * 100.0 / SUM(downloads_30d), 1) AS eol_share_pc,
       ROUND(SUM(CASE WHEN status = 'bugfix' THEN downloads_30d ELSE 0 END) * 100.0 / SUM(downloads_30d), 1) AS bugfix_share_pc
FROM data
GROUP BY package
ORDER BY eol_share_pc DESC