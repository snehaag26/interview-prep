// Extra modules. Their lessons live in content/extra-*.js.
for (const [id, name, icon, about] of [
  ["project", "Project questions", "💼", "Explain what you built"],
  ["resume", "Resume", "📄", "Get the call"],
  ["hr", "HR round", "💬", "Talk about yourself"],
  ["oop", "OOP", "🧩", "Classes and objects"],
  ["dbms", "DBMS", "🗄️", "How databases work"],
  ["os", "Operating systems", "💻", "Processes and memory"],
  ["networks", "Networks", "🌐", "How the web connects"],
  ["git", "Git and GitHub", "🌿", "Version control"],
  ["debug", "Debugging and DevTools", "🔍", "Find and fix bugs"],
  ["testing", "Testing", "🧪", "Prove it works"],
  ["deploy", "Deployment", "🚀", "Put it online"]
]) TOPICS.push({ id, name, icon, about, lesson: [], quiz: [], written: [] });
