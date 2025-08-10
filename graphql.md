Interview questions


1. String typed : Graphql schema define data types
2. Schema introspection : client can query the schema itself , documentation of api
3. Efficient data fetching
4. Real-time capabilities


* 
What is the N+1 problem, and how can it be solved?
* The N+1 problem occurs when a query triggers multiple database calls (one for the parent, N for related data). Solve it using DataLoader for batching and caching requests.


w would you handle a complex query that’s slowing down the server?
* Analyze query complexity using tools like graphql-query-complexity.
* Implement pagination to limit data.
* Use DataLoader to batch database calls.
* Cache results with Apollo Server or Redis.
* Optimize database queries or add indexes.
You’re tasked with combining two GraphQL APIs into one. How would you do it?
* Use Apollo Federation or schema stitching.
* Define a gateway to route requests to sub-services.
* Ensure types are compatible across schemas (e.g., shared User type).
* Test with a unified GraphiQL interface.


type User {
  id: ID!
  name: String!
  posts: [Post!]!
}

type Post {
  id: ID!
  title: String!
  content: String!
  author: User!
}

type Query {
  users: [User!]!
  user(id: ID!): User
  posts: [Post!]!
  post(id: ID!): Post
}

type Mutation {
  createPost(title: String!, content: String!, authorId: ID!): Post!
  updatePost(id: ID!, title: String, content: String): Post!
  deletePost(id: ID!): Boolean!
}


Advanced GraphQL Topics
1. Fragments
What: Fragments are reusable pieces of GraphQL queries that allow you to define a set of fields once and reuse them across multiple queries or mutations to avoid duplication.

Why: They improve query readability, maintainability, and reduce errors in complex queries.

How:

Define a fragment using the fragment keyword.
Use it in queries with the ... spread operator.
Example:

graphql

Collapse

Wrap

Copy
fragment UserFields on User {
  id
  name
  email
}

query GetUsers {
  users {
    ...UserFields
  }
}

query GetUser($id: ID!) {
  user(id: $id) {
    ...UserFields
  }
}
Interview Tip: Explain how fragments reduce boilerplate code and make queries easier to refactor. Mention their use in large-scale apps with tools like Apollo Client.



2. Directives
What: Directives are annotations (e.g., @include, @skip, or custom ones) that modify the execution or structure of a GraphQL query or schema.

Why: They enable conditional logic, authentication, or custom behavior without altering resolver logic.

Types:

Built-in Directives:
@include(if: Boolean): Include a field if the condition is true.
@skip(if: Boolean): Skip a field if the condition is true.
@deprecated: Mark fields as deprecated with a reason.
Custom Directives: Define custom logic, e.g., for authentication or formatting.
Example:

graphql

Collapse

Wrap

Copy
type Query {
  secretData: String @auth(requires: ADMIN)
}

query GetData($isAdmin: Boolean!) {
  secretData @include(if: $isAdmin)
}
Custom Directive Example (Apollo Server):

javascript

Collapse

Wrap

Run

Copy
const { SchemaDirectiveVisitor } = require('apollo-server');

class AuthDirective extends SchemaDirectiveVisitor {
  visitFieldDefinition(field) {
    const { requires } = this.args;
    const originalResolve = field.resolve;
    field.resolve = async function (...args) {
      const context = args[2];
      if (!context.user || context.user.role !== requires) {
        throw new Error('Unauthorized');
      }
      return originalResolve.apply(this, args);
    };
  }
}
Interview Tip: Discuss how directives like @auth can enforce role-based access control or how @deprecated helps with schema evolution.



Sure! Let's dive into **`DataLoader`** in **Node.js with GraphQL**, focusing on **how it solves the N+1 problem** — a common performance issue in GraphQL APIs.

---

## 🔍 What is the N+1 Problem?

Suppose you have a GraphQL query like:

```graphql
query {
  posts {
    id
    title
    author {
      id
      name
    }
  }
}
```

If there are 10 posts, and each post has an author, a naive resolver implementation would:

1. Fetch all 10 posts in 1 DB query (✅).
2. For each post, fetch the author in a separate DB query (❌ 10 additional queries).

**Total = 1 + N (10) = 11 DB queries.**
This is the **N+1 problem**.

---

## ✅ Solution: `DataLoader`

`DataLoader` is a utility from Facebook that batches and caches data fetching to solve the N+1 problem.

Install it:

```bash
npm install dataloader
```

---

## 💡 Core Concepts of `DataLoader`

* **Batching**: Groups multiple similar requests into a single one.
* **Caching**: Avoids refetching the same data multiple times in a request cycle.

---

## 🔧 Example Setup

Let's say you have these MongoDB collections:

* `posts`: `{ _id, title, authorId }`
* `users`: `{ _id, name }`

---

### 📁 File Structure (Simplified)

```
.
├── server.js
├── schema.js
├── resolvers.js
├── loaders.js
```

---

### 1. Define the DataLoader (`loaders.js`)

```js
const DataLoader = require('dataloader');
const User = require('./models/user'); // Mongoose User model

// Helper to batch users by their IDs
const batchUsers = async (userIds) => {
  const users = await User.find({ _id: { $in: userIds } });
  const userMap = {};
  users.forEach(user => {
    userMap[user._id] = user;
  });

  return userIds.map(id => userMap[id]); // maintain order
};

module.exports = {
  userLoader: () => new DataLoader(batchUsers)
};
```

---

### 2. GraphQL Resolvers (`resolvers.js`)

```js
module.exports = {
  Query: {
    posts: async (_, __, { db }) => {
      return db.Post.find();
    }
  },
  Post: {
    author: async (parent, _, { loaders }) => {
      return loaders.userLoader.load(parent.authorId);
    }
  }
};
```

---

### 3. Integrate into Server (`server.js`)

```js
const { ApolloServer } = require('apollo-server');
const typeDefs = require('./schema');
const resolvers = require('./resolvers');
const loaders = require('./loaders');
const db = require('./models'); // MongoDB models

const server = new ApolloServer({
  typeDefs,
  resolvers,
  context: () => ({
    db,
    loaders: {
      userLoader: loaders.userLoader()
    }
  })
});

server.listen().then(({ url }) => {
  console.log(`🚀 Server ready at ${url}`);
});
```

---

### 4. GraphQL Schema (`schema.js`)

```js
const { gql } = require('apollo-server');

module.exports = gql`
  type Query {
    posts: [Post!]!
  }

  type Post {
    id: ID!
    title: String!
    author: User!
  }

  type User {
    id: ID!
    name: String!
  }
`;
```

---

## 📊 Without vs With DataLoader

| Scenario           | DB Queries                            |
| ------------------ | ------------------------------------- |
| Without DataLoader | 1 for posts + 10 for authors = 11     |
| With DataLoader    | 1 for posts + 1 batch for authors = 2 |

---

## 🔁 How DataLoader Batches

Suppose in one request, GraphQL calls:

```js
userLoader.load(1);
userLoader.load(2);
userLoader.load(3);
```

Instead of 3 DB calls, `DataLoader` batches them into:

```js
User.find({ _id: { $in: [1, 2, 3] } })
```

And then maps the results back in the correct order.

---

## 🧠 Important Tips

* Always create a **new instance of DataLoader per request** (in `context`) to ensure proper caching and avoid cross-request pollution.
* Avoid using DataLoader for queries that don't benefit from batching (e.g., bulk insertions).

---

## ✅ Summary

* `DataLoader` helps reduce redundant DB calls by batching and caching.
* It's essential for GraphQL APIs that resolve nested relationships.
* Keep it request-scoped, and structure it clearly via `context`.

---

Let me know if you'd like a working repo or want to extend this with nested loaders or error handling!



Absolutely! Let's break down **GraphQL Subscriptions** step-by-step with simple explanations and examples, especially tailored for a **Node.js** developer like you.

---

## 🔥 What is a GraphQL Subscription?

GraphQL **subscriptions** allow clients to receive **real-time updates** from the server via **WebSockets**.

