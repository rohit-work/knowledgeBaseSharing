# KnowledgeBase — Java Interview Study Materials

A comprehensive, offline-friendly reference collection for Java technical interview preparation. Each document is a **complete study guide** with 3 levels: **Recall** (5 min), **Reconstruct** (30 min) and **Master** (deep dive).

---

## 🚀 Quick Navigation

| Topic | Level 1 | Level 2 | Level 3 | File |
|-------|---------|---------|---------|------|
| **Design Patterns** | 5 min | 30 min | Deep dive | [java-design-patterns-revision-v7.html](docs/java-design-patterns-revision-v11.html) |
| **Functional Programming** | 5 min | 30 min | Deep dive | [java-functional-programming-revision-v2.html](docs/java-functional-programming-revision-v3.html) |
| **Threading** | 5 min | 30 min | Deep dive | [java-threading-revision-v2.html](docs/java-threading-revision-v5.html) |
| **Garbage Collection** | 5 min | 30 min | Deep dive | [java-garbage-collection-revision-v2.html](docs/java-garbage-collection-revision-v4.html) |
| **Collections** | 5 min | 30 min | Deep dive | [java-collections-revision-v2.html](docs/java-collections-revision-v4.html) |
| **Low-Level Design** | 5 min | 15 problems | Deep dive | [java-lld-revision-v2.html](docs/java-lld-revision-v4.html) |
| **Spring Framework** | — | — | — | [java-spring-revision.html](docs/java-spring-revision-v3.html) |
| **Apache Kafka** | — | — | — | [java-kafka-revision.html](docs/java-kafka-revision-v3.html) |

---

## 📚 Java Core Concepts

### 1. **Java Design Patterns** — [docs/java-design-patterns-revision-v11.html](docs/java-design-patterns-revision-v11.html)
23 Gang of Four patterns with modern Java examples, organized by family: Creational, Structural, Behavioral.

