Certainly! Let's go through the complete code for each file, define the key concepts, provide an explanation, suggest how you should learn this topic, and offer a PlantUML sequence diagram to make everything clear.

### Complete Code

#### 1. `CMakeLists.txt`

```cmake
cmake_minimum_required(VERSION 3.10)
project(simple_zmq)

# Find ZeroMQ package
find_package(cppzmq REQUIRED)

# Create executables
add_executable(publisher src/publisher.cpp)
add_executable(subscriber1 src/subscriber1.cpp)
add_executable(subscriber2 src/subscriber2.cpp)

# Link ZeroMQ library
target_link_libraries(publisher PRIVATE ${ZMQ_LIBRARIES} cppzmq)
target_link_libraries(subscriber1 PRIVATE ${ZMQ_LIBRARIES} cppzmq)
target_link_libraries(subscriber2 PRIVATE ${ZMQ_LIBRARIES} cppzmq)
```

#### 2. `publisher.cpp`

```cpp
#include <zmq.hpp>
#include <iostream>
#include <string>
#include <thread>

int main() {
    try {
        zmq::context_t context(1);
        zmq::socket_t publisher(context, ZMQ_PUB);
        publisher.bind("tcp://127.0.0.1:5555");

        int i = 0;
        while (true) {
            std::string topic;
            if (i % 2) {
                topic = "CUUP";
            }
            if (i % 2 && i % 3) {
                topic = "CUCP";
            }
            if (i % 5) {
                topic = "DU";
            }
            if (i % 7) {
                topic = "MPLANE";
            }

            std::string data = "Hello, World! " + topic + std::to_string(i);

            zmq::message_t zmqTopic(topic.begin(), topic.end());
            publisher.send(zmqTopic, ZMQ_SNDMORE);

            zmq::message_t msg(data.begin(), data.end());
            publisher.send(msg, zmq::send_flags::none);

            std::cout << "Published: " << msg << std::endl;
            std::this_thread::sleep_for(std::chrono::seconds(1));
            i++;
        }
    }
    catch (const zmq::error_t& e) {
        std::cout << "ZMQ Error: " << e.what() << std::endl;
    }
    catch (const std::exception& e) {
        std::cout << "Error: " << e.what() << std::endl;
    }
    catch (...) {
        std::cout << "Error Unknown" << std::endl;
    }
}
```

#### 3. `subscriber1.cpp`

```cpp
#include <iostream>
#include <string>
#include <zmq.hpp>
#include <zmq_addon.hpp> // zmq::recv_multipart

int main() {
    try {
        zmq::context_t context(1);
        zmq::socket_t subscriber(context, ZMQ_SUB);
        subscriber.connect("tcp://127.0.0.1:5555");
        std::string filter = "DU";
        subscriber.set(zmq::sockopt::subscribe, filter); // Subscribe to DU filter
        filter = "MPLANE";
        subscriber.set(zmq::sockopt::subscribe, filter); // Subscribe to MPLANE filter

        while (true) {
            std::vector<zmq::message_t> msgContainer;
            zmq::recv_multipart(subscriber, std::back_inserter(msgContainer));

            std::string topic(static_cast<char *>(msgContainer[0].data()), msgContainer[0].size());
            std::string data(static_cast<char *>(msgContainer[1].data()), msgContainer[1].size());
            std::cout << "Received: [" << topic << "], data: " << data << std::endl;
        }
    }
    catch (const zmq::error_t& e) {
        std::cout << "ZMQ Error: " << e.what() << std::endl;
    }
    catch (const std::exception& e) {
        std::cout << "Error: " << e.what() << std::endl;
    }
    catch (...) {
        std::cout << "Error Unknown" << std::endl;
    }
}
```

#### 4. `subscriber2.cpp`

