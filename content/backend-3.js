// Backend Level 3: MongoDB
LEVELS.push({ subject: "backend", level: 3, name: "MongoDB", topics: [
{
  id: "backend.mongodb", title: "MongoDB: collections and documents",
  simple: ["MongoDB is a NoSQL database that stores JSON-like documents in collections."],
  subtopics: [
    ["Structure", ["database → collections → documents → fields.", "_id is unique and automatic.", "Stored as BSON (binary JSON)."], `{ _id: ObjectId("..."), name: "S", skills: ["sql"] }`],
    ["SQL words", ["table = collection, row = document, column = field, join = $lookup."], `users collection`],
    ["Flexible schema", ["Documents may differ.", "Still design and validate."], `{ name: "A" }  { name: "B", age: 20 }`]
  ],
  why: "Data shaped like objects maps naturally and can change easily.",
  analogy: "A folder of forms where each form may have extra fields.",
  syntax: `db.users.insertOne({ name: "S" })`,
  examples: [["Embedded data", `{ name: "S", address: { city: "Pune" } }`, "Read in one go."], ["Referenced data", `{ title: "Order", userId: ObjectId("...") }`, "Points to another document."]],
  mistakes: ["No schema planning.", "Huge unbounded arrays.", "Database open to the internet without auth.", "Assuming no transactions exist."],
  oldQuiz: [15],
  quiz: [
    ["A MongoDB row is called?", ["Document", "Collection", "Table", "Field"], "A JSON-like record.", ["Group of documents.", "SQL word.", "A column."]],
    ["Which is added automatically?", ["_id", "createdAt", "version", "name"], "Primary key.", ["Needs timestamps.", "Mongoose adds __v.", "You add it."]],
    ["Document size limit?", ["16 MB", "1 KB", "1 GB", "Unlimited"], "Hence no endless arrays.", ["Far bigger.", "Smaller.", "There is a limit."]],
    ["MongoDB is?", ["A document database", "A relational database", "A key-value cache only", "A file server"], "NoSQL.", ["No.", "That is like Redis.", "No."]],
    ["Choose SQL instead when?", ["Data is strongly relational and needs strict consistency", "Data is flexible JSON", "You like braces", "There is one collection"], "Joins and constraints.", ["Mongo fits.", "Not a reason.", "Not a reason."]]
  ],
  outputs: [["Two inserts without _id: same _id?", `insertOne({}); insertOne({})`, "No, each gets a new ObjectId."], ["Can one collection hold different shapes?", `{a:1} and {b:2}`, "Yes."]],
  exercise: { task: "Write a product document with name, price, tags array and nested stock.", start: ``, checks: [[/name\s*:/, "name"], [/price\s*:\s*\d/, "price"], [/tags\s*:\s*\[/, "tags array"], [/stock\s*:\s*\{/, "nested object"]], solution: `{ name: "Pen", price: 10, tags: ["blue"], stock: { qty: 5 } }` },
  scenario: ["Comments are stored inside posts and some posts have 50,000. Problem?", "The document grows toward the limit and loads slowly. Move comments to their own collection."],
  qa: { Beginner: [["★ SQL vs MongoDB?", "Tables with fixed schema and joins against flexible documents."]], Intermediate: [["What is BSON?", "Binary JSON with extra types such as dates and ObjectId."]], Advanced: [["What are replica sets and sharding?", "Copies for availability; splitting data across servers for scale."]] },
  summary: ["Collections of documents.", "_id automatic.", "Flexible, still design.", "16MB limit."]
},
{
  id: "backend.mongocrud", title: "MongoDB CRUD queries",
  simple: ["Queries are objects describing what to match and what to change."],
  subtopics: [
    ["Create and read", ["insertOne/Many, find, findOne."], `db.users.insertOne({ name: "S", age: 20 })\ndb.users.find({ age: { $gte: 18 } })`],
    ["Operators", ["$eq $ne $gt $lt $in $or $and.", "Projection picks fields."], `find({ city: { $in: ["Pune", "Delhi"] } }, { name: 1, _id: 0 })`],
    ["Update and delete", ["$set, $inc, $push, $pull.", "updateOne/Many, deleteOne/Many."], `updateOne({ _id }, { $set: { age: 21 }, $inc: { visits: 1 } })`],
    ["Sort and page", ["sort, limit, skip."], `find().sort({ price: -1 }).limit(5)`]
  ],
  why: "This is how your API talks to the database.",
  analogy: "Filling a search form and saying what to edit.",
  syntax: `collection.find(filter, projection)`,
  examples: [["Cheapest three", `db.items.find().sort({ price: 1 }).limit(3)`, "1 ascending."], ["Add a tag", `db.items.updateOne({ name: "Pen" }, { $push: { tags: "new" } })`, "Appends to an array."]],
  mistakes: ["Updating without $set (replaceOne replaces the whole document).", "deleteMany with an empty filter.", "Passing raw user objects into queries.", "Large skip for paging."],
  quiz: [
    ["Which increments a number?", ["$inc", "$set", "$push", "$gt"], "Atomic add.", ["Assigns.", "Array add.", "Comparison."]],
    ["deleteMany({}) does?", ["Deletes all documents", "Deletes nothing", "Deletes one", "Errors"], "Empty filter matches all.", ["Dangerous.", "That is deleteOne.", "It runs."]],
    ["sort({ date: -1 }) is?", ["Newest first", "Oldest first", "Random", "By name"], "Descending.", ["That is 1.", "No.", "No."]],
    ["find vs findOne?", ["Many results (cursor) vs a single document", "Same", "findOne writes", "find is only for ids"], "Return type differs.", ["Different.", "Reads.", "No."]],
    ["Projection { name: 1 } returns?", ["name and _id", "Only name always", "Everything", "Only _id"], "_id unless excluded.", ["Exclude _id explicitly.", "No.", "No."]]
  ],
  outputs: [["Matches?", `find({ age: { $gt: 18 } })  // ages 17, 18, 19`, "Only 19."], ["Result?", `updateOne({ n: 1 }, { $inc: { c: 2 } })  // c was 3`, "c is 5."]],
  exercise: { task: "Find products under 100 and sort by price ascending.", start: ``, checks: [[/find\(/, "find"], [/\$lt\s*:\s*100/, "Under 100"], [/sort\(\s*\{\s*price\s*:\s*1/, "Ascending"]], solution: `db.products.find({ price: { $lt: 100 } }).sort({ price: 1 })` },
  scenario: ["Login query accepts {\"password\": {\"$ne\": null}}. What is this?", "NoSQL injection. Validate that inputs are strings."],
  qa: { Beginner: [["★ How do you query in MongoDB?", "find with a filter object."]], Intermediate: [["★ updateOne vs replaceOne?", "Operators change fields; replace swaps the document."]], Advanced: [["Why are atomic operators useful?", "They avoid read-modify-write races."]] },
  summary: ["Filter objects.", "Operators with $.", "Careful with empty filters.", "Atomic updates."]
},
{
  id: "backend.indexes", title: "Indexes and aggregation",
  simple: ["An index helps find documents without scanning all. Aggregation processes documents through stages to produce summaries."],
  subtopics: [
    ["Indexes", ["createIndex on searched fields.", "unique index prevents duplicates.", "Compound index order matters.", "explain() shows usage."], `db.users.createIndex({ email: 1 }, { unique: true })`],
    ["Aggregation stages", ["$match, $group, $sort, $project, $limit, $lookup."], `db.orders.aggregate([\n  { $match: { status: "paid" } },\n  { $group: { _id: "$userId", total: { $sum: "$amount" } } },\n  { $sort: { total: -1 } }\n])`],
    ["Cost", ["Indexes use space and slow writes."], `index what you query`]
  ],
  why: "Speed and reports.",
  analogy: "A book's index against reading every page; an assembly line for aggregation.",
  syntax: `aggregate([ {stage1}, {stage2} ])`,
  examples: [["Count by city", `db.users.aggregate([{ $group: { _id: "$city", n: { $sum: 1 } } }])`, "Like GROUP BY."], ["Join", `{ $lookup: { from: "users", localField: "userId", foreignField: "_id", as: "user" } }`, "Adds matching users."]],
  mistakes: ["Indexing every field.", "$match late in the pipeline.", "No index on email lookups.", "Not checking explain()."],
  oldQuiz: [16],
  quiz: [
    ["$group is like SQL?", ["GROUP BY", "WHERE", "ORDER BY", "JOIN"], "Grouping.", ["$match.", "$sort.", "$lookup."]],
    ["Best place for $match?", ["Early", "Last", "After $sort always", "Never"], "Less data and can use indexes.", ["Wasteful.", "No.", "It is important."]],
    ["A unique index on email?", ["Rejects duplicate emails", "Encrypts emails", "Sorts users", "Validates format"], "Enforced by the database.", ["No.", "Not its purpose.", "Separate validation."]],
    ["{ $sum: 1 } counts?", ["Documents in each group", "The value 1 only", "Fields", "Indexes"], "Adds one per document.", ["Accumulates.", "No.", "No."]],
    ["A query without a useful index?", ["Scans the collection", "Fails", "Returns nothing", "Creates one"], "COLLSCAN.", ["It works slowly.", "No.", "Not automatic."]]
  ],
  outputs: [["Orders 10, 20 (user A), 5 (user B). Totals?", `{ $group: { _id: "$user", t: { $sum: "$amt" } } }`, "A: 30, B: 5."], ["Insert a duplicate email with unique index?", `insertOne({email:"a@b.com"}) // exists`, "E11000 duplicate key error."]],
  exercise: { task: "Total sales per product, highest first.", start: ``, checks: [[/\$group/, "group"], [/\$sum\s*:\s*["']\$amount["']/, "sum amount"], [/\$sort\s*:\s*\{\s*total\s*:\s*-1/, "sorted"]], solution: `db.sales.aggregate([\n  { $group: { _id: "$product", total: { $sum: "$amount" } } },\n  { $sort: { total: -1 } }\n])` },
  scenario: ["A search by email takes 2 seconds with a million users. Fix?", "Index email (unique) and confirm with explain()."],
  qa: { Beginner: [["★ What is an index?", "A structure that speeds up lookups."]], Intermediate: [["★ What is aggregation?", "A pipeline that transforms and summarises documents."]], Advanced: [["What is a covered query?", "Answered from the index alone."]] },
  summary: ["Index searched fields.", "Unique constraints.", "Pipeline stages.", "Match early."]
},
{
  id: "backend.mongoose", title: "Mongoose: schemas, validation and populate",
  simple: ["Mongoose adds schemas, validation and helpers on top of MongoDB in Node."],
  subtopics: [
    ["Schema and model", ["Types, required, default, unique, enum, min, maxlength."], `const userSchema = new mongoose.Schema({\n  name: { type: String, required: true, trim: true },\n  email: { type: String, required: true, unique: true },\n  role: { type: String, enum: ["user","admin"], default: "user" }\n}, { timestamps: true });\nconst User = mongoose.model("User", userSchema);`],
    ["populate", ["Replaces a referenced id with the document."], `const posts = await Post.find().populate("author", "name");`],
    ["Embed or reference", ["Embed: read together, small, owned.", "Reference: shared or growing."], `author: { type: mongoose.Schema.Types.ObjectId, ref: "User" }`],
    ["Hooks and lean", ["pre save for hashing.", "lean() returns plain objects, faster."], `userSchema.pre("save", async function () { });`]
  ],
  why: "Keeps data consistent in a flexible database.",
  analogy: "A form with required fields before filing.",
  syntax: `new Schema(fields, options); model(name, schema)`,
  examples: [["Validation error", `try { await User.create({}); }\ncatch (e) { if (e.name === "ValidationError") res.status(400).json(e.errors); }`, "Missing required fields."], ["Reference and populate", `const order = await Order.findById(id).populate("user");\norder.user.name;`, "Full user object."]],
  mistakes: ["Treating unique as a validator (it is an index).", "Forgetting await.", "Populating everything.", "Arrow function in hooks that need this."],
  oldQuiz: [17], oldWritten: [6],
  quiz: [
    ["populate does?", ["Replaces ids with referenced documents", "Inserts test data", "Creates indexes", "Validates"], "Like a join in app code.", ["Seeding.", "No.", "No."]],
    ["timestamps: true adds?", ["createdAt and updatedAt", "_id", "A clock", "A version only"], "Automatic dates.", ["Already there.", "No.", "No."]],
    ["enum restricts?", ["Allowed values", "Length", "Type to number", "Access"], "One of the list.", ["maxlength.", "type.", "No."]],
    ["lean() gives?", ["Plain objects without document methods", "Fewer fields", "Cached data", "Encrypted data"], "Lighter reads.", ["select does.", "No.", "No."]],
    ["unique: true is?", ["An index option, not a validator", "A normal validator", "A type", "Ignored"], "Error is E11000.", ["Different error.", "No.", "It builds an index."]]
  ],
  outputs: [["Result?", `await User.create({ email: "a@b.com" }) // name required`, "ValidationError."], ["role value when omitted?", `await User.create({ name: "S", email: "s@x.com" })`, "\"user\" (the default)."]],
  exercise: { task: "Define a Post schema with required title and an author reference to User.", start: ``, checks: [[/new\s+(mongoose\.)?Schema/, "Schema"], [/title\s*:\s*\{[^}]*required\s*:\s*true/, "Required title"], [/ref\s*:\s*["']User["']/, "ref User"]], solution: `const postSchema = new mongoose.Schema({\n  title: { type: String, required: true },\n  author: { type: mongoose.Schema.Types.ObjectId, ref: "User" }\n});` },
  scenario: ["A list page is slow because of many populate calls. Options?", "Select only needed fields, paginate, use lean, denormalise small fields or aggregate."],
  qa: { Beginner: [["★ What is Mongoose?", "An ODM for MongoDB in Node."]], Intermediate: [["★ Schema vs model?", "Shape and rules against the object used to query."], ["★ When embed or reference?", "Embed small data read together; reference shared or large data."]], Advanced: [["What is the N+1 problem?", "One query for a list and one per item; batch instead."]] },
  summary: ["Schema defines rules.", "Model queries.", "populate references.", "unique is an index."]
}]});

Object.assign(WRONG_NOTES, {
  "backend-15": ["A row is a document.", "A schema describes shape.", "An index speeds search."],
  "backend-16": ["Reads get faster.", "Sorting improves.", "No data is lost."],
  "backend-17": ["Unbounded growth hits limits.", "Shared data should be referenced.", "Embedding is often right."]
});
