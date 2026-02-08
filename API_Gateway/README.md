# 9 CommonApi
Reference: https://www.youtube.com/watch?v=zY2DMpCUfCg 

Here's a concise cheat sheet summarizing the key points about each API protocol you mentioned:

### 1. **REST (Representational State Transfer)**
   - **Usage:** Still the top choice for web APIs despite a slight dip.
   - **Pros:** Simple, scalable, stateless, uses standard HTTP methods.
   - **Cons:** Issues with over-fetching or under-fetching data; might require multiple requests, increasing latency.

### 2. **GraphQL**
   - **Developer:** Developed by Facebook.
   - **Pros:** Flexible, efficient, allows fetching all needed data in a single query, supports real-time updates via subscriptions.
   - **Cons:** Can overload the backend due to frontend flexibility, caching is more complex.

### 3. **Webhooks**
   - **Function:** Custom HTTP callbacks triggered by specific events.
   - **Pros:** Enables real-time communication, efficient, supports decoupled architectures.
   - **Use Case:** Reduces need for constant polling, saves computing power and bandwidth.

### 4. **SOAP (Simple Object Access Protocol)**
   - **Usage:** Appears outdated but valuable in specific contexts.
   - **Pros:** Strict standards, strong typing, comprehensive security features (authentication, authorization, encryption).
   - **Ideal for:** Industries needing high security and compliance like financial services, healthcare, government sectors.

### 5. **WebSocket**
   - **Pros:** Persistent, low-latency connection, bidirectional communication.
   - **Ideal for:** Real-time applications like chat, online gaming, trading platforms.

### 6. **gRPC (Google Remote Procedure Call)**
   - **Base:** Built on HTTP/2.
   - **Pros:** High-performance, low latency, high throughput, supports multiple languages.
   - **Use Case:** Effective for distributed systems in data centers.

### 7. **Other Protocols**
   - **Examples:** MQTT, AMQP, SSE, EDI, EDA.
   - **Note:** Each tailored to specific needs and important in various industries.

### Additional Resource:
- **System Design Newsletter:** Covers large-scale system design trends and topics.
- **Subscription Link:** [blog.bytebytego.com](http://blog.bytebytego.com)
- **Readership:** Trusted by 500,000 readers.

This cheat sheet can serve as a quick reference guide for understanding the nuances of these popular API protocols and deciding which might be best suited for specific projects or environments.