```cpp
#include <iostream>
#include <string>
#include <zmq.hpp>
#include <zmq_addon.hpp> // zmq::recv_multipart

int main() {
    try {
        zmq::context_t context(1);
        zmq::socket_t subscriber(context, ZMQ_SUB);
        subscriber.connect("tcp://127.0.0.1:5555");
        std::string filter = "CUCP";
        subscriber.set(zmq::sockopt::subscribe, filter); // Subscribe to CUCP filter
        filter = "CUUP";
        subscriber.set(zmq::sockopt::subscribe, filter); // Subscribe to CUUP filter

        while (true) {
            std::vector<zmq::message_t> msgContainer;
            zmq::recv_multipart(subscriber, std::back_inserter(msgContainer));

            std::string topic(static_cast<char *>(msgContainer[0].data()), msgContainer[0].size());
            std::string data(static_cast<char *>(msgContainer[1].data()), msgContainer[1].size());
            std::cout << "Received: [" << topic << "], data: " << data << std::endl;
        }
    }
    catch (const zmq::error_t& e) {
        std::cout << "ZMQ Error: " << e.what() << std::endl;
    }
    catch (const std::exception& e) {
        std::cout << "Error: " << e.what() << std::endl;
    }
    catch (...) {
        std::cout << "Error Unknown" << std::endl;
    }
}
```

### Key Concepts

1. **ZeroMQ (ZMQ)**:
   - A high-performance asynchronous messaging library.
   - Provides several messaging patterns including Pub/Sub, Request/Reply, etc.

2. **Pub/Sub Pattern**:
   - **Publisher**: Sends messages to multiple subscribers.
   - **Subscriber**: Receives messages from the publisher based on the topics they are subscribed to.

3. **Topics**:
   - Subscribers can filter the messages they receive by subscribing to specific topics. This allows selective message processing.

4. **Context**:
   - Represents the environment for ZeroMQ operations, which manages the resources required by sockets.

5. **Sockets**:
   - `ZMQ_PUB`: Publisher socket used to broadcast messages.
   - `ZMQ_SUB`: Subscriber socket used to receive messages. It can filter messages based on the topic.

6. **Multipart Messages**:
   - ZeroMQ supports sending and receiving multipart messages. This is useful when you want to send structured data (e.g., a topic and a message body).

### Learning Path

1. **Basic Understanding**:
   - Start with basic examples that send and receive simple messages using ZeroMQ.
   - Understand the basics of context and socket creation.

2. **Experiment with Topics**:
   - Implement a Pub/Sub pattern where subscribers filter messages based on topics.
   - Observe how filtering impacts message reception.

3. **Advanced Features**:
   - Learn about multipart messages and how they can be used to send more complex data structures.
   - Explore other messaging patterns like Request/Reply, Push/Pull.

4. **Practical Application**:
   - Build a small application or project that uses ZeroMQ for communication between components.
   - Experiment with message routing, load balancing, and fault tolerance.

### PlantUML Sequence Diagram Example

Here’s a sequence diagram using PlantUML to demonstrate the flow of messages between the publisher and subscribers:

```plaintext
@startuml
actor Publisher
actor Subscriber1
actor Subscriber2

Publisher -> Publisher: Create ZMQ Context
Publisher -> Publisher: Create PUB Socket
Publisher -> Publisher: Bind to "tcp://127.0.0.1:5555"

Subscriber1 -> Subscriber1: Create ZMQ Context
Subscriber1 -> Subscriber1: Create SUB Socket
Subscriber1 -> Publisher: Connect to "tcp://127.0.0.1:5555"
Subscriber1 -> Subscriber1: Subscribe to "DU"
Subscriber1 -> Subscriber1: Subscribe to "MPLANE"

Subscriber2 -> Subscriber2: Create ZMQ Context
Subscriber2 -> Subscriber2: Create SUB Socket
Subscriber2 -> Publisher: Connect to "tcp://127.0.0.1:5555"
Subscriber2 -> Subscriber2: Subscribe to "CUUP"
Subscriber2 -> Subscriber2: Subscribe to "CUCP"

loop Publish Messages
    Publisher -> Subscriber1: Send Topic "DU"
    Subscriber1 -> Subscriber1: Receive and Print "Hello, World! DU"
    Publisher -> Subscriber1: Send Topic "MPLANE"
    Subscriber1 -> Subscriber1: Receive and Print "Hello, World! MPLANE"
    Publisher -> Subscriber2: Send Topic "CUUP"
    Subscriber2 -> Subscriber2: Receive and Print "Hello, World! CUUP"
    Publisher -> Subscriber2: Send Topic "CUCP"
    Subscriber2 -> Subscriber2: Receive and Print "Hello, World! CUCP"
end
@enduml
```

