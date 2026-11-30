/* Study notes. Wording follows the slides of
   "Cloud Databases and Data Services: Volume 1 & Volume 2" (CSELC01C - Cloud Computing Development).
   **text** = key word (hidden in Recall mode). sl = "volume·slide". */
(self.D=self.D||{});
D.TOPICS={
 a:{name:"Understanding Application Data",short:"Application Data",icon:"☁️",vol:1,part:"Volume 1 · Part 1",slides:"Slides 3–17"},
 b:{name:"Database Models",short:"Database Models",icon:"🗂️",vol:1,part:"Volume 1 · Part 2",slides:"Slides 18–36"},
 c:{name:"Using Databases in Applications",short:"Using Databases",icon:"🔌",vol:1,part:"Volume 1 · Part 3",slides:"Slides 37–56"},
 d:{name:"Protecting and Maintaining Cloud Databases",short:"Protecting Databases",icon:"🔒",vol:2,part:"Volume 2 · Part 1",slides:"Slides 3–14"},
 e:{name:"Cloud Storage",short:"Cloud Storage",icon:"🪣",vol:2,part:"Volume 2 · Part 2",slides:"Slides 15–24"}
};
D.NOTES={
a:[
{h:"Why Applications Need Data",sl:"1·4–6",b:`
<ul>
<li>Most applications need to store information so that it can be **used again** after an individual interaction or program execution ends.</li>
<li>Applications may need to store information about **users, products, transactions, messages, settings**, or other activities.</li>
<li>Without **persistent storage**, information held only in **application memory** may disappear when the application stops or restarts.</li>
<li>A **database** provides a structured way for applications to **store, organize, retrieve, and manage** persistent information.</li>
<li>Databases therefore serve as an important **source of information** for many modern applications.</li>
</ul>
<h4>Memory vs. persistent data</h4>
<ul>
<li>An application can temporarily keep information in **memory**, but that memory is primarily intended for data needed **while the program is running**.</li>
<li>**Persistent data** must remain available after the **application process ends**, the **server restarts**, or a **user disconnects**.</li>
<li>Databases provide **persistent storage** that applications can access **repeatedly**.</li>
<li>Persistent data can also be **shared** among multiple users, application instances, and other systems.</li>
<li>This allows an application's information to become a **continuing part of the system** rather than something that exists only during one execution.</li>
</ul>
<div class="ex"><b>Example — an online store</b><br>During one request: <code>Product = "Laptop"</code>, <code>Quantity = 2</code> → may exist <b>temporarily in application memory</b>.<br>But <b>Customer, Product, Order, Payment, Shipping Address</b> → must normally be <b>stored persistently</b> so it can be retrieved later.</div>`},
{h:"What Does a Database Provide?",sl:"1·7",b:`
<p>A database does more than simply **keep files**. It provides mechanisms for:</p>
<table class="t"><tr><th>Mechanism</th><th>Meaning (slide wording)</th></tr>
<tr><td>**Storage**</td><td>keeping information persistently.</td></tr>
<tr><td>**Organization**</td><td>arranging information into structures that can be managed efficiently.</td></tr>
<tr><td>**Retrieval**</td><td>finding specific information when an application requests it.</td></tr>
<tr><td>**Modification**</td><td>adding, changing, and removing information.</td></tr>
<tr><td>**Consistency**</td><td>helping maintain valid and reliable data.</td></tr>
<tr><td>**Controlled access**</td><td>determining who or what can access the information.</td></tr></table>
<div class="hook">🧠 <b>S-O-R-M-C-C</b> → “<b>S</b>ome <b>O</b>ld <b>R</b>obots <b>M</b>ake <b>C</b>ool <b>C</b>offee” — Storage, Organization, Retrieval, Modification, Consistency, Controlled access.</div>
<ul><li>A **database management system (DBMS)** provides the **software mechanisms** that allow applications and users to interact with stored data.</li></ul>`},
{h:"Application, Database, and Users",sl:"1·8",b:`
<ul><li>A typical application does **not** allow users to communicate **directly** with the database.</li>
<li>Instead, **the application acts as an intermediary**.</li></ul>
<div class="flow"><span class="n u">User</span><span class="ar">request →<br>← present</span><span class="n ap">Application</span><span class="ar">query →<br>← information</span><span class="n db">Database</span></div>
<ol><li>The user interacts with the application's **interface**.</li>
<li>The application determines what **information is needed**.</li>
<li>The application sends an appropriate **request** to the database.</li>
<li>The database **processes the request** and returns the requested information.</li>
<li>The application then **presents the result** to the user.</li></ol>
<ul><li>This arrangement also allows the application to enforce **validation, authorization, and business rules** before data reaches the database.</li></ul>`},
{h:"What Is a Cloud Database?",sl:"1·9–10",b:`
<ul>
<li>A **cloud database** is a database that is **deployed, delivered, and accessed** through a **cloud environment**.</li>
<li>It provides the same fundamental purpose as a **traditional database**: storing, organizing, managing, and retrieving application data.</li>
<li>Cloud databases can support **structured, semi-structured, and unstructured** data, depending on the **database technology**.</li>
<li>They can be deployed on cloud infrastructure as **self-managed** databases or provided as **managed services**.</li>
<li>Cloud databases can take advantage of cloud capabilities such as **scalability, remote accessibility, automation, and flexible resource provisioning**.</li>
</ul>
<div class="trap">⚠️ A cloud database does <b>not automatically</b> mean that the cloud provider manages everything.</div>
<p>There are <b>two broad approaches</b> for Cloud Database Deployment:</p>
<div class="two"><div class="box"><h5>**Self-Managed Cloud Database**</h5><ul><li>The database is installed on a **cloud virtual machine** or other infrastructure.</li><li>The **organization** remains responsible for much of the database administration.</li><li>The organization may manage the **operating system, database software, updates, backups, and configuration**.</li></ul></div>
<div class="box"><h5>**Managed Cloud Database**</h5><ul><li>The **cloud provider** operates the underlying database infrastructure.</li><li>Many **routine administrative tasks** are handled by the provider.</li><li>The development team primarily focuses on **using the database** for the application.</li></ul></div></div>`},
{h:"Why Use Cloud Databases?",sl:"1·11",b:`
<p>Cloud databases can provide several advantages for application development:</p>
<table class="t"><tr><th>Advantage</th><th>Meaning</th></tr>
<tr><td>**Scalability**</td><td>resources can be adjusted as application workloads change.</td></tr>
<tr><td>**Agility**</td><td>databases can often be provisioned more quickly than traditional physical infrastructure.</td></tr>
<tr><td>**Reduced infrastructure management**</td><td>managed services can remove many hardware and maintenance responsibilities.</td></tr>
<tr><td>**Accessibility**</td><td>applications and authorized developers can access cloud resources through network connections.</td></tr>
<tr><td>**Reliability**</td><td>cloud platforms may provide features such as automated backups, replication, and high-availability configurations.</td></tr>
<tr><td>**Flexible costs**</td><td>many cloud services use usage-based or resource-based pricing models.</td></tr></table>
<div class="hook">🧠 <b>S-A-R-A-R-F</b> → “<b>S</b>ky <b>A</b>nd <b>R</b>ain <b>A</b>re <b>R</b>eally <b>F</b>resh” — Scalability, Agility, Reduced infrastructure management, Accessibility, Reliability, Flexible costs.</div>
<div class="trap">⚠️ <b>Important clarification:</b> These are <b>potential advantages, not guarantees</b>. A poorly designed cloud database can still become <b>expensive, insecure, unavailable, difficult to migrate, or difficult to integrate</b>.</div>`},
{h:"Database as a Service (DBaaS)",sl:"1·12",b:`
<ul><li>**Database as a Service (DBaaS)** is a **cloud service model** in which a provider delivers database capabilities while managing much of the **underlying infrastructure and administrative work**.</li></ul>
<p>Instead of manually building the database environment, the developer can typically:</p>
<ol><li>**Select** a database service.</li><li>**Configure** the required resources.</li><li>**Create** the database.</li><li>**Obtain** connection information.</li><li>**Connect** the application.</li><li>**Manage** the data and application-level configuration.</li></ol>
<div class="hook">🧠 Order: <b>Select → Configure → Create → Obtain → Connect → Manage</b> — “<b>S</b>ome <b>C</b>louds <b>C</b>arry <b>O</b>ur <b>C</b>ity's <b>M</b>ist”.</div>
<ul><li>The **provider** handles many underlying operational responsibilities.</li></ul>`},
{h:"Self-Managed Database vs. DBaaS",sl:"1·13",b:`
<div class="two"><div class="box"><h5>Self-Managed</h5><p><b>Developer / Organization:</b> Application, Database, Database Configuration, **Updates**, **Backups**, **Maintenance**</p><p><b>Cloud Provider:</b> **Infrastructure** only</p></div>
<div class="box"><h5>DBaaS</h5><p><b>Developer / Organization:</b> Application, **Data**, **Queries**, Database Configuration</p><p><b>DBaaS Provider:</b> Infrastructure, **Provisioning**, **Patching**, Backups, Maintenance</p></div></div>
<div class="hook">🧠 In <b>both</b>, the developer keeps <b>Application</b> and <b>Database Configuration</b>. In DBaaS, <b>Updates/Backups/Maintenance</b> move to the provider.</div>`},
{h:"What Does a DBaaS Provider Manage?",sl:"1·14",b:`
<div class="two"><div class="box"><h5>CLOUD PROVIDER</h5><p>Infrastructure · Hardware · OS / Platform · Database Maintenance · Backups · Patching · Availability</p></div>
<div class="box"><h5>APPLICATION TEAM</h5><p>**Application Code** · **Data Model** · **Queries** · **Access Rules** · **Application Security**</p></div></div>
<ul><li>A **managed database service** can **automate** many repetitive infrastructure and administration tasks.</li>
<li>Depending on the service, these can include: Database provisioning, Hardware provisioning, Software installation, Software patching, Automated backups, Monitoring, Failure detection, Recovery, Scaling, High-availability mechanisms.</li>
<li>For example, **Amazon RDS** automates provisioning, configuration, backups, patching, monitoring, and other database management tasks.</li>
<li>DBaaS shifts many **infrastructure and database administration responsibilities** to the cloud provider. However, the **application developer** remains responsible for how the application uses the database and how data is protected at the **application level**.</li></ul>`},
{h:"Examples of DBaaS",sl:"1·15",b:`
<ul><li>DBaaS is **not a single database technology**. Different providers offer managed services for different database engines and data models.</li></ul>
<div class="two"><div class="box"><h5>Relational</h5><p>**Amazon RDS** · **Google Cloud SQL** · **Azure SQL Database**</p></div>
<div class="box"><h5>NoSQL / Non-relational</h5><p>**Amazon DynamoDB** · **Google Firestore** · **Azure Cosmos DB** · **MongoDB Atlas**</p></div></div>
<ul><li>The specific capabilities and management responsibilities **vary** between services.</li>
<li>Amazon RDS supports several familiar relational database engines including **PostgreSQL, MySQL, MariaDB, Oracle, SQL Server, and Db2**.</li>
<li>Google Cloud similarly offers managed relational and non-relational database services, including **Cloud SQL, Spanner, Bigtable, Firestore**, and others.</li></ul>
<div class="trap">⚠️ Spelling to watch: <b>DBaaS</b> (two small “a”s), <b>DynamoDB</b>, <b>Cosmos DB</b>, <b>MongoDB Atlas</b>, <b>Db2</b> (small “b”).</div>`},
{h:"Benefits and Considerations of DBaaS",sl:"1·16–17",b:`
<div class="two"><div class="box"><h5>✅ Benefits of DBaaS</h5><ul><li>Reduces **infrastructure administration**.</li><li>Allows databases to be **provisioned quickly**.</li><li>Provides access to **automated maintenance** features.</li><li>Can simplify **backup and recovery**.</li><li>Can provide **scalability and high-availability** features.</li><li>Allows developers to focus more heavily on **application development**.</li></ul></div>
<div class="box"><h5>⚠️ Considerations of DBaaS</h5><ul><li>**Costs** can increase as usage and resources grow.</li><li>Applications may become dependent on **provider-specific features**.</li><li>**Migration** to another provider may require additional work.</li><li>Database configuration options may be **more restricted** than with a completely self-managed system.</li><li>The provider does **not automatically** make the application **secure or well-designed**.</li></ul></div></div>`}
],
b:[
{h:"What Is a Relational Database?",sl:"1·19–21",b:`
<ul><li>A **relational database** organizes data into collections of **tables**.</li>
<li>Each table represents a particular type of information, such as customers, products, employees, or orders.</li>
<li>A table consists of **rows and columns**.</li>
<li>Each **row** generally represents one **record** or **instance** of the entity being stored.</li>
<li>Each **column** represents an **attribute** or **property** of those records.</li>
<li>**Relationships** between tables allow related information to be connected without placing everything into a single table.</li>
<li>A relational database represents information using a **structured table format**.</li></ul>
<table class="t"><tr><th>TABLE</th><th>ROW</th><th>COLUMN</th></tr>
<tr><td>A table represents a particular **entity or subject**.<br><small>e.g., Customers, Products, Employees, Orders, Courses</small></td><td>A row represents **one individual record**.<br><small>e.g., one row in a Customers table can represent one customer</small></td><td>A column represents an **attribute** of the records.<br><small>e.g., Customer ID, Name, Email, and Phone</small></td></tr></table>
<h4>Primary key</h4>
<ul><li>A relational table commonly uses a **primary key** to **uniquely identify** each record.</li>
<li>A primary key contains a value that uniquely identifies a **row**.</li>
<li>Two records in the same table should **not** have the same primary-key value.</li>
<li>A primary key allows applications to refer to a specific record **reliably**.</li>
<li>Primary keys are often **numeric identifiers**, but they can use other appropriate data types.</li>
<li>A primary key can also be used when establishing **relationships** with other tables.</li></ul>`},
{h:"Relationships Between Tables",sl:"1·22",b:`
<ul><li>One of the major strengths of the relational model is its ability to represent **relationships between different types of information**.</li></ul>
<table class="t"><tr><th>Relationship type</th><th>Meaning</th></tr>
<tr><td>**One-to-one**</td><td>one record corresponds to one other record.</td></tr>
<tr><td>**One-to-many**</td><td>one record can be associated with many records.</td></tr>
<tr><td>**Many-to-many**</td><td>many records can be associated with many other records.</td></tr></table>
<div class="ex">Slide 27 diagram: <b>Customers</b> (CustID PK) <b>1 : N</b> → <b>Orders</b> (OrdID PK, CustID FK) <b>N : M</b> → <b>Products</b> (ProdID PK).</div>`},
{h:"Why Use a Relational Database?",sl:"1·23",b:`
<p>Relational databases are particularly useful when applications require:</p>
<ul><li>Clearly **structured data**.</li><li>**Relationships** between different entities.</li><li>Reliable **transactions**.</li><li>**Consistent** data.</li><li>**Complex queries** involving multiple tables.</li><li>**Strong rules** governing how information is stored.</li></ul>
<ul><li>Relational databases remain widely used because many business applications involve **structured information and relationships** that benefit from **strong consistency** and **well-defined schemas**.</li></ul>`},
{h:"What Is SQL?",sl:"1·24–25",b:`
<ul><li>**SQL**, or **Structured Query Language**, is a **language** used to interact with **relational databases**.</li></ul>
<p>SQL can be used to:</p>
<ul><li>Create database structures.</li><li>Retrieve information.</li><li>Insert new records.</li><li>Modify existing records.</li><li>Delete records.</li><li>Filter and sort results.</li><li>Combine information from multiple tables.</li><li>Control certain aspects of database access.</li></ul>
<div class="trap">⚠️ SQL is therefore <b>not itself a database</b>, but is a <b>language</b> used to communicate with relational database systems.</div>
<p>Examples of relational database systems that support SQL: **PostgreSQL**, **MySQL**, **MariaDB**, **Microsoft SQL Server**, **Oracle Database**, **SQLite**.</p>`},
{h:"SQL and CRUD",sl:"1·26",b:`
<p>SQL provides commands that correspond to the four fundamental data operations known as **CRUD**:</p>
<table class="t"><tr><th>CRUD</th><th>SQL Operation</th><th>Purpose</th></tr>
<tr><td>Create</td><td>**INSERT**</td><td>Add data</td></tr>
<tr><td>Read</td><td>**SELECT**</td><td>Retrieve data</td></tr>
<tr><td>Update</td><td>**UPDATE**</td><td>Modify data</td></tr>
<tr><td>Delete</td><td>**DELETE**</td><td>Remove data</td></tr></table>
<div class="trap">⚠️ Trap: <b>Create = INSERT</b> (not “CREATE”), <b>Read = SELECT</b> (not “READ”). Only Update and Delete keep the same word.</div>
<ul><li>The application can use SQL to perform these operations against the database.</li>
<li>CRUD describes **what the application wants to do with data**, while SQL provides **one way to express those operations** for relational databases.</li></ul>`},
{h:"SQL and Relationships",sl:"1·27",b:`
<ul><li>SQL becomes particularly powerful when information is distributed across **multiple related tables**.</li>
<li>SQL can combine information from these tables using operations such as **JOIN**.</li></ul>
<pre>SELECT custname, orders.ordid, prodname
FROM customers
JOIN orders   ON custid = orders.custid
JOIN products ON orders.prodid = prodid;</pre>
<ul><li>This allows an application to retrieve **related information** even when that information is stored in **different tables**.</li></ul>`},
{h:"SQL Database Examples",sl:"1·28",b:`
<p>There are many SQL-based database systems, but they are **not all identical**.</p>
<table class="t"><tr><th>System</th><th>Key points</th></tr>
<tr><td>**PostgreSQL**</td><td>Open-source relational database. Known for **advanced SQL capabilities and extensibility**. Widely used in web and cloud applications.</td></tr>
<tr><td>**MySQL**</td><td>**Popular** open-source relational database. Commonly used in web applications. Widely supported by **hosting platforms**.</td></tr>
<tr><td>**Microsoft SQL Server**</td><td>Microsoft's relational database platform. Common in **enterprise environments**. Integrates closely with **Microsoft technologies**.</td></tr>
<tr><td>**SQLite**</td><td>**Lightweight embedded** relational database. Stores the database **in a file**. Common in **mobile, desktop, and small applications**.</td></tr>
<tr><td>**Oracle Database**</td><td>Enterprise relational database platform. Designed for **large-scale business workloads**.</td></tr></table>
<div class="hook">🧠 PostgreSQL = <b>advanced + extensible</b> · MySQL = <b>popular + hosting</b> · SQL Server = <b>Microsoft</b> · SQLite = <b>“lite” → file, mobile</b> · Oracle = <b>large-scale business</b>.</div>`},
{h:"NoSQL Databases",sl:"1·29",b:`
<ul><li>**NoSQL** refers broadly to database technologies that **do not rely exclusively** on the traditional **relational table model**.</li></ul>
<p>The term is commonly associated with databases designed for:</p>
<ul><li>Flexible data structures.</li><li>Large-scale distributed applications.</li><li>High-volume workloads.</li><li>Rapidly changing application requirements.</li><li>Data that does not naturally fit into rigid tables.</li></ul>
<div class="trap">⚠️ NoSQL does <b>not</b> mean “databases that cannot use SQL.” Modern NoSQL systems use <b>different data models and query mechanisms</b> depending on the database.</div>
<p>Common categories: **Document** databases · **Key-value** databases · **Wide-column** databases · **Graph** databases</p>
<div class="hook">🧠 <b>D-K-W-G</b> → “<b>D</b>on't <b>K</b>eep <b>W</b>et <b>G</b>loves”.</div>`},
{h:"The Four NoSQL Categories",sl:"1·30–33",b:`
<div class="box"><h5>📄 Document database <small>(slide 30)</small></h5><ul><li>Stores information as **documents** rather than traditional rows and columns.</li><li>Documents commonly use formats similar to **JSON**.</li><li>Examples: **MongoDB**, **Google Firestore**, **Couchbase**.</li><li>This flexible structure can be useful when application data **changes frequently** or when information naturally resembles **nested documents**.</li></ul></div>
<div class="box"><h5>🔑 Key-value database <small>(slide 31)</small></h5><ul><li>Stores information as **pairs** consisting of a **unique key** and an **associated value**. <code>user:101 → "Maria Santos"</code></li><li>The application uses the **key** to retrieve the associated value.</li><li>Particularly useful when applications need **extremely fast access** to information using a **known identifier**.</li><li>Common use cases: **caching, session management, shopping carts, user preferences, real-time applications** and more.</li><li>Examples: **Amazon DynamoDB**, **Redis**, **Amazon ElastiCache**.</li></ul></div>
<div class="box"><h5>🧱 Wide-column database <small>(slide 32)</small></h5><ul><li>Organize information around **rows and column families**.</li><li>Often used for **large-scale distributed data, high-volume workloads, and analytical or operational systems**.</li><li>Examples: **Apache Cassandra**, **Google Cloud Bigtable**.</li></ul></div>
<div class="box"><h5>🕸️ Graph database <small>(slide 33)</small></h5><ul><li>Represent information using **nodes and relationships**.</li><li>Useful for **social networks, recommendation systems, fraud detection, network analysis**, and more.</li><li>Example: **Neo4j**.</li></ul></div>
<div class="trap">⚠️ <b>Google Firestore</b> = Document · <b>Google Cloud Bigtable</b> = Wide-column · <b>Amazon DynamoDB</b> = Key-value · <b>Neo4j</b> = Graph. Don't mix them up!</div>`},
{h:"Why Use NoSQL?",sl:"1·34",b:`
<p>NoSQL databases can be advantageous when applications require:</p>
<ul><li>Flexible or rapidly changing **data structures**.</li><li>Large-scale **distributed storage**.</li><li>**High-volume** read or write operations.</li><li>Data models that do not naturally fit **relational tables**.</li><li>**Horizontal scaling** across multiple machines.</li><li>Application-specific **data access patterns**.</li></ul>
<ul><li>NoSQL databases are commonly associated with modern web applications, distributed systems, real-time services, content platforms, and large-scale data workloads.</li></ul>
<div class="trap">⚠️ However, NoSQL does <b>not automatically</b> mean <b>faster, better, or more scalable</b>. The appropriate database depends on the <b>application's requirements</b>.</div>`},
{h:"SQL vs NoSQL Comparison",sl:"1·35",b:`
<table class="t"><tr><th>Characteristic</th><th>SQL</th><th>NoSQL</th></tr>
<tr><td>Data model</td><td>**Relational tables**</td><td>Document, key-value, graph, wide-column, etc.</td></tr>
<tr><td>Schema</td><td>**Usually structured**</td><td>**Often more flexible**</td></tr>
<tr><td>Relationships</td><td>**Strong support**</td><td>**Depends on database type**</td></tr>
<tr><td>Query language</td><td>SQL</td><td>**Database-specific mechanisms**</td></tr>
<tr><td>Transactions</td><td>**Strong transactional support**</td><td>**Varies by system**</td></tr>
<tr><td>Scaling</td><td>Traditionally **vertical**; horizontal options exist</td><td>Often designed with **distributed scaling** in mind</td></tr>
<tr><td>Best suited for</td><td>Structured, relational data</td><td>Flexible or specialized data models</td></tr></table>
<ul><li>These are **general tendencies, not absolute rules**.</li>
<li>Modern SQL databases can support **JSON, distributed architectures, and horizontal scaling**.</li>
<li>Modern NoSQL databases can also provide **transactions and strong consistency**.</li>
<li>The distinction is therefore becoming less about simple technical limitations and more about **design priorities and application requirements**.</li></ul>`},
{h:"There Is No Universal “Best” Database",sl:"1·36",b:`
<ul><li>Choosing between SQL and NoSQL should begin with **application requirements**, not **popularity**.</li></ul>
<p>Developers should consider:</p>
<ul><li>What kind of data will be stored?</li><li>How are relationships represented?</li><li>How will the application query the data?</li><li>How frequently will the data change?</li><li>How important are transactions?</li><li>How much data is expected?</li><li>What scalability requirements exist?</li><li>What consistency requirements exist?</li><li>What cloud services are available?</li><li>What skills does the development team have?</li></ul>
<div class="hook">🧠 Choose the database model that <b>fits the application's data and workload</b> — not the database that happens to be the <b>most popular</b>.</div>`}
],
c:[
{h:"What Is a Managed Database Service?",sl:"1·38–39",b:`
<ul><li>A **managed database service** is a cloud service in which the **cloud provider operates and maintains** much of the underlying database infrastructure.</li>
<li>Instead of installing and maintaining database software on their own servers, developers can **provision** a database through the cloud provider.</li></ul>
<p>The provider may handle tasks such as: Database server provisioning · Software installation · Hardware maintenance · Storage management · Automated backups · Patching and updates · Monitoring · Availability features</p>
<ul><li>The **development team** remains responsible for the **application and its data**, while the provider manages much of the underlying infrastructure.</li>
<li>Managed database services reduce the amount of **infrastructure work** required from application developers.</li></ul>
<p>Instead of configuring database servers, developers can focus on: **Application functionality, Data models, Queries, Security rules, Performance, User experience**.</p>
<p>Managed services can also provide cloud features such as: Automated backups · Monitoring · Replication · Scaling options · High availability · Security controls</p>
<ul><li>This makes managed databases particularly useful for teams that need a database **without becoming responsible for every aspect** of its underlying infrastructure.</li></ul>`},
{h:"Managed Database Products by Provider",sl:"1·40",b:`
<p>Major cloud providers offer managed database products for both **relational and NoSQL** workloads.</p>
<table class="t"><tr><th>Amazon Web Services</th><th>Microsoft Azure</th><th>Google Cloud</th></tr>
<tr><td>Amazon RDS<br>Amazon Aurora<br>Amazon DynamoDB</td><td>Azure SQL Database<br>Azure Database for PostgreSQL<br>Azure Cosmos DB</td><td>Cloud SQL<br>AlloyDB<br>Firestore<br>Cloud Spanner</td></tr></table>
<ul><li>These services differ in **database engine, architecture, scalability, pricing, and management features**.</li>
<li>The developer therefore still needs to **select an appropriate service** based on application requirements.</li></ul>
<div class="hook">🧠 AWS has 3, Azure has 3, Google Cloud has 4 (Cloud SQL, AlloyDB, Firestore, Cloud Spanner).</div>`},
{h:"Self-Managed vs Managed Service",sl:"1·41",b:`
<table class="t"><tr><th>Self-Managed</th><th>Managed Service</th></tr>
<tr><td>Developer **installs** database</td><td>Provider **provisions** database</td></tr>
<tr><td>Developer manages **server**</td><td>Provider manages **infrastructure**</td></tr>
<tr><td>Developer handles many **updates**</td><td>Provider handles many **maintenance tasks**</td></tr>
<tr><td>Developer manages **backups**</td><td>**Automated backup options** available</td></tr>
<tr><td>**More** infrastructure responsibility</td><td>**Less** infrastructure responsibility</td></tr>
<tr><td>**Greater configuration control**</td><td>**Provider-defined service constraints**</td></tr></table>
<div class="trap">⚠️ <b>Neither approach is automatically better.</b> A self-managed database can provide <b>greater control</b>, while a managed service can reduce <b>operational overhead</b>.</div>
<ul><li>Managed services shift **operational responsibility** toward the cloud provider, allowing developers to concentrate more heavily on the application itself.</li></ul>`},
{h:"The Application–Database Relationship",sl:"1·42–45",b:`
<ul><li>A database normally does **not operate independently** from the application that uses it.</li>
<li>The application acts as an **intermediary** between users and the database.</li></ul>
<p>Example — registration:</p>
<ol><li>A user submits a registration form.</li><li>The application **receives** the information.</li><li>The application **validates** the submitted data.</li><li>The application sends a **database operation**.</li><li>The database **stores** the information.</li><li>The application returns an appropriate **response**.</li></ol>
<ul><li>This separation allows the database to remain **protected from direct user access**.</li></ul>
<h4>Connection information</h4>
<ul><li>An application needs **connection information** to communicate with a database. Depending on the database system, this can include: **Database host, Port, Database name, Username, Password, Authentication information, Connection options**.</li>
<li>A **connection string** can combine several of these values. Example: <code>postgresql://username:password@host:5432/database</code></li>
<li>The application uses this information to **establish a connection** with the database.</li>
<li>Connection information should not normally be placed directly into **public frontend code**.</li></ul>
<h4>Request layers</h4>
<div class="flow v"><span class="n u">USER</span><span class="ar">Request ↓ ↑ Result</span><span class="n fe">FRONTEND</span><span class="ar">HTTP Request ↓ ↑ Result</span><span class="n ap">BACKEND / API</span><span class="ar">Database Query ↓ ↑ Result</span><span class="n db">DATABASE</span></div>
<ul><li>The **frontend** generally should **not connect directly to a private database**.</li>
<li>Instead, the **backend** controls how the application interacts with stored information.</li></ul>`},
{h:"Database Drivers and Libraries",sl:"1·46",b:`
<ul><li>Applications normally communicate with databases through a **database driver, client library, or framework integration**.</li></ul>
<table class="t"><tr><th>Application</th><th>Uses</th></tr>
<tr><td>Python applications</td><td>→ **PostgreSQL or MySQL drivers**</td></tr>
<tr><td>Node.js applications</td><td>→ **database packages**</td></tr>
<tr><td>Java applications</td><td>→ **JDBC**</td></tr>
<tr><td>.NET applications</td><td>→ **database providers**</td></tr>
<tr><td>PHP applications</td><td>→ **database extensions**</td></tr></table>
<div class="hook">🧠 “<b>P</b>ython <b>D</b>rives, <b>N</b>ode <b>P</b>ackages, <b>J</b>ava <b>J</b>DBC, .<b>N</b>ET <b>P</b>roviders, <b>P</b>HP <b>E</b>xtensions.”</div>
<p>An application can use these libraries to: **Open** connections · **Send** queries · **Provide** parameters · **Retrieve** results · **Handle** database errors · **Close or manage** connections.</p>
<ul><li>The exact programming interface depends on the **programming language and database system** being used.</li></ul>`},
{h:"Connection Pooling",sl:"1·47",b:`
<ul><li>Cloud applications may receive many database requests.</li>
<li>Opening a completely new database connection for every request can create **unnecessary overhead**.</li>
<li>**Connection pooling** allows an application to maintain a collection of **reusable database connections**.</li>
<li>When an operation is needed, the application can **temporarily use** an available connection and **return it to the pool** afterward.</li>
<li>Connection pooling can improve application **efficiency** and reduce the **overhead** associated with repeatedly establishing connections.</li></ul>
<div class="flow v"><span class="n ap">APPLICATION</span><span class="ar">user A · user B · user C · user D</span><span class="n pool">CONNECTION POOL [1][2][3][4]</span><span class="ar">conn1 · conn2 · conn3 · conn4</span><span class="n db">DATABASE</span></div>`},
{h:"Database Credentials",sl:"1·48–49",b:`
<ul><li>**Database credentials** are **authentication details** used to verify that an application or user is **authorized** to access a database.</li></ul>
<p>Common credentials include: **Username · Password · Access token · API credential · Certificate · Connection string containing authentication information**</p>
<pre>DATABASE_USER = app_user
DATABASE_PASSWORD = ********
DATABASE_HOST = db.example.com</pre>
<ul><li>Credentials should be treated as **sensitive information** because someone who obtains them may gain **unauthorized access** to the database.</li>
<li>Database credentials can provide **direct access** to application data.</li></ul>
<p>If an attacker obtains valid credentials, they may potentially: Read sensitive information · Modify records · Delete data · Create unauthorized accounts · Disrupt application operations · Extract confidential information.</p>
<ul><li>Therefore, database credentials should **not be treated like ordinary application configuration**.</li></ul>
<div class="trap">⚠️ Credentials should <b>NOT</b> be: Published on <b>GitHub</b> · Embedded in public <b>frontend JavaScript</b> · Included in <b>screenshots</b> · Shared through public <b>chat channels</b> · <b>Hard-coded</b> into publicly accessible source code.</div>`},
{h:"Environment Variables",sl:"1·50–52",b:`
<ul><li>An **environment variable** is a **named value** provided to an application through its **execution environment**.</li></ul>
<p>Instead of writing configuration directly into the source code: <code>DATABASE_PASSWORD = "secret"</code><br>the application can retrieve it from the environment:</p>
<pre>import os
password = os.getenv("DATABASE_PASSWORD")</pre>
<ul><li>The source code no longer needs to contain the **actual password**.</li>
<li>Environment variables can contain: **Database credentials, API keys, Application configuration, Service URLs, Environment-specific settings**.</li>
<li>Cloud deployment platforms commonly provide a way to configure environment variables through their **dashboards or deployment settings** (for example, **Vercel**).</li>
<li>The application retrieves the values **while running**.</li>
<li>Developers can deploy the **same application code** to different environments without placing secrets directly into the source files.</li></ul>
<div class="trap">⚠️ Environment variables help prevent secrets from being <b>hard-coded</b> into source code, but they do <b>not automatically make secrets secure</b>.</div>
<p>Developers must still: Restrict access to **deployment settings** · Avoid exposing variables in **application responses** · Avoid printing secrets in **logs** · Use **secure deployment platforms** · **Rotate** compromised credentials · Use dedicated **secrets-management systems** when appropriate.</p>
<ul><li>Environment variables are a **method of configuration and secret handling**—not a **replacement for security practices**.</li></ul>`},
{h:"What Is Data Validation?",sl:"1·53–56",b:`
<ul><li>**Data validation** is the process of checking whether submitted information meets the **requirements established by an application**.</li></ul>
<p>Validation can check: **Data type · Required fields · Length · Format · Range · Allowed values · Relationships between values**</p>
<div class="ex">Registration form: Name → <b>Required</b> · Age → <b>Integer</b> · Email → <b>Valid email format</b> · Password → <b>Minimum length</b></div>
<ul><li>Validation prevents invalid information from **unnecessarily reaching the database**.</li>
<li>Validation can occur in **multiple points**:</li>
<li>**Client validation** is performed in the **frontend** and it can provide **immediate feedback** to users.</li>
<li>**Server-side validation** is performed by the **backend**. Server-side validation is **essential** because users can **bypass frontend validation** by sending requests directly to the server.</li></ul>
<div class="hook">🧠 <b>Frontend validation improves user experience; backend validation protects application integrity.</b></div>
<ul><li>Validation protects the **quality of information** stored in the database.</li>
<li>Without validation, an application might accumulate Age values like 20, 19, "twenty", -5, 999, NULL — making the database difficult to use and analyze.</li>
<li>Good validation helps ensure that: Required information exists · Values follow expected formats · Data types are appropriate · Values fall within acceptable ranges · Invalid records are rejected **before storage**.</li>
<li>**Database constraints** can provide an **additional layer** of protection.</li></ul>
<h4>Validation vs. Security</h4>
<ul><li>Validation and security are **related, but they are not identical**.</li>
<li>Validation asks: “Is this data **acceptable according to the application's rules**?”</li>
<li>Security asks: “Can this user **perform this operation**, and can the input be **processed safely**?”</li></ul>
<p>Therefore, developers should combine: **Input validation · Authentication · Authorization · Secure database queries · Proper error handling · Database access controls**</p>`}
],
d:[
{h:"Protecting a Cloud Database",sl:"2·4",b:`
<ul><li>**Database security** involves protecting stored information from **unauthorized access, modification, disclosure, and destruction**.</li>
<li>Cloud databases may contain **personal information, customer records, payment-related data**, and other sensitive information.</li>
<li>A database should accept connections **only from authorized** applications, users, or services.</li>
<li>Security must cover both the **database infrastructure** and the way applications **access and process** stored data.</li>
<li>Using a managed database does **not remove** the application's responsibility to protect data.</li></ul>
<div class="hook">🧠 Protect from <b>A-M-D-D</b>: unauthorized <b>A</b>ccess, <b>M</b>odification, <b>D</b>isclosure, and <b>D</b>estruction.</div>`},
{h:"Essential Database Security Practices",sl:"2·5–6",b:`
<p>Developers should apply several fundamental protections when building cloud applications:</p>
<table class="t"><tr><th>Practice</th><th>Meaning</th></tr>
<tr><td>**Authentication**</td><td>Require valid credentials or an approved authentication mechanism.</td></tr>
<tr><td>**Least privilege**</td><td>Give each application account only the permissions it needs.</td></tr>
<tr><td>**Network restriction**</td><td>Limit database connections to trusted sources instead of exposing the database unnecessarily to the public internet.</td></tr>
<tr><td>**Encryption**</td><td>Protect sensitive data during transmission and, where appropriate, while stored.</td></tr>
<tr><td>**Secure queries**</td><td>Use parameterized queries to reduce the risk of SQL injection.</td></tr>
<tr><td>**Credential protection**</td><td>Keep passwords, connection strings, and other secrets out of public source code.</td></tr></table>
<div class="hook">🧠 <b>A-L-N-E-S-C</b> → “<b>A</b> <b>L</b>azy <b>N</b>inja <b>E</b>ats <b>S</b>ushi <b>C</b>arefully”.</div>
<div class="trap">⚠️ These practices <b>work together</b>. A strong password <b>alone</b> cannot protect a database that is unnecessarily exposed or grants excessive permissions.</div>`},
{h:"The App Must Enforce Secure Access",sl:"2·7",b:`
<div class="flow v"><span class="n u">USER</span><span class="ar">↓</span><span class="n fe">FRONTEND</span><span class="ar">↓</span><span class="n ap">BACKEND API</span><span class="ar">↓</span><span class="n st">Authenticate</span><span class="ar">↓</span><span class="n st">Check permissions</span><span class="ar">↓</span><span class="n st">Validate input</span><span class="ar">↓</span><span class="n st">Execute safe query</span><span class="ar">↓</span><span class="n db">DATABASE</span></div>
<ul><li>The **frontend** should normally communicate with the **backend API**, rather than connecting directly to a private database.</li>
<li>The **backend** should **authenticate** requests, check **authorization**, **validate** input, and execute database operations using **appropriate permissions**.</li>
<li>A user who can **view** a record should not automatically be allowed to **modify or delete** it.</li>
<li>Database errors and sensitive connection details should **not be exposed** to users.</li>
<li>**Parameterized queries** should be used instead of constructing SQL commands by combining query strings with **untrusted user input**.</li></ul>`},
{h:"Backups and Recovery",sl:"2·8–10",b:`
<ul><li>A **database backup** is a **copy of data** that can be used to restore information after **accidental deletion, corruption, system failure**, or other data-loss events.</li>
<li>Data can be lost because of **software errors, hardware failures, malicious activity, incorrect updates, or human mistakes**.</li>
<li>A database that is currently operating correctly is **not necessarily protected** against future data loss.</li>
<li>Backups provide a **recovery option**, but only if they are **retained securely** and can be **restored successfully**.</li>
<li>Backups should be protected from unauthorized access and, where appropriate, **encrypted**.</li></ul>
<table class="t"><tr><th>Backup option</th><th>Meaning</th></tr>
<tr><td>**Full backup or snapshot**</td><td>Captures a recoverable copy of the database at a particular point.</td></tr>
<tr><td>**Automated backup**</td><td>Runs according to a configured service schedule and retention policy.</td></tr>
<tr><td>**Point-in-time recovery (PITR)**</td><td>Allows restoration to a supported point in time, often using backups together with transaction logs.</td></tr>
<tr><td>**Manual backup**</td><td>A backup explicitly initiated or retained by an administrator or application team.</td></tr></table>
<ul><li>The available methods and retention periods **depend on the database service**.</li>
<li>For example, **Amazon RDS** supports automated backups and snapshots, and its point-in-time recovery capabilities depend on the configured backup features.</li></ul>
<div class="hook">🧠 <b>Backup</b> is the process of <b>preserving</b> data; <b>Recovery</b> is the process of <b>returning</b> data or service to a <b>usable state</b>.</div>
<ul><li>Recovery procedures should identify **which backup to use**, **who can initiate restoration**, and **how the application will reconnect** afterward.</li>
<li>Backup copies should be **stored and protected** so that the same incident does not destroy both the original data and its backups.</li>
<li>Organizations should **periodically test restoration** rather than assuming that a successful backup job guarantees successful recovery.</li>
<li>The appropriate **backup frequency** depends on how much data the organization can **afford to lose** and how **quickly** the service must return.</li></ul>`},
{h:"Database Availability",sl:"2·11",b:`
<ul><li>**Database availability** refers to the ability of a database to **accept requests** and **provide its services** when applications need them.</li>
<li>A database may become unavailable because of **hardware failure, network problems, software errors, maintenance, or resource exhaustion**.</li>
<li>**High availability (or Five Nines)** uses infrastructure and operational techniques to **reduce downtime** and help applications **continue operating** when failures occur.</li></ul>
<div class="trap">⚠️ <b>Availability is not the same as performance</b>: a database may be <b>reachable</b> but respond <b>too slowly</b> to meet application requirements.</div>
<ul><li>Cloud providers offer different availability features, but the level of protection depends on the **selected service and configuration**.</li></ul>`},
{h:"Replication, Redundancy, and Failover",sl:"2·12",b:`
<table class="t"><tr><th>Concept</th><th>Meaning</th></tr>
<tr><td>**Replication**</td><td>Copies data from one database instance to another, according to the system's replication method.</td></tr>
<tr><td>**Redundancy**</td><td>Provides additional resources or instances so that a single failure does not necessarily stop the service.</td></tr>
<tr><td>**Failover**</td><td>Switches database operations from a failed or unavailable primary instance to a functioning standby or replica.</td></tr></table>
<div class="hook">🧠 Replication = <b>copies</b> · Redundancy = <b>extra</b> · Failover = <b>switches</b>.</div>
<div class="ex">Example: a managed database may maintain a <b>primary instance</b> in one <b>availability zone</b> and a <b>standby instance</b> in another. If the primary fails, the service can initiate <b>failover</b> to the standby.</div>`},
{h:"Availability Is Not the Same as Backup",sl:"2·13–14",b:`
<ul><li>Replication and backups serve **different purposes**.</li>
<li>**Replication** helps maintain a **current copy** of data or supports continued service when an instance fails.</li>
<li>**Backups** preserve recoverable data from an **earlier point in time**.</li>
<li>If someone accidentally deletes important information, that deletion may **also be replicated** to other instances.</li>
<li>A **standby database** therefore does **not replace** a backup strategy.</li>
<li>Reliable database operations require **both** protection against service failures and a plan for recovering lost or corrupted data.</li></ul>
<h4>Recovery objectives</h4>
<table class="t"><tr><th>Objective</th><th>Meaning</th></tr>
<tr><td>**Recovery Time Objective (RTO)**</td><td>The target maximum **time** a service can remain **unavailable** after a disruption.</td></tr>
<tr><td>**Recovery Point Objective (RPO)**</td><td>The target maximum amount of **data loss** measured in time, such as the last five minutes of transactions.</td></tr></table>
<div class="ex">An application with an <b>RTO of 30 minutes</b> aims to restore service within that period. An <b>RPO of five minutes</b> means the recovery strategy should aim to limit data loss to approximately the last five minutes of updates.</div>
<div class="hook">🧠 RT<b>O</b> = <b>T</b>ime → how long it's <b>down</b>. RP<b>O</b> = <b>P</b>oint → how much <b>data</b> you lose.</div>
<ul><li>These objectives help teams decide how frequently to **back up data**, whether to use **standby instances**, and whether **cross-region disaster recovery** is necessary.</li></ul>`}
],
e:[
{h:"Introduction to Cloud Storage",sl:"2·16–17",b:`
<ul><li>**Cloud storage** allows applications and users to **store and retrieve data** using storage infrastructure **provided over a network**.</li>
<li>Data can remain available **without being stored directly** on a user's computer or the application's server.</li>
<li>Cloud storage is commonly used for **images, videos, documents, backups, logs, and application files**.</li>
<li>Storage **capacity, access controls, durability, and cost** depend on the service and its configuration.</li></ul>
<p>Good reasons why applications use cloud storages:</p>
<table class="t"><tr><th>Reason</th><th>Meaning</th></tr>
<tr><td>**Separation**</td><td>Application code and stored files can be managed independently.</td></tr>
<tr><td>**Capacity**</td><td>Storage can grow as an application's data increases.</td></tr>
<tr><td>**Accessibility**</td><td>Authorized applications and users can retrieve stored data over a network.</td></tr>
<tr><td>**Durability and protection**</td><td>Services may offer redundancy, versioning, or backup features, depending on configuration.</td></tr>
<tr><td>**Cost management**</td><td>Many services charge based on factors such as capacity, requests, and data transfer.</td></tr></table>
<div class="hook">🧠 <b>S-C-A-D-C</b> → “<b>S</b>oft <b>C</b>louds <b>A</b>re <b>D</b>rifting <b>C</b>almly”.</div>`},
{h:"The Three Storage Models",sl:"2·18",b:`
<p>There are **three storage models** that allow developers to organize their data:</p>
<ul><li>**File storage**: Organizes data into **files and folders**, similar to a **shared network drive**.</li>
<li>**Object storage**: Stores data as **objects** with **identifiers and metadata**, typically accessed through **APIs**.</li>
<li>**Block storage**: Presents data as a **volume of addressable blocks**, commonly used **like a disk** by a server or virtual machine.</li></ul>
<div class="trap">⚠️ The important difference is <b>not simply the type of file</b> being saved. It is <b>how the application or system organizes, accesses, and modifies</b> the stored data.</div>`},
{h:"Understanding Object Storage",sl:"2·19–20",b:`
<ul><li>**Object storage** stores data as **individual objects** rather than as traditional files on a disk or blocks in a volume.</li>
<li>An **object** typically contains **the data itself**, **metadata** describing it, and a **unique identifier or key**.</li>
<li>Objects are commonly organized within containers called **buckets** in services such as **Amazon S3** and **Google Cloud Storage**.</li>
<li>Applications generally access objects through **service APIs** or **HTTP-based requests**.</li>
<li>For example, an online store could store **product images** as objects and save each image's **URL or object key** in its product database.</li></ul>
<p>Object storage is well suited for:</p>
<ul><li>User-uploaded images, videos, and documents.</li><li>Static website assets and downloadable files.</li><li>Application logs, data archives, and large datasets.</li><li>Backups and other unstructured data.</li></ul>
<div class="trap">⚠️ It is <b>not a direct replacement</b> for every database or disk. Applications that require <b>frequent small changes</b> to parts of a file, or a disk volume with a <b>traditional filesystem</b>, may need another storage model.</div>`},
{h:"Understanding Block Storage",sl:"2·21–22",b:`
<ul><li>**Block storage** divides data into **fixed-size blocks** and presents them as a **storage volume** that a computer or virtual machine can use.</li>
<li>The **operating system** can format the volume with a **filesystem** or use it for applications that manage data directly.</li>
<li>Block storage is commonly used for **virtual machine disks, operating system drives, and database storage**.</li>
<li>It is often chosen for workloads that need **low-latency, frequent read/write** operations.</li>
<li>Think of block storage as a **cloud-provided disk** that a virtual machine can use much like a **physical hard drive**.</li></ul>
<table class="t"><tr><th>Use case</th><th>Meaning</th></tr>
<tr><td>**Virtual machines**</td><td>Operating systems, installed software, and application files.</td></tr>
<tr><td>**Database workloads**</td><td>Storage for database files that require frequent reads and writes.</td></tr>
<tr><td>**Business applications**</td><td>Systems that depend on consistent disk access and responsive performance.</td></tr>
<tr><td>**Application servers**</td><td>Persistent storage that remains available independently of the server's temporary runtime memory.</td></tr></table>
<div class="trap">⚠️ Block storage does <b>not automatically</b> provide a <b>shared folder</b> or a <b>complete database service</b>. The application or operating system must manage the data appropriately, and service-specific limits still apply.</div>`},
{h:"Comparing the Three Storage Models",sl:"2·23",b:`
<table class="t"><tr><th>Feature</th><th>File storage</th><th>Object storage</th><th>Block storage</th></tr>
<tr><td>Organization</td><td>**Folders and files**</td><td>**Objects with IDs and metadata**</td><td>**Addressable blocks in a volume**</td></tr>
<tr><td>Typical access</td><td>**File paths and file protocols**</td><td>**APIs and object keys**</td><td>**Disk or block-device operations**</td></tr>
<tr><td>Common uses</td><td>Shared documents, team folders, shared files</td><td>Images, videos, backups, archives</td><td>VM disks, databases, application volumes</td></tr>
<tr><td>Main strength</td><td>**Familiar file and folder access**</td><td>**Scalable storage for large amounts of data**</td><td>**Low-latency, frequent read/write access**</td></tr>
<tr><td>Example service</td><td>**Amazon EFS**</td><td>**Amazon S3**</td><td>**Amazon EBS**</td></tr></table>
<div class="hook">🧠 E<b>F</b>S = <b>F</b>ile · E<b>B</b>S = <b>B</b>lock · S3 = <b>buckets of objects</b>.</div>
<ul><li>**Performance, scalability, and pricing** depend on the specific service and configuration. These are **general tendencies**, not guarantees that every service in a category behaves identically.</li></ul>`},
{h:"Choosing the Right Storage for an App",sl:"2·24",b:`
<p>Consider an online shopping application:</p>
<table class="t"><tr><th>Need</th><th>Use</th></tr>
<tr><td>Product images</td><td>**Object storage** can hold image files while the **database stores their keys or URLs**.</td></tr>
<tr><td>Shared company documents</td><td>**File storage** can provide a shared folder structure for staff and authorized applications.</td></tr>
<tr><td>Application server disk</td><td>**Block storage** can provide persistent disk capacity for the virtual machine.</td></tr>
<tr><td>Product details and orders</td><td>A **database** stores structured records, rather than treating cloud storage as a replacement for database operations.</td></tr></table>
<ul><li>Choose based on **how the data must be accessed and managed**, the workload's **performance needs**, **sharing requirements**, **security**, **durability**, and **cost**.</li></ul>`}
]};

