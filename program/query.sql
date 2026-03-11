SELECT
    m.id AS id_murid,
    m.name,
    p.status AS pendidikan_terakhir,
    m.time_create,
    p.time_create AS time_update
FROM murid m
JOIN pendidikan p ON p.id_murid = m.id
WHERE p.id = (
    SELECT p2.id
    FROM pendidikan p2
    WHERE p2.id_murid = m.id
    ORDER BY p2.time_create DESC
    LIMIT 1
);
