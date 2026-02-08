### ZeroMQ Concepts and Functions

#### Context
- **Context**: A ZeroMQ context is essential for initializing and managing sockets. It is lightweight and thread-safe.
  - **Initialization**:
    ```cpp
    zmq::context_t context(1);  // Initializes a context with one I/O thread.
    ```
  - **Usage**: The context object is used to create sockets and manage their lifecycles.

#### Sockets
- **Sockets**: ZeroMQ supports various socket types for different communication patterns:
  - **Publisher (PUB)**: Sends messages to multiple subscribers.
  - **Subscriber (SUB)**: Receives messages from a publisher.
  - **Push (PUSH)**: Sends messages to a pull socket.
  - **Pull (PULL)**: Receives messages from a push socket.
- **Initialization and Connection**:
  ```cpp
  zmq::socket_t socket(context, zmq::socket_type::pub);  // Create a PUB socket.
  socket.connect("tcp://localhost:5555");  // Connect the socket to an endpoint.
  ```

#### Polling
- **Polling**: Allows waiting for events (like message arrival) on multiple sockets.
  - **Setup**:
    ```cpp
    zmq::pollitem_t items[] = { {socket, 0, ZMQ_POLLIN, 0} };
    zmq::poll(items, 1, timeout);  // Poll the socket for incoming messages.
    ```
  - **Importance**: Efficiently waits for events on multiple sockets, critical for handling multiple topics or connections.

### Core Functions in Ingress and Egress

#### MqIngress
- **run()**: Sets up the subscriber sockets, polls for incoming messages, and forwards them to subscribers.
- **stop()**: Stops the polling loop.
- **addSubscriber()**: Adds a subscriber to the internal map based on topics.
- **setPublisher()**: Sets the publisher for acknowledging messages.

#### MqEgress
- **publish()**: Sends messages to a specific topic.
- **process_message()**: Processes messages, typically called within the context of polling or other event handling (simplified in our code).

### ZeroMQ Workflow

#### Message Sending and Receiving

1. **Context Initialization**: Both `MqIngress` and `MqEgress` use the same context for efficient resource sharing.
   ```cpp
   auto context = std::make_shared<MqContext>();
   ```

2. **Publisher Setup (MqEgress)**:
   - Create a PUB socket.
   - Connect to the specified endpoint.
   - Send messages to subscribers.
   ```cpp
   zmq::socket_t socket(context->get(), zmq::socket_type::pub);
   socket.connect("tcp://localhost:5555");
   socket.send(zmq::buffer(topic), zmq::send_flags::sndmore);
   socket.send(zmq::buffer(msg), zmq::send_flags::none);
   ```

3. **Subscriber Setup (MqIngress)**:
   - Create SUB sockets for each topic or a single socket for all topics.
   - Connect to the endpoint and subscribe to topics.
   - Poll the sockets for incoming messages.
   ```cpp
   zmq::socket_t socket(context->get(), zmq::socket_type::sub);
   socket.connect("tcp://localhost:5555");
   socket.set(zmq::sockopt::subscribe, topic);
   zmq::poll(pollItems, timeout);
   ```

4. **Polling and Handling Messages (MqIngress)**:
   - Poll for messages on the subscriber sockets.
   - On receiving a message, forward it to the appropriate subscribers.
   ```cpp
   int result = zmq::poll(pollItems, std::chrono::milliseconds(100));
   if (result > 0) {
       zmq::recv_multipart(socket, std::back_inserter(messages), zmq::recv_flags::dontwait);
       forwardMsg(topic, message, subscribers);
   }
   ```

### Ingress and Egress Communication

- **Same Context**: Using the same context for both Ingress and Egress allows them to share the same underlying I/O threads and resources, improving efficiency.
- **Different Contexts**: Different contexts can be used if isolation is needed (e.g., different applications), but they won't share I/O threads.

### Monitoring Sockets in Linux

- **netstat**: A command-line utility to monitor network connections.
  - **Usage**: `netstat -an | grep 5555` // Lists connections on port 5555.
- **ss**: Another utility similar to netstat.
  - **Usage**: `ss -tuln | grep 5555` // Lists TCP and UDP listening sockets on port 5555.

### Example GitHub Repository

Here is a complete guide to set up and run the project on GitHub.

#### Repository Structure
```
mq_project/
├── CMakeLists.txt
├── include/
│   ├── IMqMonitor.hpp
│   ├── IMqPublisher.hpp
│   ├── IMqSubscriber.hpp
│   ├── MqCfg.hpp
│   ├── MqContext.hpp
│   ├── MqEgress.hpp
│   └── MqIngress.hpp
├── src/
│   ├── main.cpp
│   ├── MqContext.cpp
│   └── MqEgress.cpp
│   └── MqIngress.cpp
└── README.md
```

