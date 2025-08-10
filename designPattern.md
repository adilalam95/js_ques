```js
Design Patterns: Interview-Ready Guide with Code Examples
This guide covers key design patterns (Creational: Singleton, Builder, Factory; Structural: Facade, Adapter; Behavioral: Strategy, Observer) with concise explanations, analogies, good/bad usage scenarios, JavaScript code examples, and interview tips. Use this for quick review before your interview.
1. Creational Patterns
Purpose: Control object creation for flexibility and efficiency.Analogy: Ordering food at a restaurant—pick a single dish (Singleton), customize step-by-step (Builder), or let the chef choose (Factory).
Singleton Pattern
Purpose: Ensures one instance of a class with global access. Used for shared resources like configuration or loggers.Analogy: A company’s CEO—one leader, accessible to all for decisions.Good Scenario: A configuration manager to ensure consistent app settings (e.g., API keys).

Why Good: Prevents duplicate instances, saves memory, ensures consistency.Bad Scenario: Using Singleton for database query handlers, causing conflicts with independent queries.
Why Bad: Global state hinders testing and independent operations.Code Examples:Good Example:

class ConfigManager {
  constructor() {
    if (ConfigManager.instance) {
      return ConfigManager.instance;
    }
    ConfigManager.instance = this;
    this.apiKey = "xyz789";
  }

  getApiKey() {
    return this.apiKey;
  }
}

const config1 = new ConfigManager();
const config2 = new ConfigManager();
console.log(config1 === config2); // true
console.log(config1.getApiKey()); // xyz789

Bad Example:
class QueryHandler {
  constructor() {
    if (QueryHandler.instance) {
      return QueryHandler.instance;
    }
    QueryHandler.instance = this;
    this.query = "";
  }

  setQuery(query) {
    this.query = query;
  }

  execute() {
    return `Executing ${this.query}`;
  }
}

const handler1 = new QueryHandler();
const handler2 = new QueryHandler();
handler1.setQuery("SELECT * FROM users");
console.log(handler2.execute()); // Executing SELECT * FROM users (shared state issue)

Interview Points:

Why Use: For single, shared resources (e.g., loggers).
Trade-offs: Global state complicates testing; consider dependency injection.
Common Question: “When is Singleton inappropriate?” (Answer: When multiple independent instances are needed, like per-user sessions.)
Tip: Be ready to implement in ES6 (classes) or ES5 (IIFE). Mention testing challenges.

Builder Pattern
Purpose: Constructs complex objects step-by-step, ideal for many parameters to avoid constructor confusion (e.g., new Request(url, method, headers, body, timeout, retries)).Analogy: Ordering a custom pizza—choose crust, sauce, toppings one at a time, then bake.Good Scenario: Building an HTTP request with optional headers, body, etc., for clarity.

Why Good: Readable, supports immutability, handles complex setups.Bad Scenario: Using Builder for a simple Point object with x, y coordinates.
Why Bad: Overcomplicates simple objects; a constructor is enough.Code Examples:Good Example:

class Request {
  constructor(url, method, headers, body) {
    this.url = url;
    this.method = method;
    this.headers = headers;
    this.body = body;
  }

  describe() {
    return `${this.method} ${this.url}`;
  }
}

class RequestBuilder {
  constructor() {
    this.url = "";
    this.method = "GET";
    this.headers = {};
    this.body = null;
  }

  setUrl(url) {
    this.url = url;
    return this;
  }

  setMethod(method) {
    this.method = method;
    return this;
  }

  setHeader(key, value) {
    this.headers[key] = value;
    return this;
  }

  setBody(body) {
    this.body = body;
    return this;
  }

  build() {
    return new Request(this.url, this.method, this.headers, this.body);
  }
}

const builder = new RequestBuilder();
const request = builder
  .setUrl("https://api.example.com")
  .setMethod("POST")
  .setHeader("Authorization", "Bearer token")
  .setBody({ data: "test" })
  .build();
console.log(request.describe()); // POST https://api.example.com

Bad Example:
class Point {
  constructor(x, y) {
    this.x = x;
    this.y = y;
  }
}

class PointBuilder {
  constructor() {
    this.x = 0;
    this.y = 0;
  }

  setX(x) {
    this.x = x;
    return this;
  }

  setY(y) {
    this.y = y;
    return this;
  }

  build() {
    return new Point(this.x, this.y);
  }
}

const builder = new PointBuilder();
const point = builder.setX(10).setY(20).build();
console.log(point); // Point { x: 10, y: 20 }
// Better: const point = new Point(10, 20);

Interview Points:

Why Use: Clarifies complex object creation with many parameters.
Trade-offs: Adds complexity for simple objects.
Common Question: “How does Builder differ from Factory?” (Answer: Builder for step-by-step construction, Factory for type selection.)
Tip: Highlight fluent APIs and uses like query builders or form configs.

Factory Pattern
Purpose: Creates objects without specifying exact classes, encapsulating creation logic.Analogy: A vending machine dispensing snacks based on your selection.Good Scenario: Creating UI components (e.g., primary/secondary buttons) based on input.

Why Good: Decouples client code from classes, easy to extend.Bad Scenario: Using Factory for a single, fixed object type.
Why Bad: Unnecessary abstraction when a constructor suffices.Code Examples:Good Example:

class PrimaryButton {
  render() {
    return "Primary Button";
  }
}

class SecondaryButton {
  render() {
    return "Secondary Button";
  }
}

class ButtonFactory {
  createButton(type) {
    switch (type) {
      case "primary":
        return new PrimaryButton();
      case "secondary":
        return new SecondaryButton();
      default:
        throw new Error("Unknown button type");
    }
  }
}

const factory = new ButtonFactory();
const primary = factory.createButton("primary");
console.log(primary.render()); // Primary Button

Bad Example:
class Button {
  render() {
    return "Button";
  }
}

class ButtonFactory {
  createButton() {
    return new Button(); // Always creates the same type
  }
}

const factory = new ButtonFactory();
const button = factory.createButton();
console.log(button.render()); // Button
// Better: const button = new Button();

Interview Points:

Why Use: For dynamic object creation (e.g., UI elements, API clients).
Trade-offs: Can overcomplicate simple cases; use Abstract Factory for related families.
Common Question: “When to use Factory vs. Builder?” (Answer: Factory for selecting types, Builder for complex construction.)
Tip: Be ready to implement a simple factory or discuss Abstract Factory.

2. Structural Patterns
Purpose: Organize objects into larger structures for flexibility.Analogy: Assembling furniture—use a single manual (Facade) or adapt a mismatched plug (Adapter).
Facade Pattern
Purpose: Simplifies interaction with a complex subsystem via a unified interface.Analogy: A librarian fetching multiple books with one request slip.Good Scenario: Wrapping a payment system (e.g., Stripe) to simplify authentication and charging.

Why Good: Hides complexity, improves client code readability.Bad Scenario: Using Facade for a single, simple function (e.g., string formatter).
Why Bad: Adds pointless abstraction.Code Examples:Good Example:

class PaymentProcessor {
  authenticate() {
    return "Authenticated";
  }

  charge(amount) {
    return `Charged ${amount}`;
  }
}

class PaymentFacade {
  constructor() {
    this.processor = new PaymentProcessor();
  }

  processPayment(amount) {
    return [
      this.processor.authenticate(),
      this.processor.charge(amount),
    ].join("; ");
  }
}

const payment = new PaymentFacade();
console.log(payment.processPayment(50)); // Authenticated; Charged 50

Bad Example:
class StringFormatter {
  format(text) {
    return text.toUpperCase();
  }
}

class StringFacade {
  constructor() {
    this.formatter = new StringFormatter();
  }

  processString(text) {
    return this.formatter.format(text);
  }
}

const facade = new StringFacade();
console.log(facade.processString("hello")); // HELLO
// Better: console.log("hello".toUpperCase());

Interview Points:

Why Use: To simplify complex APIs (e.g., jQuery for DOM).
Trade-offs: May limit advanced features; risks becoming a “god object.”
Common Question: “How does Facade differ from Adapter?” (Answer: Facade simplifies, Adapter converts interfaces.)
Tip: Mention examples like API wrappers or jQuery.

Adapter Pattern
Purpose: Makes incompatible interfaces work together by wrapping one with a compatible interface.Analogy: A power adapter for a US device in a European outlet.Good Scenario: Adapting a legacy XML API to return JSON for a modern frontend.

Why Good: Integrates systems without modifying existing code.Bad Scenario: Using Adapter for compatible interfaces (e.g., two JSON APIs).
Why Bad: Adds redundant complexity.Code Examples:Good Example:

class LegacyApi {
  getXmlData() {
    return "<data>Test</data>";
  }
}

class JsonApi {
  getJsonData() {
    throw new Error("Method not implemented");
  }
}

class XmlToJsonAdapter extends JsonApi {
  constructor() {
    super();
    this.legacyApi = new LegacyApi();
  }

  getJsonData() {
    const xml = this.legacyApi.getXmlData();
    return { message: xml.match(/<data>(.*?)<\/data>/)[1] };
  }
}

const adapter = new XmlToJsonAdapter();
console.log(adapter.getJsonData()); // { message: "Test" }

Bad Example:
class JsonApi {
  getData() {
    return { message: "Hello" };
  }
}

class JsonAdapter {
  constructor() {
    this.api = new JsonApi();
  }

  getData() {
    return this.api.getData(); // No adaptation needed
  }
}

const adapter = new JsonAdapter();
console.log(adapter.getData()); // { message: "Hello" }
// Better: const api = new JsonApi(); console.log(api.getData());

Interview Points:

Why Use: For legacy system integration or third-party APIs.
Trade-offs: Extra abstraction layer; may not cover all edge cases.
Common Question: “When to use Adapter vs. Facade?” (Answer: Adapter for interface conversion, Facade for subsystem simplification.)
Tip: Be ready to design an Adapter for an API mismatch.

3. Behavioral Patterns
Purpose: Manage object interactions and responsibilities for flexible communication.Analogy: Teamwork—switch roles dynamically (Strategy) or broadcast updates (Observer).
Strategy Pattern
Purpose: Defines interchangeable algorithms, selectable at runtime.Analogy: A chef choosing a cooking technique (grill, bake) based on the dish.Good Scenario: Calculating shipping costs (standard, express) dynamically.

Why Good: Eliminates conditionals, improves extensibility.Bad Scenario: Using Strategy for a single, fixed algorithm (e.g., one tax rate).
Why Bad: Overcomplicates simple logic.Code Examples:Good Example:

class ShippingStrategy {
  calculate(cost) {
    throw new Error("Method not implemented");
  }
}

class StandardShipping extends ShippingStrategy {
  calculate(cost) {
    return cost * 0.1;
  }
}

class ExpressShipping extends ShippingStrategy {
  calculate(cost) {
    return cost * 0.2;
  }
}

class ShippingContext {
  constructor(strategy) {
    this.strategy = strategy;
  }

  setStrategy(strategy) {
    this.strategy = strategy;
  }

  calculateShipping(cost) {
    return this.strategy.calculate(cost);
  }
}

const context = new ShippingContext(new StandardShipping());
console.log(context.calculateShipping(100)); // 10
context.setStrategy(new ExpressShipping());
console.log(context.calculateShipping(100)); // 20

Bad Example:
class TaxStrategy {
  calculate(amount) {
    return amount * 0.1; // Always 10%
  }
}

class TaxContext {
  constructor(strategy) {
    this.strategy = strategy;
  }

  calculateTax(amount) {
    return this.strategy.calculate(amount);
  }
}

const context = new TaxContext(new TaxStrategy());
console.log(context.calculateTax(100)); // 10
// Better: const tax = amount => amount * 0.1; console.log(tax(100));

Interview Points:

Why Use: For dynamic algorithm selection (e.g., payment methods).
Trade-offs: Increases class count; use only for multiple algorithms.
Common Question: “How does Strategy improve over conditionals?” (Answer: Encapsulates algorithms, easier to extend.)
Tip: Mention uses like payment gateways or form validation.

Observer Pattern
Purpose: Notifies multiple objects of state changes in a subject.Analogy: A news agency sending headlines to subscribers.Good Scenario: Notifying UI components of form input changes.

Why Good: Decouples components, supports dynamic updates.Bad Scenario: Using Observer for a single, predictable reaction (e.g., one logger).
Why Bad: Overcomplicates; risks memory leaks.Code Examples:Good Example:

class Subject {
  constructor() {
    this.observers = [];
  }

  subscribe(observer) {
    this.observers.push(observer);
  }

  unsubscribe(observer) {
    this.observers = this.observers.filter((obs) => obs !== observer);
  }

  notify(data) {
    this.observers.forEach((observer) => observer.update(data));
  }
}

class Observer {
  constructor(name) {
    this.name = name;
  }

  update(data) {
    console.log(`${this.name} received: ${data}`);
  }
}

const subject = new Subject();
const observer1 = new Observer("UI");
const observer2 = new Observer("Logger");
subject.subscribe(observer1);
subject.subscribe(observer2);
subject.notify("State changed"); // UI received: State changed; Logger received: State changed

Bad Example:
class Subject {
  constructor() {
    this.observers = [];
  }

  subscribe(observer) {
    this.observers.push(observer);
  }

  notify(data) {
    this.observers.forEach((observer) => observer.update(data));
  }
}

class Logger {
  update(data) {
    console.log(`Log: ${data}`);
  }
}

const subject = new Subject();
const logger = new Logger();
subject.subscribe(logger);
subject.notify("Error occurred"); // Log: Error occurred
// Better: console.log("Log: Error occurred");

Interview Points:

Why Use: For event-driven systems (e.g., UI events, pub/sub).
Trade-offs: Memory leaks if not cleaned up; performance issues with many observers.
Common Question: “How to prevent memory leaks in Observer?” (Answer: Implement unsubscribe properly.)
Tip: Relate to JavaScript’s addEventListener or reactive libraries.

Interview Preparation Checklist

Memorize Use Cases: Know good/bad scenarios for each pattern.
Use Analogies: Explain patterns intuitively (e.g., Builder as pizza ordering).
Code Practice: Practice these JavaScript examples for whiteboard coding.
Trade-offs: Discuss pros/cons (e.g., Builder’s readability vs. complexity).
Key Questions:
Why use Builder for many parameters? (Avoids constructor confusion.)
When is Singleton a bad idea? (When independent instances are needed.)
How does Strategy reduce conditionals? (Encapsulates algorithms.)


Real-World Examples:
Singleton: Loggers, config managers.
Builder: HTTP requests, form builders.
Factory: UI components, API clients.
Facade: jQuery, API wrappers.
Adapter: Legacy system integration.
Strategy: Payment processing, sorting.
Observer: Event listeners, reactive frameworks.



Next Steps

Practice Coding: Use these examples to practice whiteboard or live coding.
Mock Interviews: Request coding challenges or quiz questions.
Deep Dive: Ask for more patterns (e.g., Decorator, Command) or specific scenarios.
```
