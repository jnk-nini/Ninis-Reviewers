/* Lesson summaries: the key points of each lesson, in the slides' wording.
   Used by "Quick review" and the lesson summary quiz. */
(self.D=self.D||{});
D.SUM={
"a": [
{
"h": "Why Applications Need Data",
"k": "A **database** provides a structured way for applications to **store, organize, retrieve, and manage** persistent information.",
"sl": "1·4"
},
{
"h": "Memory vs. Persistent Data",
"k": "**Persistent data** must remain available after the application process ends, the server restarts, or a user disconnects.",
"sl": "1·5–6"
},
{
"h": "What Does a Database Provide?",
"k": "A database does more than simply keep files. It provides **Storage, Organization, Retrieval, Modification, Consistency, and Controlled access**.",
"sl": "1·7"
},
{
"h": "Application, Database, and Users",
"k": "A typical application does **not** allow users to communicate directly with the database. The application acts as an **intermediary**.",
"sl": "1·8"
},
{
"h": "What Is a Cloud Database?",
"k": "A **cloud database** is a database that is **deployed, delivered, and accessed** through a cloud environment.",
"sl": "1·9"
},
{
"h": "Two Approaches to Deployment",
"k": "A cloud database does **not automatically** mean that the cloud provider manages everything: it can be **Self-Managed** or **Managed**.",
"sl": "1·10"
},
{
"h": "Why Use Cloud Databases?",
"k": "Advantages: **Scalability, Agility, Reduced infrastructure management, Accessibility, Reliability, Flexible costs** — potential advantages, **not guarantees**.",
"sl": "1·11"
},
{
"h": "Database as a Service (DBaaS)",
"k": "**Database as a Service (DBaaS)** is a cloud service model in which a provider delivers database capabilities while managing much of the underlying infrastructure and administrative work.",
"sl": "1·12"
},
{
"h": "Self-Managed vs. DBaaS",
"k": "In DBaaS, the developer keeps the **Application, Data, Queries, and Database Configuration**; the provider takes **Infrastructure, Provisioning, Patching, Backups, Maintenance**.",
"sl": "1·13"
},
{
"h": "What Does a DBaaS Provider Manage?",
"k": "DBaaS shifts infrastructure work to the provider, but the **application developer** remains responsible for how data is protected at the **application level**.",
"sl": "1·14"
},
{
"h": "Examples of DBaaS",
"k": "DBaaS is **not a single database technology**. Relational: Amazon RDS, Google Cloud SQL, Azure SQL Database. NoSQL: Amazon DynamoDB, Google Firestore, Azure Cosmos DB, MongoDB Atlas.",
"sl": "1·15"
},
{
"h": "Benefits and Considerations of DBaaS",
"k": "DBaaS reduces infrastructure administration, but costs can increase, apps may depend on **provider-specific features**, and the provider does **not automatically** make the app secure.",
"sl": "1·16–17"
}
],
"b": [
{
"h": "What Is a Relational Database?",
"k": "A **relational database** organizes data into collections of **tables**; each **row** is one record, each **column** is an attribute.",
"sl": "1·19–20"
},
{
"h": "Primary Key",
"k": "A **primary key** contains a value that **uniquely identifies** a row; two records in the same table should not have the same primary-key value.",
"sl": "1·21"
},
{
"h": "Relationships Between Tables",
"k": "Three relationship types: **One-to-one, One-to-many, Many-to-many**.",
"sl": "1·22"
},
{
"h": "Why Use a Relational Database?",
"k": "Relational databases fit apps that need **structured data, relationships, reliable transactions, consistent data, complex queries, and strong rules**.",
"sl": "1·23"
},
{
"h": "What Is SQL?",
"k": "**SQL (Structured Query Language)** is a **language** used to interact with relational databases — it is **not itself a database**.",
"sl": "1·24–25"
},
{
"h": "SQL and CRUD",
"k": "CRUD → SQL: **Create = INSERT, Read = SELECT, Update = UPDATE, Delete = DELETE**.",
"sl": "1·26"
},
{
"h": "SQL and Relationships (JOIN)",
"k": "SQL can combine information from multiple related tables using operations such as **JOIN**.",
"sl": "1·27"
},
{
"h": "SQL Database Examples",
"k": "SQL-based systems are **not all identical**: PostgreSQL (advanced, extensible), MySQL (popular, hosting), SQL Server (Microsoft, enterprise), SQLite (lightweight, file), Oracle (large-scale business).",
"sl": "1·28"
},
{
"h": "NoSQL Databases",
"k": "**NoSQL** = database technologies that do not rely **exclusively** on the relational table model. It does **not** mean “cannot use SQL.”",
"sl": "1·29"
},
{
"h": "Document and Key-Value Databases",
"k": "**Document** databases store documents similar to **JSON**; **Key-value** databases store **unique key + associated value** pairs for extremely fast access.",
"sl": "1·30–31"
},
{
"h": "Wide-Column and Graph Databases",
"k": "**Wide-column** databases organize data around **rows and column families**; **Graph** databases use **nodes and relationships**.",
"sl": "1·32–33"
},
{
"h": "Why Use NoSQL?",
"k": "NoSQL helps with flexible data, distributed storage, high volume, and **horizontal scaling** — but it does **not automatically** mean faster, better, or more scalable.",
"sl": "1·34"
},
{
"h": "SQL vs NoSQL",
"k": "SQL vs NoSQL differences are **general tendencies, not absolute rules**.",
"sl": "1·35"
},
{
"h": "No Universal “Best” Database",
"k": "Choosing between SQL and NoSQL should begin with **application requirements**, not **popularity**.",
"sl": "1·36"
}
],
"c": [
{
"h": "Managed Database Service",
"k": "A **managed database service** is a cloud service in which the cloud provider **operates and maintains** much of the underlying database infrastructure.",
"sl": "1·38"
},
{
"h": "What Developers Can Focus On",
"k": "Managed services reduce **infrastructure work**, so developers can focus on functionality, data models, queries, security rules, performance, and user experience.",
"sl": "1·39"
},
{
"h": "Managed Database Products",
"k": "AWS: RDS, Aurora, DynamoDB · Azure: SQL Database, Database for PostgreSQL, Cosmos DB · Google Cloud: Cloud SQL, AlloyDB, Firestore, Cloud Spanner.",
"sl": "1·40"
},
{
"h": "Self-Managed vs Managed Service",
"k": "**Neither approach is automatically better**: self-managed gives **greater control**; managed reduces **operational overhead**.",
"sl": "1·41"
},
{
"h": "The Application–Database Relationship",
"k": "The application acts as an **intermediary**, so the database remains **protected from direct user access**.",
"sl": "1·42"
},
{
"h": "Connection Information",
"k": "An app needs **connection information** (host, port, database name, username, password…). A **connection string** combines several of these values.",
"sl": "1·43–44"
},
{
"h": "Request Layers",
"k": "The **frontend** generally should **not** connect directly to a private database; the **backend** controls access.",
"sl": "1·45"
},
{
"h": "Database Drivers and Libraries",
"k": "Apps talk to databases through a **database driver, client library, or framework integration** (Java → **JDBC**).",
"sl": "1·46"
},
{
"h": "Connection Pooling",
"k": "**Connection pooling** maintains a collection of **reusable** database connections, reducing the **overhead** of repeatedly establishing connections.",
"sl": "1·47"
},
{
"h": "Database Credentials",
"k": "**Database credentials** are **authentication** details used to verify that an application or user is **authorized** to access a database.",
"sl": "1·48"
},
{
"h": "Keep Credentials Out of Public Places",
"k": "Credentials should **not** be published on GitHub, embedded in public frontend JavaScript, included in screenshots, shared in public chat channels, or hard-coded into public source code.",
"sl": "1·49"
},
{
"h": "Environment Variables",
"k": "An **environment variable** is a named value provided to an application through its **execution environment** — the source code no longer needs the actual password.",
"sl": "1·50–51"
},
{
"h": "Limits of Environment Variables",
"k": "Environment variables do **not automatically make secrets secure** — they are **not a replacement** for security practices.",
"sl": "1·52"
},
{
"h": "What Is Data Validation?",
"k": "**Data validation** checks whether submitted information meets the **requirements established by an application**.",
"sl": "1·53"
},
{
"h": "Client vs Server-Side Validation",
"k": "**Frontend validation improves user experience; backend validation protects application integrity.**",
"sl": "1·54"
},
{
"h": "Why Validation Matters",
"k": "Validation protects the **quality** of information stored in the database; **database constraints** add another layer of protection.",
"sl": "1·55"
},
{
"h": "Validation vs Security",
"k": "Validation asks “Is this data **acceptable**?” Security asks “Can this user **perform this operation**, and can the input be **processed safely**?”",
"sl": "1·56"
}
],
"d": [
{
"h": "Protecting a Cloud Database",
"k": "**Database security** protects stored information from unauthorized **access, modification, disclosure, and destruction**.",
"sl": "2·4"
},
{
"h": "Essential Security Practices",
"k": "Six practices: **Authentication, Least privilege, Network restriction, Encryption, Secure queries, Credential protection**.",
"sl": "2·5–6"
},
{
"h": "The App Must Enforce Secure Access",
"k": "The backend should **Authenticate → Check permissions → Validate input → Execute safe query**.",
"sl": "2·7"
},
{
"h": "Database Backups",
"k": "A **database backup** is a copy of data used to restore information after accidental deletion, corruption, system failure, or other data-loss events.",
"sl": "2·8"
},
{
"h": "Backup Options",
"k": "Four options: **Full backup or snapshot, Automated backup, Point-in-time recovery (PITR), Manual backup**.",
"sl": "2·9"
},
{
"h": "Backup vs Recovery",
"k": "**Backup** is the process of **preserving** data; **Recovery** is returning data or service to a **usable state**.",
"sl": "2·10"
},
{
"h": "Database Availability",
"k": "**Availability** is the ability to accept requests and provide services when needed — and it is **not the same as performance**.",
"sl": "2·11"
},
{
"h": "Replication, Redundancy, Failover",
"k": "**Replication** copies data · **Redundancy** provides extra resources · **Failover** switches to a functioning standby or replica.",
"sl": "2·12"
},
{
"h": "Availability Is Not Backup",
"k": "A **standby database does not replace a backup strategy** — an accidental deletion may also be replicated.",
"sl": "2·13"
},
{
"h": "Recovery Objectives: RTO and RPO",
"k": "**Recovery Time Objective (RTO)** = max time a service can be unavailable. **Recovery Point Objective (RPO)** = max data loss measured in time.",
"sl": "2·14"
}
],
"e": [
{
"h": "Introduction to Cloud Storage",
"k": "**Cloud storage** lets applications and users store and retrieve data using storage infrastructure **provided over a network**.",
"sl": "2·16"
},
{
"h": "Why Applications Use Cloud Storage",
"k": "Reasons: **Separation, Capacity, Accessibility, Durability and protection, Cost management**.",
"sl": "2·17"
},
{
"h": "The Three Storage Models",
"k": "**File storage** (files and folders), **Object storage** (objects with identifiers and metadata, via APIs), **Block storage** (volume of addressable blocks, like a disk).",
"sl": "2·18"
},
{
"h": "Object Storage",
"k": "An **object** contains the **data itself, metadata, and a unique identifier or key**; objects are organized in **buckets** (Amazon S3, Google Cloud Storage).",
"sl": "2·19"
},
{
"h": "When to Use Object Storage",
"k": "Object storage suits uploads, static website assets, logs and archives, and backups — but it is **not a direct replacement** for every database or disk.",
"sl": "2·20"
},
{
"h": "Block Storage",
"k": "**Block storage** divides data into **fixed-size blocks** presented as a volume — like a **cloud-provided disk** for a virtual machine.",
"sl": "2·21"
},
{
"h": "Block Storage Use Cases",
"k": "Block storage is used for **virtual machines, database workloads, business applications, application servers** — but does not automatically provide a shared folder or a complete database service.",
"sl": "2·22"
},
{
"h": "Comparing the Three Models",
"k": "Example services: **Amazon EFS** = File · **Amazon S3** = Object · **Amazon EBS** = Block.",
"sl": "2·23"
},
{
"h": "Choosing Storage for an App",
"k": "Product images → **object storage**; shared documents → **file storage**; server disk → **block storage**; product details and orders → a **database**.",
"sl": "2·24"
}
]
};

