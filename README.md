# Basic Pub/Sub System (from scratch)

A tiny **in-memory Publish/Subscribe (Pub/Sub)** implementation written in TypeScript.  
This repo exists as a companion example for a Medium post to explain what Pub/Sub is and what happens “behind the scenes” when you use a message broker or event bus.

> ✅ Goal: show the core mechanics of pub/sub without Kafka/RabbitMQ/Redis/SNS/SQS — just the idea.

---

## What is Pub/Sub?

Pub/Sub is a messaging pattern where:

- **Publishers** send messages to a **topic** (a logical channel) without knowing who receives them.
- **Subscribers** listen to one or more topics without knowing who publishes messages.

This decouples producers and consumers and makes it easier to add new consumers later without changing the publisher.

---

## Project structure

```
.
├── pubsub.ts # PubSub implementation (topics, subscribe, publish)
├── app.ts # Example usage
└── package.json # Scripts & dev dependencies
```

## How it works (code walkthrough)

You can find the explanation in detail in my blog post: [How to Build a Pub/Sub System from Scratch (and Understand How It Really Works)](https://medium.com/@_RR/d6d05c81de8d)

## Requirements

1. Node.js 18+ recommended
2. npm

## Install & Run

Dependencies installation:

```
npm install
```

Run project:

```
npm start
```

Under the hoods it runs:

```
npx tsx app.ts
```

## Notes / limitations (by design)

This is intentionally minimal. Real brokers add things like:

- async delivery (queues, workers)
- persistence (disk log / replay)
- retries / DLQ
- backpressure
- ordering guarantees
- filtering / routing rules
- consumer groups, partitions, etc.
- This repo is only the “core idea”.
