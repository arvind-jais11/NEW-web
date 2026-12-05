/* SkillBridge — Curated Career Tracks, 64 Technical MCQs, 48 Free Resources & Demo Data
 * HACK-NOVA 2026 | PS-HN-12: Digital Skill Assessment and Learning Recommendation Portal
 */

window.SKILLBRIDGE_DATA = {
  tracks: {
    aiml: {
      id: "aiml",
      name: "AI / ML Engineer",
      description: "Build intelligent models using Python, data preprocessing, machine learning algorithms, and SQL.",
      defaultTarget: 75,
      topics: [
        { id: "py_ml", name: "Python for AI & Data", target: 80 },
        { id: "ml_core", name: "Supervised & Unsupervised ML", target: 75 },
        { id: "dl_nlp", name: "Neural Networks & NLP", target: 70 },
        { id: "sql_data", name: "SQL & Data Handling", target: 75 }
      ]
    },
    fullstack: {
      id: "fullstack",
      name: "Full-Stack Web Developer",
      description: "Design responsive UIs, modern JavaScript frontends, REST APIs, and relational databases.",
      defaultTarget: 75,
      topics: [
        { id: "html_css", name: "HTML5 & Modern CSS", target: 80 },
        { id: "js_dom", name: "JavaScript & Async DOM", target: 75 },
        { id: "backend_api", name: "Node.js & REST APIs", target: 75 },
        { id: "web_db", name: "Databases & Security", target: 70 }
      ]
    },
    core_cs: {
      id: "core_cs",
      name: "Core CS & Software Engineer",
      description: "Master Data Structures, Algorithms, C++ OOP, Computer Networks, and DBMS fundamentals.",
      defaultTarget: 80,
      topics: [
        { id: "dsa", name: "Data Structures & Algorithms", target: 80 },
        { id: "oop", name: "OOP & C++ Foundations", target: 80 },
        { id: "cn", name: "Computer Networks", target: 75 },
        { id: "dbms", name: "DBMS & Normalization", target: 75 }
      ]
    },
    data_analyst: {
      id: "data_analyst",
      name: "Data Analyst",
      description: "Clean, query, analyze, and visualize business datasets using SQL, Pandas, and statistics.",
      defaultTarget: 75,
      topics: [
        { id: "stats", name: "Probability & Statistics", target: 75 },
        { id: "sql_ana", name: "Analytical SQL", target: 80 },
        { id: "pandas", name: "Pandas & Data Cleaning", target: 75 },
        { id: "viz", name: "Data Visualization & KPIs", target: 75 }
      ]
    }
  },

  questions: [
    // ================= TRACK 1: AI / ML ENGINEER =================
    // Topic: py_ml
    {
      id: "q_aiml_1", track: "aiml", topic: "py_ml", difficulty: "Easy", concept: "NumPy Broadcasting",
      question: "Why are NumPy vectorized operations significantly faster than standard Python for-loops on large arrays?",
      options: [
        "NumPy skips floating-point arithmetic precision",
        "NumPy executes element-wise operations in pre-compiled C loops over contiguous memory",
        "Python loops cannot process numerical arrays",
        "NumPy automatically runs every calculation on a GPU"
      ],
      answer: 1,
      explanation: "NumPy stores homogeneous data in contiguous memory blocks and delegates loops to optimized C routines, eliminating Python interpreter overhead."
    },
    {
      id: "q_aiml_2", track: "aiml", topic: "py_ml", difficulty: "Easy", concept: "Mutable Default Arguments",
      question: "What happens if you define `def add_item(x, items=[]): items.append(x); return items` in Python and call it twice without passing `items`?",
      options: [
        "Each call returns a fresh single-element list",
        "Python raises a SyntaxError",
        "Both calls mutate and share the same default list created at function definition time",
        "The second call returns None"
      ],
      answer: 2,
      explanation: "Default parameter values in Python are evaluated once when the function is defined, not on each call. Use `items=None` instead."
    },
    {
      id: "q_aiml_3", track: "aiml", topic: "py_ml", difficulty: "Medium", concept: "Pandas Data Filtering",
      question: "Which Pandas method selects rows and columns strictly by integer position rather than label?",
      options: ["df.loc[]", "df.iloc[]", "df.at[]", "df.query()"],
      answer: 1,
      explanation: "`df.iloc[]` performs integer-location based indexing, whereas `df.loc[]` indexes by row/column labels."
    },
    {
      id: "q_aiml_4", track: "aiml", topic: "py_ml", difficulty: "Hard", concept: "Data Leakage in Pipelines",
      question: "Why should `StandardScaler().fit()` be called only on the training split and not the full dataset before `train_test_split`?",
      options: [
        "Fitting on the full dataset causes a MemoryError",
        "Fitting on the full dataset leaks test set mean/variance into training, inflating evaluation scores",
        "StandardScaler only works on 80% of rows",
        "Test sets should never be scaled at all"
      ],
      answer: 1,
      explanation: "Computing scaling parameters across test data causes data leakage. Fit on `X_train` and apply `.transform()` to both `X_train` and `X_test`."
    },

    // Topic: ml_core
    {
      id: "q_aiml_5", track: "aiml", topic: "ml_core", difficulty: "Easy", concept: "Overfitting",
      question: "A decision tree achieves 99% accuracy on training data but 62% on validation data. What is the primary issue?",
      options: ["Underfitting", "Overfitting (high variance)", "Class balance", "Feature scaling"],
      answer: 1,
      explanation: "A large gap between high training accuracy and poor validation accuracy indicates overfitting—the model memorized noise."
    },
    {
      id: "q_aiml_6", track: "aiml", topic: "ml_core", difficulty: "Medium", concept: "Imbalanced Classification Metrics",
      question: "For a rare fraud detection task where only 1% of transactions are fraudulent, which metric is LEAST informative on its own?",
      options: ["Precision", "Recall", "F1-Score", "Raw Accuracy"],
      answer: 3,
      explanation: "Predicting 'Not Fraud' for every transaction yields 99% accuracy while catching 0% of actual fraud. Precision, Recall, F1, and PR-AUC are far better."
    },
    {
      id: "q_aiml_7", track: "aiml", topic: "ml_core", difficulty: "Medium", concept: "Regularization",
      question: "How does L1 (Lasso) regularization differ from L2 (Ridge) regularization?",
      options: [
        "L1 can drive unimportant feature weights exactly to zero, performing feature selection",
        "L2 removes features completely while L1 never changes weights",
        "L1 is only for clustering algorithms",
        "L2 increases model variance intentionally"
      ],
      answer: 0,
      explanation: "The L1 penalty (sum of absolute weights) produces sparse solutions where irrelevant coefficients become 0."
    },
    {
      id: "q_aiml_8", track: "aiml", topic: "ml_core", difficulty: "Hard", concept: "Bias-Variance Tradeoff",
      question: "In Random Forests, averaging predictions across many deep trees trained on bootstrapped samples primarily reduces:",
      options: ["Bias", "Variance", "Input dimensionality", "Training dataset size"],
      answer: 1,
      explanation: "Bagging (bootstrap aggregating) combines high-variance learners (deep trees) to substantially lower overall variance without greatly increasing bias."
    },

    // Topic: dl_nlp
    {
      id: "q_aiml_9", track: "aiml", topic: "dl_nlp", difficulty: "Easy", concept: "Activation Functions",
      question: "Why do neural networks use non-linear activation functions like ReLU between hidden layers?",
      options: [
        "To make weights positive",
        "Without non-linearity, stacking linear layers collapses into a single linear transformation",
        "To replace gradient descent",
        "To reduce input image resolution"
      ],
      answer: 1,
      explanation: "A composition of linear functions is still linear; non-linear activations allow networks to approximate complex non-linear decision boundaries."
    },
    {
      id: "q_aiml_10", track: "aiml", topic: "dl_nlp", difficulty: "Medium", concept: "TF-IDF Vectorization",
      question: "In NLP, what does a high TF-IDF score for a word in a specific document signify?",
      options: [
        "The word appears frequently in every document in the corpus",
        "The word is frequent in that document but rare across the rest of the corpus",
        "The word is a stopword like 'the' or 'is'",
        "The word has the longest character length"
      ],
      answer: 1,
      explanation: "TF-IDF weights terms highly when they occur often in a document (high TF) while appearing in few other documents (high IDF)."
    },
    {
      id: "q_aiml_11", track: "aiml", topic: "dl_nlp", difficulty: "Medium", concept: "Backpropagation",
      question: "Which calculus rule is the mathematical backbone of backpropagation in neural networks?",
      options: ["L'Hôpital's Rule", "Chain Rule", "Integration by Parts", "Simpson's Rule"],
      answer: 1,
      explanation: "Backpropagation recursively applies the chain rule from the output loss back to earlier layers to compute gradients with respect to each weight."
    },
    {
      id: "q_aiml_12", track: "aiml", topic: "dl_nlp", difficulty: "Hard", concept: "Self-Attention Mechanism",
      question: "What key advantage do Transformer self-attention layers have over traditional RNNs for long sequences?",
      options: [
        "They require zero matrix multiplications",
        "They directly relate any two token positions in O(1) sequential steps and parallelize across tokens",
        "They cannot handle positional information",
        "They eliminate the need for tokenization"
      ],
      answer: 1,
      explanation: "Self-attention attends across all tokens simultaneously, avoiding RNN sequential bottlenecks and mitigating long-range vanishing gradients."
    },

    // Topic: sql_data
    {
      id: "q_aiml_13", track: "aiml", topic: "sql_data", difficulty: "Easy", concept: "SQL Joins",
      question: "Which SQL join returns all rows from the left table and matched rows from the right table (with NULLs when unmatched)?",
      options: ["INNER JOIN", "LEFT JOIN", "RIGHT JOIN", "CROSS JOIN"],
      answer: 1,
      explanation: "LEFT JOIN preserves every row from the left table and fills unmatched right-table columns with NULL."
    },
    {
      id: "q_aiml_14", track: "aiml", topic: "sql_data", difficulty: "Medium", concept: "WHERE vs HAVING",
      question: "When should you use `HAVING` instead of `WHERE` in a SQL query?",
      options: [
        "To filter rows before grouping",
        "To filter aggregated group results after `GROUP BY`",
        "To sort rows alphabetically",
        "To rename output columns"
      ],
      answer: 1,
      explanation: "`WHERE` filters individual rows before aggregation; `HAVING` filters groups created by `GROUP BY` using aggregate functions like `COUNT()` or `AVG()`."
    },
    {
      id: "q_aiml_15", track: "aiml", topic: "sql_data", difficulty: "Medium", concept: "Missing Value Imputation",
      question: "For a numeric feature with heavy right-skewed outliers, which imputation statistic is generally more robust for missing values?",
      options: ["Mean", "Median", "Maximum value", "Standard deviation"],
      answer: 1,
      explanation: "The median is resistant to extreme outliers, whereas the mean is pulled heavily toward the skewed tail."
    },
    {
      id: "q_aiml_16", track: "aiml", topic: "sql_data", difficulty: "Hard", concept: "Window Functions",
      question: "How does a SQL window function (`OVER (PARTITION BY ...)`) differ from `GROUP BY`?",
      options: [
        "Window functions collapse rows into one row per group",
        "Window functions compute aggregates across partitions while preserving each individual row",
        "Window functions only work on primary keys",
        "GROUP BY cannot be used with COUNT"
      ],
      answer: 1,
      explanation: "Window functions calculate running totals, ranks, or partition averages without collapsing the row-level granularity of the result set."
    },

    // ================= TRACK 2: FULL-STACK WEB DEVELOPER =================
    // Topic: html_css
    {
      id: "q_web_1", track: "fullstack", topic: "html_css", difficulty: "Easy", concept: "Semantic HTML",
      question: "Why should `<nav>`, `<main>`, and `<article>` be preferred over generic `<div>` elements?",
      options: [
        "They automatically add Bootstrap styles",
        "They improve accessibility for screen readers and clarity for search engines",
        "Browsers no longer support <div>",
        "They execute JavaScript faster"
      ],
      answer: 1,
      explanation: "Semantic HTML conveys structural meaning to assistive technologies (screen readers), crawlers, and developers."
    },
    {
      id: "q_web_2", track: "fullstack", topic: "html_css", difficulty: "Easy", concept: "CSS Box Model",
      question: "What does `box-sizing: border-box;` change about an element's declared `width`?",
      options: [
        "It excludes borders and padding from the width",
        "It includes padding and border inside the declared width and height",
        "It collapses margins to zero",
        "It converts inline elements to flex containers"
      ],
      answer: 1,
      explanation: "With `border-box`, padding and borders are included within the specified width/height, preventing unexpected layout overflow."
    },
    {
      id: "q_web_3", track: "fullstack", topic: "html_css", difficulty: "Medium", concept: "Flexbox vs Grid",
      question: "When is CSS Grid generally a better layout choice than Flexbox?",
      options: [
        "Aligning items along a single horizontal row",
        "Building two-dimensional layouts controlling both rows and columns simultaneously",
        "Styling font colors",
        "Animating SVG stroke widths"
      ],
      answer: 1,
      explanation: "Flexbox is designed for 1D flow (row or column), while CSS Grid excels at 2D page and card layouts."
    },
    {
      id: "q_web_4", track: "fullstack", topic: "html_css", difficulty: "Hard", concept: "CSS Specificity",
      question: "Which CSS selector has the highest specificity?",
      options: [".card .title", "div > h2.title", "#hero .title", "header nav ul li a"],
      answer: 2,
      explanation: "An ID selector (`#hero`) carries specificity weight (1,0,0), outranking any number of class or element selectors."
    },

    // Topic: js_dom
    {
      id: "q_web_5", track: "fullstack", topic: "js_dom", difficulty: "Easy", concept: "Strict Equality",
      question: "What is the result of `0 === '0'` in JavaScript?",
      options: ["true", "false", "undefined", "TypeError"],
      answer: 1,
      explanation: "`===` checks both value and type without coercion. A number (`0`) is not strictly equal to a string (`'0'`)."
    },
    {
      id: "q_web_6", track: "fullstack", topic: "js_dom", difficulty: "Medium", concept: "Event Delegation",
      question: "Why is event delegation useful when rendering a dynamic list of 500 buttons?",
      options: [
        "It disables event bubbling",
        "A single listener on a parent container handles clicks on child elements via event bubbling, saving memory",
        "It forces synchronous network requests",
        "It prevents CSS transitions"
      ],
      answer: 1,
      explanation: "Attaching one listener on the parent and inspecting `event.target` works for dynamically added items and reduces memory overhead."
    },
    {
      id: "q_web_7", track: "fullstack", topic: "js_dom", difficulty: "Medium", concept: "Async/Await & Promises",
      question: "What does `await` do inside an `async` function when given a Promise?",
      options: [
        "Blocks the entire browser UI thread until resolved",
        "Pauses execution of that async function until the Promise settles without blocking the main event loop",
        "Converts the Promise into a synchronous XMLHttpRequest",
        "Automatically retries failed requests three times"
      ],
      answer: 1,
      explanation: "`await` suspends only the enclosing `async` function and yields control back to the event loop while awaiting settlement."
    },
    {
      id: "q_web_8", track: "fullstack", topic: "js_dom", difficulty: "Hard", concept: "Closures",
      question: "What is a JavaScript closure?",
      options: [
        "A method to terminate the browser tab",
        "A function bundled with references to its lexical outer scope even after the outer function has returned",
        "A JSON serialization format",
        "A CSS rule that hides overflow"
      ],
      answer: 1,
      explanation: "Closures allow inner functions to retain access to variables from their enclosing lexical environment."
    },

    // Topic: backend_api
    {
      id: "q_web_9", track: "fullstack", topic: "backend_api", difficulty: "Easy", concept: "HTTP Status Codes",
      question: "Which HTTP status code best indicates that a new resource was successfully created by a POST request?",
      options: ["200 OK", "201 Created", "204 No Content", "304 Not Modified"],
      answer: 1,
      explanation: "`201 Created` specifically confirms successful creation of a new resource."
    },
    {
      id: "q_web_10", track: "fullstack", topic: "backend_api", difficulty: "Medium", concept: "REST Idempotency",
      question: "Which HTTP method is defined as idempotent, meaning repeating the exact same request produces the same server state?",
      options: ["POST", "PUT", "CONNECT", "None of them"],
      answer: 1,
      explanation: "`PUT` replaces a resource at a target URI, so sending the same PUT request multiple times leaves the resource in the same state."
    },
    {
      id: "q_web_11", track: "fullstack", topic: "backend_api", difficulty: "Medium", concept: "Express Middleware",
      question: "In Express.js, what happens if a custom middleware neither sends a response nor calls `next()`?",
      options: [
        "Express automatically sends 200 OK",
        "The request hangs until the client times out",
        "Express restarts the server",
        "The next route handler runs anyway"
      ],
      answer: 1,
      explanation: "Middleware must either terminate the request-response cycle or invoke `next()` to pass control along the pipeline."
    },
    {
      id: "q_web_12", track: "fullstack", topic: "backend_api", difficulty: "Hard", concept: "CORS Policy",
      question: "Which mechanism controls whether a browser allows frontend JavaScript on `https://app.example.com` to read responses from `https://api.other.com`?",
      options: ["DNSSEC", "CORS (Cross-Origin Resource Sharing) headers", "LocalStorage quota", "HTML doctype"],
      answer: 1,
      explanation: "Browsers enforce the Same-Origin Policy unless the API server explicitly permits the origin using `Access-Control-Allow-Origin` headers."
    },

    // Topic: web_db
    {
      id: "q_web_13", track: "fullstack", topic: "web_db", difficulty: "Easy", concept: "Password Storage",
      question: "How should user passwords be stored in a production web application database?",
      options: [
        "Plain text with HTTPS",
        "Base64 encoded",
        "Hashed with a slow salted algorithm like bcrypt or Argon2",
        "Encrypted with a hardcoded client-side key"
      ],
      answer: 2,
      explanation: "Salted adaptive hashing (bcrypt/Argon2) resists rainbow table and brute-force attacks even if the database leaks."
    },
    {
      id: "q_web_14", track: "fullstack", topic: "web_db", difficulty: "Medium", concept: "SQL Injection Prevention",
      question: "What is the most reliable defense against SQL Injection in backend queries?",
      options: [
        "Hiding SQL errors in CSS",
        "Using parameterized queries / prepared statements",
        "Removing spaces from user input",
        "Using GET instead of POST"
      ],
      answer: 1,
      explanation: "Parameterized queries separate SQL code from user data so input is never interpreted as executable SQL."
    },
    {
      id: "q_web_15", track: "fullstack", topic: "web_db", difficulty: "Medium", concept: "XSS Prevention",
      question: "Why is setting `element.textContent = userInput` safer than `element.innerHTML = userInput`?",
      options: [
        "textContent trims whitespace automatically",
        "textContent treats the input strictly as plain text, preventing injected `<script>` or event-handler HTML from executing",
        "innerHTML is deprecated in HTML5",
        "textContent encrypts strings"
      ],
      answer: 1,
      explanation: "Avoiding unescaped `innerHTML` prevents Cross-Site Scripting (XSS) payloads from being parsed as HTML/JS."
    },
    {
      id: "q_web_16", track: "fullstack", topic: "web_db", difficulty: "Hard", concept: "Database Indexing",
      question: "What is the primary trade-off of adding multiple B-Tree indexes to a heavily written database table?",
      options: [
        "SELECT queries become slower",
        "Read lookups become faster, but INSERT/UPDATE/DELETE operations incur extra write overhead and storage",
        "Foreign keys stop working",
        "Rows can no longer contain NULLs"
      ],
      answer: 1,
      explanation: "Every write must update the table plus all affected index structures, trading write speed and disk space for faster reads."
    },

    // ================= TRACK 3: CORE CS & SOFTWARE ENGINEER =================
    // Topic: dsa
    {
      id: "q_cs_1", track: "core_cs", topic: "dsa", difficulty: "Easy", concept: "Binary Search Complexity",
      question: "What is the worst-case time complexity of binary search on a sorted array of `n` elements?",
      options: ["O(1)", "O(log n)", "O(n)", "O(n log n)"],
      answer: 1,
      explanation: "Binary search halves the search space on every comparison, taking at most ⌈log₂(n)⌉ steps."
    },
    {
      id: "q_cs_2", track: "core_cs", topic: "dsa", difficulty: "Medium", concept: "Hash Table Collisions",
      question: "In open addressing hash tables, what issue causes long contiguous blocks of occupied slots during linear probing?",
      options: ["Primary clustering", "Stack overflow", "Deadlock", "Tree imbalance"],
      answer: 0,
      explanation: "Linear probing (`(h(k) + i) % m`) causes colliding keys to bunch into contiguous runs called primary clusters, degrading lookup performance."
    },
    {
      id: "q_cs_3", track: "core_cs", topic: "dsa", difficulty: "Medium", concept: "Tree Traversals",
      question: "Which traversal of a Binary Search Tree (BST) visits all node keys in non-decreasing sorted order?",
      options: ["Pre-order", "In-order", "Post-order", "Level-order (BFS)"],
      answer: 1,
      explanation: "In-order traversal (Left → Root → Right) visits smaller left-subtree keys before the root and larger right-subtree keys after."
    },
    {
      id: "q_cs_4", track: "core_cs", topic: "dsa", difficulty: "Hard", concept: "Heap Sort Complexity",
      question: "What are the worst-case time complexity and auxiliary space complexity of in-place Heap Sort?",
      options: [
        "O(n²) time, O(1) space",
        "O(n log n) time, O(1) auxiliary space",
        "O(n log n) time, O(n) space",
        "O(n) time, O(log n) space"
      ],
      answer: 1,
      explanation: "Building the heap takes O(n) and extracting `n` elements takes O(n log n) in-place using O(1) extra space."
    },

    // Topic: oop
    {
      id: "q_cs_5", track: "core_cs", topic: "oop", difficulty: "Easy", concept: "Encapsulation",
      question: "Which OOP principle bundles data members and methods inside a class while restricting direct external access via `private` modifiers?",
      options: ["Polymorphism", "Encapsulation", "Multiple Inheritance", "Operator Overloading"],
      answer: 1,
      explanation: "Encapsulation hides internal state and exposes controlled interfaces (getters/setters or domain methods)."
    },
    {
      id: "q_cs_6", track: "core_cs", topic: "oop", difficulty: "Medium", concept: "Runtime Polymorphism",
      question: "In C++, which keyword enables runtime polymorphism (dynamic dispatch) when calling an overridden method via a base-class pointer?",
      options: ["static", "virtual", "inline", "friend"],
      answer: 1,
      explanation: "Declaring a base method `virtual` routes calls through the object's vtable so the derived implementation runs at runtime."
    },
    {
      id: "q_cs_7", track: "core_cs", topic: "oop", difficulty: "Medium", concept: "Abstract Classes",
      question: "How is a pure virtual function declared in a C++ abstract class?",
      options: [
        "void draw() = null;",
        "virtual void draw() = 0;",
        "abstract void draw();",
        "pure void draw();"
      ],
      answer: 1,
      explanation: "`virtual void draw() = 0;` marks the function pure virtual, making the class abstract so it cannot be instantiated directly."
    },
    {
      id: "q_cs_8", track: "core_cs", topic: "oop", difficulty: "Hard", concept: "Virtual Destructors",
      question: "Why should a C++ base class with virtual functions also have a `virtual` destructor?",
      options: [
        "To make constructors run faster",
        "To ensure deleting a derived object through a base pointer invokes the derived destructor and avoids memory leaks",
        "To prevent inheritance",
        "To allow static variables in destructors"
      ],
      answer: 1,
      explanation: "Without a virtual destructor, `delete basePtr;` only executes the base destructor, leaking resources owned by the derived class."
    },

    // Topic: cn
    {
      id: "q_cs_9", track: "core_cs", topic: "cn", difficulty: "Easy", concept: "OSI Layer Devices",
      question: "At which OSI layer does a standard network Router primarily operate to forward IP packets across networks?",
      options: ["Layer 1 (Physical)", "Layer 2 (Data Link)", "Layer 3 (Network)", "Layer 7 (Application)"],
      answer: 2,
      explanation: "Routers inspect IP addresses and routing tables at Layer 3 (Network Layer), whereas switches operate primarily at Layer 2."
    },
    {
      id: "q_cs_10", track: "core_cs", topic: "cn", difficulty: "Medium", concept: "IP Subnetting",
      question: "How many usable host IPv4 addresses are available in a `/26` subnet?",
      options: ["64", "62", "30", "126"],
      answer: 1,
      explanation: "A `/26` leaves `32 - 26 = 6` host bits → `2⁶ = 64` total addresses, minus 2 (network & broadcast) = `62` usable hosts."
    },
    {
      id: "q_cs_11", track: "core_cs", topic: "cn", difficulty: "Medium", concept: "TCP vs UDP",
      question: "Which statement accurately describes TCP compared to UDP?",
      options: [
        "TCP is connectionless and offers no delivery guarantees",
        "TCP is connection-oriented with reliable ordered delivery, flow control, and congestion control",
        "UDP performs a three-way handshake before sending datagrams",
        "TCP cannot carry HTTP traffic"
      ],
      answer: 1,
      explanation: "TCP establishes a connection (SYN, SYN-ACK, ACK) and ensures reliable, ordered byte-stream delivery."
    },
    {
      id: "q_cs_12", track: "core_cs", topic: "cn", difficulty: "Hard", concept: "Host Bit Borrowing",
      question: "If you borrow 3 host bits from a `/24` IPv4 network to create equal-sized subnets, how many subnets are created and what is the new prefix?",
      options: [
        "6 subnets, /27",
        "8 subnets, /27",
        "8 subnets, /26",
        "4 subnets, /28"
      ],
      answer: 1,
      explanation: "Borrowing 3 bits yields `2³ = 8` subnets and extends the network mask from `/24` to `/27`."
    },

    // Topic: dbms
    {
      id: "q_cs_13", track: "core_cs", topic: "dbms", difficulty: "Easy", concept: "ACID Properties",
      question: "In database transactions, which ACID property guarantees that a transaction executes either completely or not at all?",
      options: ["Atomicity", "Consistency", "Isolation", "Durability"],
      answer: 0,
      explanation: "Atomicity ensures 'all-or-nothing' execution: if any step fails, the entire transaction rolls back."
    },
    {
      id: "q_cs_14", track: "core_cs", topic: "dbms", difficulty: "Medium", concept: "Normalization (2NF & 3NF)",
      question: "Third Normal Form (3NF) requires a relation to be in 2NF and have NO:",
      options: [
        "Primary keys",
        "Transitive dependencies of non-prime attributes on a candidate key",
        "Foreign keys",
        "Composite attributes"
      ],
      answer: 1,
      explanation: "3NF eliminates transitive dependencies (A → B → C where B is non-prime) to prevent update anomalies."
    },
    {
      id: "q_cs_15", track: "core_cs", topic: "dbms", difficulty: "Medium", concept: "Keys in DBMS",
      question: "What distinguishes a Primary Key from a Unique Key in most relational databases?",
      options: [
        "Primary Keys allow multiple NULL values",
        "A Primary Key does not allow NULLs and there is only one per table; Unique constraints can allow NULLs and multiple can exist",
        "Unique Keys cannot be indexed",
        "Primary Keys must always be integers"
      ],
      answer: 1,
      explanation: "Entity integrity mandates that Primary Key columns cannot be NULL and uniquely identify every tuple."
    },
    {
      id: "q_cs_16", track: "core_cs", topic: "dbms", difficulty: "Hard", concept: "Concurrency Control",
      question: "What anomaly occurs when Transaction T1 reads uncommitted data written by T2, and T2 later rolls back?",
      options: ["Lost Update", "Dirty Read", "Phantom Read", "Deadlock"],
      answer: 1,
      explanation: "Reading uncommitted changes from another active transaction is called a Dirty Read, prevented at `READ COMMITTED` or higher isolation."
    },

    // ================= TRACK 4: DATA ANALYST =================
    // Topic: stats
    {
      id: "q_da_1", track: "data_analyst", topic: "stats", difficulty: "Easy", concept: "Central Tendency",
      question: "A dataset of salaries is `[30k, 32k, 35k, 38k, 900k]`. Which measure best represents the typical salary?",
      options: ["Mean", "Median", "Range", "Variance"],
      answer: 1,
      explanation: "The extreme `900k` outlier inflates the mean to `207k`, while the median (`35k`) accurately reflects the center."
    },
    {
      id: "q_da_2", track: "data_analyst", topic: "stats", difficulty: "Medium", concept: "Correlation vs Causation",
      question: "If ice cream sales and swimming pool accidents have a Pearson correlation of `r = 0.85`, what can you conclude?",
      options: [
        "Eating ice cream causes accidents",
        "There is a strong positive linear association, likely driven by a confounding variable like summer heat",
        "85% of swimmers buy ice cream",
        "The relationship is inverse"
      ],
      answer: 1,
      explanation: "Correlation quantifies linear co-movement, not causation; a lurking variable (temperature) often drives both."
    },
    {
      id: "q_da_3", track: "data_analyst", topic: "stats", difficulty: "Medium", concept: "P-Value Interpretation",
      question: "In hypothesis testing with significance level `α = 0.05`, what does `p = 0.012` indicate?",
      options: [
        "There is a 98.8% chance the null hypothesis is true",
        "If the null hypothesis were true, observing results at least this extreme has probability 1.2%—so we reject H₀",
        "The effect size is necessarily huge",
        "The sample size is too small"
      ],
      answer: 1,
      explanation: "When `p < α`, the observed data is unlikely under the null hypothesis, leading us to reject H₀ (though practical effect size must still be checked)."
    },
    {
      id: "q_da_4", track: "data_analyst", topic: "stats", difficulty: "Hard", concept: "Interquartile Range",
      question: "Using the standard Tukey fence rule, a value is flagged as a potential upper outlier if it exceeds:",
      options: ["Mean + 1 SD", "Q3 + 1.5 × IQR", "Q1 + IQR", "Median × 2"],
      answer: 1,
      explanation: "Tukey's rule flags points below `Q1 - 1.5 × IQR` or above `Q3 + 1.5 × IQR` as potential outliers."
    },

    // Topic: sql_ana
    {
      id: "q_da_5", track: "data_analyst", topic: "sql_ana", difficulty: "Easy", concept: "COUNT(*) vs COUNT(col)",
      question: "How does `COUNT(email)` behave differently from `COUNT(*)` in SQL?",
      options: [
        "They always return identical values",
        "`COUNT(email)` ignores rows where `email` is NULL, while `COUNT(*)` counts all rows",
        "`COUNT(*)` skips duplicate rows automatically",
        "`COUNT(email)` only counts distinct domains"
      ],
      answer: 1,
      explanation: "Column-specific `COUNT(col)` counts non-NULL values in that column, whereas `COUNT(*)` counts every row."
    },
    {
      id: "q_da_6", track: "data_analyst", topic: "sql_ana", difficulty: "Medium", concept: "CTEs (WITH Clause)",
      question: "Why do data analysts prefer Common Table Expressions (`WITH cte AS (...)`) over deeply nested subqueries?",
      options: [
        "CTEs bypass table permissions",
        "CTEs break complex multi-step transformations into readable, named logical blocks",
        "Subqueries cannot use JOIN",
        "CTEs automatically create permanent database tables"
      ],
      answer: 1,
      explanation: "CTEs improve query readability and maintainability by expressing sequential transformations top-to-bottom."
    },
    {
      id: "q_da_7", track: "data_analyst", topic: "sql_ana", difficulty: "Medium", concept: "RANK vs DENSE_RANK",
      question: "For tied scores `[100, 95, 95, 90]`, what rank does `90` receive under `DENSE_RANK()`?",
      options: ["4", "3", "2", "NULL"],
      answer: 1,
      explanation: "`DENSE_RANK()` leaves no gaps after ties: `1, 2, 2, 3` (whereas `RANK()` gives `1, 2, 2, 4`)."
    },
    {
      id: "q_da_8", track: "data_analyst", topic: "sql_ana", difficulty: "Hard", concept: "Conditional Aggregation",
      question: "Which SQL expression accurately computes the count of completed orders inside a single `GROUP BY` query?",
      options: [
        "SUM(CASE WHEN status = 'completed' THEN 1 ELSE 0 END)",
        "COUNT(status = 'completed' OR 1)",
        "AVG(status)",
        "MAX(status = 'completed')"
      ],
      answer: 0,
      explanation: "Summing 1 for matching rows and 0 otherwise performs clean conditional aggregation across groups."
    },

    // Topic: pandas
    {
      id: "q_da_9", track: "data_analyst", topic: "pandas", difficulty: "Easy", concept: "Duplicate Removal",
      question: "Which Pandas method removes duplicate rows from a DataFrame?",
      options: ["df.unique()", "df.drop_duplicates()", "df.clean_rows()", "df.distinct()"],
      answer: 1,
      explanation: "`df.drop_duplicates(subset=...)` drops repeated rows based on all columns or a chosen subset."
    },
    {
      id: "q_da_10", track: "data_analyst", topic: "pandas", difficulty: "Medium", concept: "GroupBy Aggregation",
      question: "What does `df.groupby('region')['revenue'].agg(['sum', 'mean'])` produce?",
      options: [
        "A single scalar number",
        "A DataFrame indexed by `region` with columns for total and average revenue",
        "An in-place sort of `df`",
        "A list of unique regions only"
      ],
      answer: 1,
      explanation: "`.agg(['sum', 'mean'])` applies multiple summary functions to each group cleanly."
    },
    {
      id: "q_da_11", track: "data_analyst", topic: "pandas", difficulty: "Medium", concept: "Handling Missing Values",
      question: "Which expression counts how many missing (`NaN`) values exist in each column of DataFrame `df`?",
      options: ["df.isna().sum()", "df.count(NaN)", "df.isnull().mean()", "len(df.dropna())"],
      answer: 0,
      explanation: "`df.isna()` produces a boolean DataFrame where `True` = 1; calling `.sum()` counts missing values per column."
    },
    {
      id: "q_da_12", track: "data_analyst", topic: "pandas", difficulty: "Hard", concept: "Merge Cardinality",
      question: "Why should you pass `validate='many_to_one'` to `pd.merge()` when joining orders to a customer lookup table?",
      options: [
        "To make the join run alphabetically",
        "To catch unexpected duplicate customer keys immediately instead of silently exploding row counts",
        "To drop unmatched rows automatically",
        "To convert keys to strings"
      ],
      answer: 1,
      explanation: "Merge validation prevents silent many-to-many row explosions caused by dirty lookup keys."
    },

    // Topic: viz
    {
      id: "q_da_13", track: "data_analyst", topic: "viz", difficulty: "Easy", concept: "Chart Selection",
      question: "Which chart type is most appropriate for displaying monthly revenue trends over 24 consecutive months?",
      options: ["Pie chart", "Line chart", "Scatter plot of categories", "Donut chart"],
      answer: 1,
      explanation: "Line charts make continuous time-series trends, slopes, and seasonality immediately readable."
    },
    {
      id: "q_da_14", track: "data_analyst", topic: "viz", difficulty: "Medium", concept: "Misleading Axes",
      question: "Why is starting a vertical bar chart's y-axis at 95 instead of 0 generally discouraged?",
      options: [
        "Bar charts cannot plot numbers above 95",
        "Truncating the zero baseline visually exaggerates small differences in bar heights",
        "It breaks CSV export",
        "It hides gridlines"
      ],
      answer: 1,
      explanation: "Bar lengths encode value proportionally from zero; a truncated baseline distorts visual comparisons."
    },
    {
      id: "q_da_15", track: "data_analyst", topic: "viz", difficulty: "Medium", concept: "KPI Design",
      question: "What makes a KPI actionable on an executive dashboard?",
      options: [
        "Having 25 metrics packed on one screen",
        "Pairing the metric with a clear target/benchmark, time period, and comparison trend",
        "Using 3D pie effects",
        "Hiding units of measurement"
      ],
      answer: 1,
      explanation: "A number alone lacks context—targets, prior-period deltas, and clear time windows drive decisions."
    },
    {
      id: "q_da_16", track: "data_analyst", topic: "viz", difficulty: "Hard", concept: "Distribution Plots",
      question: "Which pair of plots best reveals skewness, multimodal peaks, and outliers in a continuous numeric variable?",
      options: [
        "Pie chart & Stacked bar",
        "Histogram & Boxplot",
        "Radar chart & Treemap",
        "Funnel chart & Gauge"
      ],
      answer: 1,
      explanation: "Histograms reveal distribution shape and multiple modes, while boxplots clearly highlight quartiles and outliers."
    }
  ],

  resources: [
    // AI / ML
    { id: "r_1", track: "aiml", topic: "py_ml", level: "Beginner", type: "Interactive", duration: "4 hrs", title: "Kaggle Learn: Python & Pandas", provider: "Kaggle", url: "https://www.kaggle.com/learn/pandas", desc: "Hands-on notebook exercises covering Pandas indexing, grouping, and missing data." },
    { id: "r_2", track: "aiml", topic: "py_ml", level: "Intermediate", type: "Docs", duration: "3 hrs", title: "NumPy Quickstart & Broadcasting", provider: "NumPy.org", url: "https://numpy.org/doc/stable/user/quickstart.html", desc: "Master vectorized operations, array shapes, and memory-efficient slicing." },
    { id: "r_3", track: "aiml", topic: "py_ml", level: "Advanced", type: "Guide", duration: "2 hrs", title: "Scikit-learn Pipelines & Preventing Leakage", provider: "Scikit-learn", url: "https://scikit-learn.org/stable/common_pitfalls.html", desc: "Official guide to avoiding data leakage with Pipeline and ColumnTransformer." },

    { id: "r_4", track: "aiml", topic: "ml_core", level: "Beginner", type: "Course", duration: "6 hrs", title: "Google Machine Learning Crash Course", provider: "Google Developers", url: "https://developers.google.com/machine-learning/crash-course", desc: "Interactive visualizations on loss, overfitting, regularization, and classification metrics." },
    { id: "r_5", track: "aiml", topic: "ml_core", level: "Intermediate", type: "Interactive", duration: "5 hrs", title: "Kaggle Intermediate Machine Learning", provider: "Kaggle", url: "https://www.kaggle.com/learn/intermediate-machine-learning", desc: "Practical workflows for cross-validation, XGBoost, and handling categoricals." },
    { id: "r_6", track: "aiml", topic: "ml_core", level: "Advanced", type: "Docs", duration: "3 hrs", title: "Model Evaluation & Imbalanced Metrics", provider: "Scikit-learn", url: "https://scikit-learn.org/stable/modules/model_evaluation.html", desc: "Deep dive into precision-recall curves, ROC-AUC, F1, and cross-validation splits." },

    { id: "r_7", track: "aiml", topic: "dl_nlp", level: "Beginner", type: "Video", duration: "2 hrs", title: "3Blue1Brown: Neural Networks & Backprop", provider: "3Blue1Brown", url: "https://www.3blue1brown.com/topics/neural-networks", desc: "Visual first-principles intuition for activations, gradients, and chain rule." },
    { id: "r_8", track: "aiml", topic: "dl_nlp", level: "Intermediate", type: "Course", duration: "10 hrs", title: "Fast.ai Practical Deep Learning for Coders", provider: "fast.ai", url: "https://course.fast.ai/", desc: "Top-down project-driven deep learning using PyTorch." },
    { id: "r_9", track: "aiml", topic: "dl_nlp", level: "Advanced", type: "Course", duration: "8 hrs", title: "Hugging Face NLP Course", provider: "Hugging Face", url: "https://huggingface.co/learn/nlp-course", desc: "Tokenizers, Transformers, self-attention, and fine-tuning modern language models." },

    { id: "r_10", track: "aiml", topic: "sql_data", level: "Beginner", type: "Interactive", duration: "3 hrs", title: "SQLBolt Interactive SQL Lessons", provider: "SQLBolt", url: "https://sqlbolt.com/", desc: "Practice JOINs, filtering, GROUP BY, and HAVING directly in the browser." },
    { id: "r_11", track: "aiml", topic: "sql_data", level: "Intermediate", type: "Interactive", duration: "4 hrs", title: "Mode SQL Tutorial: Window Functions", provider: "Mode Analytics", url: "https://mode.com/sql-tutorial/sql-window-functions/", desc: "Master PARTITION BY, running totals, and analytical ranking queries." },
    { id: "r_12", track: "aiml", topic: "sql_data", level: "Advanced", type: "Guide", duration: "3 hrs", title: "Kaggle Data Cleaning Micro-Course", provider: "Kaggle", url: "https://www.kaggle.com/learn/data-cleaning", desc: "Imputation strategies, outlier handling, date parsing, and scaling." },

    // FULL-STACK WEB
    { id: "r_13", track: "fullstack", topic: "html_css", level: "Beginner", type: "Docs", duration: "4 hrs", title: "MDN Learn Web Development: HTML & CSS", provider: "MDN Web Docs", url: "https://developer.mozilla.org/en-US/docs/Learn", desc: "Semantic HTML, accessibility landmarks, and the CSS box model." },
    { id: "r_14", track: "fullstack", topic: "html_css", level: "Intermediate", type: "Interactive", duration: "2 hrs", title: "Web.dev Learn CSS (Grid, Flexbox & Specificity)", provider: "Google web.dev", url: "https://web.dev/learn/css", desc: "Interactive visual guide to responsive layouts and cascade rules." },
    { id: "r_15", track: "fullstack", topic: "html_css", level: "Advanced", type: "Reference", duration: "2 hrs", title: "CSS-Tricks Complete Guide to Grid & Flexbox", provider: "CSS-Tricks", url: "https://css-tricks.com/snippets/css/complete-guide-grid/", desc: "Practical layout blueprints for production web apps." },

    { id: "r_16", track: "fullstack", topic: "js_dom", level: "Beginner", type: "Guide", duration: "6 hrs", title: "JavaScript.info: Modern JavaScript Tutorial", provider: "javascript.info", url: "https://javascript.info/", desc: "Clear explanations of types, closures, DOM events, and event delegation." },
    { id: "r_17", track: "fullstack", topic: "js_dom", level: "Intermediate", type: "Docs", duration: "3 hrs", title: "MDN Asynchronous JavaScript", provider: "MDN Web Docs", url: "https://developer.mozilla.org/en-US/docs/Learn/JavaScript/Asynchronous", desc: "Promises, async/await, Fetch API, and error handling patterns." },
    { id: "r_18", track: "fullstack", topic: "js_dom", level: "Advanced", type: "Course", duration: "8 hrs", title: "Full Stack Open — Deep Dive JS & React", provider: "University of Helsinki", url: "https://fullstackopen.com/en/", desc: "Industry-standard modern frontend architecture and state management." },

    { id: "r_19", track: "fullstack", topic: "backend_api", level: "Beginner", type: "Docs", duration: "4 hrs", title: "Express.js Official Routing & Middleware Guide", provider: "Express.js", url: "https://expressjs.com/en/guide/using-middleware.html", desc: "Build clean REST endpoints, middleware chains, and error handlers." },
    { id: "r_20", track: "fullstack", topic: "backend_api", level: "Intermediate", type: "Guide", duration: "3 hrs", title: "MDN HTTP Status Codes & CORS Explained", provider: "MDN Web Docs", url: "https://developer.mozilla.org/en-US/docs/Web/HTTP/CORS", desc: "Understand REST semantics, idempotency, and cross-origin security." },
    { id: "r_21", track: "fullstack", topic: "backend_api", level: "Advanced", type: "Course", duration: "6 hrs", title: "freeCodeCamp Back End Development & APIs", provider: "freeCodeCamp", url: "https://www.freecodecamp.org/learn/back-end-development-and-apis/", desc: "Build and test 5 real Node.js API microservices." },

    { id: "r_22", track: "fullstack", topic: "web_db", level: "Beginner", type: "Guide", duration: "3 hrs", title: "OWASP Top 10 & Cheat Sheet Series", provider: "OWASP", url: "https://cheatsheetseries.owasp.org/", desc: "Actionable checklists for preventing SQL injection, XSS, and weak password storage." },
    { id: "r_23", track: "fullstack", topic: "web_db", level: "Intermediate", type: "Interactive", duration: "4 hrs", title: "PostgreSQL Exercises & Indexing Basics", provider: "PGExercises", url: "https://pgexercises.com/", desc: "Hands-on relational schema querying and performance tuning." },
    { id: "r_24", track: "fullstack", topic: "web_db", level: "Advanced", type: "Guide", duration: "3 hrs", title: "Use The Index, Luke!", provider: "Markus Winand", url: "https://use-the-index-luke.com/", desc: "Developer-friendly guide to B-Tree indexes and query optimization." },

    // CORE CS & SWE
    { id: "r_25", track: "core_cs", topic: "dsa", level: "Beginner", type: "Interactive", duration: "4 hrs", title: "VisuAlgo — Interactive Data Structure Visualizations", provider: "VisuAlgo", url: "https://visualgo.net/en", desc: "Step-by-step animations of BST traversals, Heap Sort, and Hashing." },
    { id: "r_26", track: "core_cs", topic: "dsa", level: "Intermediate", type: "Roadmap", duration: "12 hrs", title: "NeetCode 150 Curated DSA Roadmap", provider: "NeetCode", url: "https://neetcode.io/roadmap", desc: "Structured pattern-based practice across trees, heaps, graphs, and DP." },
    { id: "r_27", track: "core_cs", topic: "dsa", level: "Advanced", type: "Course", duration: "15 hrs", title: "MIT 6.006 Introduction to Algorithms", provider: "MIT OCW", url: "https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/", desc: "Rigorous complexity proofs, hashing analysis, and graph algorithms." },

    { id: "r_28", track: "core_cs", topic: "oop", level: "Beginner", type: "Tutorial", duration: "6 hrs", title: "LearnCpp.com — Classes, Virtuals & Memory", provider: "LearnCpp", url: "https://www.learncpp.com/", desc: "Best-in-class modern C++ guide covering encapsulation, vtables, and destructors." },
    { id: "r_29", track: "core_cs", topic: "oop", level: "Intermediate", type: "Reference", duration: "3 hrs", title: "C++ Core Guidelines (OOP & RAII)", provider: "ISOCPP", url: "https://isocpp.github.io/CppCoreGuidelines/CppCoreGuidelines", desc: "Best practices for abstract interfaces, smart pointers, and virtual destructors." },
    { id: "r_30", track: "core_cs", topic: "oop", level: "Advanced", type: "Guide", duration: "4 hrs", title: "Refactoring.Guru — Design Patterns in C++", provider: "Refactoring.Guru", url: "https://refactoring.guru/design-patterns/cpp", desc: "Apply OOP principles through real C++ design patterns." },

    { id: "r_31", track: "core_cs", topic: "cn", level: "Beginner", type: "Course", duration: "6 hrs", title: "Cisco Networking Basics & Packet Tracer Labs", provider: "Cisco Skills for All", url: "https://skillsforall.com/", desc: "Practice OSI layers, router vs switch behavior, and IPv4 subnetting labs." },
    { id: "r_32", track: "core_cs", topic: "cn", level: "Intermediate", type: "Interactive", duration: "2 hrs", title: "Subnetting Practice Drills", provider: "SubnettingPractice", url: "https://subnettingpractice.com/", desc: "Interactive CIDR calculation and host-bit borrowing drills." },
    { id: "r_33", track: "core_cs", topic: "cn", level: "Advanced", type: "Course", duration: "8 hrs", title: "Computer Networking: A Top-Down Approach Lectures", provider: "Kurose & Ross", url: "https://gaia.cs.umass.edu/kurose_ross/lectures.php", desc: "Author lectures on TCP congestion control, routing, and HTTP." },

    { id: "r_34", track: "core_cs", topic: "dbms", level: "Beginner", type: "Guide", duration: "3 hrs", title: "Database Normalization (1NF to BCNF) Explained", provider: "GeeksforGeeks", url: "https://www.geeksforgeeks.org/normal-forms-in-dbms/", desc: "Step-by-step decomposition examples for functional and transitive dependencies." },
    { id: "r_35", track: "core_cs", topic: "dbms", level: "Intermediate", type: "Course", duration: "10 hrs", title: "CMU 15-445 Intro to Database Systems", provider: "CMU Database Group", url: "https://15445.courses.cs.cmu.edu/", desc: "Transactions, ACID isolation levels, concurrency anomalies, and B+ trees." },
    { id: "r_36", track: "core_cs", topic: "dbms", level: "Advanced", type: "Interactive", duration: "4 hrs", title: "Oracle Live SQL Free Sandbox", provider: "Oracle", url: "https://livesql.oracle.com/", desc: "Run real schema constraints, transactions, and tuning exercises in-browser." },

    // DATA ANALYST
    { id: "r_37", track: "data_analyst", topic: "stats", level: "Beginner", type: "Course", duration: "6 hrs", title: "Khan Academy Statistics & Probability", provider: "Khan Academy", url: "https://www.khanacademy.org/math/statistics-probability", desc: "Central tendency, IQR outliers, distributions, and hypothesis testing." },
    { id: "r_38", track: "data_analyst", topic: "stats", level: "Intermediate", type: "Video", duration: "4 hrs", title: "StatQuest: Clearly Explained Statistics", provider: "StatQuest", url: "https://statquest.org/video-index/", desc: "Intuitive breakdowns of p-values, confidence intervals, and correlation." },
    { id: "r_39", track: "data_analyst", topic: "stats", level: "Advanced", type: "Interactive", duration: "3 hrs", title: "Seeing Theory — Visual Probability & Stats", provider: "Brown University", url: "https://seeing-theory.brown.edu/", desc: "Interactive simulations of sampling, regression, and inference." },

    { id: "r_40", track: "data_analyst", topic: "sql_ana", level: "Beginner", type: "Interactive", duration: "4 hrs", title: "Mode SQL for Data Analysis", provider: "Mode Analytics", url: "https://mode.com/sql-tutorial/", desc: "Practical business queries using CASE WHEN, CTEs, and window functions." },
    { id: "r_41", track: "data_analyst", topic: "sql_ana", level: "Intermediate", type: "Practice", duration: "5 hrs", title: "DataLemur Free SQL Interview Questions", provider: "DataLemur", url: "https://datalemur.com/questions", desc: "Real analytics prompts testing DENSE_RANK, cohort retention, and joins." },
    { id: "r_42", track: "data_analyst", topic: "sql_ana", level: "Advanced", type: "Practice", duration: "4 hrs", title: "SQLZoo Analytics Challenges", provider: "SQLZoo", url: "https://sqlzoo.net/", desc: "Self-graded multi-table SQL analytics exercises." },

    { id: "r_43", track: "data_analyst", topic: "pandas", level: "Beginner", type: "Interactive", duration: "4 hrs", title: "Kaggle Pandas Micro-Course", provider: "Kaggle", url: "https://www.kaggle.com/learn/pandas", desc: "Cleaning, groupby aggregations, missing values, and merging." },
    { id: "r_44", track: "data_analyst", topic: "pandas", level: "Intermediate", type: "Docs", duration: "3 hrs", title: "Pandas User Guide: Merge, Join & GroupBy", provider: "PyData", url: "https://pandas.pydata.org/docs/user_guide/merging.html", desc: "Master merge cardinality validation and multi-metric aggregations." },
    { id: "r_45", track: "data_analyst", topic: "pandas", level: "Advanced", type: "Course", duration: "6 hrs", title: "freeCodeCamp Data Analysis with Python", provider: "freeCodeCamp", url: "https://www.freecodecamp.org/learn/data-analysis-with-python/", desc: "End-to-end exploratory data analysis projects." },

    { id: "r_46", track: "data_analyst", topic: "viz", level: "Beginner", type: "Guide", duration: "2 hrs", title: "From Data to Viz — Chart Decision Tree", provider: "data-to-viz.com", url: "https://www.data-to-viz.com/", desc: "Choose the right chart for time-series, distributions, and comparisons." },
    { id: "r_47", track: "data_analyst", topic: "viz", level: "Intermediate", type: "Course", duration: "4 hrs", title: "Kaggle Data Visualization", provider: "Kaggle", url: "https://www.kaggle.com/learn/data-visualization", desc: "Build clean histograms, boxplots, and trend visualizations." },
    { id: "r_48", track: "data_analyst", topic: "viz", level: "Advanced", type: "Guide", duration: "3 hrs", title: "Storytelling with Data — Chart Design Principles", provider: "Storytelling with Data", url: "https://www.storytellingwithdata.com/blog", desc: "Eliminate clutter, avoid truncated axes, and design executive KPIs." }
  ],

  createDemoState: function () {
    const now = Date.now();
    const day = 86400000;
    return {
      profile: {
        name: "Aarav Sharma",
        program: "B.Tech CSE — 2nd Year",
        email: "aarav.sharma@demo.edu",
        trackId: "aiml",
        customTargets: {}
      },
      completedResources: ["r_1", "r_4", "r_10"],
      attempts: [
        {
          id: "att_demo_1",
          trackId: "aiml",
          mode: "full",
          topicId: null,
          title: "AI / ML Engineer — Full Diagnostic",
          date: new Date(now - 6 * day).toISOString(),
          durationSec: 410,
          scorePct: 50,
          correct: 6,
          total: 12,
          topicBreakdown: {
            py_ml: { correct: 2, total: 3, pct: 67 },
            ml_core: { correct: 1, total: 3, pct: 33 },
            dl_nlp: { correct: 1, total: 3, pct: 33 },
            sql_data: { correct: 2, total: 3, pct: 67 }
          },
          missedConcepts: ["Data Leakage in Pipelines", "Imbalanced Classification Metrics", "Regularization", "TF-IDF Vectorization", "Backpropagation", "Window Functions"],
          answers: []
        },
        {
          id: "att_demo_2",
          trackId: "aiml",
          mode: "topic",
          topicId: "ml_core",
          title: "Topic Quiz: Supervised & Unsupervised ML",
          date: new Date(now - 3 * day).toISOString(),
          durationSec: 185,
          scorePct: 75,
          correct: 3,
          total: 4,
          topicBreakdown: {
            ml_core: { correct: 3, total: 4, pct: 75 }
          },
          missedConcepts: ["Bias-Variance Tradeoff"],
          answers: []
        },
        {
          id: "att_demo_3",
          trackId: "aiml",
          mode: "full",
          topicId: null,
          title: "AI / ML Engineer — Full Diagnostic",
          date: new Date(now - 1 * day).toISOString(),
          durationSec: 365,
          scorePct: 67,
          correct: 8,
          total: 12,
          topicBreakdown: {
            py_ml: { correct: 3, total: 3, pct: 100 },
            ml_core: { correct: 2, total: 3, pct: 67 },
            dl_nlp: { correct: 1, total: 3, pct: 33 },
            sql_data: { correct: 2, total: 3, pct: 67 }
          },
          missedConcepts: ["Bias-Variance Tradeoff", "Backpropagation", "Self-Attention Mechanism", "Window Functions"],
          answers: []
        }
      ]
    };
  }
};
