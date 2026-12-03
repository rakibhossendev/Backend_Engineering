CREATE TABLE students (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(150) UNIQUE,
    age INT
);

INSERT INTO students (name, email, age)
VALUES
('Rakib', 'rakib@example.com', 21),
('Rahim', 'rahim@example.com', 22);

SELECT * FROM students;