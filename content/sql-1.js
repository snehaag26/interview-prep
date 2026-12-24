// SQL Level 1: foundations
LEVELS.push({ subject: "sql", level: 1, name: "Foundations", topics: [
{
  id: "sql.dbms", title: "Database, DBMS and RDBMS",
  simple: ["A database is organised data. A DBMS is the software that manages it. An RDBMS keeps data in related tables."],
  subtopics: [
    ["Terms", ["Table (relation), row (record), column (field).", "Schema: the structure.", "SQL: the query language."], `students(id, name, city)`],
    ["Why not files", ["Concurrent users, rules, search, security, recovery."], `Excel breaks with many writers`],
    ["Examples", ["RDBMS: MySQL, PostgreSQL, SQLite, SQL Server.", "Non-relational: MongoDB, Redis."], `SELECT * FROM students;`]
  ],
  why: "Applications need data that stays correct and can be searched quickly.",
  analogy: "Database: the library's books; DBMS: the librarian.",
  syntax: `SELECT columns FROM table;`,
  examples: [["Two related tables", `students(id, name)\nenrolments(student_id, course)`, "student_id links them."], ["Simple read", `SELECT name, city FROM students;`, "Returns two columns for all rows."]],
  mistakes: ["Confusing SQL (language) with MySQL (product).", "One giant table for everything.", "No primary key.", "Storing lists in one cell."],
  quiz: [
    ["SQL is?", ["A language to work with relational data", "A database server product", "A spreadsheet", "An operating system"], "MySQL and PostgreSQL use it.", ["That is MySQL etc.", "No.", "No."]],
    ["RDBMS stores data as?", ["Related tables", "Only documents", "Images", "Source code"], "Relational model.", ["That is document DB.", "No.", "No."]],
    ["A row is also called?", ["A record", "A field", "A schema", "A key"], "One entry.", ["Column.", "Structure.", "Identifier."]],
    ["Which is an RDBMS?", ["PostgreSQL", "MongoDB", "Redis", "HTML"], "Relational.", ["Document.", "Key-value.", "Markup."]],
    ["A schema describes?", ["The structure of tables and relations", "The data values only", "The server's IP", "The UI"], "Design.", ["That is data.", "No.", "No."]]
  ],
  outputs: [["Rows returned from a table with 3 rows?", `SELECT * FROM students;`, "3."], ["Columns returned?", `SELECT name FROM students;`, "Only name."]],
  exercise: { task: "Select name and city from students.", start: ``, checks: [[/select\s+name\s*,\s*city/i, "Both columns"], [/from\s+students/i, "From students"]], solution: `SELECT name, city FROM students;` },
  scenario: ["A team keeps orders in a shared spreadsheet and totals disagree. What do you propose?", "A relational database with separate tables, keys and constraints."],
  qa: { Beginner: [["★ DBMS vs RDBMS?", "RDBMS is a DBMS that stores related tables with keys."]], Intermediate: [["What is a schema?", "The blueprint of tables, columns and constraints."]], Advanced: [["What is OLTP vs OLAP?", "Transaction processing against analytical queries."]] },
  summary: ["Tables, rows, columns.", "SQL is the language.", "Relations through keys."]
},
{
  id: "sql.keys", title: "Primary, foreign and other keys",
  simple: ["A primary key identifies each row. A foreign key refers to a key in another table."],
  subtopics: [
    ["Primary key", ["Unique and not NULL.", "One per table, may use several columns (composite)."], `id INTEGER PRIMARY KEY`],
    ["Foreign key", ["Keeps references valid.", "ON DELETE CASCADE or SET NULL."], `student_id INT REFERENCES students(id) ON DELETE CASCADE`],
    ["Other keys", ["Candidate key: could be primary.", "Unique key: unique, may be NULL.", "Surrogate (id) vs natural (email)."], `email TEXT UNIQUE`]
  ],
  why: "Without identity and links, data becomes duplicated and inconsistent.",
  analogy: "Roll number (primary); writing a friend's roll number on your form (foreign).",
  syntax: `PRIMARY KEY (col)\nFOREIGN KEY (col) REFERENCES other(id)`,
  examples: [["Two tables", `CREATE TABLE students (id INTEGER PRIMARY KEY, name TEXT);\nCREATE TABLE marks (\n  student_id INTEGER REFERENCES students(id),\n  score INTEGER\n);`, "Each mark belongs to a student."], ["Composite key", `PRIMARY KEY (student_id, course_id)`, "The pair must be unique."]],
  mistakes: ["Using a changeable value such as phone as primary key.", "No foreign keys.", "Thinking a foreign key must be unique.", "Assuming the FK creates an index everywhere."],
  oldQuiz: [15, 18], oldWritten: [8],
  quiz: [
    ["How many primary keys can a table have?", ["One (possibly composite)", "Unlimited", "Two", "None allowed"], "A single identity.", ["No.", "No.", "One is allowed."]],
    ["Inserting a mark for a non-existing student with a foreign key?", ["Is rejected", "Is accepted", "Creates the student", "Becomes NULL"], "Referential integrity.", ["Constraint blocks it.", "No.", "No."]],
    ["ON DELETE CASCADE means?", ["Child rows are deleted too", "Delete is blocked", "Children become NULL", "Nothing"], "Cascades.", ["That is RESTRICT.", "That is SET NULL.", "No."]],
    ["A composite key is?", ["A key of two or more columns", "A foreign key", "An encrypted key", "An index only"], "Combined uniqueness.", ["Different.", "No.", "No."]],
    ["Unique key vs primary key?", ["Unique may allow NULL", "Unique cannot repeat NULL or anything, same thing", "Primary may repeat", "No difference"], "Primary never NULL.", ["Not the same.", "Never.", "There is."]]
  ],
  outputs: [["Second insert?", `INSERT INTO s(id) VALUES (1);\nINSERT INTO s(id) VALUES (1);`, "Fails: primary key violation."], ["Two rows with the same student_id in marks?", `foreign key column`, "Allowed: foreign keys can repeat."]],
  exercise: { task: "Create orders with id primary key and user_id referencing users.", start: ``, checks: [[/create\s+table\s+orders/i, "Table"], [/id\s+\w+\s+primary\s+key/i, "Primary key"], [/references\s+users\s*\(\s*id\s*\)/i, "Foreign key"]], solution: `CREATE TABLE orders (\n  id INTEGER PRIMARY KEY,\n  user_id INTEGER REFERENCES users(id)\n);` },
  scenario: ["Reports show orders for users that do not exist. How do you prevent it?", "Clean the orphans and add a foreign key."],
  qa: { Beginner: [["★ Primary key vs foreign key?", "Identity of a row against a link to another table's key."]], Intermediate: [["★ Candidate key?", "Any column set that could be the primary key."]], Advanced: [["Surrogate vs natural key?", "Generated id against real data; surrogates do not change."]] },
  summary: ["PK: unique, not NULL.", "FK links tables.", "Composite uses many columns."]
},
{
  id: "sql.constraints", title: "Constraints",
  simple: ["Constraints are rules the database enforces so bad data cannot get in."],
  subtopics: [
    ["The list", ["NOT NULL, UNIQUE, PRIMARY KEY, FOREIGN KEY, CHECK, DEFAULT."], `CREATE TABLE p (\n  id INTEGER PRIMARY KEY,\n  name TEXT NOT NULL,\n  price INTEGER CHECK (price > 0),\n  status TEXT DEFAULT 'new'\n);`],
    ["Adding later", ["ALTER TABLE ... ADD CONSTRAINT (varies by database)."], `ALTER TABLE p ADD CONSTRAINT u UNIQUE (name);`]
  ],
  why: "Every application writing to the database obeys the same rules.",
  analogy: "A form that refuses a negative age.",
  syntax: `column type CONSTRAINT`,
  examples: [["Check", `age INTEGER CHECK (age >= 18)`, "Rejects 17."], ["Default", `created TEXT DEFAULT CURRENT_TIMESTAMP`, "Filled automatically."]],
  mistakes: ["Relying only on app validation.", "Forgetting NOT NULL.", "CHECK passing for NULL surprises.", "Adding constraints over dirty data."],
  quiz: [
    ["Which restricts values with a condition?", ["CHECK", "DEFAULT", "UNIQUE", "INDEX"], "Boolean rule.", ["Fills value.", "No repeats.", "Speed."]],
    ["DEFAULT applies when?", ["No value is supplied", "NULL is inserted explicitly", "Always", "On update only"], "Omitted column.", ["Explicit NULL stays.", "No.", "No."]],
    ["CHECK (price > 0) with NULL price?", ["Is accepted", "Is rejected", "Becomes 0", "Errors syntax"], "Unknown does not fail the check.", ["Add NOT NULL.", "No.", "No."]],
    ["Which forbids duplicate emails?", ["UNIQUE", "NOT NULL", "DEFAULT", "CHECK > 0"], "Uniqueness.", ["Only forbids NULL.", "Fills.", "Value rule."]],
    ["NOT NULL means?", ["A value is required", "Value must be unique", "Value is zero", "No index"], "Cannot be empty.", ["No.", "No.", "No."]]
  ],
  outputs: [["Result?", `INSERT INTO p(id,name,price) VALUES (1,'a',-5);`, "Rejected by CHECK."], ["status value?", `INSERT INTO p(id,name,price) VALUES (2,'b',5);`, "'new'."]],
  exercise: { task: "Create users with a required unique email and age at least 18.", start: ``, checks: [[/email\s+\w+[^,]*(not\s+null[^,]*unique|unique[^,]*not\s+null)/i, "Required unique email"], [/check\s*\(\s*age\s*>=\s*18\s*\)/i, "Age check"]], solution: `CREATE TABLE users (\n  id INTEGER PRIMARY KEY,\n  email TEXT NOT NULL UNIQUE,\n  age INTEGER CHECK (age >= 18)\n);` },
  scenario: ["Duplicate accounts appear despite app checks. Why?", "Two requests raced. A UNIQUE constraint is the reliable fix."],
  qa: { Beginner: [["★ What are constraints?", "Rules on columns or tables."]], Intermediate: [["Why database constraints if the app validates?", "Bugs, scripts and races bypass the app."]], Advanced: [["What is a deferrable constraint?", "Checked at commit instead of immediately (in some databases)."]] },
  summary: ["NOT NULL, UNIQUE, CHECK, DEFAULT, keys.", "Database is the last guard."]
},
{
  id: "sql.commands", title: "DDL, DML, DQL, DCL and TCL",
  simple: ["SQL statements are grouped by what they do: define structure, change data, read, give permissions or control transactions."],
  subtopics: [
    ["Groups", ["DDL: CREATE, ALTER, DROP, TRUNCATE.", "DML: INSERT, UPDATE, DELETE.", "DQL: SELECT.", "DCL: GRANT, REVOKE.", "TCL: COMMIT, ROLLBACK, SAVEPOINT."], `INSERT INTO s (name) VALUES ('A');`],
    ["Delete family", ["DELETE: rows, can filter.", "TRUNCATE: all rows, keeps table.", "DROP: removes the table."], `DELETE FROM s WHERE id = 1;\nDROP TABLE s;`],
    ["Safety", ["Run SELECT with the same WHERE first.", "Use a transaction."], `BEGIN; UPDATE s SET city='Pune' WHERE id=1; COMMIT;`]
  ],
  why: "Knowing the effect of a command prevents data loss.",
  analogy: "Building the shelf (DDL), arranging books (DML), reading (DQL), library cards (DCL), undo button (TCL).",
  syntax: `INSERT INTO t (a) VALUES (1);\nUPDATE t SET a = 2 WHERE id = 1;\nDELETE FROM t WHERE id = 1;`,
  examples: [["Add a column", `ALTER TABLE students ADD COLUMN email TEXT;`, "DDL."], ["Insert several", `INSERT INTO students (name, city) VALUES ('A','Pune'), ('B','Delhi');`, "DML."]],
  mistakes: ["UPDATE or DELETE without WHERE.", "DROP when DELETE was meant.", "Forgetting COMMIT.", "Listing no columns in INSERT."],
  oldQuiz: [14, 16],
  quiz: [
    ["CREATE belongs to?", ["DDL", "DML", "DCL", "TCL"], "Defines structure.", ["Changes rows.", "Permissions.", "Transactions."]],
    ["GRANT belongs to?", ["DCL", "DDL", "DQL", "TCL"], "Control of access.", ["Structure.", "Query.", "Transactions."]],
    ["ROLLBACK does?", ["Undoes uncommitted changes", "Saves changes", "Drops a table", "Gives rights"], "TCL.", ["That is COMMIT.", "No.", "No."]],
    ["TRUNCATE can use WHERE?", ["No", "Yes", "Only with joins", "Only in SQL Server"], "It empties the table.", ["Use DELETE.", "No.", "No."]],
    ["INSERT is?", ["DML", "DDL", "DCL", "DQL"], "Manipulates data.", ["Structure.", "Permissions.", "Reading."]]
  ],
  outputs: [["Table after?", `DELETE FROM s;`, "Exists but has no rows."], ["After BEGIN; DELETE FROM s; ROLLBACK;?", `3 rows before`, "Still 3 rows."]],
  exercise: { task: "Change the city of student 2 to Delhi.", start: ``, checks: [[/update\s+students/i, "UPDATE"], [/set\s+city\s*=\s*'Delhi'/i, "SET city"], [/where\s+id\s*=\s*2/i, "WHERE"]], solution: `UPDATE students SET city = 'Delhi' WHERE id = 2;` },
  scenario: ["You updated a whole table by mistake in a transaction. What now?", "ROLLBACK before commit; if committed, restore from backup."],
  qa: { Beginner: [["★ DELETE vs TRUNCATE vs DROP?", "Rows with a filter; all rows; the table itself."]], Intermediate: [["★ What are DDL and DML?", "Structure statements against data statements."]], Advanced: [["Can DDL be rolled back?", "Depends on the database: PostgreSQL yes, MySQL usually not."]] },
  summary: ["DDL structure.", "DML data.", "Always check WHERE.", "COMMIT or ROLLBACK."]
},
{
  id: "sql.select", title: "SELECT, WHERE, ORDER BY and LIMIT",
  simple: ["SELECT reads data: choose columns, filter rows, sort and limit."],
  subtopics: [
    ["Writing order", ["SELECT, FROM, WHERE, GROUP BY, HAVING, ORDER BY, LIMIT."], `SELECT name FROM s WHERE city = 'Pune' ORDER BY name LIMIT 5;`],
    ["Logical order", ["FROM, WHERE, GROUP BY, HAVING, SELECT, ORDER BY, LIMIT.", "So a SELECT alias cannot be used in WHERE."], `-- alias works in ORDER BY`],
    ["Operators", ["= <> > < >= <=, AND OR NOT.", "Brackets control AND/OR."], `WHERE (city='Pune' OR city='Delhi') AND age > 18`],
    ["Sorting and paging", ["ASC default, DESC.", "Several columns.", "LIMIT and OFFSET."], `ORDER BY marks DESC, name LIMIT 10 OFFSET 10`]
  ],
  why: "It is the statement you use most.",
  analogy: "Asking a shop assistant: these items, under this price, cheapest first, show five.",
  syntax: `SELECT col AS alias FROM t WHERE cond ORDER BY col DESC LIMIT n;`,
  examples: [["Top 3 marks", `SELECT name, marks FROM students ORDER BY marks DESC LIMIT 3;`, "Highest first."], ["Computed column", `SELECT name, price * qty AS total FROM items WHERE price * qty > 100;`, "Repeat the expression in WHERE."]],
  mistakes: ["Using an alias in WHERE.", "LIMIT without ORDER BY.", "Missing brackets with OR.", "SELECT * in production code."],
  oldQuiz: [7],
  quiz: [
    ["Default sort direction?", ["Ascending", "Descending", "Random", "Insertion order guaranteed"], "ASC.", ["Use DESC.", "No.", "No guarantee."]],
    ["Without ORDER BY the row order is?", ["Not guaranteed", "Always by id", "Alphabetical", "Newest first"], "Never rely on it.", ["Not promised.", "No.", "No."]],
    ["a OR b AND c is read as?", ["a OR (b AND c)", "(a OR b) AND c", "a AND b AND c", "Error"], "AND binds tighter.", ["Needs brackets.", "No.", "Valid."]],
    ["LIMIT 5 OFFSET 10 returns rows?", ["11 to 15", "5 to 10", "10 to 15", "1 to 5"], "Skip 10, take 5.", ["No.", "Six rows.", "No offset."]],
    ["Which does not work?", ["WHERE total > 10 where total is a SELECT alias", "ORDER BY alias", "WHERE price > 10", "SELECT price AS p"], "WHERE runs before SELECT.", ["Works.", "Works.", "Works."]]
  ],
  outputs: [["Marks 50, 90, 70. Result?", `SELECT marks FROM s ORDER BY marks DESC LIMIT 2;`, "90, 70."], ["Ages 17, 18, 19. Count of rows?", `SELECT * FROM s WHERE age >= 18;`, "2 rows."]],
  exercise: { task: "Names of students from Pune, highest marks first, only 5.", start: ``, checks: [[/select\s+name/i, "name"], [/where\s+city\s*=\s*'Pune'/i, "Filter"], [/order\s+by\s+marks\s+desc/i, "Sorted"], [/limit\s+5/i, "Limit 5"]], solution: `SELECT name FROM students\nWHERE city = 'Pune'\nORDER BY marks DESC\nLIMIT 5;` },
  scenario: ["Page 2 of a product list repeats items from page 1. Why?", "No ORDER BY, or ties without a unique tiebreaker."],
  qa: { Beginner: [["★ Clauses of a SELECT in order?", "SELECT, FROM, WHERE, GROUP BY, HAVING, ORDER BY, LIMIT."]], Intermediate: [["★ Logical execution order?", "FROM, WHERE, GROUP BY, HAVING, SELECT, ORDER BY, LIMIT."]], Advanced: [["Why avoid SELECT *?", "Extra data, fragile code, fewer index-only reads."]] },
  summary: ["Filter with WHERE.", "Sort before limiting.", "AND before OR.", "Aliases not in WHERE."]
},
{
  id: "sql.filters", title: "DISTINCT, LIKE, BETWEEN and IN",
  simple: ["Shortcuts for common filtering needs."],
  subtopics: [
    ["DISTINCT", ["Unique result rows over all selected columns."], `SELECT DISTINCT city FROM students;`],
    ["LIKE", ["% any length, _ one character.", "Leading % cannot use a normal index."], `WHERE name LIKE 'S%'\nWHERE code LIKE 'A_1'`],
    ["BETWEEN and IN", ["BETWEEN includes both ends.", "IN matches a list or subquery.", "NOT IN with NULL returns nothing."], `WHERE marks BETWEEN 60 AND 75\nWHERE city IN ('Pune','Delhi')`]
  ],
  why: "Shorter and clearer than long AND/OR chains.",
  analogy: "Search filters on a shopping site.",
  syntax: `col LIKE 'a%' · col BETWEEN x AND y · col IN (...)`,
  examples: [["Email domain", `SELECT * FROM users WHERE email LIKE '%@gmail.com';`, "Ends with that text."], ["Date range", `WHERE d >= '2026-01-01' AND d < '2026-02-01'`, "Safer than BETWEEN for timestamps."]],
  mistakes: ["Forgetting quotes.", "BETWEEN with timestamps cutting the last day.", "NOT IN against a list containing NULL.", "Expecting DISTINCT to apply to one column only."],
  oldQuiz: [5, 6],
  quiz: [
    ["BETWEEN 10 AND 20 includes?", ["10 and 20", "Neither", "Only 10", "Only 20"], "Inclusive.", ["Both count.", "No.", "No."]],
    ["'_a%' matches?", ["Second letter a", "Starts with a", "Ends with a", "Exactly two letters"], "_ is one character.", ["That is 'a%'.", "That is '%a'.", "% allows more."]],
    ["x NOT IN (1, NULL) for x = 2 returns the row?", ["No", "Yes", "Error", "Only in MySQL"], "Comparison with NULL is unknown.", ["Surprising but no.", "No.", "Standard behaviour."]],
    ["DISTINCT city, name is unique on?", ["The pair", "City only", "Name only", "Nothing"], "Whole selected row.", ["No.", "No.", "It applies."]],
    ["city IN ('A','B') equals?", ["city='A' OR city='B'", "city='A' AND city='B'", "city='AB'", "city LIKE 'A%B'"], "Any of the list.", ["Impossible.", "No.", "No."]]
  ],
  outputs: [["Cities Pune, Pune, Delhi. Rows?", `SELECT DISTINCT city FROM s;`, "2 rows."], ["Marks 59, 60, 75, 76?", `SELECT marks FROM s WHERE marks BETWEEN 60 AND 75;`, "60 and 75."]],
  exercise: { task: "Students whose name starts with S and city is Pune or Delhi.", start: ``, checks: [[/name\s+like\s+'S%'/i, "LIKE S%"], [/city\s+in\s*\(\s*'(Pune|Delhi)'/i, "IN list"]], solution: `SELECT * FROM students\nWHERE name LIKE 'S%' AND city IN ('Pune', 'Delhi');` },
  scenario: ["A search with LIKE '%abc%' is slow on millions of rows. Options?", "Full-text search index or search engine; a normal index cannot help a leading wildcard."],
  qa: { Beginner: [["★ % vs _ in LIKE?", "Any length against exactly one character."]], Intermediate: [["★ IN vs BETWEEN?", "A list of values against a continuous range."]], Advanced: [["Why can NOT IN be dangerous?", "One NULL makes every result unknown; use NOT EXISTS."]] },
  summary: ["DISTINCT unique rows.", "LIKE patterns.", "BETWEEN inclusive.", "Beware NOT IN with NULL."]
},
{
  id: "sql.null", title: "NULL handling",
  simple: ["NULL means unknown or missing. It is not zero and not an empty string."],
  subtopics: [
    ["Comparing", ["Use IS NULL / IS NOT NULL.", "Any comparison with NULL is unknown."], `WHERE email IS NULL`],
    ["Replacing", ["COALESCE returns the first non-NULL.", "NULLIF returns NULL when equal."], `SELECT COALESCE(phone, 'n/a') FROM u;\nSELECT total / NULLIF(count, 0) FROM t;`],
    ["In calculations", ["NULL + 1 is NULL.", "Aggregates ignore NULL, except COUNT(*)."], `AVG(score)`]
  ],
  why: "Missing values silently change results.",
  analogy: "An unfilled box on a form: you cannot say whether it equals another unfilled box.",
  syntax: `col IS NULL · COALESCE(a, b)`,
  examples: [["Default display", `SELECT name, COALESCE(city, 'Unknown') AS city FROM users;`, "No blanks."], ["Safe division", `SELECT revenue / NULLIF(orders, 0) FROM days;`, "NULL instead of an error."]],
  mistakes: ["= NULL.", "Treating NULL as 0 without deciding.", "Forgetting NULLs in averages.", "NOT IN with NULL."],
  oldQuiz: [1], oldWritten: [9],
  quiz: [
    ["NULL = NULL gives?", ["Unknown", "True", "False", "Error"], "Use IS NULL.", ["Not true.", "Not false either.", "No error."]],
    ["COALESCE(NULL, NULL, 3, 4) is?", ["3", "4", "NULL", "7"], "First non-NULL.", ["Stops at 3.", "A value exists.", "No addition."]],
    ["5 + NULL is?", ["NULL", "5", "0", "Error"], "Unknown plus 5.", ["Not ignored.", "No.", "Valid."]],
    ["NULLIF(a, b) returns NULL when?", ["a equals b", "a is bigger", "b is NULL always", "Never"], "Useful for division.", ["No.", "No.", "It can."]],
    ["SUM over only NULL values is?", ["NULL", "0", "Error", "1"], "Nothing to add.", ["Use COALESCE.", "No.", "No."]]
  ],
  outputs: [["Scores 10, NULL, 20. Results?", `SELECT COUNT(*), COUNT(score), SUM(score) FROM t;`, "3, 2, 30."], ["Rows returned?", `SELECT * FROM t WHERE score <> 10;`, "Only the 20 row; NULL is not included."]],
  exercise: { task: "Show name and phone, printing 'none' when missing, for rows where city is missing.", start: ``, checks: [[/coalesce\s*\(\s*phone\s*,\s*'none'\s*\)/i, "COALESCE"], [/city\s+is\s+null/i, "IS NULL"]], solution: `SELECT name, COALESCE(phone, 'none') FROM users\nWHERE city IS NULL;` },
  scenario: ["The average rating looks too high. What might NULL be doing?", "Unrated items are ignored. Decide whether they should count, and report the rated count."],
  qa: { Beginner: [["★ What is NULL?", "An unknown or missing value."]], Intermediate: [["★ How does SQL treat NULL?", "Three-valued logic; IS NULL; aggregates skip it."]], Advanced: [["Where do NULLs sort?", "It differs by database; use NULLS FIRST/LAST where supported."]] },
  summary: ["IS NULL.", "COALESCE.", "NULL spreads in maths.", "Aggregates skip."]
}]});

Object.assign(WRONG_NOTES, {
  "sql-1": ["Gives unknown, matches nothing.", "Compares with an empty string.", "Compares with the word."],
  "sql-5": ["Sorts only.", "Cuts the count.", "Renames."],
  "sql-6": ["That is '%A'.", "% is a wildcard here.", "That is _."],
  "sql-7": ["SELECT comes later.", "ORDER BY is near the end.", "LIMIT is last."],
  "sql-14": ["DELETE removes rows.", "TRUNCATE empties rows.", "Not a SQL statement."],
  "sql-15": ["Keys do not sort output.", "No encryption.", "That is a foreign key."],
  "sql-16": ["It changes rows.", "All rows, not one.", "It is valid SQL."],
  "sql-18": ["No encryption.", "No sorting.", "No counting."]
});
