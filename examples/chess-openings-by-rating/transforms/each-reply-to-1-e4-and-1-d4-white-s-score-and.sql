-- Each Lichess first-two-moves line beside the masters' result for the same line, then the masters' own.
-- The join key is one column per side (k, mk): polars-sql loses a qualified column when both sides of a
-- join share its name.
WITH l AS (SELECT *, CONCAT(move1, ' ', move2) AS k FROM data),
     m AS (SELECT opening AS m_opening, CONCAT(move1, ' ', move2) AS mk FROM data1)
SELECT CONCAT('1.', l.move1, ' ', l.move2) AS line, m.m_opening AS opening, l.who, l.games,
       ROUND(100.0 * (l.white + 0.5 * l.draws) / l.games, 1) AS white_score,
       ROUND(100.0 * l.draws / l.games, 1) AS draw_pct
FROM l JOIN m ON l.k = m.mk
UNION ALL
SELECT CONCAT('1.', move1, ' ', move2) AS line, opening, 'Masters, over the board' AS who, white + draws + black AS games,
       ROUND(100.0 * (white + 0.5 * draws) / (white + draws + black), 1) AS white_score,
       ROUND(100.0 * draws / (white + draws + black), 1) AS draw_pct
FROM data1 WHERE white + draws + black >= 1000