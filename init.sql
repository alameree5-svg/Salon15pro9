CREATE TABLE IF NOT EXISTS employees (
    id TEXT PRIMARY KEY,
    name TEXT UNIQUE,
    pass TEXT,
    role TEXT
);
INSERT OR REPLACE INTO employees (id,name,pass,role) VALUES
('id-mohamed','محمد','88880','employee'),
('id-hisham','هشام','778899','employee'),
('id-awad','عوض','77771','employee'),
('id-atta','عطا','99998','employee'),
('id-nader','نادر','44441','employee');