#### CMakeLists.txt

```cmake
cmake_minimum_required(VERSION 3.10)
project(mq_project)

set(CMAKE_CXX_STANDARD 17)
set(CMAKE_CXX_STANDARD_REQUIRED True)

# Include directories
include_directories(include)

# Source files
set(SOURCES
    src/main.cpp
    src/MqContext.cpp
    src/MqEgress.cpp
    src/MqIngress.cpp
)

# Create executable
add_executable(mq_project ${SOURCES})

# Link libraries
find_package(ZeroMQ REQUIRED)
target_link_libraries(mq_project PRIVATE zmq)
```

#### README.md

```markdown
# MQ Project

This project demonstrates a basic message queue system using ZeroMQ. It includes an ingress component for receiving messages and an egress component for sending messages.

## Prerequisites

- CMake 3.10 or higher
- A C++17 compatible compiler
- ZeroMQ library

## Building

1. Clone the repository:
   ```sh
   git clone https://github.com/yourusername/mq_project.git
   cd mq_project
   ```

2. Create a build directory and navigate into it:
   ```sh
   mkdir build
   cd build
   ```

3. Run CMake to configure the project:
   ```sh
   cmake ..
   ```

4. Build the project:
   ```sh
   make
   ```

## Running

Run the executable:
```sh
./mq_project
```

## License

This project is licensed under the MIT License.
```

### Upload to GitHub

1. **Create a new repository on GitHub named `mq_project`.
2. **Initialize the local repository and push the code to GitHub:
   ```sh
   cd mq_project
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin https://github.com/yourusername/mq_project.git
   git push -u origin master
   ```

### Simplified Code

#### include/IMqMonitor.hpp

```cpp
#pragma once
#include <memory>
#include <functional>
#include "zmq.hpp"

using MqMonitorCallback = std::function<void()>;

class IMqMonitor {
public:
    virtual bool addSocket(std::shared_ptr<zmq::socket_t> socket) = 0;
    virtual bool registerCallback(const MqMonitorCallback &callback) = 0;
    virtual ~IMqMonitor() = default;
};
```

#### include/IMqPublisher.hpp

```cpp
#pragma once
#include <string>

class IMqPublisher {
public:
    virtual bool publish(const std::string &topic, const std::string &msg) = 0;
    virtual ~IMqPublisher() = default;
};
```

#### include/IMqSubscriber.hpp

```cpp
#pragma once
#include <string>
#include <vector>
#include <memory>

class IMqSubscriber {
public:
    virtual void handleRecvMsg(const std::string &topic, const std::string &msg) = 0;
    virtual std::vector<std::string> getTopics() = 0;
    virtual ~IMqSubscriber() = default;
};
```

#### include/MqCfg.hpp

```cpp
#pragma once
#include <string>

struct MqCfg {
    std::string consumerUri;
    std::string producerUri;
};
```

#### include/MqContext.hpp

```cpp
#pragma once
#include "zmq.hpp"

class MqContext {
public:
    explicit MqContext(int threads = 1) : context(threads) {}
    zmq::context_t &get() { return context; }

private:
    zmq::context_t context;
};
```

#### include/MqContext.cpp
```cpp
// MqContext.h
#ifndef MQCONTEXT_H
#define MQCONTEXT_H

#include <zmq.hpp> // Assuming zmq.hpp is included to use ZeroMQ's context_t

namespace oam {
namespace mq {

class MqContext {
public:
    // Constructor
    explicit MqContext(int threads);

    // Getter function to access the context
    zmq::context_t &get();

private:
    zmq::context_t context;
};

} // namespace mq
} // namespace oam

#endif // MQCONTEXT_H

```

#### include/MqEgress.hpp

```cpp
#pragma once
#include "IMqPublisher.hpp"
#include "MqCfg.hpp"
#include "MqContext.hpp"
#include <memory>
#include <atomic>
#include "zmq.hpp"

class MqEgress : public IMqPublisher {
public:
    MqEgress(std::shared_ptr<MqContext> mqContext, M

qCfg mqCfg)
        : mqContext(std::move(mqContext)), mqCfg(std::move(mqCfg)), initialized(false), msgId(1) {
        publisherSocket = std::make_shared<zmq::socket_t>(this->mqContext->get(), zmq::socket_type::pub);
        publisherSocket->set(zmq::sockopt::linger, 0);
        publisherSocket->connect(mqCfg.producerUri);
        initialized = true;
    }

    bool publish(const std::string &topic, const std::string &msg) override {
        if (!initialized) return false;
        publisherSocket->send(zmq::buffer(topic), zmq::send_flags::sndmore);
        publisherSocket->send(zmq::buffer(msg), zmq::send_flags::none);
        return true;
    }

private:
    std::shared_ptr<MqContext> mqContext;
    MqCfg mqCfg;
    std::shared_ptr<zmq::socket_t> publisherSocket;
    std::atomic<bool> initialized;
    uint32_t msgId;
};
```

