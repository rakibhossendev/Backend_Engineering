CREATE IF NOT EXISTS DATABASE practice_db;

CREATE TABLE users(
    id SERIAL PRIMARY KEY,
    name VARCHAR(30),
    email VARCHAR(50) UNIQUE,
    age INT,
    address TEXT
)


SELECT * FROM users;