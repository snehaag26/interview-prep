// SQL Level 3: advanced
LEVELS.push({ subject: "sql", level: 3, name: "Advanced", topics: [
{
  id: "sql.cte", title: "Common table expressions (CTE)",
  simple: ["WITH names a temporary result so a long query reads step by step."],
  subtopics: [
    ["Basics", ["Exists only for that statement.", "Several CTEs separated by commas."], `WITH totals AS (\n  SELECT cid, SUM(amount) AS total FROM o GROUP BY cid\n)\nSELECT * FROM totals WHERE total > 100;`],
    ["Recursive", ["For hierarchies and series."], `WITH RECURSIVE n(x) AS (\n  SELECT 1\n  UNION ALL\n  SELECT x + 1 FROM n WHERE x < 5\n)\nSELECT x FROM n;`]
  ],
  why: "Readable, reusable steps in one query.",
  analogy: "Writing intermediate answers in rough work before the final one.",
  syntax: `WITH name AS (query) SELECT ... FROM name;`,
  examples: [["Two steps", `WITH monthly AS (\n  SELECT strftime('%Y-%m', d) m, SUM(amt) s FROM sales GROUP BY m\n)\nSELECT m, s FROM monthly ORDER BY s DESC LIMIT 1;`, "Best month."], ["Chained", `WITH a AS (SELECT ...), b AS (SELECT ... FROM a) SELECT * FROM b;`, "b uses a."]],
  mistakes: ["Thinking a CTE is saved.", "Forgetting the stop condition in recursion.", "Assuming it is always faster.", "Repeating WITH for each CTE."],
  oldQuiz: [13],
  quiz: [
    ["A CTE lasts?", ["For the single statement", "Until restart", "Forever", "Until COMMIT of the day"], "Temporary name.", ["That is a table/view.", "No.", "No."]],
    ["Two CTEs are written?", ["WITH a AS (...), b AS (...)", "WITH a AS (...) WITH b AS (...)", "WITH a AND b", "CTE a; CTE b"], "Comma separated.", ["Syntax error.", "No.", "No."]],
    ["Recursive CTE needs?", ["A base case and a stop condition", "An index", "A trigger", "A view"], "Or it loops.", ["No.", "No.", "No."]],
    ["CTE vs view?", ["A view is stored; a CTE is not", "Same", "CTE is stored", "Views cannot be queried"], "Persistence.", ["Differ.", "Opposite.", "They can."]],
    ["Main benefit?", ["Readability", "Always faster", "Saves disk", "Encrypts"], "Clear steps.", ["Not guaranteed.", "No.", "No."]]
  ],
  outputs: [["Rows returned?", `WITH RECURSIVE n(x) AS (SELECT 1 UNION ALL SELECT x+1 FROM n WHERE x < 3) SELECT * FROM n;`, "1, 2, 3."], ["Result?", `WITH a AS (SELECT 2 AS v) SELECT v * 5 FROM a;`, "10"]],
  exercise: { task: "Using a CTE of totals per customer, list totals above 500.", start: ``, checks: [[/with\s+\w+\s+as\s*\(/i, "CTE"], [/group\s+by/i, "Grouped"], [/>\s*500/i, "Above 500"]], solution: `WITH totals AS (\n  SELECT customer_id, SUM(amount) AS total\n  FROM orders GROUP BY customer_id\n)\nSELECT * FROM totals WHERE total > 500;` },
  scenario: ["A 60 line nested query is unreadable. What do you do?", "Break it into named CTEs, one idea each, and test each step."],
  qa: { Beginner: [["★ What is a CTE?", "A named temporary result using WITH."]], Intermediate: [["★ CTE vs subquery?", "CTE is named, readable and reusable within the query."]], Advanced: [["When a recursive CTE?", "Trees such as manager chains or categories."]] },
  summary: ["WITH name AS.", "Readable steps.", "Recursive for hierarchies."]
},
{
  id: "sql.window", title: "Window functions",
  simple: ["A window function calculates across related rows without collapsing them."],
  subtopics: [
    ["OVER", ["PARTITION BY restarts per group.", "ORDER BY gives order inside."], `SELECT name, dept, AVG(salary) OVER (PARTITION BY dept) FROM e;`],
    ["Running totals", ["SUM with ORDER BY accumulates."], `SUM(amt) OVER (ORDER BY day) AS running`],
    ["LAG and LEAD", ["Previous or next row."], `amt - LAG(amt) OVER (ORDER BY month) AS change`],
    ["Top N per group", ["Number inside a CTE, filter outside."], `WITH r AS (SELECT *, ROW_NUMBER() OVER (PARTITION BY cat ORDER BY sales DESC) rn FROM p)\nSELECT * FROM r WHERE rn <= 3;`]
  ],
  why: "Compare each row with its group or neighbours, the heart of analytics.",
  analogy: "Each student sees their own mark and the class average beside it.",
  syntax: `func() OVER (PARTITION BY a ORDER BY b)`,
  examples: [["Growth", `SELECT month, sales,\n  sales - LAG(sales) OVER (ORDER BY month) AS diff\nFROM m;`, "First row's diff is NULL."], ["Share of total", `SELECT name, 100.0 * amt / SUM(amt) OVER () AS pct FROM s;`, "OVER () is all rows."]],
  mistakes: ["Filtering a window result in WHERE.", "Confusing PARTITION BY with GROUP BY.", "Missing ORDER BY for LAG.", "Unexpected running frame with ties."],
  oldQuiz: [10, 11], oldWritten: [4],
  quiz: [
    ["Do window functions reduce rows?", ["No", "Yes", "Only with ORDER BY", "Only SUM"], "Each row remains.", ["That is GROUP BY.", "No.", "No."]],
    ["SUM(x) OVER () gives?", ["The grand total on every row", "One row", "Running total", "NULL"], "Empty window is all rows.", ["Rows stay.", "Needs ORDER BY.", "No."]],
    ["Can you write WHERE rn = 1 in the same SELECT that defines rn?", ["No", "Yes", "Only in MySQL", "Only with LIMIT"], "Windows are computed after WHERE.", ["Use a CTE.", "No.", "No."]],
    ["SUM(amt) OVER (ORDER BY day) is?", ["A running total", "A total per day only", "An average", "A rank"], "Cumulative.", ["Accumulates.", "No.", "No."]],
    ["LEAD reads?", ["A following row", "A previous row", "The first row", "The total"], "Ahead.", ["That is LAG.", "FIRST_VALUE.", "SUM OVER."]]
  ],
  outputs: [["amt 10, 20, 30 by day?", `SELECT SUM(amt) OVER (ORDER BY day) FROM s;`, "10, 30, 60."], ["Same data?", `SELECT LAG(amt) OVER (ORDER BY day) FROM s;`, "NULL, 10, 20."]],
  exercise: { task: "Show each employee's salary with the department average.", start: ``, checks: [[/avg\s*\(\s*salary\s*\)\s*over\s*\(\s*partition\s+by\s+dept/i, "Window average"], [/from\s+employees/i, "employees"]], solution: `SELECT name, salary,\n  AVG(salary) OVER (PARTITION BY dept) AS dept_avg\nFROM employees;` },
  scenario: ["Find month-on-month sales change.", "Group by month in a CTE, then subtract LAG(total)."],
  qa: { Beginner: [["★ What is a window function?", "A calculation over a set of rows that keeps each row."]], Intermediate: [["★ PARTITION BY vs GROUP BY?", "Partition keeps rows; group collapses them."], ["★ Top 3 per category?", "ROW_NUMBER partitioned by category, filter rn <= 3."]], Advanced: [["What is a window frame?", "The rows around the current one used, e.g. ROWS BETWEEN 6 PRECEDING AND CURRENT ROW."]] },
  summary: ["OVER defines the window.", "Rows are kept.", "LAG/LEAD neighbours.", "Filter in an outer query."]
},
{
  id: "sql.ranking", title: "ROW_NUMBER, RANK and DENSE_RANK",
  simple: ["All three number rows in an order. They differ on ties."],
  subtopics: [
    ["Difference", ["ROW_NUMBER: always unique 1,2,3.", "RANK: ties share, then gap 1,1,3.", "DENSE_RANK: ties share, no gap 1,1,2."], `RANK() OVER (ORDER BY marks DESC)`],
    ["Uses", ["Nth highest value: DENSE_RANK.", "Remove duplicates: ROW_NUMBER."], `ROW_NUMBER() OVER (PARTITION BY email ORDER BY id)`],
    ["NTILE", ["Splits into equal buckets."], `NTILE(4) OVER (ORDER BY score)`]
  ],
  why: "Leaderboards, top-N and de-duplication.",
  analogy: "Race results with a tie for first: is the next person second or third?",
  syntax: `RANK() OVER (PARTITION BY g ORDER BY v DESC)`,
  examples: [["Second highest", `WITH r AS (SELECT salary, DENSE_RANK() OVER (ORDER BY salary DESC) d FROM e)\nSELECT DISTINCT salary FROM r WHERE d = 2;`, "Handles ties."], ["Keep one row per email", `WITH x AS (SELECT id, ROW_NUMBER() OVER (PARTITION BY email ORDER BY id) n FROM u)\nDELETE FROM u WHERE id IN (SELECT id FROM x WHERE n > 1);`, "Deletes duplicates."]],
  mistakes: ["Using RANK to find the 2nd value (may skip 2).", "No ORDER BY in OVER.", "Ties making ROW_NUMBER non-deterministic.", "Filtering rank in WHERE."],
  oldQuiz: [8, 9], oldWritten: [5],
  quiz: [
    ["Which never repeats a number?", ["ROW_NUMBER", "RANK", "DENSE_RANK", "All repeat"], "Unique sequence.", ["Ties share.", "Ties share.", "No."]],
    ["For the 3rd highest distinct salary use?", ["DENSE_RANK = 3", "RANK = 3", "ROW_NUMBER = 3", "LIMIT 3"], "No gaps, distinct values.", ["May not exist.", "Counts ties separately.", "Three rows."]],
    ["Marks 90, 90, 80: ROW_NUMBER gives?", ["1, 2, 3", "1, 1, 3", "1, 1, 2", "2, 2, 1"], "Unique.", ["RANK.", "DENSE_RANK.", "No."]],
    ["Ranking restarts per class with?", ["PARTITION BY class", "GROUP BY class", "ORDER BY class only", "HAVING class"], "Window partition.", ["Collapses rows.", "One sequence.", "No."]],
    ["NTILE(4) is used for?", ["Quartiles", "Four joins", "Four decimals", "Limit 4"], "Four buckets.", ["No.", "No.", "No."]]
  ],
  outputs: [["Scores 50, 70, 70, 60 (desc) with RANK?", `RANK() OVER (ORDER BY s DESC)`, "70→1, 70→1, 60→3, 50→4."], ["With DENSE_RANK?", `DENSE_RANK() OVER (ORDER BY s DESC)`, "1, 1, 2, 3."]],
  exercise: { task: "Rank students by marks (highest first) without gaps.", start: ``, checks: [[/dense_rank\s*\(\s*\)\s*over\s*\(\s*order\s+by\s+marks\s+desc/i, "DENSE_RANK"], [/from\s+students/i, "students"]], solution: `SELECT name, marks,\n  DENSE_RANK() OVER (ORDER BY marks DESC) AS rnk\nFROM students;` },
  scenario: ["Show the latest order of each customer.", "ROW_NUMBER partitioned by customer ordered by date desc, keep 1."],
  qa: { Beginner: [["★ RANK vs DENSE_RANK?", "RANK leaves gaps after ties; DENSE_RANK does not."]], Intermediate: [["★ ROW_NUMBER use?", "Unique numbering, top-N and de-duplication."]], Advanced: [["How do you make ROW_NUMBER deterministic?", "Add a unique tiebreaker to ORDER BY."]] },
  summary: ["ROW_NUMBER unique.", "RANK gaps.", "DENSE_RANK no gaps."]
},
{
  id: "sql.normalization", title: "Normalization",
  simple: ["Normalization organises tables to remove repetition and update problems."],
  subtopics: [
    ["Anomalies", ["Update: change in many places.", "Insert: cannot add without other data.", "Delete: losing unrelated data."], `order(id, customer, phone, product, price)`],
    ["Forms", ["1NF: one value per cell, unique rows.", "2NF: 1NF and no part-key dependency.", "3NF: 2NF and no non-key depending on non-key."], `students(id, name)\ncourses(id, title)\nenrolments(student_id, course_id)`],
    ["Denormalization", ["Deliberate copies for faster reads."], `store order price at purchase time`]
  ],
  why: "One fact in one place stays consistent.",
  analogy: "Keep a friend's number in contacts once, not written on every message.",
  syntax: `split tables + foreign keys`,
  examples: [["Before", `(student, course1, course2)`, "Breaks 1NF style."], ["After", `enrolments(student_id, course_id)`, "Any number of courses."]],
  mistakes: ["Comma-separated values in a column.", "Over-splitting.", "Denormalising without a way to keep copies right.", "Confusing 2NF and 3NF."],
  oldWritten: [6],
  quiz: [
    ["1NF requires?", ["Atomic values", "No foreign keys", "Only one table", "No primary key"], "One value per cell.", ["No.", "No.", "Keys are needed."]],
    ["city depends on pincode, pincode on id. This breaks?", ["3NF", "1NF", "Nothing", "SQL syntax"], "Transitive dependency.", ["Values are atomic.", "It does.", "No."]],
    ["2NF problems occur with?", ["Composite keys", "Single-column keys only", "No keys", "Views"], "Partial dependency.", ["Cannot have partial.", "No.", "No."]],
    ["Main goal?", ["Reduce redundancy", "Faster all queries", "Fewer tables", "Encryption"], "Consistency.", ["Reads may need joins.", "More tables.", "No."]],
    ["Denormalization is used for?", ["Read speed", "Data integrity", "Deleting", "Security"], "Fewer joins.", ["It risks integrity.", "No.", "No."]]
  ],
  outputs: [["Phone stored on every order; customer changes number. Risk?", `orders(customer, phone)`, "Some rows updated and others not: inconsistent data."], ["Delete the only course row holding the teacher's name?", `course(student, course, teacher)`, "The teacher information is lost (delete anomaly)."]],
  exercise: { task: "Design tables so a student can take many courses.", start: ``, checks: [[/create\s+table\s+students/i, "students"], [/create\s+table\s+courses/i, "courses"], [/create\s+table\s+enrol+ments/i, "junction table"]], solution: `CREATE TABLE students (id INTEGER PRIMARY KEY, name TEXT);\nCREATE TABLE courses (id INTEGER PRIMARY KEY, title TEXT);\nCREATE TABLE enrolments (\n  student_id INTEGER REFERENCES students(id),\n  course_id INTEGER REFERENCES courses(id),\n  PRIMARY KEY (student_id, course_id)\n);` },
  scenario: ["Should the order table store product price although products has it?", "Yes: the price at purchase time is a different fact and must not change later."],
  qa: { Beginner: [["★ What is normalization?", "Structuring tables to reduce redundancy."]], Intermediate: [["★ Explain 1NF, 2NF, 3NF.", "Atomic values; no partial dependency; no transitive dependency."]], Advanced: [["What is BCNF?", "Every determinant is a candidate key."]] },
  summary: ["One fact, one place.", "1NF atomic.", "2NF whole key.", "3NF nothing but the key."]
},
{
  id: "sql.indexing", title: "Indexing",
  simple: ["An index is a sorted structure that lets the database find rows without reading the whole table."],
  subtopics: [
    ["Basics", ["Usually a B-tree.", "Primary key and unique columns are indexed."], `CREATE INDEX idx_orders_cust ON orders(customer_id);`],
    ["Composite", ["(a, b) helps a, or a and b; not b alone."], `CREATE INDEX i ON t(city, age);`],
    ["When unused", ["Functions on the column.", "Leading wildcard.", "Very few distinct values."], `WHERE lower(email) = 'x'   -- normal index not used`],
    ["Check", ["EXPLAIN shows the plan."], `EXPLAIN QUERY PLAN SELECT * FROM t WHERE city='Pune';`]
  ],
  why: "Queries on large tables stay fast.",
  analogy: "The index of a textbook.",
  syntax: `CREATE [UNIQUE] INDEX name ON table(columns);`,
  examples: [["Speed a lookup", `CREATE INDEX idx_email ON users(email);`, "Faster search by email."], ["Sargable filter", `WHERE d >= '2026-01-01' AND d < '2027-01-01'`, "Can use an index; strftime(d) cannot."]],
  mistakes: ["Indexing everything.", "Wrong column order in composite index.", "Functions around indexed columns.", "Never checking the plan."],
  oldQuiz: [19],
  quiz: [
    ["Index on (a, b) helps a query on?", ["a", "b only", "neither", "c"], "Left-most column.", ["Not efficiently.", "It helps.", "Not indexed."]],
    ["Which makes writes slower?", ["Many indexes", "Good names", "Comments", "Aliases"], "Each must be updated.", ["No.", "No.", "No."]],
    ["Which shows the execution plan?", ["EXPLAIN", "DESCRIBE ALL", "PLAN ME", "TRACE"], "Use it to verify.", ["Structure only.", "No.", "No."]],
    ["An index on gender alone is?", ["Often of little use", "Very selective", "Required", "Impossible"], "Few distinct values.", ["Low selectivity.", "No.", "Possible."]],
    ["WHERE price * 2 > 100 uses the price index?", ["Usually not", "Always", "Only if unique", "Only with ORDER BY"], "Rewrite as price > 50.", ["No.", "No.", "No."]]
  ],
  outputs: [["Effect of the index on result rows?", `CREATE INDEX i ON s(city); SELECT * FROM s WHERE city='Pune';`, "Same rows; only speed changes."], ["Duplicate insert with a unique index?", `CREATE UNIQUE INDEX u ON s(email);`, "Fails."]],
  exercise: { task: "Create an index for queries filtering by city then age.", start: ``, checks: [[/create\s+index\s+\w+\s+on\s+users\s*\(\s*city\s*,\s*age\s*\)/i, "Composite index"]], solution: `CREATE INDEX idx_users_city_age ON users(city, age);` },
  scenario: ["A report query became slow as data grew. Steps?", "EXPLAIN, index filter and join columns, avoid functions on them, select fewer columns."],
  qa: { Beginner: [["★ What is an index?", "A structure speeding up lookups."]], Intermediate: [["★ Downside of indexes?", "Storage and slower inserts, updates and deletes."]], Advanced: [["Clustered vs non-clustered?", "Clustered stores rows in index order (one per table); non-clustered points to rows."]] },
  summary: ["Faster reads.", "Slower writes.", "Left-most prefix.", "Verify with EXPLAIN."]
},
{
  id: "sql.transactions", title: "Transactions and ACID",
  simple: ["A transaction is a group of statements that all succeed or all fail."],
  subtopics: [
    ["Commands", ["BEGIN, COMMIT, ROLLBACK, SAVEPOINT."], `BEGIN;\nUPDATE acc SET bal = bal - 100 WHERE id = 1;\nUPDATE acc SET bal = bal + 100 WHERE id = 2;\nCOMMIT;`],
    ["ACID", ["Atomicity: all or nothing.", "Consistency: rules stay true.", "Isolation: concurrent ones do not disturb.", "Durability: committed data survives."], `COMMIT means saved`],
    ["Isolation problems", ["Dirty read, non-repeatable read, phantom.", "Levels: read uncommitted to serializable."], `SET TRANSACTION ISOLATION LEVEL SERIALIZABLE;`]
  ],
  why: "Money and orders must never be half saved.",
  analogy: "A bank transfer: debit and credit happen together or not at all.",
  syntax: `BEGIN; ...; COMMIT;  -- or ROLLBACK;`,
  examples: [["Order and stock", `BEGIN;\nINSERT INTO orders VALUES (1, 7);\nUPDATE stock SET qty = qty - 1 WHERE item = 7;\nCOMMIT;`, "Both or neither."], ["Savepoint", `SAVEPOINT a;\nDELETE FROM t;\nROLLBACK TO a;`, "Undo part."]],
  mistakes: ["Long open transactions.", "No rollback on error.", "Assuming default isolation prevents everything.", "Calling external APIs inside a transaction."],
  quiz: [
    ["'All or nothing' is?", ["Atomicity", "Isolation", "Durability", "Indexing"], "A.", ["Concurrency.", "Persistence.", "No."]],
    ["After COMMIT a power cut keeps data: which property?", ["Durability", "Atomicity", "Consistency", "Isolation"], "D.", ["No.", "No.", "No."]],
    ["Reading uncommitted data is a?", ["Dirty read", "Phantom read", "Deadlock", "Join"], "Dirty.", ["New rows appearing.", "Mutual waiting.", "No."]],
    ["Strictest isolation level?", ["Serializable", "Read uncommitted", "Read committed", "Repeatable read"], "As if one at a time.", ["Weakest.", "Weaker.", "Weaker."]],
    ["A deadlock is?", ["Transactions waiting on each other", "A slow query", "A dropped table", "A lost index"], "The database aborts one.", ["No.", "No.", "No."]]
  ],
  outputs: [["Balance 500. BEGIN; subtract 100; ROLLBACK. Balance?", `ROLLBACK`, "500."], ["Second update fails and you ROLLBACK. First update?", `two updates in one transaction`, "Undone too."]],
  exercise: { task: "Write a transfer of 50 from account 1 to 2 as a transaction.", start: ``, checks: [[/begin/i, "BEGIN"], [/bal(ance)?\s*-\s*50/i, "Debit"], [/bal(ance)?\s*\+\s*50/i, "Credit"], [/commit/i, "COMMIT"]], solution: `BEGIN;\nUPDATE accounts SET balance = balance - 50 WHERE id = 1;\nUPDATE accounts SET balance = balance + 50 WHERE id = 2;\nCOMMIT;` },
  scenario: ["Two buyers get the last item. How do you prevent it?", "Update with a condition (qty > 0) inside a transaction or lock the row, and check affected rows."],
  qa: { Beginner: [["★ What is a transaction?", "A unit of work that commits or rolls back fully."]], Intermediate: [["★ Explain ACID.", "Atomicity, consistency, isolation, durability."]], Advanced: [["Optimistic vs pessimistic locking?", "Check a version on write against lock rows beforehand."]] },
  summary: ["All or nothing.", "COMMIT / ROLLBACK.", "ACID.", "Isolation levels."]
},
{
  id: "sql.nosql", title: "SQL vs NoSQL",
  simple: ["SQL databases use tables with a fixed schema and joins. NoSQL covers other models with flexible structure."],
  subtopics: [
    ["NoSQL types", ["Document (MongoDB), key-value (Redis), column (Cassandra), graph (Neo4j)."], `{ "name": "S", "tags": ["a"] }`],
    ["Trade-offs", ["SQL: consistency, relations, complex queries.", "NoSQL: flexible, easy horizontal scaling for some patterns."], `choose by access pattern`],
    ["CAP idea", ["During a network split choose consistency or availability."], `CP vs AP`]
  ],
  why: "Choosing the right store affects the whole design.",
  analogy: "A filing cabinet with fixed forms against folders where anything fits.",
  syntax: `SQL: SELECT ...   Mongo: find({...})`,
  examples: [["Banking", `SQL`, "Transactions and constraints."], ["Session cache", `Redis`, "Fast key lookup."]],
  mistakes: ["Saying NoSQL is always faster.", "Saying NoSQL has no schema at all.", "Saying SQL cannot scale.", "Picking by fashion."],
  quiz: [
    ["Which is a key-value store?", ["Redis", "PostgreSQL", "MySQL", "SQLite"], "Keys to values.", ["Relational.", "Relational.", "Relational."]],
    ["Strong relations and reports suit?", ["SQL", "Key-value", "Plain files", "Cache only"], "Joins.", ["No joins.", "No.", "No."]],
    ["Which kind of NoSQL database is MongoDB?", ["A document store", "A graph store", "A relational DB", "A column store"], "JSON documents.", ["No.", "No.", "No."]],
    ["Social connections queries suit?", ["Graph database", "CSV", "Key-value", "Spreadsheet"], "Traversal.", ["No.", "No.", "No."]],
    ["CAP is about behaviour during?", ["Network partitions", "Disk formatting", "Login", "CSS loading"], "Partition tolerance.", ["No.", "No.", "No."]]
  ],
  outputs: [["Add a new field to one MongoDB document only?", `updateOne({_id}, {$set:{nick:"s"}})`, "Allowed."], ["Same in an SQL table?", `ALTER TABLE u ADD nick TEXT`, "The column is added for all rows (NULL for others)."]],
  exercise: { task: "Write which database you would pick for: payments, chat-session cache, product catalogue with varying fields.", start: ``, checks: [[/payments?\s*[:\-]\s*(sql|postgres|mysql)/i, "Payments: SQL"], [/(cache|session)\s*[:\-]\s*redis/i, "Cache: Redis"], [/catalog(ue)?\s*[:\-]\s*(mongo|nosql|document)/i, "Catalogue: document"]], solution: `payments: SQL\nsession cache: Redis\ncatalogue: MongoDB` },
  scenario: ["Why did you choose MongoDB (or SQL) in your project?", "Answer with your data's shape and queries, and mention one trade-off."],
  qa: { Beginner: [["★ SQL vs NoSQL?", "Relational fixed schema against flexible non-relational models."]], Intermediate: [["★ When choose NoSQL?", "Flexible documents, huge simple lookups, horizontal scale."]], Advanced: [["What is eventual consistency?", "Replicas agree after a short time."]] },
  summary: ["SQL: relations, ACID.", "NoSQL: several models.", "Choose by data and queries."]
},
{
  id: "sql.analysis", title: "Data analysis scenarios",
  simple: ["Interviews for data roles give a business question. Clarify it, look at the data, then build the query in steps."],
  subtopics: [
    ["Method", ["Clarify the metric and period.", "Check data quality: NULLs, duplicates.", "Group by dimensions.", "Compare periods.", "State the conclusion."], `SELECT COUNT(*), COUNT(DISTINCT id), MIN(d), MAX(d) FROM sales;`],
    ["Common questions", ["Top products, monthly trend, repeat customers, duplicates."], `SELECT customer_id FROM orders GROUP BY customer_id HAVING COUNT(*) > 1;`],
    ["Retention and ratios", ["Use 100.0 and NULLIF."], `100.0 * repeat / NULLIF(total, 0)`]
  ],
  why: "Employers test whether you can turn a question into a query.",
  analogy: "A detective: check the clues before naming the cause.",
  syntax: `CTE → aggregate → compare → rank`,
  examples: [["Month change", `WITH m AS (\n  SELECT strftime('%Y-%m', d) mon, SUM(amt) s FROM sales GROUP BY mon)\nSELECT mon, s, s - LAG(s) OVER (ORDER BY mon) AS diff FROM m;`, "Shows where it dropped."], ["Top category", `SELECT category, SUM(amt) AS s FROM sales GROUP BY category ORDER BY s DESC LIMIT 1;`, "Best seller."]],
  mistakes: ["Querying before clarifying.", "Ignoring duplicates.", "Comparing an incomplete month.", "Giving numbers without a conclusion."],
  oldWritten: [7],
  quiz: [
    ["Sales fell this month. First check?", ["Is the data complete and correct?", "Blame marketing", "Delete old rows", "Add an index"], "Validate first.", ["No evidence.", "Destructive.", "Speed is not the issue."]],
    ["Repeat customers are found with?", ["HAVING COUNT(*) > 1", "WHERE id > 1", "LIMIT 1", "UNION"], "More than one order.", ["No.", "No.", "No."]],
    ["Comparing 10 days of this month with all of last month?", ["Is misleading", "Is fine", "Is required", "Improves accuracy"], "Use equal periods.", ["Unequal.", "No.", "No."]],
    ["A percentage query protects against zero with?", ["NULLIF", "DISTINCT", "ORDER BY", "EXISTS"], "Avoid divide by zero.", ["No.", "No.", "No."]],
    ["After finding a drop by region, next?", ["Drill down by product or channel", "Stop", "Drop the table", "Change the data"], "Isolate the cause.", ["Incomplete.", "No.", "Never."]]
  ],
  outputs: [["Orders: customers 1,1,2,3,3,3. Repeat customers?", `GROUP BY customer_id HAVING COUNT(*) > 1`, "1 and 3."], ["Percentage repeat?", `2 of 3 customers`, "66.7%."]],
  exercise: { task: "Top 3 products by revenue.", start: ``, checks: [[/sum\s*\(/i, "Revenue sum"], [/group\s+by\s+product/i, "Per product"], [/order\s+by[\s\S]*desc/i, "Sorted"], [/limit\s+3/i, "Top 3"]], solution: `SELECT product, SUM(price * qty) AS revenue\nFROM sales\nGROUP BY product\nORDER BY revenue DESC\nLIMIT 3;` },
  scenario: ["Explain your Amazon data analysis to an interviewer.", "Question, data, cleaning steps, key queries or charts, one finding, one recommendation and one limitation."],
  qa: { Beginner: [["★ How do you find duplicates?", "GROUP BY the columns and HAVING COUNT(*) > 1."]], Intermediate: [["★ How do you investigate a drop in sales?", "Verify data, trend by month, break down by dimensions, compare equal periods."]], Advanced: [["Correlation vs causation?", "Moving together does not prove one causes the other."]] },
  summary: ["Clarify.", "Check data.", "Break down.", "Conclude."]
}]});

Object.assign(WRONG_NOTES, {
  "sql-8": ["ROW_NUMBER style.", "DENSE_RANK style.", "Ties at the top get 1."],
  "sql-9": ["That is RANK.", "Tie is at the top.", "Order is highest first."],
  "sql-10": ["LEAD reads the next row.", "Not the previous row function.", "Not a SQL function."],
  "sql-11": ["Nothing is deleted.", "No disk sorting.", "Joining uses JOIN."],
  "sql-13": ["An index speeds search.", "A view is stored.", "A trigger runs on events."],
  "sql-19": ["Writes get slower.", "NULLs are untouched.", "Keys are different."]
});
