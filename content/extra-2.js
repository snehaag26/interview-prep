// OOP, DBMS and operating systems
LEVELS.push({ subject: "oop", level: 1, name: "OOP", topics: [
{
  id: "oop.classes", title: "Classes and objects",
  simple: ["A class is a blueprint. An object is one thing made from it, with its own data."],
  subtopics: [
    ["Parts", ["Properties (data) and methods (actions).", "constructor sets the start values."], `class Note {\n  constructor(title) { this.title = title; }\n  shout() { return this.title.toUpperCase(); }\n}`],
    ["this", ["The object the method was called on."], `new Note("a").shout();`],
    ["static", ["Belongs to the class, not each object."], `static create() { return new Note("x"); }`]
  ],
  why: "Groups data with the code that works on it.",
  analogy: "A cookie cutter and the cookies.",
  syntax: `class Name { constructor() {} method() {} }`,
  examples: [["Two objects", `const a = new Note("x");\nconst b = new Note("y");`, "Separate data, same methods."], ["Counter", `class Counter {\n  count = 0;\n  add() { this.count++; }\n}`, "A class field."]],
  mistakes: ["Forgetting new.", "Forgetting this.", "Passing a method as a callback and losing this.", "A class for everything."],
  quiz: [
    ["An object is?", ["An instance of a class", "A blueprint", "A file", "A loop"], "Made from the class.", ["That is the class.", "No.", "No."]],
    ["The constructor runs?", ["When an object is created with new", "On every method call", "Never", "At file load always"], "Initialisation.", ["No.", "No.", "No."]],
    ["In OOP, where do you call a static method from?", ["The class itself", "Each instance", "window", "The constructor only"], "Class level.", ["Not on instances.", "No.", "No."]],
    ["Changing a.title affects b?", ["No", "Yes", "Only if same class", "Only strings"], "Own properties.", ["Separate objects.", "Class is shared, data is not.", "No."]],
    ["In OOP, methods are?", ["Functions belonging to an object or class", "Variables", "Comments", "Files"], "Behaviour.", ["That is properties.", "No.", "No."]]
  ],
  outputs: [["Printed?", `class A { n = 1; inc() { this.n++; } }\nconst x = new A(), y = new A();\nx.inc();\nconsole.log(x.n, y.n);`, "2 1"], ["Calling A() without new?", `class A {}\nA();`, "TypeError: class constructors need new."]],
  exercise: { task: "Make a class Student with name and a greet method.", start: ``, checks: [[/class\s+Student/, "Class"], [/constructor\s*\(\s*name/, "Constructor"], [/this\.name/, "this.name"], [/greet\s*\(\s*\)/, "greet"]], solution: `class Student {\n  constructor(name) { this.name = name; }\n  greet() { return "Hi " + this.name; }\n}` },
  scenario: ["Your app has many users with the same actions.", "A User class or model with shared methods."],
  qa: { Beginner: [["★ Class vs object?", "Blueprint against instance."]], Intermediate: [["★ What is a constructor?", "A method that sets up a new object."]], Advanced: [["How are JavaScript classes implemented?", "They are syntax over prototypes."]] },
  summary: ["Blueprint and instance.", "constructor.", "this.", "static."]
},
{
  id: "oop.encapsulation", title: "Encapsulation and abstraction",
  simple: ["Encapsulation protects data inside the object. Abstraction shows only what the user of it needs."],
  subtopics: [
    ["Private fields", ["# makes a field private."], `class Bank {\n  #balance = 0;\n  deposit(x) { if (x > 0) this.#balance += x; }\n  get balance() { return this.#balance; }\n}`],
    ["Getters and setters", ["Controlled access."], `set age(v) { if (v > 0) this._age = v; }`],
    ["Abstraction", ["Simple method, complex inside."], `mailer.send(to, text)`]
  ],
  why: "Prevents invalid state and hides change.",
  analogy: "A car: steering wheel shown, engine hidden.",
  syntax: `#field; get x() {} set x(v) {}`,
  examples: [["Guarded deposit", `bank.deposit(-5); // ignored`, "Rule enforced inside."], ["Simple interface", `await payment.charge(100);`, "Caller ignores the steps."]],
  mistakes: ["Everything public.", "Setter without checks.", "Thinking _name is truly private.", "Confusing the two ideas."],
  quiz: [
    ["Which hides data behind methods?", ["Encapsulation", "Inheritance", "Recursion", "Sorting"], "Protects state.", ["Reuse.", "No.", "No."]],
    ["Showing only essential features is?", ["Abstraction", "Compilation", "Overloading", "Caching"], "Simple view.", ["No.", "Different.", "No."]],
    ["A private field in JavaScript starts with?", ["#", "_", "$", "private-"], "Enforced by the language.", ["Only a convention.", "No.", "No."]],
    ["Accessing obj.#x outside the class?", ["Syntax error", "undefined", "Works", "null"], "Not allowed.", ["It fails harder.", "No.", "No."]],
    ["A getter lets you?", ["Read a computed value like a property", "Delete objects", "Create classes", "Loop"], "Property syntax.", ["No.", "No.", "No."]]
  ],
  outputs: [["Printed?", `class B { #v=10; get v(){return this.#v;} }\nconsole.log(new B().v);`, "10"], ["Printed?", `class B { #v=10; }\nconsole.log(Object.keys(new B()).length);`, "0"]],
  exercise: { task: "Class Wallet with private money and add method that rejects negatives.", start: ``, checks: [[/#money/, "Private field"], [/add\s*\(/, "add"], [/(>\s*0|<=\s*0|<\s*0)/, "Validates"]], solution: `class Wallet {\n  #money = 0;\n  add(x) { if (x > 0) this.#money += x; }\n  get money() { return this.#money; }\n}` },
  scenario: ["Other code sets order.total to anything. Fix?", "Make it private and compute it from items."],
  qa: { Beginner: [["★ What is encapsulation?", "Bundling data with methods and restricting access."]], Intermediate: [["★ Encapsulation vs abstraction?", "Protecting the inside against simplifying the outside."]], Advanced: [["Where do you see abstraction in web work?", "fetch hides networking; React hides DOM updates."]] },
  summary: ["Protect data.", "Simple interface.", "# private."]
},
{
  id: "oop.inheritance", title: "Inheritance and polymorphism",
  simple: ["A child class reuses a parent's features. Polymorphism means the same call behaves differently per object."],
  subtopics: [
    ["extends and super", ["super calls the parent."], `class Admin extends User {\n  constructor(n) { super(n); this.role = "admin"; }\n}`],
    ["Overriding", ["Child defines its own version."], `class Cat extends Animal { speak() { return "Meow"; } }`],
    ["Composition", ["'has a' instead of 'is a'.", "Often more flexible."], `this.engine = new Engine();`]
  ],
  why: "Reuse and interchangeable behaviour.",
  analogy: "Every animal speaks, each in its own way.",
  syntax: `class B extends A { method() { super.method(); } }`,
  examples: [["Polymorphism", `for (const s of [new Circle(1), new Square(2)]) console.log(s.area());`, "Same call, different maths."], ["Composition", `class Car { engine = new Engine(); start() { this.engine.on(); } }`, "Car has an engine."]],
  mistakes: ["Using this before super.", "Deep class chains.", "Inheritance just to share one helper.", "Confusing overloading with overriding."],
  quiz: [
    ["A child constructor must call super before?", ["Using this", "Returning", "Declaring the class", "Exporting"], "Parent initialises first.", ["Not the rule.", "No.", "No."]],
    ["Redefining a parent method in the child is?", ["Overriding", "Overloading", "Hoisting", "Currying"], "Same name, new behaviour.", ["Different parameter lists.", "No.", "No."]],
    ["Polymorphism means?", ["One interface, many behaviours", "Many constructors only", "No classes", "Private data"], "Same call differs.", ["No.", "No.", "No."]],
    ["'A car has an engine' suggests?", ["Composition", "Inheritance", "Recursion", "Overloading"], "Has-a.", ["That is is-a.", "No.", "No."]],
    ["JavaScript supports true method overloading?", ["No, the last definition wins", "Yes", "Only in classes", "Only static"], "Check arguments instead.", ["No.", "No.", "No."]]
  ],
  outputs: [["Printed?", `class A { hi(){return "A";} }\nclass B extends A { hi(){return super.hi()+"B";} }\nconsole.log(new B().hi());`, "AB"], ["Printed?", `class A { x(){return 1;} }\nclass B extends A {}\nconsole.log(new B().x(), new B() instanceof A);`, "1 true"]],
  exercise: { task: "Make Dog extend Animal and override speak.", start: ``, checks: [[/class\s+Animal/, "Parent"], [/class\s+Dog\s+extends\s+Animal/, "extends"], [/Dog[\s\S]*speak\s*\(/, "Override"]], solution: `class Animal { speak() { return "..."; } }\nclass Dog extends Animal { speak() { return "Woof"; } }` },
  scenario: ["Email, SMS and push notifications with one call.", "Each implements send(); the caller just calls send."],
  qa: { Beginner: [["★ What are the four pillars of OOP?", "Encapsulation, abstraction, inheritance, polymorphism."]], Intermediate: [["★ Overloading vs overriding?", "Same name different parameters against child replacing parent."]], Advanced: [["★ Composition vs inheritance?", "Has-a parts are flexible; is-a chains are rigid."]] },
  summary: ["extends, super.", "Override.", "Same call, different result.", "Prefer composition."]
},
{
  id: "oop.solid", title: "Interfaces, abstract classes and SOLID",
  simple: ["An interface is a promise of methods. SOLID is five rules for maintainable classes."],
  subtopics: [
    ["Interface vs abstract class", ["Interface: method contract.", "Abstract class: partial code, cannot be instantiated."], `// TypeScript\ninterface Shape { area(): number }`],
    ["SOLID", ["Single responsibility.", "Open/closed.", "Liskov substitution.", "Interface segregation.", "Dependency inversion."], `one class, one reason to change`],
    ["Patterns", ["Singleton, factory, observer."], `events are observer`]
  ],
  why: "Code that changes safely.",
  analogy: "A plug socket: any device following the shape works.",
  syntax: `class X implements I {}`,
  examples: [["Single responsibility", `UserRepo saves; Mailer sends.`, "Not one god class."], ["Factory", `const make = type => type === "pdf" ? new Pdf() : new Csv();`, "Creation in one place."]],
  mistakes: ["Reciting SOLID without examples.", "Patterns everywhere.", "Huge interfaces.", "Saying JavaScript has interfaces (TypeScript does)."],
  quiz: [
    ["S in SOLID?", ["Single responsibility", "Static typing", "Simple syntax", "Shared state"], "One reason to change.", ["No.", "No.", "No."]],
    ["Open/closed means?", ["Open to extension, closed to modification", "Files stay open", "No private fields", "Public only"], "Add without editing.", ["No.", "No.", "No."]],
    ["An abstract class?", ["Is meant to be extended, not instantiated", "Has no methods", "Is a database", "Is always static"], "A base.", ["It can have methods.", "No.", "No."]],
    ["Singleton ensures?", ["Only one instance", "One method", "One file", "One subclass"], "Shared instance.", ["No.", "No.", "No."]],
    ["Event listeners are an example of?", ["Observer pattern", "Factory", "Singleton", "Inheritance"], "Subscribers are notified.", ["Creates objects.", "One instance.", "Not a pattern here."]]
  ],
  outputs: [["A class that validates, saves and emails breaks which rule?", `class UserEverything {}`, "Single responsibility."], ["A subclass throws on a parent's normal method. Breaks?", `class Penguin extends Bird { fly(){ throw 1 } }`, "Liskov substitution."]],
  exercise: { task: "Write a factory that returns an object by type.", start: ``, checks: [[/(function|=>)/, "Function"], [/type/, "Uses type"], [/(return|\?)/, "Returns"], [/new\s+\w+|\{/, "Creates"]], solution: `class Circle {}\nclass Square {}\nfunction shape(type) {\n  return type === "circle" ? new Circle() : new Square();\n}` },
  scenario: ["Adding a payment method means editing a giant if chain.", "Give each method its own class with the same function (open/closed)."],
  qa: { Beginner: [["★ What is an interface?", "A contract of methods."]], Intermediate: [["★ Interface vs abstract class?", "Contract only against shared partial implementation."]], Advanced: [["★ Explain SOLID with one example.", "Name the letters; show single responsibility."]] },
  summary: ["Contracts.", "Five rules.", "Use patterns when needed."]
}]});

LEVELS.push({ subject: "dbms", level: 1, name: "DBMS", topics: [
{
  id: "dbms.er", title: "ER model and relationships",
  simple: ["Before making tables, list the entities, their attributes and how they relate."],
  subtopics: [
    ["Parts", ["Entity: Student. Attribute: name. Relationship: enrols."], `Student —enrols— Course`],
    ["Cardinality", ["1:1, 1:N, M:N."], `M:N needs a junction table`],
    ["To tables", ["Entity → table.", "1:N → foreign key on the N side."], `orders.user_id`]
  ],
  why: "Good design prevents later rework.",
  analogy: "A floor plan before building.",
  syntax: `entity, attribute, relationship, cardinality`,
  examples: [["Library", `Member 1—N Loan N—1 Book`, "A loan links them."], ["Passport", `Person 1—1 Passport`, "Unique on both sides."]],
  mistakes: ["Skipping design.", "Foreign key on the wrong side.", "No junction table for M:N.", "Attributes that are really entities."],
  quiz: [
    ["In an ER model, 'Student' is?", ["An entity", "An attribute", "A relationship", "A query"], "A thing stored.", ["Describes it.", "Links things.", "No."]],
    ["For 1:N, the foreign key goes?", ["On the many side", "On the one side", "In both", "Nowhere"], "Each child points to its parent.", ["Would need lists.", "Redundant.", "No."]],
    ["M:N is implemented with?", ["A junction table", "One column list", "Two databases", "A view"], "Pairs of keys.", ["Not atomic.", "No.", "No."]],
    ["'name' of a student is?", ["An attribute", "An entity", "A relation type", "A key always"], "A property.", ["No.", "No.", "Not unique."]],
    ["Person and passport is typically?", ["One to one", "Many to many", "One to many", "Unrelated"], "One each.", ["No.", "No.", "Related."]]
  ],
  outputs: [["Authors write many books; books can have many authors. Tables?", `authors, books, ?`, "A third table book_authors."], ["One department, many employees. Key where?", `dept, employee`, "employee.dept_id."]],
  exercise: { task: "Write the tables for doctors, patients and appointments.", start: ``, checks: [[/doctors?\s*\(/i, "Doctors"], [/patients?\s*\(/i, "Patients"], [/appointments?\s*\([^)]*doctor_id[^)]*patient_id|appointments?\s*\([^)]*patient_id[^)]*doctor_id/i, "Appointments link both"]], solution: `doctors(id, name)\npatients(id, name)\nappointments(id, doctor_id, patient_id, at)` },
  scenario: ["Design the database for your project in an interview.", "Entities, relationships, keys, then constraints and indexes."],
  qa: { Beginner: [["★ What is an ER diagram?", "A picture of entities and relationships."]], Intermediate: [["★ How do you model many to many?", "A junction table."]], Advanced: [["What is a weak entity?", "One identified only with its owner, like an order line."]] },
  summary: ["Entities, attributes.", "Cardinality.", "FK on many side."]
},
{
  id: "dbms.concurrency", title: "Concurrency and locking",
  simple: ["Many users change data at once; the database must prevent them spoiling each other's work."],
  subtopics: [
    ["Problems", ["Lost update: one write overwrites another."], `both read 10, both write 9`],
    ["Locks", ["Shared for reading, exclusive for writing.", "Row or table level."], `SELECT ... FOR UPDATE`],
    ["Optimistic", ["Check a version number when saving."], `UPDATE t SET v = v + 1 WHERE id = 1 AND v = 3`],
    ["Deadlock", ["Two wait on each other; one is aborted.", "Lock in a fixed order."], `A→B and B→A`]
  ],
  why: "Wrong stock, double booking and lost money come from races.",
  analogy: "A changing room with a lock.",
  syntax: `shared / exclusive / version check`,
  examples: [["Safe decrement", `UPDATE stock SET qty = qty - 1\nWHERE id = 7 AND qty > 0;`, "Atomic; check affected rows."], ["Version", `0 rows updated → someone changed it → reload`, "No long lock."]],
  mistakes: ["Read, compute in app, write without protection.", "Holding locks during user input.", "Ignoring affected row count.", "Locking everything."],
  quiz: [
    ["A lost update happens when?", ["Concurrent writes overwrite each other", "A backup fails", "A column is dropped", "An index is missing"], "Race.", ["No.", "No.", "No."]],
    ["Many readers can hold which lock together?", ["Shared", "Exclusive", "Deadlock", "None"], "Reads do not conflict.", ["Only one.", "Not a lock.", "No."]],
    ["Optimistic locking checks?", ["That the version is unchanged when saving", "Passwords", "Disk space", "Table names"], "Detect conflict.", ["No.", "No.", "No."]],
    ["One way to avoid deadlocks?", ["Acquire locks in the same order", "Use more locks", "Longer transactions", "Remove keys"], "No circular wait.", ["Worse.", "Worse.", "Unrelated."]],
    ["Two users book the last seat. Safest?", ["Unique constraint or locked check", "Check in the browser", "Refresh often", "Ignore"], "Database enforces.", ["Races.", "Not reliable.", "Double booking."]]
  ],
  outputs: [["qty 1; two atomic updates with qty > 0. Sales?", `UPDATE stock SET qty=qty-1 WHERE qty>0  (x2)`, "One succeeds, the other updates 0 rows."], ["Both read balance 100 and write 100-30 and 100-50. Final?", `read, then write`, "70 or 50, not 20: an update is lost."]],
  exercise: { task: "Write an update that succeeds only if version is 3.", start: ``, checks: [[/update/i, "UPDATE"], [/version\s*=\s*version\s*\+\s*1|version\s*=\s*4/i, "Bumps version"], [/where[\s\S]*version\s*=\s*3/i, "Checks version"]], solution: `UPDATE items SET name = 'x', version = version + 1\nWHERE id = 1 AND version = 3;` },
  scenario: ["Counter of likes is lower than real likes.", "Use an atomic increment instead of read then write."],
  qa: { Beginner: [["★ Why is concurrency control needed?", "To keep data correct with parallel users."]], Intermediate: [["★ Optimistic vs pessimistic?", "Already in transactions: version check against locking first."]], Advanced: [["What is MVCC?", "Readers see a snapshot while writers make new row versions."]] },
  summary: ["Races lose data.", "Locks or versions.", "Atomic updates.", "Fixed lock order."]
},
{
  id: "dbms.objects", title: "Views, procedures and triggers",
  simple: ["Databases can store queries and logic: views, stored procedures and triggers."],
  subtopics: [
    ["View", ["A saved query used like a table."], `CREATE VIEW paid AS SELECT * FROM orders WHERE status = 'paid';`],
    ["Stored procedure", ["Saved program run by call."], `CALL close_month(2026, 1);`],
    ["Trigger", ["Runs automatically on insert, update or delete."], `CREATE TRIGGER audit AFTER UPDATE ON users ...`],
    ["Materialized view", ["Stored result, refreshed."], `REFRESH MATERIALIZED VIEW sales_summary;`]
  ],
  why: "Reuse queries, restrict access and automate rules.",
  analogy: "A shortcut, a recipe and a motion sensor light.",
  syntax: `CREATE VIEW name AS SELECT ...`,
  examples: [["Hide columns", `CREATE VIEW public_users AS SELECT id, name FROM users;`, "No emails exposed."], ["Audit", `on price change → insert into price_log`, "Automatic history."]],
  mistakes: ["Thinking a normal view stores data.", "Hidden logic in many triggers.", "Stale materialized views.", "Business logic split unclearly."],
  quiz: [
    ["A normal view stores?", ["The query, not the data", "A copy of rows", "An index", "Nothing at all"], "Runs when queried.", ["Materialized does.", "No.", "It stores the query."]],
    ["A trigger runs?", ["Automatically on a data event", "Only by CALL", "At login only", "Never"], "Event driven.", ["That is a procedure.", "No.", "No."]],
    ["Which caches a result?", ["Materialized view", "View", "Trigger", "Primary key"], "Stored output.", ["Computed each time.", "No.", "No."]],
    ["A procedure is?", ["Saved logic you call", "A table", "A constraint", "A key"], "Server-side routine.", ["No.", "No.", "No."]],
    ["Views help security by?", ["Exposing only some columns or rows", "Encrypting disks", "Hashing passwords", "Blocking the network"], "Limit what is seen.", ["No.", "No.", "No."]]
  ],
  outputs: [["A row is added to the base table. Does a normal view show it?", `INSERT INTO orders ...; SELECT * FROM paid;`, "Yes, if it matches the condition."], ["Materialized view before refresh?", `INSERT ...; SELECT * FROM mv;`, "Old data."]],
  exercise: { task: "Create a view of students with marks above 75.", start: ``, checks: [[/create\s+view\s+\w+\s+as\s+select/i, "View"], [/marks\s*>\s*75/i, "Condition"]], solution: `CREATE VIEW toppers AS SELECT * FROM students WHERE marks > 75;` },
  scenario: ["A heavy dashboard query runs every page load.", "Materialized view or summary table refreshed on a schedule."],
  qa: { Beginner: [["★ What is a view?", "A virtual table from a query."]], Intermediate: [["★ Procedure vs trigger?", "Called explicitly against fired by events."]], Advanced: [["Why avoid too many triggers?", "Hidden behaviour that is hard to debug."]] },
  summary: ["View: saved query.", "Procedure: call.", "Trigger: event.", "Materialized: stored."]
},
{
  id: "dbms.recovery", title: "Architecture, backup and scaling",
  simple: ["How a database stays safe after crashes and grows with traffic."],
  subtopics: [
    ["Recovery", ["Write-ahead log records changes first."], `log → data files`],
    ["Backups", ["Full and incremental; test restoring."], `pg_dump db > backup.sql`],
    ["Scaling", ["Replication: copies for reads and failover.", "Sharding: split data.", "Partitioning: split a table."], `primary → replicas`],
    ["Data independence", ["Physical, logical and view levels."], `three-schema architecture`]
  ],
  why: "Data is the most valuable part of an app.",
  analogy: "A diary written before acting, plus photocopies.",
  syntax: `log, backup, replicate, shard`,
  examples: [["Crash", `replay log → committed data restored`, "Durability."], ["Read load", `send reports to a replica`, "Primary stays fast."]],
  mistakes: ["Backups never tested.", "Confusing replication with backup.", "Sharding too early.", "Reading a lagging replica right after writing."],
  quiz: [
    ["Write-ahead logging means?", ["Log the change before applying it", "Delete logs first", "Write only on shutdown", "Log after a week"], "Allows recovery.", ["No.", "Unsafe.", "No."]],
    ["Replication is mainly for?", ["Availability and read scaling", "Normalization", "Encryption", "Validation"], "Copies.", ["No.", "No.", "No."]],
    ["Sharding means?", ["Splitting data across servers", "Copying everything", "Deleting old data", "Indexing"], "Horizontal split.", ["That is replication.", "No.", "No."]],
    ["Is a replica a backup?", ["No, a wrong delete is replicated too", "Yes", "Only on Sundays", "Only for indexes"], "Need point-in-time copies.", ["No.", "No.", "No."]],
    ["Replication lag causes?", ["Reads that are slightly old", "Lost tables", "Syntax errors", "Bigger keys"], "Delay.", ["No.", "No.", "No."]]
  ],
  outputs: [["DELETE without WHERE on primary. Replica?", `DELETE FROM users;`, "Also deleted; restore from backup."], ["Committed just before a crash. After restart?", `COMMIT; power off`, "Present, recovered from the log."]],
  exercise: { task: "Name one technique each for: more reads, more data, recovery.", start: ``, checks: [[/replica/i, "Replication"], [/shard|partition/i, "Sharding"], [/backup|log/i, "Backup or log"]], solution: `reads: read replicas\ndata size: sharding\nrecovery: backups and write-ahead log` },
  scenario: ["Production table was deleted. Steps?", "Stop writes, restore the latest backup, replay logs to just before the delete, then add safeguards."],
  qa: { Beginner: [["★ Why take backups?", "To recover from mistakes and failures."]], Intermediate: [["★ Replication vs sharding?", "Copies against splits."]], Advanced: [["What is point-in-time recovery?", "Backup plus logs replayed to a chosen moment."]] },
  summary: ["Log first.", "Test restores.", "Replicate, shard."]
}]});

LEVELS.push({ subject: "os", level: 1, name: "OS", topics: [
{
  id: "os.process", title: "Processes and threads",
  simple: ["A process is a running program with its own memory. Threads are workers inside it that share that memory."],
  subtopics: [
    ["Differences", ["Processes are isolated; creating is costlier.", "Threads are light; share data."], `browser: one process per tab (roughly)`],
    ["States", ["New, ready, running, waiting, terminated."], `ready → running → waiting → ready`],
    ["Context switch", ["CPU saves one and loads another."], `overhead`]
  ],
  why: "Explains how many things run at once.",
  analogy: "Houses (processes) and people in a house (threads).",
  syntax: `process > threads`,
  examples: [["Node", `one main JS thread + worker threads`, "Ties to what you learned."], ["Browser", `tab crash does not kill others`, "Process isolation."]],
  mistakes: ["Saying threads have separate memory.", "Mixing concurrency and parallelism.", "Thinking more threads is always faster.", "Ignoring waiting state."],
  quiz: [
    ["Threads of one process share?", ["Memory (heap)", "Nothing", "Only the screen", "Separate address spaces"], "Shared heap.", ["They share.", "No.", "That is processes."]],
    ["A process waiting for disk is in?", ["Waiting state", "Running", "New", "Terminated"], "Blocked.", ["Not using CPU.", "No.", "No."]],
    ["Context switching is?", ["Saving and restoring execution state", "Changing language", "Restarting the OS", "Compiling"], "Scheduler work.", ["No.", "No.", "No."]],
    ["Parallelism means?", ["Running at the same instant on multiple cores", "Taking turns only", "Running in order", "Sleeping"], "Truly simultaneous.", ["That is concurrency.", "No.", "No."]],
    ["Which is heavier to create?", ["Process", "Thread", "Same", "Neither costs"], "Own memory.", ["Lighter.", "No.", "Both cost."]]
  ],
  outputs: [["One core runs two threads. Parallel?", `1 CPU core, 2 threads`, "No, concurrent by taking turns."], ["One process crashes. Another separate process?", `process A dies`, "Keeps running."]],
  exercise: { task: "State two differences between process and thread.", start: ``, checks: [[/memory/i, "Memory"], [/(light|heavy|cost|faster to create)/i, "Cost"]], solution: `A process has its own memory; threads share it.\nThreads are lighter to create than processes.` },
  scenario: ["The UI freezes during a heavy calculation in a web page.", "It blocks the main thread; move it to a Web Worker."],
  qa: { Beginner: [["★ Process vs thread?", "Own memory against shared memory."]], Intermediate: [["★ Concurrency vs parallelism?", "Interleaving against simultaneous."]], Advanced: [["What is inter-process communication?", "Pipes, sockets, shared memory, messages."]] },
  summary: ["Process isolated.", "Threads share.", "States.", "Switching costs."]
},
{
  id: "os.scheduling", title: "CPU scheduling",
  simple: ["The scheduler decides which ready process runs next."],
  subtopics: [
    ["Algorithms", ["FCFS.", "Shortest job first.", "Round robin with a time slice.", "Priority."], `RR: A B C A B C`],
    ["Measures", ["Waiting time, turnaround, response."], `turnaround = finish - arrival`],
    ["Issues", ["Starvation; fix with ageing.", "Preemptive vs not."], `old jobs gain priority`]
  ],
  why: "Affects responsiveness and fairness.",
  analogy: "Deciding the order of customers at one counter.",
  syntax: `ready queue → CPU`,
  examples: [["FCFS", `jobs 5,1,1 → waits 0,5,6`, "Long job delays others."], ["SJF", `jobs 1,1,5 → waits 0,1,2`, "Less waiting."]],
  mistakes: ["Confusing turnaround and waiting.", "Ignoring arrival time.", "Saying SJF has no downside.", "Too small a time slice."],
  quiz: [
    ["Round robin gives each process?", ["A fixed time slice", "All the time", "Priority only", "No CPU"], "Fair turns.", ["That is non-preemptive.", "No.", "No."]],
    ["SJF can cause?", ["Starvation of long jobs", "Deadlock always", "Memory leak", "Paging"], "Short jobs keep arriving.", ["No.", "No.", "No."]],
    ["Ageing fixes?", ["Starvation", "Fragmentation", "Thrashing", "Syntax errors"], "Raise priority over time.", ["Memory issue.", "Memory issue.", "No."]],
    ["Preemptive means?", ["The CPU can be taken away", "Jobs never stop", "Only one process", "No queue"], "Interruptible.", ["No.", "No.", "No."]],
    ["Very tiny time slice leads to?", ["Too many context switches", "No switching", "Deadlock", "Faster work always"], "Overhead.", ["Opposite.", "No.", "No."]]
  ],
  outputs: [["FCFS burst 4,2. Waiting of second?", `P1=4, P2=2`, "4."], ["RR slice 2, bursts 3 and 2. Order?", `P1=3, P2=2`, "P1, P2, P1."]],
  exercise: { task: "Jobs 6, 2, 1 arrive together. Write the SJF order.", start: ``, checks: [[/1\D+2\D+6/, "Shortest first"]], solution: `1, 2, 6` },
  scenario: ["One long task makes all others slow.", "Preemption or splitting the work into smaller parts."],
  qa: { Beginner: [["★ What is scheduling?", "Choosing which process gets the CPU."]], Intermediate: [["★ Preemptive vs non-preemptive?", "Can be interrupted against runs until done or blocked."]], Advanced: [["What do real OSes use?", "Priority-based multilevel queues or fair schedulers."]] },
  summary: ["FCFS, SJF, RR, priority.", "Starvation and ageing.", "Slice size matters."]
},
{
  id: "os.sync", title: "Synchronisation and deadlock",
  simple: ["When threads share data, only one should change it at a time; careless locking can freeze everyone."],
  subtopics: [
    ["Race condition", ["Result depends on timing."], `count++ from two threads`],
    ["Tools", ["Mutex: one holder.", "Semaphore: N permits."], `lock(); critical section; unlock();`],
    ["Deadlock conditions", ["Mutual exclusion, hold and wait, no preemption, circular wait."], `break any one`]
  ],
  why: "These bugs appear rarely and are hard to find.",
  analogy: "Two people each holding one chopstick and waiting for the other.",
  syntax: `acquire → use → release`,
  examples: [["Race", `both read 5, both write 6`, "Should be 7."], ["Semaphore", `3 printers → semaphore(3)`, "Three at once."]],
  mistakes: ["Not releasing on errors.", "Confusing mutex with semaphore.", "Locks taken in different orders.", "Huge critical sections."],
  quiz: [
    ["A critical section is?", ["Code using shared data", "The main function", "A comment", "Error handling"], "Needs protection.", ["No.", "No.", "No."]],
    ["A mutex allows how many holders?", ["One", "Two", "Unlimited", "Zero"], "Exclusive.", ["No.", "No.", "No."]],
    ["Which is NOT a deadlock condition?", ["Preemption of resources", "Circular wait", "Hold and wait", "Mutual exclusion"], "The condition is NO preemption.", ["Is one.", "Is one.", "Is one."]],
    ["A counting semaphore suits?", ["A pool of N resources", "One private variable", "Sorting", "Paging"], "N permits.", ["Mutex.", "No.", "No."]],
    ["A race condition means?", ["Outcome depends on timing", "The fastest CPU wins", "A speed test", "A deadlock"], "Unpredictable.", ["No.", "No.", "Different."]]
  ],
  outputs: [["Two threads do x++ without lock 1000 times each. x?", `x = 0`, "Possibly less than 2000."], ["A locks 1 then 2, B locks 2 then 1. Risk?", `lock order`, "Deadlock."]],
  exercise: { task: "Name the four deadlock conditions.", start: ``, checks: [[/mutual exclusion/i, "Mutual exclusion"], [/hold and wait/i, "Hold and wait"], [/no preemption/i, "No preemption"], [/circular wait/i, "Circular wait"]], solution: `mutual exclusion, hold and wait, no preemption, circular wait` },
  scenario: ["The app sometimes freezes under load.", "Check lock order and timeouts; capture thread dumps."],
  qa: { Beginner: [["★ What is a deadlock?", "Processes waiting on each other forever."]], Intermediate: [["★ Mutex vs semaphore?", "One owner against a count of permits."]], Advanced: [["How do you prevent deadlock?", "Order resources or use timeouts."]] },
  summary: ["Protect shared data.", "Mutex, semaphore.", "Four conditions."]
},
{
  id: "os.memory", title: "Memory management",
  simple: ["The OS gives each process memory and can use disk when RAM is full."],
  subtopics: [
    ["Stack and heap", ["Stack: calls and locals.", "Heap: objects."], `const o = {};  // object on the heap`],
    ["Virtual memory and paging", ["Each process sees its own space.", "Pages moved between RAM and disk.", "Page fault: page not in RAM."], `page → frame`],
    ["Trouble", ["Thrashing: constant swapping.", "Fragmentation.", "Memory leaks."], `listeners never removed`],
    ["Page replacement", ["FIFO, LRU, optimal."], `LRU evicts least recently used`]
  ],
  why: "Explains slowness and crashes.",
  analogy: "A small desk (RAM) and a big cupboard (disk).",
  syntax: `virtual address → page table → frame`,
  examples: [["Leak in JS", `setInterval(add, 100); // never cleared`, "Memory grows."], ["Garbage collection", `unreachable objects are freed`, "Automatic in JavaScript."]],
  mistakes: ["Saying virtual memory is extra RAM.", "Thinking GC prevents all leaks.", "Mixing stack and heap.", "Ignoring caches held forever."],
  quiz: [
    ["A page fault means?", ["The needed page is not in RAM", "The disk is broken", "A syntax error", "Full CPU"], "Load it.", ["No.", "No.", "No."]],
    ["Thrashing is?", ["Too much swapping, little work", "Fast paging", "Disk cleanup", "A sort"], "Not enough RAM.", ["No.", "No.", "No."]],
    ["LRU removes?", ["The least recently used page", "The newest", "The biggest", "A random one"], "Uses history.", ["No.", "No.", "No."]],
    ["Local variables usually live on the?", ["Stack", "Heap only", "Disk", "Network"], "Per call.", ["Objects do.", "No.", "No."]],
    ["A memory leak is?", ["Memory that is never released", "Memory sent online", "A small RAM", "A crash log"], "Still referenced.", ["No.", "No.", "No."]]
  ],
  outputs: [["An object with no references left?", `let a = {}; a = null;`, "Can be garbage collected."], ["Recursion without end fills?", `function f(){ f(); }`, "The stack."]],
  exercise: { task: "Fix this leak by clearing the timer.", start: `const id = setInterval(tick, 1000);`, checks: [[/clearInterval\(\s*id\s*\)/, "Clears the timer"]], solution: `const id = setInterval(tick, 1000);\n// later, when done\nclearInterval(id);` },
  scenario: ["A server's memory grows until it restarts.", "Look for caches, listeners or timers without cleanup; take heap snapshots."],
  qa: { Beginner: [["★ Stack vs heap?", "Call data against dynamic objects."]], Intermediate: [["★ What is virtual memory?", "An address space per process backed by RAM and disk."]], Advanced: [["Paging vs segmentation?", "Fixed-size pages against logical variable segments."]] },
  summary: ["Stack and heap.", "Paging.", "Thrashing.", "Leaks."]
}]});