/* ===== Containerization and Cloud-Native Development (added; slides are cited as "3·page") =====
   f = Part 1: Why Containerization Matters (slides 3-14)
   g = Part 2: Packaging Applications (slides 15-27)
   h = Part 3: Connecting and Configuring Containers (slides 28-38) */
D.TOPICS.f={name:"Why Containerization Matters",short:"Why Containers",icon:"📦",vol:3,part:"Containerization · Part 1",slides:"Slides 3–14"};
D.TOPICS.g={name:"Packaging Applications",short:"Packaging Apps",icon:"🐳",vol:3,part:"Containerization · Part 2",slides:"Slides 15–27"};
D.TOPICS.h={name:"Connecting and Configuring Containers",short:"Connecting Containers",icon:"🔗",vol:3,part:"Containerization · Part 3",slides:"Slides 28–38"};
D.NOTES.f=[
{h:"Lesson Objectives",sl:"3·2",b:`
<p>Objectives for the lesson <b>Containerization and Cloud-Native Development</b> (CSELC01C - Cloud Computing Development):</p>
<ul>
<li>**Why Containerization Matters** — Explain common problems encountered when deploying applications across different environments and describe **virtualization, virtual machines, and containers**.</li>
<li>**Packaging Applications** — Interpret the relationship between **container images and running containers** and describe the roles of **Docker and Podman** in container development.</li>
<li>**Connecting and Configuring Containers** — Describe how containers **communicate** with other containers and external systems and distinguish **container storage from persistent storage**.</li>
</ul>
<div class="hook">🧠 Three parts: <b>Why</b> (problem + VMs + containers) → <b>Package</b> (image, Docker, Podman, Dockerfile, registry) → <b>Connect</b> (network, storage, config, Compose).</div>`},
{h:"From Development to Deployment: “It Works on My Machine”",sl:"3·4–5",b:`
<ul>
<li>**Development environment**: The computer and tools used to **write and test** an application.</li>
<li>**Production environment**: The environment where the application is made available for **actual users**.</li>
<li>An application depends on more than source code, as it may require a particular **programming language version, libraries, environment settings, and external services**.</li>
<li>Moving an application to a different environment can introduce **errors even when the code has not changed**.</li>
</ul>
<h4>“It Works on My Machine”</h4>
<ul>
<li>Developers often have software, libraries, and settings installed **locally** that are **missing from another computer**.</li>
<li>**Different versions** of the same dependency can cause different behavior.</li>
<li>**Manual setup** makes it harder to reproduce the same environment across multiple machines.</li>
<li>The larger an application becomes, the more difficult it can be to maintain **consistent environments**.</li>
</ul>
<div class="ex"><b>Example</b><br>A <b>Python API</b> runs on a developer's computer because the required packages are installed. When deployed to a server <b>without those packages</b>, the application <b>fails to start</b>.</div>
<div class="trap">⚠️ The code did <b>not</b> change. The <b>environment</b> did. That is the problem containerization addresses.</div>`},
{h:"Virtualization and How It Works",sl:"3·6–7",b:`
<ul>
<li>**Virtualization** is the use of **software** to create **virtual versions** of computing resources, such as computers, storage, networks, or operating environments.</li>
<li>It allows **one physical computer** to support **multiple isolated** computing environments.</li>
<li>Instead of assigning a separate physical server to every workload, organizations can **share hardware resources** among virtual environments.</li>
<li>Virtualization improves **flexibility and resource utilization**, although the benefits depend on the workload and configuration.</li>
</ul>
<div class="ex"><b>Example</b><br>A single physical server can host separate virtual machines for a <b>website, a database, and a testing environment</b>.</div>
<h4>How does virtualization work?</h4>
<ul>
<li>The **physical computer** provides CPU, memory, storage, and network resources.</li>
<li>A **hypervisor** creates and manages virtual machines, **allocating resources** to each one.</li>
<li>Each virtual machine operates as a **separate computing environment**.</li>
<li>The hypervisor helps **isolate** virtual machines and controls how they access the underlying hardware.</li>
</ul>
<table class="t"><tr><th>Hypervisor category</th><th>Where it runs</th></tr>
<tr><td>**Type 1**</td><td>Runs **directly on the host hardware**.</td></tr>
<tr><td>**Type 2**</td><td>Runs **as an application on top of an existing operating system**.</td></tr></table>
<div class="hook">🧠 Type <b>1</b> = <b>1</b>st stop: straight on the hardware. Type <b>2</b> = sits on top of an OS (an app).</div>`},
{h:"Virtual Machines: Benefits and Limitations",sl:"3·8–9",b:`
<ul>
<li>A **virtual machine (VM)** is a **software-based computer** with **virtualized hardware resources**.</li>
<li>Each VM runs its **own guest operating system, including its own kernel**, along with applications and required software.</li>
<li>VMs can run **different operating systems** on the same physical host when supported by the virtualization platform.</li>
<li>A VM can be **created, configured, stopped, copied, or deleted** independently of other VMs.</li>
</ul>
<div class="ex"><b>Example</b><br>A developer using <b>Windows</b> can create a <b>Linux VM</b> to test an application in a Linux environment without replacing the computer's main operating system.</div>
<div class="two"><div class="box"><h5>**Benefits**</h5><ul>
<li>Run **different operating systems** on the same physical hardware.</li>
<li>Provide a **separate operating-system environment** for each workload.</li>
<li>Support applications that need **operating-system-level control** or specialized configurations.</li>
<li>Allow VMs to be **provisioned and managed through cloud platforms**.</li></ul></div>
<div class="box"><h5>**Limitations**</h5><ul>
<li>Each VM needs its **own guest operating system** and associated resources.</li>
<li>**Operating-system updates and maintenance** must be managed for each VM.</li>
<li>Starting and managing a complete operating system generally requires **more resources than running an individual container**.</li></ul></div></div>`},
{h:"Understanding Containers",sl:"3·10–11",b:`
<ul>
<li>A **container** is an **isolated process** that runs an application with the **files, libraries, and dependencies** it needs.</li>
<li>Unlike a traditional VM, a container does **not require a separate full guest operating system** for every application.</li>
<li>Containers **share the host operating system's kernel** while maintaining **isolation** between workloads.</li>
<li>This makes them useful for packaging applications that need to run **consistently** across development, testing, and production environments.</li>
</ul>
<div class="ex"><b>Example</b><br>A Python API can be packaged with its required <b>Python runtime and libraries</b>, reducing the need to manually install those dependencies on every deployment server.</div>
<h4>How does a container work?</h4>
<ul>
<li>A **container engine or runtime** starts and manages containers using **operating-system capabilities**.</li>
<li>The application runs inside an **isolated environment** with its own view of **files, processes, and networking**.</li>
<li>A container includes the application and required **user-space files**, but it **relies on the host kernel**.</li>
<li>**Container images** provide the packaged files and dependencies used to create containers.</li>
</ul>
<div class="trap">⚠️ A container is <b>not simply a small virtual machine</b>. It is an <b>isolated application process that shares the host kernel</b>.</div>`},
{h:"Why Are Containers Useful?",sl:"3·12",b:`
<ul>
<li>**Portability**: The same image can be run in **compatible container environments**.</li>
<li>**Consistency**: Application dependencies can be **packaged** instead of relying entirely on software installed on the host.</li>
<li>**Efficiency**: Containers generally use **fewer resources than separate VMs** because they share the host kernel.</li>
<li>**Fast deployment**: Containers can often **start quickly**, making them useful for automated deployment workflows.</li>
<li>**Independent components**: Applications can be divided into separate containers, such as a **frontend, API, and database**.</li>
</ul>
<div class="hook">🧠 <b>P-C-E-F-I</b> → “<b>P</b>eople <b>C</b>arry <b>E</b>xtra <b>F</b>ruit <b>I</b>nside” — Portability, Consistency, Efficiency, Fast deployment, Independent components.</div>
<div class="trap">⚠️ Containerization does <b>not automatically solve</b> configuration, security, networking, or persistent-data problems. Those still need to be <b>designed and managed</b>.</div>`},
{h:"Containers vs. Virtual Machines",sl:"3·13–14",b:`
<table class="t"><tr><th>Feature</th><th>Virtual machines</th><th>Containers</th></tr>
<tr><td>Main abstraction</td><td>**Virtual hardware**</td><td>**Isolated application processes**</td></tr>
<tr><td>Operating system</td><td>**Each VM has a guest OS**</td><td>**Containers share the host kernel**</td></tr>
<tr><td>Resource usage</td><td>Generally **higher**</td><td>Generally **lower**</td></tr>
<tr><td>Startup</td><td>Usually **slower**</td><td>Usually **faster**</td></tr>
<tr><td>Isolation</td><td>**Separate VM environments**</td><td>**Process-level isolation**</td></tr>
<tr><td>Best suited for</td><td>**Full OS environments and diverse OS requirements**</td><td>**Packaging and running application components**</td></tr></table>
<ul>
<li>**Neither approach is always better.** VMs provide a **complete operating-system environment**, while containers are **lightweight** and useful for consistent application deployment.</li>
<li>Containers can also **run inside VMs**, combining both technologies.</li>
</ul>
<h4>From virtual machines to containerized applications</h4>
<ul>
<li>**Virtual machines** help **abstract and allocate computing hardware**.</li>
<li>**Containers** help **package and isolate applications** and their dependencies.</li>
<li>Cloud environments commonly use **VMs as the underlying infrastructure** on which container workloads run.</li>
<li>Containerization gives developers a **repeatable way to package applications** before deploying them to cloud infrastructure.</li>
</ul>
<div class="hook">🧠 VM = <b>V</b>irtual hardware + <b>own</b> guest OS. Container = <b>shares</b> the host kernel, packages the <b>app</b>.</div>`}
];
D.NOTES.g=[
{h:"Container Image and Running Container",sl:"3·16–17",b:`
<ul>
<li>A **container image** is a **packaged, read-only template** used to create containers.</li>
<li>It contains the application files, required **libraries, dependencies**, and other filesystem content needed to run the application.</li>
<li>An image is created from a **sequence of build instructions** and can be **stored, copied, and shared**.</li>
<li>Images commonly use **layers**, allowing compatible layers to be **reused** across images and helping reduce repeated downloads and builds.</li>
</ul>
<div class="ex"><b>Example</b><br>A Python API image can include the <b>application source code</b>, the <b>Python runtime environment</b>, and the packages listed in <code>requirements.txt</code>.</div>
<h4>From image to running container</h4>
<ul>
<li>A **container** is a **running — or otherwise created — instance** of a container image.</li>
<li>The **image** supplies the packaged filesystem, while the **container** provides the **execution environment** for the application process.</li>
<li>**Multiple containers** can be created from the **same image**, each having its own **runtime state and configuration**.</li>
<li>Changes made to a container's **writable layer** do **not** automatically change the original image.</li>
</ul>
<div class="ex"><b>Example</b><br>One API image can be used to run a <b>development container</b> and a separate <b>testing container</b> without rebuilding the image for each instance.</div>
<div class="hook">🧠 Image = <b>recipe/template</b> (read-only). Container = the <b>dish</b> made from it (running). One image → many containers.</div>`},
{h:"Docker and the Basic Docker Workflow",sl:"3·18–19",b:`
<ul>
<li>**Docker** provides tools for **building, distributing, and running** containerized applications.</li>
<li>Developers commonly use the **Docker command-line interface (CLI)** to build images, start containers, inspect their status, and manage their lifecycle.</li>
<li>**Docker Engine** provides the **runtime and management capabilities** for containers on supported systems.</li>
<li>Docker also supports **image distribution, networking, persistent storage, and multi-container workflows**.</li>
</ul>
<div class="trap">⚠️ <b>Docker is not the container itself.</b> It is a collection of <b>tools and services</b> that help developers work with containers.</div>
<h4>The basic Docker workflow</h4>
<ol>
<li>**Write the application** and identify its dependencies.</li>
<li>Create a **Dockerfile** describing how to package the application.</li>
<li>**Build** a container image from that file.</li>
<li>**Run** a container from the image.</li>
<li>**Test** the application and adjust the image or configuration as needed.</li>
</ol>
<div class="ex"><b>Example</b><br>A student can take an <b>existing Python API</b>, package it into an image, and run it in a container instead of manually configuring the same runtime on every machine.</div>
<div class="hook">🧠 <b>W-D-B-R-T</b> → “<b>W</b>e <b>D</b>o <b>B</b>uild, <b>R</b>un, <b>T</b>est” — Write, Dockerfile, Build, Run, Test.</div>`},
{h:"Podman and Docker vs. Podman",sl:"3·20–21",b:`
<ul>
<li>**Podman** is a tool for **managing containers and container images**.</li>
<li>It supports familiar container workflows, including **pulling images, running containers, and building images**.</li>
<li>Podman can operate **without a central, always-running daemon** in common configurations.</li>
<li>It supports **rootless containers**, allowing users to run containers **without requiring root privileges**, subject to platform and configuration limitations.</li>
<li>Podman and Docker **overlap** in many everyday tasks, but they are **not identical** in architecture or every feature.</li>
</ul>
<table class="t"><tr><th>Feature</th><th>Docker</th><th>Podman</th></tr>
<tr><td>Main purpose</td><td>Build and manage containerized applications</td><td>Build and manage containerized applications</td></tr>
<tr><td>Common workflow</td><td>**Docker CLI and Docker Engine**</td><td>**Podman CLI and Podman tooling**</td></tr>
<tr><td>Architecture</td><td>Docker Engine commonly uses a **daemon**</td><td>Commonly **daemonless**</td></tr>
<tr><td>Rootless operation</td><td>Supported through **rootless Docker configurations**</td><td>Supported through **rootless containers**</td></tr>
<tr><td>Image compatibility</td><td>Uses **OCI-compatible images**</td><td>Uses **OCI-compatible images**</td></tr></table>
<ul>
<li>Both tools can work with **many of the same container images**.</li>
<li>However, command behavior, **networking, Compose support, platform integrations, and administration** may differ.</li>
</ul>
<div class="hook">🧠 Docker → <b>daemon</b> (Engine). Podman → <b>daemonless</b> + <b>rootless</b>. Both → <b>OCI</b> images.</div>`},
{h:"What Is a Dockerfile?",sl:"3·22",b:`
<ul>
<li>A **Dockerfile** is a **text file** containing instructions used to **build a container image**.</li>
<li>It describes the **base image, working directory, files to copy, dependencies to install, and default application command**.</li>
<li>A Dockerfile makes image creation **repeatable**: developers can rebuild the image from the same instructions rather than manually configuring each environment.</li>
<li>Dockerfiles are normally kept **alongside application source code** and can be tracked in **Git**.</li>
</ul>
<div class="trap">⚠️ A Dockerfile is a set of <b>build instructions</b> — <b>not</b> the running container and <b>not</b> the final image itself.</div>`},
{h:"Common Dockerfile Instructions",sl:"3·23–24",b:`
<table class="t"><tr><th>Instruction</th><th>Purpose</th></tr>
<tr><td><code>FROM</code></td><td>Selects the **base image**</td></tr>
<tr><td><code>WORKDIR</code></td><td>Sets the **working directory**</td></tr>
<tr><td><code>COPY</code></td><td>**Copies files** into the image</td></tr>
<tr><td><code>RUN</code></td><td>**Executes commands during image building**</td></tr>
<tr><td><code>ENV</code></td><td>Defines **environment variables** in the image</td></tr>
<tr><td><code>EXPOSE</code></td><td>**Documents** the port the application is intended to use</td></tr>
<tr><td><code>CMD</code></td><td>Defines the **default command** to run when the container starts</td></tr></table>
<ul>
<li><code>RUN</code> executes **during image building**, while <code>CMD</code> specifies the **default runtime command**.</li>
<li><code>EXPOSE</code> **documents** a port but does **not publish** it to the host by itself.</li>
</ul>
<h4>A simplified Dockerfile for an existing Python API</h4>
<pre>FROM python:3.12-slim
WORKDIR /app
COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt
COPY . .
EXPOSE 8000
CMD ["uvicorn", "main:app", "--host", "0.0.0.0", "--port", "8000"]</pre>
<ul>
<li>Start with a **Python base image**.</li>
<li>Set <code>/app</code> as the **working directory**.</li>
<li>Copy and **install the application's Python dependencies**.</li>
<li>Copy the **application files** into the image.</li>
<li>**Document port 8000** and define the **default command** for starting the API.</li>
<li>This example assumes the project contains <code>requirements.txt</code> and a <code>main.py</code> file that defines the ASGI application as <code>app</code>. The actual filenames and startup command **must match the project**.</li>
</ul>
<div class="hook">🧠 <b>F-W-C-R-E-E-C</b> → “<b>F</b>ive <b>W</b>hite <b>C</b>ats <b>R</b>ode <b>E</b>lectric <b>E</b>levators <b>C</b>arefully” — FROM, WORKDIR, COPY, RUN, ENV, EXPOSE, CMD.</div>
<div class="trap">⚠️ <b>RUN</b> = while <b>building</b>. <b>CMD</b> = when the container <b>starts</b>. <b>EXPOSE</b> only <b>documents</b> the port.</div>`},
{h:"Container Registry",sl:"3·25",b:`
<ul>
<li>A **container registry** is a service for **storing, managing, and distributing** container images.</li>
<li>Developers can **upload** images to a registry and **retrieve** them from other computers or deployment environments.</li>
<li>Registries organize images by **repository** and use **tags** to identify particular **versions or variants**.</li>
<li>Registries may be **public or private**, depending on access policies.</li>
<li>Common examples include **Docker Hub, GitHub Container Registry, Amazon Elastic Container Registry (Amazon ECR)**, and **Azure Container Registry**.</li>
</ul>`},
{h:"Building, Tagging, Testing, and Sharing an Image",sl:"3·26–27",b:`
<h4>Building a container image</h4>
<ul>
<li>Image building transforms a **Dockerfile and its build context** into a container image.</li>
<li>The **build context** is the set of files made available to the build process.</li>
<li>The build tool processes the instructions, such as selecting a base image, installing dependencies, and copying application files.</li>
<li>**Build caching** can reuse eligible results from earlier steps to reduce repeated work.</li>
<li>A <code>.dockerignore</code> file can **exclude unnecessary files** from the build context, such as local virtual environments, cache files, and **secrets**.</li>
</ul>
<div class="ex"><b>Example</b><br>When a developer changes an API source file, a properly structured Dockerfile may allow <b>dependency-installation steps to be reused</b> rather than repeated.</div>
<h4>Tagging, testing, and sharing</h4>
<ol>
<li>**Build**: Create an image from the Dockerfile.</li>
<li>**Tag**: Assign a **repository name and version identifier**.</li>
<li>**Test**: Run a container and verify that the application works as expected.</li>
<li>**Push**: Upload the image to a registry.</li>
<li>**Pull and deploy**: Retrieve that image in the target environment and run it there.</li>
</ol>
<pre>docker build -t apex-api:1.0 .
docker run --rm -p 8000:8000 apex-api:1.0
docker tag apex-api:1.0 YOUR_USERNAME/apex-api:1.0
docker push YOUR_USERNAME/apex-api:1.0</pre>
<ul>
<li>Replace <code>YOUR_USERNAME</code> with the appropriate **registry namespace**.</li>
<li>Before pushing, **authenticate** to the registry and ensure the image is **tagged for the intended destination**.</li>
<li>The <code>--rm</code> option **removes the stopped container** after it exits; it does **not** delete the image.</li>
</ul>
<div class="hook">🧠 <b>B-T-T-P-P</b> → Build, Tag, Test, Push, Pull &amp; deploy.</div>`}
];
D.NOTES.h=[
{h:"How Containers Communicate: Ports and Service Names",sl:"3·29–30",b:`
<ul>
<li>Containers can communicate with **other containers, the host machine, and external systems** through **networking**.</li>
<li>A **container network** provides a way for connected containers to **exchange data**.</li>
<li>Applications commonly use network communication between a **frontend, backend API, and database**.</li>
<li>Container networking allows services to **remain separate** while still working together.</li>
</ul>
<div class="ex"><b>Example</b><br>A web frontend sends an <b>HTTP request</b> to an API, and the API <b>queries a database</b> to retrieve the requested information.</div>
<h4>Ports, service names, and network access</h4>
<ul>
<li>A **port** identifies a **communication endpoint** used by an application or service.</li>
<li>**Port publishing** makes a container service accessible through a port on the **host machine**.</li>
<li>Containers on the **same suitable Docker network** can usually communicate using their **container or service names** and the relevant listening ports.</li>
<li>**Internal communication** does not always require publishing a port to the host.</li>
</ul>
<div class="ex"><b>Example</b><br>A developer might publish an API on <b>host port 8000</b> so it can be accessed through <code>localhost:8000</code>. A <b>database container</b> can remain accessible <b>only to the API</b> through their shared internal network.</div>
<div class="trap">⚠️ Publishing a port can <b>expose a service beyond the container itself</b>. Developers should publish <b>only the ports that need external access</b> and configure appropriate security controls.</div>`},
{h:"Persistent Storage: Volumes and Bind Mounts",sl:"3·31–32",b:`
<ul>
<li>A container has a **writable layer** where an application can create or modify files while running.</li>
<li>Data stored **only in that layer** is tied to the **container's lifecycle** and may be **lost when the container is removed**.</li>
<li>**Persistent storage** keeps important data available **independently of an individual container's lifecycle**.</li>
<li>**Databases, uploaded files, and application-generated records** often need persistent storage.</li>
</ul>
<div class="ex"><b>Example</b><br>If a <b>database container is removed and recreated</b>, its records should remain available when its storage is correctly configured to persist.</div>
<h4>Volumes and bind mounts</h4>
<table class="t"><tr><th>Approach</th><th>What it is</th><th>Often used for</th></tr>
<tr><td>**Volumes**</td><td>**Managed by Docker**</td><td>**Persistent application data**, such as **database files**</td></tr>
<tr><td>**Bind mounts**</td><td>Connect a **specific file or directory from the host machine** to a path inside the container</td><td>**Development**, when source-code changes need to appear **immediately** inside a container</td></tr></table>
<ul>
<li>A **volume** is often appropriate for persistent **database data**.</li>
<li>A **bind mount** is often convenient when developers want to **edit application files on the host** while running the application inside a container.</li>
</ul>
<div class="hook">🧠 <b>V</b>olume = <b>V</b>ault managed by Docker (database data). <b>B</b>ind mount = <b>B</b>ridge to a folder on your host (live code edits).</div>`},
{h:"Configuring Containers with Environment Variables",sl:"3·33–34",b:`
<ul>
<li>**Environment variables** are **named values** that applications can read at **runtime**.</li>
<li>They allow configuration to be supplied **separately from the application's source code**.</li>
<li>Examples include an API's **listening port, a database hostname, a database name, or a logging level**.</li>
<li>The **same image** can be reused across **development, testing, and production** by supplying different configuration values.</li>
</ul>
<div class="ex"><b>Example</b><br>A development container may connect to a <b>test database</b>, while a production container uses a <b>production database</b> — without requiring separate images solely for those settings.</div>
<div class="trap">⚠️ Environment variables are <b>not automatically secure</b>. Credentials should <b>not</b> be <b>committed to source control</b> or <b>baked into images</b>. Use suitable <b>secret-management mechanisms</b> and restrict access to sensitive configuration.</div>`},
{h:"Why Use Multiple Containers?",sl:"3·35–36",b:`
<ul>
<li>A **multi-container application** divides an application into **separate services** that can run in their own containers.</li>
<li>Each service can focus on a particular responsibility, such as **displaying the interface, processing API requests, or storing data**.</li>
<li>Separate services can be **configured, updated, and scaled independently** when the architecture and infrastructure support it.</li>
<li>Containers communicate through **configured networks and service endpoints**.</li>
</ul>
<div class="ex"><b>Example</b><br>An online shopping application might use a <b>frontend container, a backend API container, and a database container</b>. The API handles application logic and communicates with the database, while the frontend communicates with the API.</div>
<h4>What must be configured?</h4>
<ul>
<li>**Networking**: Which services can communicate with each other?</li>
<li>**Ports**: Which services need to be accessible from outside the container network?</li>
<li>**Storage**: Which data must survive container replacement?</li>
<li>**Configuration**: Which hostnames, ports, and settings does each service need?</li>
<li>**Startup dependencies**: Which services should be started before others, and how does an application handle a dependency that is not ready yet?</li>
</ul>
<div class="trap">⚠️ Starting containers in a particular order does <b>not always mean</b> that a dependent service is <b>ready to accept requests</b>. Applications should handle <b>temporary connection failures</b> appropriately.</div>
<div class="hook">🧠 <b>N-P-S-C-S</b> → Networking, Ports, Storage, Configuration, Startup dependencies.</div>`},
{h:"Managing Multiple Containers with Docker Compose",sl:"3·37–38",b:`
<ul>
<li>**Docker Compose** is a tool for **defining and managing multi-container applications**.</li>
<li>A Compose configuration file, commonly named <code>compose.yaml</code>, describes **services, images or build instructions, networks, volumes, and other settings**.</li>
<li>Developers can **start or stop** the application's services using a **consistent set of commands**.</li>
<li>Compose reduces the need to configure and start **every container separately**.</li>
</ul>
<pre>services:
  api:
    build: .
    ports:
      - "8000:8000"
    environment:
      DB_HOST: db
      DB_NAME: shop
    depends_on:
      - db
  db:
    image: postgres:17
    environment:
      POSTGRES_DB: shop
      POSTGRES_USER: appuser
      POSTGRES_PASSWORD: \${DB_PASSWORD}
    volumes:
      - database_data:/var/lib/postgresql/data
volumes:
  database_data:</pre>
<h4>How to read this compose.yaml</h4>
<ul>
<li><code>api</code> is **built from the application in the current directory**.</li>
<li><code>db</code> uses a **PostgreSQL image**.</li>
<li><code>DB_HOST: db</code> uses the **Compose service name as the database hostname** on the shared default network.</li>
<li><code>database_data</code> stores database files in a **named volume**.</li>
<li><code>\${DB_PASSWORD}</code> supplies a value from the **environment or supported Compose configuration mechanisms**.</li>
</ul>
<h4>Important implementation notes</h4>
<ul>
<li>The API must actually **read** <code>DB_HOST</code> and <code>DB_NAME</code>, and its dependencies must include the necessary **database driver**.</li>
<li><code>depends_on</code> controls **startup ordering**, but by itself it does **not guarantee that PostgreSQL is ready to accept connections**.</li>
<li>Configure <code>DB_PASSWORD</code> **securely**; do **not** commit a real password in a public repository. For real deployments, use an appropriate **secrets-management** approach.</li>
<li>This <code>compose.yaml</code> illustrates the **structure**, not a complete production configuration.</li>
</ul>
<div class="trap">⚠️ <code>depends_on</code> = <b>start order</b> only, <b>not readiness</b>.</div>`}
];