### Summary

- **Concept**: This project uses ZeroMQ’s Pub/Sub pattern to broadcast messages on different topics. Subscribers filter and receive messages based on their subscribed topics.
- **Learning Approach**: Start by understanding the basics of ZeroMQ, experiment with topics, and advance to more complex patterns and features.
- **Diagram**: The sequence diagram helps

 visualize the interaction between the publisher and multiple subscribers, making the flow of messages clearer.

This setup and learning path should help you get a strong grasp of ZeroMQ and its application in real-world scenarios.


Based on the images provided, here’s how you can create a sequence diagram using PlantUML to represent the interaction between a publisher and multiple subscribers using the ZeroMQ Pub/Sub model, particularly when using topics for message filtering.

### PlantUML Sequence Diagram

```plaintext
@startuml
actor Publisher
actor Subscriber1
actor Subscriber2

Publisher -> Publisher: Create ZMQ Context
Publisher -> Publisher: Create PUB Socket
Publisher -> Publisher: Bind to "tcp://127.0.0.1:5555"

Subscriber1 -> Subscriber1: Create ZMQ Context
Subscriber1 -> Subscriber1: Create SUB Socket
Subscriber1 -> Publisher: Connect to "tcp://127.0.0.1:5555"
Subscriber1 -> Subscriber1: Subscribe to "DU"
Subscriber1 -> Subscriber1: Subscribe to "MPLANE"

Subscriber2 -> Subscriber2: Create ZMQ Context
Subscriber2 -> Subscriber2: Create SUB Socket
Subscriber2 -> Publisher: Connect to "tcp://127.0.0.1:5555"
Subscriber2 -> Subscriber2: Subscribe to "CUUP"
Subscriber2 -> Subscriber2: Subscribe to "CUCP"

loop Publish Messages
    Publisher -> Subscriber1: Send Topic "DU"
    Subscriber1 -> Subscriber1: Receive and Print "Hello, World! DU"
    Publisher -> Subscriber1: Send Topic "MPLANE"
    Subscriber1 -> Subscriber1: Receive and Print "Hello, World! MPLANE"
    Publisher -> Subscriber2: Send Topic "CUUP"
    Subscriber2 -> Subscriber2: Receive and Print "Hello, World! CUUP"
    Publisher -> Subscriber2: Send Topic "CUCP"
    Subscriber2 -> Subscriber2: Receive and Print "Hello, World! CUCP"
end
@enduml
```

### Explanation

1. **Publisher**:
    - Creates a ZMQ context and PUB socket.
    - Binds to a TCP address `tcp://127.0.0.1:5555`.
    - Publishes messages with different topics (e.g., "CUUP", "CUCP", "DU", "MPLANE").

2. **Subscriber1**:
    - Creates a ZMQ context and SUB socket.
    - Connects to the publisher's TCP address.
    - Subscribes to topics "DU" and "MPLANE".
    - Receives and prints messages associated with these topics.

3. **Subscriber2**:
    - Similarly, creates a ZMQ context and SUB socket.
    - Connects to the same publisher address.
    - Subscribes to topics "CUUP" and "CUCP".
    - Receives and prints messages associated with these topics.

### How the Code Works

- **Publisher**: The publisher uses conditional logic to determine the topic for each message. It then sends both the topic and the message data. 
- **Subscribers**: Each subscriber subscribes to specific topics. When a message with a matching topic is received, it processes and displays the message.

### Visual Representation

The PlantUML sequence diagram visually represents how the messages are sent from the publisher to the subscribers based on the topic they have subscribed to. This pattern ensures that only the subscribers interested in a specific topic will receive and process those messages.

You can use this PlantUML script to generate a sequence diagram using a PlantUML editor or online tool. This visual aid should help you better understand the flow of messages between the publisher and the subscribers, especially in a topic-based filtering scenario with ZeroMQ.
