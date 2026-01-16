type Message = {
  topic: string;
  payload: any;
};

type Subscriber = (message: Message) => void;

export class PubSub {
  #topics = new Map<string, Set<Subscriber>>();

  subscribe(topic: string, subscriber: Subscriber) {
    if (!this.#topics.has(topic)) {
      this.#topics.set(topic, new Set());
    }
    this.#topics.get(topic)!.add(subscriber);

    return () => {
      this.#topics.get(topic)?.delete(subscriber);
    };
  }

  publish(topic: string, payload: any) {
    const subscribers = this.#topics.get(topic);
    if (!subscribers) return;

    const message: Message = { topic, payload };

    for (const subscriber of subscribers) {
      subscriber(message);
    }
  }
}