* Unlike queries (single-time fetch) or mutations (data change), **subscriptions maintain a long-lived connection**.
* Useful for: chat apps, notifications, live feeds, etc.

---

## 🧠 How it Works (High-Level)

1. Client subscribes to an event (e.g., `newMessage`).
2. Server holds the WebSocket connection.
3. When the event occurs (e.g., someone sends a message), the server **pushes** the update to all subscribed clients.

---

## 🛠️ How to Set It Up (Node.js + Apollo Server)

Let’s walk through a basic setup.

### 1. **Install Packages**

```bash
npm install graphql apollo-server graphql-ws ws
```

### 2. **Server Setup with Subscriptions**

```js
// server.js
const { ApolloServer } = require('@apollo/server');
const { expressMiddleware } = require('@apollo/server/express4');
const { makeExecutableSchema } = require('@graphql-tools/schema');
const { useServer } = require('graphql-ws/lib/use/ws');
const { createServer } = require('http');
const express = require('express');
const { WebSocketServer } = require('ws');
const cors = require('cors');
const bodyParser = require('body-parser');
const { PubSub } = require('graphql-subscriptions');

const pubsub = new PubSub();

// --- Schema Definition ---
const typeDefs = `
  type Message {
    content: String!
  }

  type Query {
    messages: [Message!]
  }

  type Mutation {
    sendMessage(content: String!): Message!
  }

  type Subscription {
    messageSent: Message!
  }
`;

// --- Resolver Functions ---
const messages = [];

const resolvers = {
  Query: {
    messages: () => messages,
  },
  Mutation: {
    sendMessage: (_, { content }) => {
      const newMessage = { content };
      messages.push(newMessage);
      pubsub.publish('MESSAGE_SENT', { messageSent: newMessage });
      return newMessage;
    },
  },
  Subscription: {
    messageSent: {
      subscribe: () => pubsub.asyncIterator(['MESSAGE_SENT']),
    },
  },
};

// --- Setup Express + WebSocket Server ---
async function startServer() {
  const app = express();
  const httpServer = createServer(app);

  const schema = makeExecutableSchema({ typeDefs, resolvers });

  // WebSocket server
  const wsServer = new WebSocketServer({
    server: httpServer,
    path: '/graphql',
  });

  // GraphQL WebSocket handler
  useServer({ schema }, wsServer);

  // Apollo server (HTTP)
  const server = new ApolloServer({ schema });
  await server.start();
  app.use('/graphql', cors(), bodyParser.json(), expressMiddleware(server));

  httpServer.listen(4000, () =>
    console.log('Server ready at http://localhost:4000/graphql'),
  );
}

startServer();
```

---

## 🚀 Sample Subscription Query (Client)

You can use Apollo Client, or **GraphQL Playground** with WebSocket support.

```graphql
subscription {
  messageSent {
    content
  }
}
```

## ✅ Send a Mutation to Trigger It

```graphql
mutation {
  sendMessage(content: "Hello World!")
}
```

All subscribed clients will receive:

```json
{
  "data": {
    "messageSent": {
      "content": "Hello World!"
    }
  }
}
```

---

## 👀 Concepts Recap

| Concept             | Description                                  |
| ------------------- | -------------------------------------------- |
| `PubSub`            | In-memory publish-subscribe mechanism        |
| `asyncIterator`     | Used to stream data back to clients          |
| `graphql-ws`        | WebSocket protocol for GraphQL subscriptions |
| `ApolloServer + ws` | Set up for HTTP + WebSocket support          |

---

## 🧪 Common Use Cases

* Live chat updates
* Notification badges
* Live location sharing
* Stock price tickers
* Collaborative editing (e.g., Google Docs)

---

## 🧱 Next Steps

Would you like to go deeper into:

* Setting up **Apollo Client** for subscriptions?
* Using **Redis or Kafka PubSub** for distributed systems?
* Handling **authentication with subscriptions**?
* Error handling and reconnections?

Let me know, and I’ll guide you!