**Quick Topics:**
- **Creational (5):** [Singleton](docs/java-design-patterns-revision-v11.html#L2-creational-singleton) · [Prototype](docs/java-design-patterns-revision-v11.html#L2-creational-prototype) · [Factory Method](docs/java-design-patterns-revision-v11.html#L2-creational-factory-method) · [Abstract Factory](docs/java-design-patterns-revision-v11.html#L2-creational-abstract-factory) · [Builder](docs/java-design-patterns-revision-v11.html#L2-creational-builder)
- **Structural (7):** [Composite](docs/java-design-patterns-revision-v11.html#L2-structural-composite) · [Bridge](docs/java-design-patterns-revision-v11.html#L2-structural-bridge) · [Flyweight](docs/java-design-patterns-revision-v11.html#L2-structural-flyweight) · [Decorator](docs/java-design-patterns-revision-v11.html#L2-structural-decorator) · [Adapter](docs/java-design-patterns-revision-v11.html#L2-structural-adapter) · [Facade](docs/java-design-patterns-revision-v11.html#L2-structural-facade) · [Proxy](docs/java-design-patterns-revision-v11.html#L2-structural-proxy)
- **Behavioral (11):** [Strategy](docs/java-design-patterns-revision-v11.html#L2-behavioral-strategy) · [Observer](docs/java-design-patterns-revision-v11.html#L2-behavioral-observer) · [Command](docs/java-design-patterns-revision-v11.html#L2-behavioral-command) · [Mediator](docs/java-design-patterns-revision-v11.html#L2-behavioral-mediator) · [State](docs/java-design-patterns-revision-v11.html#L2-behavioral-state) · [Iterator](docs/java-design-patterns-revision-v11.html#L2-behavioral-iterator) · [Template Method](docs/java-design-patterns-revision-v11.html#L2-behavioral-template-method) · [Chain of Responsibility](docs/java-design-patterns-revision-v11.html#L2-behavioral-chain-of-responsibility) · [Memento](docs/java-design-patterns-revision-v11.html#L2-behavioral-memento) · [Visitor](docs/java-design-patterns-revision-v11.html#L2-behavioral-visitor) · [Interpreter](docs/java-design-patterns-revision-v11.html#L2-behavioral-interpreter)

**Study Path:**
1. Open [java-design-patterns-revision-v7.html](docs/java-design-patterns-revision-v11.html)
2. **Level 1:** Mental Map → Fundamental Model → Pattern Catalogue
3. **Level 2:** Click tabs to navigate 23 patterns
4. **Level 3:** Deep dive on each pattern + Senior Q&A

---

### 2. **Java Functional Programming** — [docs/java-functional-programming-revision-v3.html](docs/java-functional-programming-revision-v3.html)
Lambda expressions, streams, functional interfaces, and functional design patterns.

**Key Topics:**
- Functional interfaces & `@FunctionalInterface`
- [Lambda syntax & method references](docs/java-functional-programming-revision-v3.html#L2-1-lambdas-closures)
- [Streams API (map, filter, reduce, collect)](docs/java-functional-programming-revision-v3.html#L2-6-stream-pipeline-anatomy)
- [Optional handling](docs/java-functional-programming-revision-v3.html#L2-5-optional-done-right)
- Lazy evaluation & terminal operations
- Parallelism with streams
- [Functional composition patterns](docs/java-functional-programming-revision-v3.html#L2-4-composition-chaining-higher-order-functions)

**Study Path:**
1. Open [java-functional-programming-revision-v2.html](docs/java-functional-programming-revision-v3.html)
2. **Level 1:** 5-min intro to functional thinking
3. **Level 2:** Streams API, optionals, functional patterns
4. **Level 3:** Performance, parallelism, advanced composition

---

### 3. **Java Threading & Concurrency** — [docs/java-threading-revision-v5.html](docs/java-threading-revision-v5.html)
Thread lifecycle, synchronization, locks, executors, concurrent collections, and memory model.

**Key Topics:**
- [Thread lifecycle & creation patterns](docs/java-threading-revision-v5.html#L2-1-thread-fundamentals)
- Race conditions & data races
- Synchronization & monitors
- [Locks (ReentrantLock, ReadWriteLock, StampedLock)](docs/java-threading-revision-v5.html#L2-6-java-memory-model-synchronization)
- [ExecutorService & thread pools](docs/java-threading-revision-v5.html#L2-2-executorservice-thread-management)
- [Virtual Threads (Java 21)](docs/java-threading-revision-v5.html#L2-5-virtual-threads)
- Concurrent collections & thread safety
- Volatile, happens-before, Java memory model
- Common concurrency design patterns

**Study Path:**
1. Open [java-threading-revision-v2.html](docs/java-threading-revision-v5.html)
2. **Level 1:** Mental models of threads & locks
3. **Level 2:** Practical concurrency patterns
4. **Level 3:** Java memory model, internal locking mechanisms

---

### 4. **Java Garbage Collection** — [docs/java-garbage-collection-revision-v4.html](docs/java-garbage-collection-revision-v4.html)
GC algorithms, heap structure, generational collection, tuning, and troubleshooting.

**Key Topics:**
- [Generational hypothesis & heap structure](docs/java-garbage-collection-revision-v4.html#L2-2-allocation-generations-the-process)
- [GC algorithms: Mark-sweep, copy, compaction](docs/java-garbage-collection-revision-v4.html#L3-4-mark-sweep-compact-evacuate-phases)
- Young & old generation collections
- GC pause times & throughput trade-offs
- [Collectors: G1GC, ZGC, Shenandoah, Epsilon](docs/java-garbage-collection-revision-v4.html#L2-5-zgc-shenandoah-epsilon)
- [Heap sizing & tuning parameters](docs/java-garbage-collection-revision-v4.html#L2-6-tuning-heap-sizing-pause-goals-logs)
- GC logs, monitoring, memory leaks

**Study Path:**
1. Open [java-garbage-collection-revision-v2.html](docs/java-garbage-collection-revision-v4.html)
2. **Level 1:** Generational GC mental model
3. **Level 2:** Algorithms and collector comparison
4. **Level 3:** Internals, tuning, and debugging

---

### 5. **Java Collections** — [docs/java-collections-revision-v4.html](docs/java-collections-revision-v4.html)
Complete guide to Lists, Sets, Maps, Queues, and concurrent data structures.

**Core Collections:**
- **Lists:** [ArrayList](docs/java-collections-revision-v4.html#L2-1-lists-legacy) · [LinkedList](docs/java-collections-revision-v4.html#L2-1-lists-legacy) · [Vector (legacy)](docs/java-collections-revision-v4.html#L2-1-lists-legacy) · [Stack (legacy)](docs/java-collections-revision-v4.html#L2-1-lists-legacy)
- **Sets:** [HashSet](docs/java-collections-revision-v4.html#L2-2-sets-hashing) · [LinkedHashSet](docs/java-collections-revision-v4.html#L2-2-sets-hashing) · [TreeSet](docs/java-collections-revision-v4.html#L2-2-sets-hashing) · [EnumSet](docs/java-collections-revision-v4.html#L2-2-sets-hashing)
- **Maps:** [HashMap](docs/java-collections-revision-v4.html#L2-3-maps) · [LinkedHashMap](docs/java-collections-revision-v4.html#L2-3-maps) · [TreeMap](docs/java-collections-revision-v4.html#L2-3-maps) · [IdentityHashMap](docs/java-collections-revision-v4.html#L2-3-maps) · [WeakHashMap](docs/java-collections-revision-v4.html#L2-3-maps)
- **Queues:** [PriorityQueue](docs/java-collections-revision-v4.html#L2-4-queues-heaps) · [ArrayDeque](docs/java-collections-revision-v4.html#L2-4-queues-heaps) · [BlockingQueue variants](docs/java-collections-revision-v4.html#L2-4-queues-heaps)
- **Concurrent:** [ConcurrentHashMap](docs/java-collections-revision-v4.html#L2-5-concurrent-collections) · [CopyOnWriteArrayList](docs/java-collections-revision-v4.html#L2-5-concurrent-collections) · [ConcurrentLinkedQueue](docs/java-collections-revision-v4.html#L2-5-concurrent-collections)

**Key Concepts:**
- When to use each collection (equals, hashCode, Comparable vs Comparator)
- Insertion order vs sorted order
- Complexity analysis (get, put, add, remove)
- Thread-safe concurrent collections

**Study Path:**
1. Open [java-collections-revision-v2.html](docs/java-collections-revision-v4.html)
2. **Level 1:** Class hierarchy & decision table
3. **Level 2:** Each collection deep dive with examples
4. **Level 3:** Internals (HashMap, ConcurrentHashMap), memory overhead

---

### 6. **Low-Level Design (LLD)** — [docs/java-lld-revision-v4.html](docs/java-lld-revision-v4.html)
System design for interview coding rounds: 15 complete problems with design process, class diagrams, and full code.

**15 Classic Problems:**
1. [Parking Lot](docs/java-lld-revision-v4.html#L2-1-parking-lot-allocate-record-charge-release) — allocate, record, charge, release
2. [Vending Machine](docs/java-lld-revision-v4.html#L2-2-vending-machine-a-state-machine-that-swaps-money-for-goods-safely) — state machine for money/goods
3. [Inventory Management](docs/java-lld-revision-v4.html#L2-3-inventory-management-knowing-what-you-have-what-is-promised-and-what-is-left) — stock, promises, availability
4. [Elevator System](docs/java-lld-revision-v4.html#L2-4-elevator-system-many-cars-one-stream-of-requests-no-passenger-left-waiting-forever) — many cars, one request queue
5. [ATM](docs/java-lld-revision-v4.html#L2-5-atm-a-state-machine-guarding-cash-with-a-bank-on-the-other-end-of-the-wire) — state machine with bank backend
6. [Splitwise](docs/java-lld-revision-v4.html#L2-6-splitwise-who-paid-who-owes-and-the-fewest-payments-to-settle) — settlement graph optimization
7. [BookMyShow](docs/java-lld-revision-v4.html#L2-7-bookmyshow-seat-booking-hold-the-seat-take-the-money-never-sell-it-twice) — concurrent seat booking
8. [Rate Limiter](docs/java-lld-revision-v4.html#L2-8-rate-limiter-deciding-who-may-pass-how-often-and-what-to-say-when-they-may-not) — token bucket, sliding window
9. [LRU Cache](docs/java-lld-revision-v4.html#L2-9-lru-cache-remembering-what-was-used-recently-forgetting-what-was-not-all-in-o-1) — O(1) operations
10. [Logger](docs/java-lld-revision-v4.html#L2-10-logger-capture-once-filter-cheaply-deliver-without-slowing-the-application) — capture, filter, deliver
11. [Tic-Tac-Toe](docs/java-lld-revision-v4.html#L2-11-tic-tac-toe-a-tiny-board-that-teaches-rules-state-and-extensibility) — rules, state, extensibility
12. [Snake & Ladder](docs/java-lld-revision-v4.html#L2-12-snake-ladder-a-turn-queue-a-jumps-map-and-rules-that-must-be-pinned-down) — turn queue, game rules
13. [Library Management](docs/java-lld-revision-v4.html#L2-13-library-management-one-title-many-copies-and-a-queue-for-the-popular-ones) — inventory & queues
14. [Notification System](docs/java-lld-revision-v4.html#L2-14-notification-system-one-request-in-the-right-channel-out-proof-of-what-happened) — channel routing
15. [Food Delivery / Cab Order](docs/java-lld-revision-v4.html#L2-15-food-delivery-cab-order-a-cart-becomes-an-order-an-order-becomes-a-journey) — cart → order → journey

**Study Path:**
1. Open [java-lld-revision-v2.html](docs/java-lld-revision-v4.html)
2. **Level 1:** Mental map, design process, class diagrams
3. **Level 2:** Click each problem for full design & code
4. **Level 3:** Concurrency, extensibility, testing, senior Q&A

---

## 🏗 Frameworks & Distributed Systems

### 7. **Spring Framework** — [docs/java-spring-revision-v3.html](docs/java-spring-revision-v3.html)
Spring Boot, dependency injection, AOP, transactions, and web basics.

**Key Topics:**
- [Spring container & bean lifecycle](docs/java-spring-revision-v3.html#L2-1-ioc-di-beans)
- [Dependency injection & `@Autowired` patterns](docs/java-spring-revision-v3.html#L2-1-ioc-di-beans)
- [Aspect-oriented programming (AOP)](docs/java-spring-revision-v3.html#L2-3-aop-proxies)
- [Spring Boot auto-configuration](docs/java-spring-revision-v3.html#L2-5-spring-boot)
- [Web MVC basics](docs/java-spring-revision-v3.html#L2-4-spring-mvc-rest)
- [Transaction management (`@Transactional`)](docs/java-spring-revision-v3.html#L2-7-transactions)
- [Spring Data & repositories](docs/java-spring-revision-v3.html#L2-6-spring-data-jpa-hibernate-essentials)
- Configuration & profiles

---

### 8. **Apache Kafka** — [docs/java-kafka-revision-v3.html](docs/java-kafka-revision-v3.html)
Message streaming architecture: topics, partitions, consumers, producers, and distributed patterns.

**Key Topics:**
- [Topics, partitions, replication factor](docs/java-kafka-revision-v3.html#L2-1-topics-partitions-offsets-keys)
- [Producer API & delivery guarantees (at-most-once, at-least-once, exactly-once)](docs/java-kafka-revision-v3.html#L2-2-producers)
- [Consumer groups & rebalancing strategies](docs/java-kafka-revision-v3.html#L2-3-consumers-consumer-groups)
- [Offset management (auto-commit, manual)](docs/java-kafka-revision-v3.html#L2-3-consumers-consumer-groups)
- Exactly-once semantics (idempotence, transactions)
- Troubleshooting & monitoring
- Real-world patterns (event sourcing, CQRS, saga)

---

## 🎯 How to Use

1. **Quick Revision:** Open any HTML file, stay on **Level 1** (5 minutes) for a mental model refresh.
2. **Interview Prep:** Work through **Level 2** (30 minutes) with hands-on examples and code.
3. **Deep Understanding:** Dive into **Level 3** for internals, advanced patterns, and edge cases.
4. **Search:** Use the in-document search box (top-right) to jump to specific topics instantly.
5. **Offline:** All files work offline—no internet required.

---

## 💡 What Each Level Does

| Level | Time | Purpose | Audience |
|-------|------|---------|----------|
| **Level 1** | 5 min | Mental model, quick recall | Before interview, quick refresh |
| **Level 2** | 30 min | Practical examples, code | Active preparation, problem-solving |
| **Level 3** | Deep | Internals, edge cases, advanced | Senior roles, design questions, System design |

---

## 🏗 Document Structure

Each HTML document follows this structure:

- **Sticky header** with tabs to switch levels
- **Left sidebar navigation** with topic links
- **Main content** organized into cards (sections)
- **Search box** to find any keyword across all levels
- **Code snippets** with syntax highlighting
- **Tables** for quick lookup (complexity, decision trees, comparisons)
- **Blockquotes** for key insights and memory hooks

---

## 🚀 Use Cases

✅ **Before an interview:** 5-min Level 1 refresh for confidence
✅ **During preparation:** Level 2 with code examples and hands-on
✅ **Deep learning:** Level 3 for internals and senior-level understanding
✅ **Quick reference:** Use search to find specific topics instantly
✅ **Collaborating:** Share the docs with team members for group study

---

## 📝 Notes

- All documents are **self-contained** (no external dependencies)
- **Works offline** — perfect for long flights or commutes
- **Java 21** baseline (Java 25 updates marked where relevant)
- **Verified code** — all examples run on modern JDK versions
- **Interview-focused** — structured for real interview scenarios

---

## Interactive study tools

- **Search all guides:** expand the collapsed search section on the topics-first homepage to search section titles, subheadings and quick revision cues; filter by guide and learning level. Use `/` to focus search and Enter to open the top result.
- **Active recall:** open Quick Revision in any guide, start active recall, and reveal cues individually. Exit the mode to read all cues normally.
- **Revision progress and saved topics:** mark topics reviewed, filter to unreviewed topics, and save topics for later. The homepage shows per-guide progress on the topic cards, with overall progress and saved topic links below the guides. Progress stays in this browser's local storage; it is not synced across devices. Opening individual HTML files still works offline, but browsers may isolate local-file storage per file. Use the deployed site or a local HTTP server for shared progress across guides.

### Regenerating and verifying the study tools

Shared styles and scripts live in `tools/`. Generated HTML embeds them to keep every guide self-contained. After updating an existing guide or the shared controls, regenerate the search index and inline bundles:

```sh
python tools/build_study_tools.py
python tools/build_study_tools.py --check
```

The check verifies generated files, indexed anchors, local links and duplicate HTML IDs. Optional Chromium regression tests also exercise search, reveal/hide, review progress, bookmarks, persistence and mobile layout:

```sh
npm install --no-save playwright
npx playwright install chromium
node tools/test_study_tools.cjs
```

## 🔄 Contributing

This is a personal study collection. To improve:
- Update the HTML directly with new examples
- Add new topics by creating new sections in the relevant document
- Versioning follows the pattern `-vX` in filenames

---

**Last updated:** 2026-12-25  
**Repository:** https://github.com/rohit-work/knowledgeBaseSharing
