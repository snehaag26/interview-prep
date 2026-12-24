// SQL Level 2: combining data
LEVELS.push({ subject: "sql", level: 2, name: "Combining data", topics: [
{
  id: "sql.aggregates", title: "Aggregate functions",
  simple: ["Aggregates take many rows and return one value: count, total, average, smallest, largest."],
  subtopics: [
    ["The five", ["COUNT, SUM, AVG, MIN, MAX."], `SELECT COUNT(*), AVG(marks), MAX(marks) FROM s;`],
    ["COUNT forms", ["COUNT(*): all rows.", "COUNT(col): non-NULL.", "COUNT(DISTINCT col): unique."], `SELECT COUNT(DISTINCT city) FROM s;`],
    ["Rounding and conditions", ["ROUND(value, 2).", "Conditional counting with CASE."], `SUM(CASE WHEN marks >= 40 THEN 1 ELSE 0 END) AS passed`]
  ],
  why: "Reports and dashboards are built from them.",
  analogy: "A shop's end of day total.",
  syntax: `SELECT AGG(column) FROM table;`,
  examples: [["Revenue", `SELECT SUM(price * qty) AS revenue FROM order_items;`, "One number."], ["Pass rate", `SELECT ROUND(100.0 * SUM(CASE WHEN marks >= 40 THEN 1 ELSE 0 END) / COUNT(*), 1) FROM s;`, "100.0 avoids integer division."]],
  mistakes: ["Mixing a plain column with an aggregate without GROUP BY.", "Integer division.", "Using WHERE with an aggregate.", "Forgetting NULLs."],
  oldQuiz: [2, 17],
  quiz: [
    ["Which counts unique cities?", ["COUNT(DISTINCT city)", "COUNT(city)", "DISTINCT COUNT(*)", "UNIQUE(city)"], "Distinct inside.", ["Includes repeats.", "Counts then distinct.", "Not a function."]],
    ["WHERE AVG(x) > 5 is?", ["Invalid; use HAVING", "Valid", "Faster", "Same as HAVING"], "Aggregates come after WHERE.", ["No.", "No.", "No."]],
    ["SELECT 7/2 in many databases gives?", ["3", "3.5", "4", "Error"], "Integer division.", ["Use 7.0/2.", "Truncates.", "Valid."]],
    ["MIN on text returns?", ["The first in sort order", "The shortest always", "Error", "NULL"], "Alphabetical.", ["Not length.", "Works.", "No."]],
    ["Aggregate on an empty table: COUNT(*)?", ["0", "NULL", "Error", "1"], "COUNT gives 0.", ["SUM gives NULL.", "No.", "No."]]
  ],
  outputs: [["Marks 10, 20, 30?", `SELECT SUM(marks), AVG(marks) FROM s;`, "60 and 20."], ["Cities A, A, B?", `SELECT COUNT(city), COUNT(DISTINCT city) FROM s;`, "3 and 2."]],
  exercise: { task: "Total and average salary of employees.", start: ``, checks: [[/sum\s*\(\s*salary\s*\)/i, "SUM"], [/avg\s*\(\s*salary\s*\)/i, "AVG"], [/from\s+employees/i, "employees"]], solution: `SELECT SUM(salary), AVG(salary) FROM employees;` },
  scenario: ["A conversion rate query returns 0 for everything. Why?", "Integer division. Multiply by 100.0 or cast."],
  qa: { Beginner: [["★ Name aggregate functions.", "COUNT, SUM, AVG, MIN, MAX."]], Intermediate: [["★ COUNT(*) vs COUNT(column)?", "All rows against non-NULL values."]], Advanced: [["What is a weighted average in SQL?", "SUM(value*weight)/SUM(weight)."]] },
  summary: ["Many rows → one value.", "COUNT(col) skips NULL.", "Beware integer division."]
},
{
  id: "sql.groupby", title: "GROUP BY and HAVING",
  simple: ["GROUP BY makes one result row per group. HAVING filters those groups."],
  subtopics: [
    ["Grouping", ["Every selected column is grouped or aggregated.", "Group by several columns."], `SELECT city, COUNT(*) FROM s GROUP BY city;`],
    ["WHERE vs HAVING", ["WHERE filters rows before grouping.", "HAVING filters groups after."], `SELECT city, AVG(marks) FROM s\nWHERE active = 1\nGROUP BY city\nHAVING COUNT(*) >= 2;`],
    ["Duplicates", ["Group by the value and keep counts above 1."], `SELECT email, COUNT(*) FROM u GROUP BY email HAVING COUNT(*) > 1;`]
  ],
  why: "Questions are often 'per city', 'per month', 'per product'.",
  analogy: "Sorting coins into piles and counting each pile.",
  syntax: `SELECT col, AGG(x) FROM t GROUP BY col HAVING AGG(x) > n;`,
  examples: [["Sales per month", `SELECT strftime('%Y-%m', date) AS month, SUM(amount)\nFROM sales GROUP BY month ORDER BY month;`, "SQLite date function; other databases differ."], ["Big customers", `SELECT customer_id, SUM(amount) AS total FROM orders\nGROUP BY customer_id HAVING SUM(amount) > 10000;`, "Only large totals."]],
  mistakes: ["Selecting a column not grouped.", "HAVING for row filters.", "Forgetting ORDER BY for reports.", "Grouping by a unique id by mistake."],
  oldQuiz: [0], oldWritten: [0, 3],
  quiz: [
    ["HAVING filters?", ["Groups", "Columns", "Tables", "Indexes"], "After GROUP BY.", ["SELECT chooses columns.", "No.", "No."]],
    ["GROUP BY city, year makes a row per?", ["City and year combination", "City only", "Year only", "Every record"], "Pairs.", ["Both count.", "Both count.", "That is no grouping."]],
    ["Which finds cities with more than 5 students?", ["HAVING COUNT(*) > 5", "WHERE COUNT(*) > 5", "ORDER BY 5", "LIMIT 5"], "Group condition.", ["Invalid.", "Sorts.", "Limits rows."]],
    ["Best place to filter year = 2026?", ["WHERE", "HAVING", "ORDER BY", "SELECT"], "Filter early.", ["Works only if grouped and is slower.", "Sorting.", "Columns."]],
    ["NULL values in GROUP BY column?", ["Form one group", "Are removed", "Cause an error", "Each separate"], "Grouped together.", ["Kept.", "No.", "No."]]
  ],
  outputs: [["Cities A, A, B?", `SELECT city, COUNT(*) FROM s GROUP BY city ORDER BY city;`, "A 2, B 1."], ["With HAVING COUNT(*) > 1?", `same query`, "Only A 2."]],
  exercise: { task: "Departments with average salary above 50000.", start: ``, checks: [[/select\s+dept/i, "dept"], [/group\s+by\s+dept/i, "GROUP BY"], [/having\s+avg\s*\(\s*salary\s*\)\s*>\s*50000/i, "HAVING"]], solution: `SELECT dept, AVG(salary) FROM employees\nGROUP BY dept\nHAVING AVG(salary) > 50000;` },
  scenario: ["Find emails registered more than once before adding a unique constraint.", "GROUP BY email HAVING COUNT(*) > 1."],
  qa: { Beginner: [["★ What does GROUP BY do?", "Combines rows with equal values so aggregates apply per group."]], Intermediate: [["★ WHERE vs HAVING?", "Rows before grouping against groups after."]], Advanced: [["What is ROLLUP?", "Adds subtotals and a grand total (not in SQLite)."]] },
  summary: ["One row per group.", "WHERE then GROUP then HAVING.", "COUNT>1 finds duplicates."]
},
{
  id: "sql.joins", title: "Joins",
  simple: ["A join combines rows from tables using a related column."],
  subtopics: [
    ["Types", ["INNER: only matches.", "LEFT: all left rows.", "RIGHT: all right rows.", "FULL: all of both.", "CROSS: every pair.", "SELF: table with itself."], `SELECT s.name, m.score\nFROM students s\nLEFT JOIN marks m ON m.student_id = s.id;`],
    ["ON vs WHERE", ["In a LEFT JOIN a WHERE on the right table turns it into inner.", "Put that condition in ON."], `LEFT JOIN m ON m.sid = s.id AND m.year = 2026`],
    ["Missing matches", ["LEFT JOIN then IS NULL."], `... WHERE m.student_id IS NULL`],
    ["Row multiplication", ["One-to-many joins repeat the left row."], `beware SUM after joining two many-sides`]
  ],
  why: "Data is split into tables; joins put it back together.",
  analogy: "Matching a list of names with a list of phone numbers.",
  syntax: `FROM a JOIN b ON a.id = b.a_id`,
  examples: [["Customers without orders", `SELECT c.name FROM customers c\nLEFT JOIN orders o ON o.customer_id = c.id\nWHERE o.id IS NULL;`, "Anti-join."], ["Employee and manager", `SELECT e.name, m.name AS manager\nFROM emp e LEFT JOIN emp m ON e.manager_id = m.id;`, "Self join."]],
  mistakes: ["Missing ON (cartesian product).", "WHERE breaking a LEFT JOIN.", "Ambiguous column names.", "Double counting after joins."],
  oldQuiz: [3, 4], oldWritten: [1],
  quiz: [
    ["INNER JOIN returns?", ["Only matching rows", "All left rows", "All rows of both", "Every pair"], "Matches.", ["LEFT.", "FULL.", "CROSS."]],
    ["Unmatched right columns in LEFT JOIN are?", ["NULL", "0", "Empty string", "Removed row"], "No data.", ["No.", "No.", "Row stays."]],
    ["A self join is?", ["A table joined with itself", "A join without ON", "Joining a database", "A union"], "Uses aliases.", ["Cross join.", "No.", "Different."]],
    ["How to find students with no marks?", ["LEFT JOIN and WHERE m.id IS NULL", "INNER JOIN", "CROSS JOIN", "GROUP BY only"], "Anti-join.", ["Drops them.", "Pairs.", "Insufficient."]],
    ["1 customer with 3 orders joined gives rows?", ["3", "1", "4", "0"], "Row per match.", ["No collapsing.", "No.", "Matches exist."]]
  ],
  outputs: [["students 1,2,3; marks for 1 and 2. Rows?", `students LEFT JOIN marks`, "3 rows; student 3 has NULL."], ["Same with INNER JOIN?", `students INNER JOIN marks`, "2 rows."]],
  exercise: { task: "Show every customer name with order total (including customers with none).", start: ``, checks: [[/left\s+join\s+orders/i, "LEFT JOIN"], [/\bon\b[^;]*customer_id/i, "ON condition"], [/group\s+by/i, "Grouped"], [/sum\s*\(/i, "SUM"]], solution: `SELECT c.name, COALESCE(SUM(o.amount), 0) AS total\nFROM customers c\nLEFT JOIN orders o ON o.customer_id = c.id\nGROUP BY c.id, c.name;` },
  scenario: ["Revenue doubles after you add a join. Why?", "The new table has several rows per order, multiplying amounts. Aggregate before joining."],
  qa: { Beginner: [["★ Types of joins?", "Inner, left, right, full, cross, self."]], Intermediate: [["★ LEFT vs INNER?", "LEFT keeps unmatched left rows."]], Advanced: [["How are joins executed?", "Nested loop, hash or merge, chosen by the planner."]] },
  summary: ["INNER: matches.", "LEFT: keep left.", "IS NULL finds missing.", "Watch row counts."]
},
{
  id: "sql.subqueries", title: "Subqueries",
  simple: ["A subquery is a query inside another query."],
  subtopics: [
    ["Where", ["In WHERE, FROM or SELECT."], `SELECT * FROM e WHERE salary > (SELECT AVG(salary) FROM e);`],
    ["Kinds", ["Scalar: one value.", "List: used with IN.", "Correlated: depends on the outer row."], `SELECT * FROM e x WHERE salary > (\n  SELECT AVG(salary) FROM e WHERE dept = x.dept);`],
    ["Second highest", ["MAX below MAX, or DENSE_RANK."], `SELECT MAX(salary) FROM e\nWHERE salary < (SELECT MAX(salary) FROM e);`]
  ],
  why: "Some questions need one result before you can ask the next.",
  analogy: "Find the class average first, then list who is above it.",
  syntax: `SELECT ... WHERE col IN (SELECT ...)`,
  examples: [["Above average", `SELECT name FROM s WHERE marks > (SELECT AVG(marks) FROM s);`, "Scalar subquery."], ["Derived table", `SELECT MAX(total) FROM (SELECT SUM(amount) AS total FROM o GROUP BY cid) t;`, "Subquery in FROM needs an alias in many databases."]],
  mistakes: ["Scalar subquery returning many rows.", "NOT IN with NULL.", "Slow correlated subquery on big tables.", "Missing alias for a derived table."],
  oldWritten: [2],
  quiz: [
    ["A correlated subquery?", ["Refers to the outer row", "Runs once only", "Cannot use WHERE", "Must be in FROM"], "Evaluated per outer row.", ["That is uncorrelated.", "It can.", "No."]],
    ["= (subquery returning 3 rows) gives?", ["An error in most databases", "All three", "The first silently everywhere", "NULL"], "Use IN.", ["No.", "Only some databases.", "No."]],
    ["Which checks membership?", ["IN (SELECT ...)", "= (SELECT ...) for many rows", "ORDER BY (SELECT)", "LIMIT (SELECT)"], "List comparison.", ["Errors.", "No.", "No."]],
    ["Salaries 100, 100, 90. MAX below MAX?", ["90", "100", "NULL", "95"], "Strictly smaller.", ["Duplicate top is excluded.", "90 exists.", "No averaging."]],
    ["A subquery in FROM acts as?", ["A temporary table", "An index", "A trigger", "A constraint"], "Derived table.", ["No.", "No.", "No."]]
  ],
  outputs: [["Marks 40, 60, 80. Rows?", `SELECT marks FROM s WHERE marks > (SELECT AVG(marks) FROM s);`, "Only 80."], ["Salaries 50, 70, 70, 60?", `SELECT MAX(salary) FROM e WHERE salary < (SELECT MAX(salary) FROM e);`, "60."]],
  exercise: { task: "Find the second highest salary.", start: ``, checks: [[/(max\s*\(\s*salary\s*\)[\s\S]*<[\s\S]*max\s*\(\s*salary|dense_rank|offset\s+1)/i, "A valid approach"], [/from\s+employees/i, "employees"]], solution: `SELECT MAX(salary) FROM employees\nWHERE salary < (SELECT MAX(salary) FROM employees);` },
  scenario: ["A correlated query takes minutes. How do you speed it up?", "Rewrite with a join to an aggregated subquery or a window function, and index the columns."],
  qa: { Beginner: [["★ What is a subquery?", "A query nested in another."]], Intermediate: [["★ How do you find the second highest salary?", "MAX below MAX or DENSE_RANK = 2."]], Advanced: [["Subquery vs join?", "Joins return columns from both; subqueries often filter; planners may treat them alike."]] },
  summary: ["Nested query.", "IN for lists.", "Correlated uses outer row.", "Know second highest."]
},
{
  id: "sql.union", title: "UNION and UNION ALL",
  simple: ["UNION stacks the results of two queries vertically."],
  subtopics: [
    ["Rules", ["Same number of columns and compatible types.", "Names come from the first query.", "ORDER BY at the end."], `SELECT name FROM a\nUNION\nSELECT name FROM b\nORDER BY name;`],
    ["ALL or not", ["UNION removes duplicates.", "UNION ALL keeps them and is faster."], `UNION ALL`],
    ["Related", ["INTERSECT: in both.", "EXCEPT: in first only."], `SELECT id FROM a EXCEPT SELECT id FROM b;`]
  ],
  why: "Combine similar data from different tables.",
  analogy: "Putting two guest lists into one, with or without repeated names.",
  syntax: `query1 UNION [ALL] query2`,
  examples: [["All contacts", `SELECT email FROM customers\nUNION\nSELECT email FROM suppliers;`, "Unique emails."], ["Labelled rows", `SELECT 'online' AS source, amount FROM online\nUNION ALL\nSELECT 'store', amount FROM store;`, "Keeps every sale."]],
  mistakes: ["Different column counts.", "UNION when duplicates matter.", "ORDER BY in the middle.", "Confusing UNION with JOIN."],
  oldQuiz: [12],
  quiz: [
    ["UNION combines?", ["Rows vertically", "Columns horizontally", "Indexes", "Databases"], "Stacks results.", ["That is JOIN.", "No.", "No."]],
    ["Which is faster usually?", ["UNION ALL", "UNION", "Same always", "Neither runs"], "No duplicate removal.", ["Extra work.", "No.", "No."]],
    ["Column names of the result come from?", ["The first query", "The second", "Both joined", "Random"], "First SELECT.", ["No.", "No.", "No."]],
    ["Rows in both sets?", ["INTERSECT", "EXCEPT", "UNION ALL", "CROSS JOIN"], "Common rows.", ["Difference.", "All rows.", "Pairs."]],
    ["SELECT a,b UNION SELECT a?", ["Error: column count differs", "Fills NULL", "Drops b", "Works"], "Counts must match.", ["Add NULL yourself.", "No.", "No."]]
  ],
  outputs: [["A = {1,2}, B = {2,3}?", `A UNION B`, "1, 2, 3."], ["Same with UNION ALL?", `A UNION ALL B`, "1, 2, 2, 3."]],
  exercise: { task: "All cities from customers and suppliers without repeats, sorted.", start: ``, checks: [[/union(?!\s+all)/i, "UNION"], [/customers[\s\S]*suppliers/i, "Both tables"], [/order\s+by\s+city/i, "Sorted"]], solution: `SELECT city FROM customers\nUNION\nSELECT city FROM suppliers\nORDER BY city;` },
  scenario: ["Monthly sales are in two tables with the same columns. Total them.", "UNION ALL in a subquery, then SUM."],
  qa: { Beginner: [["★ UNION vs UNION ALL?", "Removes duplicates against keeps them."]], Intermediate: [["UNION vs JOIN?", "Adds rows against adds columns."]], Advanced: [["How do you emulate FULL JOIN?", "LEFT JOIN UNION ALL the unmatched right rows."]] },
  summary: ["Stack rows.", "Same shape.", "ALL keeps duplicates."]
},
{
  id: "sql.case", title: "CASE statements",
  simple: ["CASE is SQL's if/else: it returns a value based on conditions."],
  subtopics: [
    ["Forms", ["Searched CASE with conditions.", "Simple CASE comparing one value."], `CASE WHEN marks >= 75 THEN 'A' WHEN marks >= 60 THEN 'B' ELSE 'C' END`],
    ["Uses", ["Labels and buckets.", "Conditional aggregation (pivot).", "Custom sort order."], `SUM(CASE WHEN status = 'paid' THEN amount ELSE 0 END)`]
  ],
  why: "Turn raw values into categories for reports.",
  analogy: "A sorting hat with rules checked in order.",
  syntax: `CASE WHEN cond THEN value ELSE other END`,
  examples: [["Grade column", `SELECT name, CASE WHEN marks >= 40 THEN 'Pass' ELSE 'Fail' END AS result FROM s;`, "New label column."], ["Pivot", `SELECT month,\n  SUM(CASE WHEN type='online' THEN amt ELSE 0 END) AS online,\n  SUM(CASE WHEN type='store' THEN amt ELSE 0 END) AS store\nFROM sales GROUP BY month;`, "Rows become columns."]],
  mistakes: ["Forgetting END.", "Wrong order of conditions.", "No ELSE (gives NULL).", "Mixing data types in results."],
  quiz: [
    ["Without ELSE and no match, CASE returns?", ["NULL", "0", "Error", "Empty string"], "Default is NULL.", ["No.", "No.", "No."]],
    ["Conditions are checked?", ["Top to bottom, first true wins", "All, last wins", "Randomly", "In parallel"], "Order matters.", ["No.", "No.", "No."]],
    ["Which closes a CASE?", ["END", "DONE", "ESAC", "}"], "CASE ... END.", ["No.", "Shell syntax.", "No."]],
    ["CASE is useful inside SUM for?", ["Conditional totals", "Joining", "Indexing", "Deleting"], "Count or sum a subset.", ["No.", "No.", "No."]],
    ["marks 80 with WHEN marks>40 'P' WHEN marks>75 'D'?", ["P", "D", "Both", "NULL"], "First match wins.", ["Order is wrong for D.", "One value.", "It matched."]]
  ],
  outputs: [["Value?", `SELECT CASE WHEN 5 > 3 THEN 'yes' ELSE 'no' END;`, "yes"], ["Value?", `SELECT CASE 2 WHEN 1 THEN 'a' END;`, "NULL"]],
  exercise: { task: "Label products 'cheap' under 100 else 'costly'.", start: ``, checks: [[/case\s+when\s+price\s*<\s*100\s+then\s+'cheap'/i, "Condition"], [/else\s+'costly'\s+end/i, "ELSE and END"]], solution: `SELECT name, CASE WHEN price < 100 THEN 'cheap' ELSE 'costly' END AS band\nFROM products;` },
  scenario: ["Show counts of passed and failed in one row.", "Two SUM(CASE WHEN ...) columns."],
  qa: { Beginner: [["★ What is CASE?", "Conditional expression in SQL."]], Intermediate: [["★ How do you pivot rows to columns?", "Aggregate with CASE per category."]], Advanced: [["Custom ordering?", "ORDER BY CASE status WHEN 'urgent' THEN 1 ELSE 2 END."]] },
  summary: ["WHEN THEN ELSE END.", "First true wins.", "Great with aggregates."]
},
{
  id: "sql.exists", title: "EXISTS and NOT EXISTS",
  simple: ["EXISTS is true if a subquery returns at least one row. It stops at the first match."],
  subtopics: [
    ["Usage", ["Usually correlated.", "SELECT 1 is conventional."], `SELECT * FROM c WHERE EXISTS (\n  SELECT 1 FROM o WHERE o.cid = c.id);`],
    ["NOT EXISTS", ["Rows with no match.", "Safe with NULLs."], `WHERE NOT EXISTS (SELECT 1 FROM o WHERE o.cid = c.id)`],
    ["vs IN and JOIN", ["JOIN may duplicate rows; EXISTS does not."], `EXISTS: yes/no question`]
  ],
  why: "Ask whether related data exists without fetching it.",
  analogy: "Checking whether any letter is in the box, not reading all.",
  syntax: `WHERE [NOT] EXISTS (SELECT 1 ...)`,
  examples: [["Customers who ordered", `SELECT name FROM customers c\nWHERE EXISTS (SELECT 1 FROM orders o WHERE o.customer_id = c.id);`, "Each once."], ["Never ordered", `SELECT name FROM customers c\nWHERE NOT EXISTS (SELECT 1 FROM orders o WHERE o.customer_id = c.id);`, "Anti-join."]],
  mistakes: ["Forgetting the correlation.", "Using JOIN then DISTINCT instead.", "Using NOT IN with NULLs.", "Selecting many columns inside."],
  quiz: [
    ["EXISTS returns?", ["True or false", "The rows", "A count", "NULL"], "A test.", ["Rows are not returned.", "No.", "Not NULL."]],
    ["An uncorrelated EXISTS with any row in o?", ["Keeps every outer row", "Keeps none", "Errors", "Keeps one"], "The condition is always true.", ["No.", "Valid.", "All."]],
    ["Safer than NOT IN with NULLs?", ["NOT EXISTS", "IN", "LIKE", "UNION"], "No NULL trap.", ["No.", "No.", "No."]],
    ["SELECT 1 inside EXISTS matters?", ["No, only whether rows exist", "Yes, it must be 1 row", "It returns 1", "It is required syntax"], "Values are ignored.", ["No.", "No.", "Convention."]],
    ["Customer with 5 orders appears with EXISTS?", ["Once", "Five times", "Zero", "Twice"], "No multiplication.", ["That is JOIN.", "They match.", "No."]]
  ],
  outputs: [["orders is empty. Rows with NOT EXISTS?", `customers c WHERE NOT EXISTS (SELECT 1 FROM orders o WHERE o.cid=c.id)`, "All customers."], ["With EXISTS?", `same with EXISTS`, "None."]],
  exercise: { task: "Students who have at least one mark.", start: ``, checks: [[/where\s+exists\s*\(/i, "EXISTS"], [/student_id\s*=\s*\w+\.id/i, "Correlated"]], solution: `SELECT name FROM students s\nWHERE EXISTS (SELECT 1 FROM marks m WHERE m.student_id = s.id);` },
  scenario: ["You only need to know which users have any login. Query choice?", "EXISTS, with an index on logins(user_id)."],
  qa: { Beginner: [["★ What does EXISTS do?", "Tests whether a subquery finds rows."]], Intermediate: [["★ EXISTS vs IN?", "EXISTS tests rows and handles NULLs well; IN compares values."]], Advanced: [["What is a semi-join?", "Returning left rows that have a match, without duplication."]] },
  summary: ["Yes/no test.", "Correlate it.", "No duplicates.", "NOT EXISTS for missing."]
}]});

Object.assign(WRONG_NOTES, {
  "sql-0": ["HAVING works on groups.", "That sorts.", "That cuts rows."],
  "sql-2": ["That is COUNT(*).", "Needs DISTINCT.", "NULLs are skipped."],
  "sql-3": ["Only matches.", "Not a standard join.", "Stacks rows."],
  "sql-4": ["Not addition.", "Not the larger.", "Not the smaller."],
  "sql-12": ["That is UNION.", "That is JOIN.", "No sorting."],
  "sql-17": ["NULL is not counted as 0.", "That is the sum.", "NULL is skipped."]
});
