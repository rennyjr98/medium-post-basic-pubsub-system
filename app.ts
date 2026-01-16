import { PubSub } from "./pubsub";

const pubSub = new PubSub();

pubSub.subscribe("helloworld", (message) =>
  console.log("Hello World Sub 1", message)
);
pubSub.subscribe("helloworld", (message) =>
  console.log("Hello World Sub 2", message)
);
pubSub.subscribe("helloworld", (message) =>
  console.log("Hello World Sub 3", message)
);
pubSub.subscribe("helloworld", (message) =>
  console.log("Hello World Sub 4", message)
);
pubSub.subscribe("helloworld", (message) =>
  console.log("Hello World Sub 5", message)
);

pubSub.publish("helloworld", { author: "Rene Rodriguez L" });