/* Containerization and Cloud-Native Development (added) */
D.SUM.f=[
{"h":"Lesson Objectives","k":"Three parts: **Why Containerization Matters**, **Packaging Applications**, and **Connecting and Configuring Containers**.","sl":"3·2"},
{"h":"From Development to Deployment","k":"An application depends on more than source code (language version, libraries, environment settings, external services), so moving it can introduce **errors even when the code has not changed**.","sl":"3·4"},
{"h":"“It Works on My Machine”","k":"Local software, libraries, and settings are **missing from another computer**, and **different versions** of a dependency can cause different behavior. **Manual setup** is hard to reproduce.","sl":"3·5"},
{"h":"Virtualization and Virtual Machines","k":"**Virtualization** uses software to create **virtual versions** of computing resources, letting **one physical computer** support **multiple isolated** environments.","sl":"3·6"},
{"h":"How Does Virtualization Work?","k":"A **hypervisor** creates and manages VMs and allocates resources. **Type 1** runs directly on the host hardware; **Type 2** runs as an application on top of an existing OS.","sl":"3·7"},
{"h":"What Is a Virtual Machine?","k":"A **VM** is a software-based computer with virtualized hardware. Each VM runs its **own guest operating system, including its own kernel**.","sl":"3·8"},
{"h":"Benefits and Limitations of VMs","k":"Benefits: different operating systems, a separate OS per workload, OS-level control. Limitations: each VM needs its **own guest OS**, OS updates per VM, and **more resources** than a container.","sl":"3·9"},
{"h":"Understanding Containers","k":"A **container** is an **isolated process** that runs an application with its files, libraries, and dependencies. Containers **share the host operating system's kernel**.","sl":"3·10"},
{"h":"How Does a Container Work?","k":"A **container engine or runtime** starts and manages containers. A container is **not simply a small virtual machine**; it is an isolated application process that shares the host kernel.","sl":"3·11"},
{"h":"Why Are Containers Useful?","k":"**Portability, Consistency, Efficiency, Fast deployment, Independent components.** Containerization does **not automatically solve** configuration, security, networking, or persistent-data problems.","sl":"3·12"},
{"h":"Containers vs. Virtual Machines","k":"VMs = **virtual hardware**, each with a guest OS, process separation by VM. Containers = **isolated application processes** sharing the host kernel. **Neither is always better.**","sl":"3·13"},
{"h":"From VMs to Containerized Applications","k":"VMs abstract and allocate **hardware**; containers package and isolate **applications**. Cloud environments commonly use **VMs as the infrastructure** on which containers run.","sl":"3·14"}
];
D.SUM.g=[
{"h":"What Is a Container Image?","k":"A **container image** is a **packaged, read-only template** used to create containers. Images commonly use **layers** that can be reused.","sl":"3·16"},
{"h":"From Image to Running Container","k":"A **container** is a running (or created) **instance of an image**. **Multiple containers** can come from one image; changes to the **writable layer** do not change the image.","sl":"3·17"},
{"h":"Docker","k":"**Docker** provides tools for **building, distributing, and running** containers. It is **not the container itself**: it is a collection of tools and services.","sl":"3·18"},
{"h":"The Basic Docker Workflow","k":"**Write the application → Create a Dockerfile → Build an image → Run a container → Test and adjust.**","sl":"3·19"},
{"h":"Podman","k":"**Podman** manages containers and images, is commonly **daemonless**, and supports **rootless containers**. It overlaps with Docker but is **not identical**.","sl":"3·20"},
{"h":"Docker vs. Podman","k":"Docker Engine commonly uses a **daemon**; Podman is commonly **daemonless**. Both use **OCI-compatible images**, but networking, Compose support, and administration may differ.","sl":"3·21"},
{"h":"What Is a Dockerfile?","k":"A **Dockerfile** is a **text file of build instructions** for an image. It is **not** the running container and **not** the final image.","sl":"3·22"},
{"h":"Common Dockerfile Instructions","k":"**FROM** base image · **WORKDIR** working directory · **COPY** files · **RUN** during build · **ENV** variables · **EXPOSE** documents a port · **CMD** default command.","sl":"3·23"},
{"h":"A Simplified Python API Dockerfile","k":"Start from a Python base image, set **/app**, install dependencies from **requirements.txt**, copy the files, **EXPOSE 8000**, and set the default start **CMD**.","sl":"3·24"},
{"h":"What Is a Container Registry?","k":"A **container registry** stores, manages, and distributes images, organized by **repository** and **tags**. Examples: Docker Hub, GitHub Container Registry, Amazon ECR, Azure Container Registry.","sl":"3·25"},
{"h":"Building a Container Image","k":"Building turns a **Dockerfile and its build context** into an image. **Build caching** reuses earlier steps; **.dockerignore** excludes unnecessary files and secrets.","sl":"3·26"},
{"h":"Tagging, Testing, and Sharing","k":"**Build → Tag → Test → Push → Pull and deploy.** The **--rm** option removes the stopped container, **not the image**.","sl":"3·27"}
];
D.SUM.h=[
{"h":"How Containers Communicate","k":"Containers communicate with **other containers, the host machine, and external systems** through networking. A container network lets connected containers **exchange data**.","sl":"3·29"},
{"h":"Ports, Service Names, and Network Access","k":"**Port publishing** makes a service reachable on a **host port**. Containers on the same Docker network can use **container or service names**. Publish **only** the ports that need external access.","sl":"3·30"},
{"h":"Why Containers Need Persistent Storage","k":"Data in a container's **writable layer** is tied to its lifecycle and may be **lost when the container is removed**. Databases and uploaded files need **persistent storage**.","sl":"3·31"},
{"h":"Volumes and Bind Mounts","k":"**Volumes** are managed by Docker (database files). **Bind mounts** connect a **host file or directory** to a container path (handy in development).","sl":"3·32"},
{"h":"Environment Variables","k":"**Environment variables** are named values read at **runtime**, supplied separately from the source code. The **same image** can be reused across environments.","sl":"3·33"},
{"h":"Environment Variables Are Not Secure by Default","k":"Credentials should **not** be committed to source control or **baked into images**. Use **secret-management** mechanisms and restrict access.","sl":"3·34"},
{"h":"Why Use Multiple Containers?","k":"A **multi-container application** divides an app into services (frontend, API, database) that can be **configured, updated, and scaled independently**.","sl":"3·35"},
{"h":"What Must Be Configured?","k":"**Networking, Ports, Storage, Configuration, Startup dependencies.** Starting order does **not** mean a dependency is **ready**.","sl":"3·36"},
{"h":"Docker Compose","k":"**Docker Compose** defines and manages multi-container apps with a file commonly named **compose.yaml**, so services start and stop with a consistent set of commands.","sl":"3·37"},
{"h":"Reading compose.yaml","k":"**DB_HOST: db** uses the **service name** as the hostname. **depends_on** controls **startup order only**, not readiness. Keep **DB_PASSWORD** out of public repositories.","sl":"3·38"}
];