#### include/MqIngress.hpp

```cpp
#pragma once
#include "IMqPublisher.hpp"
#include "IMqSubscriber.hpp"
#include "MqCfg.hpp"
#include "MqContext.hpp"
#include <memory>
#include <atomic>
#include <unordered_map>
#include <vector>
#include "zmq.hpp"

class MqIngress {
public:
    MqIngress(std::shared_ptr<MqContext> mqContext, MqCfg cfg, bool singleSocketMode = false)
        : mqContext(std::move(mqContext)), mqCfg(std::move(cfg)), singleSocketMode(singleSocketMode), running(false) {}

    void run() {
        running = true;
        std::vector<zmq::socket_t> subscriberSockets;
        std::vector<zmq::pollitem_t> pollItems;
        auto topicSubscriptions = topicSubs;

        if (singleSocketMode) {
            zmq::socket_t socket(mqContext->get(), zmq::socket_type::sub);
            socket.connect(mqCfg.consumerUri);
            for (const auto &topicSub : topicSubscriptions) {
                socket.set(zmq::sockopt::subscribe, topicSub.first);
            }
            pollItems.emplace_back(zmq::pollitem_t{socket.handle(), 0, ZMQ_POLLIN, 0});
            subscriberSockets.emplace_back(std::move(socket));
        } else {
            for (const auto &topicSub : topicSubscriptions) {
                zmq::socket_t socket(mqContext->get(), zmq::socket_type::sub);
                socket.connect(mqCfg.consumerUri);
                socket.set(zmq::sockopt::subscribe, topicSub.first);
                pollItems.emplace_back(zmq::pollitem_t{socket.handle(), 0, ZMQ_POLLIN, 0});
                subscriberSockets.emplace_back(std::move(socket));
            }
        }

        while (running) {
            int result = zmq::poll(pollItems, std::chrono::milliseconds(100));
            if (result > 0) {
                std::vector<zmq::message_t> messages;
                for (size_t i = 0; i < pollItems.size(); ++i) {
                    if (pollItems[i].revents & ZMQ_POLLIN) {
                        zmq::recv_multipart(subscriberSockets[i], std::back_inserter(messages), zmq::recv_flags::dontwait);
                        std::string topic = messages[0].to_string();
                        forwardMsg(topic, messages[1].to_string(), topicSubscriptions[topic]);
                        messages.clear();
                    }
                }
            }
        }

        for (auto &socket : subscriberSockets) {
            socket.close();
        }
    }

    void stop() {
        running = false;
    }

    bool addSubscriber(std::weak_ptr<IMqSubscriber> subscriber) {
        if (auto s = subscriber.lock()) {
            for (const auto &topic : s->getTopics()) {
                topicSubs[topic].emplace_back(subscriber);
            }
            return true;
        }
        return false;
    }

    void setPublisher(std::shared_ptr<IMqPublisher> publisher) {
        this->publisher = std::move(publisher);
    }

    std::vector<std::string> getTopics() {
        std::vector<std::string> topics;
        for (const auto &kv : topicSubs) {
            topics.push_back(kv.first);
        }
        return topics;
    }

private:
    void forwardMsg(const std::string &topic, const std::string &msg, std::vector<std::weak_ptr<IMqSubscriber>> &subscribers) {
        for (auto &subscriber : subscribers) {
            if (auto s = subscriber.lock()) {
                s->handleRecvMsg(topic, msg);
            }
        }
    }

    std::shared_ptr<MqContext> mqContext;
    MqCfg mqCfg;
    std::shared_ptr<IMqPublisher> publisher;
    std::unordered_map<std::string, std::vector<std::weak_ptr<IMqSubscriber>>> topicSubs;
    std::atomic<bool> running;
    bool singleSocketMode;
};
```

#### src/main.cpp

