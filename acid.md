The **ACID principles** are a set of properties that ensure reliable and consistent database transactions, particularly in relational databases. ACID stands for **Atomicity**, **Consistency**, **Isolation**, and **Durability**. Here's a concise explanation of each:

1. **Atomicity**:
   - Ensures that a transaction is treated as a single, indivisible unit. Either all operations in the transaction are completed successfully, or none of them are applied (all-or-nothing).
   - Example: In a bank transfer, both the debit from one account and credit to another must occur, or neither happens.

2. **Consistency**:
   - Guarantees that a transaction brings the database from one valid state to another, maintaining all predefined rules, constraints, and data integrity.
   - Example: After a transfer, the total balance across accounts remains accurate, and constraints like foreign keys or unique values are upheld.

3. **Isolation**:
   - Ensures that transactions are executed independently of one another. Partial changes from one transaction are not visible to others until the transaction is complete.
   - Example: If two users transfer money simultaneously, one transaction doesn’t see the other’s incomplete changes.

4. **Durability**:
   - Guarantees that once a transaction is committed, it remains permanent, even in the event of a system failure (e.g., power outage).
   - Example: A committed bank transfer is saved to persistent storage, ensuring it’s not lost.

**Use Case**: ACID is critical in systems like banking, e-commerce, or inventory management, where data accuracy and reliability are paramount. Relational databases like PostgreSQL and MySQL are designed to enforce ACID properties, while some NoSQL databases (e.g., MongoDB) may offer partial or tunable ACID compliance for flexibility.

If you need examples or details on how ACID applies to a specific database or scenario, let me know!