```cpp
#include "MqContext.hpp"
#include "MqCfg.hpp"
#include "MqIngress.hpp"
#include "MqEgress.hpp"
#include "IMqSubscriber.hpp"
#include <iostream>

class SimpleSubscriber : public IMqSubscriber {
public:
    void handleRecvMsg(const std::string &topic, const std::string &msg) override {
        std::cout << "Received message on topic " << topic << ": " << msg << std::endl;
    }

    std::vector<std::string> getTopics() override {
        return {"topic1", "topic2"};
    }
};

int main() {
    auto context = std::make_shared<MqContext>();
    MqCfg cfg = {"tcp://localhost:5555", "tcp://localhost:5556"};

    auto ingress = std::make_shared<MqIngress>(context, cfg);
    auto egress = std::make_shared<MqEgress>(context, cfg);

    auto subscriber = std::make_shared<SimpleSubscriber>();
    ingress->addSubscriber(subscriber);
    ingress->setPublisher(egress);

    std::thread ingressThread([&ingress]() { ingress->run(); });

    // Simulate publishing messages
    egress->publish("topic1", "Hello, World!");
    egress->publish("topic2", "Goodbye, World!");

    std::this_thread::sleep_for(std::chrono::seconds(1));
    ingress->stop();

    ingressThread.join();

    return 0;
}
```

### PlantUML Diagrams

#### Class Diagram
```plantuml
@startuml
class IMqMonitor {
  +bool addSocket(shared_ptr<zmq::socket_t> socket)
  +bool registerCallback(const MqMonitorCallback &callback)
}

class IMqPublisher {
  +bool publish(const std::string &topic, const std::string &msg)
}

class IMqSubscriber {
  +void handleRecvMsg(const std::string &topic, const std::string &msg)
  +vector<string> getTopics()
}

class MqCfg {
  +string consumerUri
  +string producerUri
}

class MqContext {
  +MqContext(int threads = 1)
  +zmq::context_t &get()
}

class MqEgress {
  +MqEgress(shared_ptr<MqContext> mqContext, MqCfg mqCfg)
  +bool publish(const std::string &topic, const std::string &msg)
}

class MqIngress {
  +MqIngress(shared_ptr<MqContext> mqContext, MqCfg cfg, bool singleSocketMode = false)
  +void run()
  +void stop()
  +bool addSubscriber(weak_ptr<IMqSubscriber> subscriber)
  +void setPublisher(shared_ptr<IMqPublisher> publisher)
  +vector<string> getTopics()
  +void forwardMsg(const std::string &topic, const std::string &msg, vector<weak_ptr<IMqSubscriber>> &subscribers)
}

IMqMonitor <|-- MqEgress
IMqPublisher <|-- MqEgress
MqContext --> MqEgress
MqCfg --> MqEgress
IMqSubscriber <|-- MqIngress
IMqPublisher <|-- MqIngress
MqContext --> MqIngress
MqCfg --> MqIngress
@enduml
```

#### Sequence Diagram for Message Ingress
```plantuml
@startuml
actor Client
participant "MqIngress" as Ingress
participant "IMqSubscriber" as Subscriber
participant "IMqPublisher" as Publisher
participant "MqContext" as Context
participant "MqCfg" as Config
participant "ZMQ Socket" as Socket

Client -> Ingress: start()
Ingress -> Context: get()
Ingress -> Config: get consumerUri
Ingress -> Socket: connect(consumerUri)
Ingress -> Subscriber: addSubscriber()
loop Polling
    Ingress -> Socket: poll()
    alt Message Received
        Socket -> Ingress: receive()
        Ingress -> Subscriber: forwardMsg(topic, message)
        Subscriber -> Subscriber: handleRecvMsg()
    end
end
Client -> Ingress: stop()
@enduml
```

#### Sequence Diagram for Message Egress
```plantuml
@startuml
actor Client
participant "MqEgress" as Egress
participant "IMqMonitor" as Monitor
participant "MqContext" as Context
participant "MqCfg" as Config
participant "ZMQ Socket" as Socket

Client -> Egress: start()
Egress -> Context: get()
Egress -> Config: get producerUri
Egress -> Socket: connect(producerUri)
Egress -> Monitor

: addSocket(Socket)
loop Publish Messages
    Client -> Egress: publish(topic, message)
    alt Initialized
        Egress -> Socket: send(topic)
        Egress -> Socket: send(message)
    else Not Initialized
        Egress -> Client: error()
    end
end
Client -> Egress: stop()
@enduml
```

### Summary

1. **ZeroMQ Context**: Shared between Ingress and Egress for efficient resource usage.
2. **Sockets**: PUB and SUB sockets for publishing and subscribing to messages.
3. **Polling**: Used to wait for messages on multiple sockets efficiently.
4. **Ingress**: Receives messages and forwards them to subscribers.
5. **Egress**: Publishes messages to a topic.
6. **Monitoring**: Use `netstat` or `ss` to monitor network connections.
7. **Project Structure**: Organized with CMake for building and running.

This should provide you with a comprehensive guide to understanding, building, and running the MQ system using ZeroMQ. If you have any further questions or need more details, feel free to ask!
