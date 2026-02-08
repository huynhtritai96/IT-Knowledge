
### Code Explanation

- **GET Request Handler**:
  - The server responds with "Hello, world!" for any GET request.
- **POST Request Handler**:
  - Reads the content length to determine how much data to read from the request.
  - If the request is posted to `/notificationSink`, it assumes the body is JSON, parses it, and prints it formatted.
  - Otherwise, it does nothing significant with the data but still prints it formatted.

### Modified Example with Improvements

Here is an improved version of your script:

```python
from http.server import HTTPServer, BaseHTTPRequestHandler
from io import BytesIO
import ssl
import json

class SimpleHTTPRequestHandler(BaseHTTPRequestHandler):

    def do_GET(self):
        self.send_response(200)
        self.end_headers()
        self.wfile.write(b'Hello, world!')

    def do_POST(self):
        content_length = int(self.headers['Content-Length'])
        body = self.rfile.read(content_length)
        response = BytesIO()
        if self.path == '/notificationSink':
            try:
                json_object = json.loads(body)
                print(json.dumps(json_object, indent=4))
                self.send_response(200)
                self.end_headers()
                response.write(b"Received JSON data")
            except json.JSONDecodeError:
                self.send_response(400)
                self.end_headers()
                response.write(b"Invalid JSON")
        else:
            self.send_response(404)
            self.end_headers()
            response.write(b"Path not found")
        self.wfile.write(response.getvalue())

def run(server_class=HTTPServer, handler_class=SimpleHTTPRequestHandler, addr="127.0.0.1", port=8081):
    server_address = (addr, port)
    httpd = server_class(server_address, handler_class)
    httpd.socket = ssl.wrap_socket(httpd.socket, keyfile="key.pem", certfile="cert.pem", server_side=True)
    print(f"Serving HTTPS on {addr} port {port}...")
    httpd.serve_forever()

if __name__ == "__main__":
    run()
```

Sure, let's break down the code you provided and explain what each part does. This will help you understand how the Python HTTP server works and how it handles GET and POST requests.

### Code Breakdown

#### Imports and Setup
```python
from http.server import HTTPServer, BaseHTTPRequestHandler
from io import BytesIO
import ssl
import json
```
- **http.server:** Provides basic classes for creating web servers.
- **io.BytesIO:** Used for handling byte streams, useful for reading and writing bytes.
- **ssl:** Module for handling SSL/TLS encryption.
- **json:** Module for parsing JSON data.

#### HTTP Request Handler Class
```python
class SimpleHTTPRequestHandler(BaseHTTPRequestHandler):
```
- This class inherits from `BaseHTTPRequestHandler` and is used to handle HTTP requests (GET, POST, etc.).

##### GET Request Handling
```python
    def do_GET(self):
        print("Rest server is ready! Waiting the message from client ...")
        self.send_response(200)
        self.end_headers()
        self.wfile.write(b'Hello, world!')
```
- **do_GET:** Method to handle GET requests.
  - `print("Rest server is ready! Waiting the message from client ...")`: Prints a message indicating the server is ready.
  - `self.send_response(200)`: Sends a 200 OK response.
  - `self.end_headers()`: Ends the HTTP headers.
  - `self.wfile.write(b'Hello, world!')`: Writes "Hello, world!" as the response body.

##### POST Request Handling
```python
    def do_POST(self):
        print("do_POST ...")
        content_length = int(self.headers['Content-Length'])
        body = self.rfile.read(content_length)
        if self.path == '/notificationSink':
            print("/notificationSink ...")
            self.send_response(200)
            self.end_headers()
            response = BytesIO()
            json_object = json.loads(body)
            print(json.dumps(json_object, indent=4))
            response.write(json.dumps(json_object, indent=4).encode('utf-8'))
            self.wfile.write(response.getvalue())
        else:
            print("/notificationSink else ...")
            self.send_response(200)
            self.end_headers()
            response = BytesIO()
            json_object = json.loads(body)
            print(json.dumps(json_object, indent=4))
```
- **do_POST:** Method to handle POST requests.
  - `print("do_POST ...")`: Prints a message indicating a POST request is being handled.
  - `content_length = int(self.headers['Content-Length'])`: Reads the Content-Length header to determine the size of the incoming request body.
  - `body = self.rfile.read(content_length)`: Reads the request body based on the content length.
  - `if self.path == '/notificationSink':`: Checks if the request path is `/notificationSink`.
    - `print("/notificationSink ...")`: Prints a message indicating the path.
    - `self.send_response(200)`: Sends a 200 OK response.
    - `self.end_headers()`: Ends the HTTP headers.
    - `response = BytesIO()`: Creates a byte stream to store the response.
    - `json_object = json.loads(body)`: Parses the request body as JSON.
    - `print(json.dumps(json_object, indent=4))`: Prints the JSON data in a formatted manner.
    - `response.write(json.dumps(json_object, indent=4).encode('utf-8'))`: Writes the formatted JSON data to the response byte stream.
    - `self.wfile.write(response.getvalue())`: Sends the response back to the client.
  - `else:`: Handles other paths.
    - `print("/notificationSink else ...")`: Prints a message indicating a different path.
    - `self.send_response(200)`: Sends a 200 OK response.
    - `self.end_headers()`: Ends the HTTP headers.
    - `response = BytesIO()`: Creates a byte stream to store the response.
    - `json_object = json.loads(body)`: Parses the request body as JSON.
    - `print(json.dumps(json_object, indent=4))`: Prints the JSON data in a formatted manner.

#### Server Setup and Execution
```python
httpd = HTTPServer(('127.0.0.1', 8081), SimpleHTTPRequestHandler)
httpd.socket = ssl.wrap_socket(httpd.socket, keyfile="key.pem", certfile="cert.pem", server_side=True)
httpd.serve_forever()
```
- `httpd = HTTPServer(('127.0.0.1', 8081), SimpleHTTPRequestHandler)`: Creates an instance of `HTTPServer` that listens on `127.0.0.1` (localhost) and port `8081`, using `SimpleHTTPRequestHandler` to handle requests.
- `httpd.socket = ssl.wrap_socket(httpd.socket, keyfile="key.pem", certfile="cert.pem", server_side=True)`: Wraps the server socket with SSL/TLS, using the specified key and certificate files (`key.pem` and `cert.pem`).
- `httpd.serve_forever()`: Starts the server and keeps it running indefinitely, waiting for and handling incoming requests.

### Summary

- **GET Requests:** The server responds with "Hello, world!" to any GET request.
- **POST Requests:** The server reads the request body, checks if the path is `/notificationSink`, and handles JSON data accordingly.
- **SSL/TLS:** The server uses SSL/TLS to encrypt the connection.

This simple HTTP server setup can be extended and modified to handle more complex scenarios and provide more detailed responses based on the request paths and data. If you have any specific questions or need further clarification on any part of the code, feel free to ask!

Step to reproduce the Notification:

Sure! Let's go through the steps on how to run and use the provided code to set up an HTTPS server that handles GET and POST requests.

### Steps to Use the Provided Code

1. **Prepare SSL Certificates**: 
   - You need to have SSL certificates (`key.pem` and `cert.pem`) to enable HTTPS. If you don’t have them, you can generate self-signed certificates using OpenSSL.

   ```bash
   openssl req -newkey rsa:2048 -nodes -keyout key.pem -x509 -days 365 -out cert.pem
   ```

2. **Save the Code to a Python File**:
   - Copy the provided code into a file named `simple_https_server.py`.

   ```python
   from http.server import HTTPServer, BaseHTTPRequestHandler
   from io import BytesIO
   import ssl
   import json

   class SimpleHTTPRequestHandler(BaseHTTPRequestHandler):
       def do_GET(self):
           print("Rest server is ready! Waiting the message from client ...")
           self.send_response(200)
           self.end_headers()
           self.wfile.write(b'Hello, world!')

       def do_POST(self):
           print("do_POST ...")
           content_length = int(self.headers['Content-Length'])
           body = self.rfile.read(content_length)
           if self.path == '/notificationSink':
               print("/notificationSink ...")
               self.send_response(200)
               self.end_headers()
               response = BytesIO()
               json_object = json.loads(body)
               print(json.dumps(json_object, indent=4))
               response.write(json.dumps(json_object, indent=4).encode('utf-8'))
               self.wfile.write(response.getvalue())
           else:
               print("/notificationSink else ...")
               self.send_response(200)
               self.end_headers()
               response = BytesIO()
               json_object = json.loads(body)
               print(json.dumps(json_object, indent=4))

   def run(server_class=HTTPServer, handler_class=SimpleHTTPRequestHandler, addr="127.0.0.1", port=8081):
       server_address = (addr, port)
       httpd = server_class(server_address, handler_class)
       httpd.socket = ssl.wrap_socket(httpd.socket, keyfile="key.pem", certfile="cert.pem", server_side=True)
       print(f"Serving HTTPS on {addr} port {port}...")
       httpd.serve_forever()

   if __name__ == "__main__":
       run()
   ```

3. **Run the Server**:
   - Open a terminal or command prompt and navigate to the directory where your `simple_https_server.py` file is located.
   - Run the server using Python.

   ```bash
   python simple_https_server.py
   ```

   - You should see the output indicating the server is running:

   ```
   Serving HTTPS on 127.0.0.1 port 8081...
   ```

4. **Testing the Server**:
   - **GET Request**:
     - Open a web browser and navigate to `https://127.0.0.1:8081`. 
     - Since this is a self-signed certificate, your browser will likely warn you that the connection is not secure. Proceed to the site anyway.
     - You should see "Hello, world!" displayed in the browser.

   - **POST Request**:
     - You can use `curl` or a tool like Postman to send a POST request to the server.
     - Here’s an example using `curl`:

     ```bash
     curl -X POST https://127.0.0.1:8081/notificationSink -H "Content-Type: application/json" -d '{"message": "Hello, server!"}' --insecure
     ```

     - The `--insecure` flag is used to ignore SSL certificate warnings.
     - The server should print the received JSON data in the console.

     ```
     do_POST ...
     /notificationSink ...
     {
         "message": "Hello, server!"
     }
     ```

### Summary

1. Generate SSL certificates.
2. Save the provided code to a file (`simple_https_server.py`).
3. Run the server with Python.
4. Use a web browser or tools like `curl` or Postman to test GET and POST requests.

Example 1: C++ send Notification into Rest server

Sure, let's simplify the example and show you how to set up and run it.

### Simplified Example

We will:
1. Create a simplified `IRestClient` interface with a `postReq` method.
2. Implement a basic `RestClient` class that performs the POST request.
3. Implement the `NtfSubCtrlHandler` class with the `sendNotification` method.
4. Create a main function to demonstrate usage.

### Complete Code Example

#### `IRestClient.h`

```cpp
#ifndef IRESTCLIENT_H
#define IRESTCLIENT_H

#include <string>
#include <utility>

class IRestClient {
public:
    virtual ~IRestClient() = default;
    virtual std::pair<int, std::string> postReq(const std::string &url, const std::string &json, int timeout) = 0;
};

#endif // IRESTCLIENT_H
```

#### `RestClient.h`

```cpp
#ifndef RESTCLIENT_H
#define RESTCLIENT_H

#include "IRestClient.h"
#include <cpprest/http_client.h>
#include <cpprest/filestream.h>
#include <string>

class RestClient : public IRestClient {
public:
    std::pair<int, std::string> postReq(const std::string &url, const std::string &json, int timeout) override {
        using namespace web;
        using namespace web::http;
        using namespace web::http::client;

        http_client_config config;
        config.set_timeout(std::chrono::seconds(timeout));
        config.set_validate_certificates(false); // Disable certificate validation for simplicity

        http_client client(utility::conversions::to_string_t(url), config);
        http_request request(methods::POST);
        request.headers().set_content_type(U("application/json"));
        request.set_body(utility::conversions::to_string_t(json));

        try {
            http_response response = client.request(request).get();
            int status_code = response.status_code();
            std::string response_body = utility::conversions::to_utf8string(response.extract_string().get());
            return std::make_pair(status_code, response_body);
        } catch (const std::exception &e) {
            return std::make_pair(-1, std::string(e.what()));
        }
    }
};

#endif // RESTCLIENT_H
```

#### `NtfSubCtrlHandler.h`

```cpp
#ifndef NTFSUBCTRLHANDLER_H
#define NTFSUBCTRLHANDLER_H

#include "IRestClient.h"
#include <future>
#include <memory>
#include <string>

class NtfSubCtrlHandler {
public:
    NtfSubCtrlHandler(std::shared_ptr<IRestClient> client) : restClient(std::move(client)) {}

    std::future<std::pair<int, std::string>> sendNotification(const std::string &recipientAddr, const std::string &jsonStr, const int &timeout);

private:
    std::shared_ptr<IRestClient> restClient;
};

#endif // NTFSUBCTRLHANDLER_H
```

#### `NtfSubCtrlHandler.cpp`

```cpp
#include "NtfSubCtrlHandler.h"

std::future<std::pair<int, std::string>> NtfSubCtrlHandler::sendNotification(const std::string &recipientAddr, const std::string &jsonStr, const int &timeout) {
    std::weak_ptr<IRestClient> weakRestClient(restClient);
    return std::async(std::launch::async, [weakRestClient = std::move(weakRestClient), recipientAddr, jsonStr, timeout]() {
        auto obj = weakRestClient.lock();
        if (obj) {
            return obj->postReq(recipientAddr, jsonStr, timeout);
        }
        return std::make_pair(-1, std::string(""));
    });
}
```

#### `main.cpp`

```cpp
#include "RestClient.h"
#include "NtfSubCtrlHandler.h"
#include <iostream>

int main() {
    // Create a shared pointer to RestClient
    std::shared_ptr<IRestClient> restClient = std::make_shared<RestClient>();

    // Create an instance of NtfSubCtrlHandler
    NtfSubCtrlHandler handler(restClient);

    // Define the recipient address, JSON string, and timeout
    std::string recipientAddr = "https://127.0.0.1:8081/notificationSink";
    std::string jsonStr = R"({"message": "Hello, server!"})";
    int timeout = 30;

    // Send the notification
    auto futureResult = handler.sendNotification(recipientAddr, jsonStr, timeout);

    // Get the result
    auto result = futureResult.get();

    // Print the result
    int statusCode = result.first;
    std::string response = result.second;

    if (statusCode == 200) {
        std::cout << "Notification sent successfully: " << response << std::endl;
    } else {
        std::cout << "Failed to send notification. Status code: " << statusCode << ", Response: " << response << std::endl;
    }

    return 0;
}
```

### How to Build and Run the Example

1. **Install Dependencies**: Ensure you have installed `cpprestsdk` as described earlier.

2. **Compile the Code**:
   - Save the headers and implementation files (`IRestClient.h`, `RestClient.h`, `NtfSubCtrlHandler.h`, `NtfSubCtrlHandler.cpp`, `main.cpp`) in a directory.
   - Compile the code with the necessary libraries:

     ```bash
     g++ -std=c++11 -o cpp_client main.cpp NtfSubCtrlHandler.cpp -lcpprest -lssl -lcrypto -lboost_system
     ```

3. **Run the Python Server**:
   - Make sure your Python server (`simple_https_server.py`) is running.

4. **Run the C++ Client**:
   - Run the compiled C++ client:

     ```bash
     ./cpp_client
     ```

### Summary

1. **IRestClient**: An interface defining the `postReq` method.
2. **RestClient**: Implements the `IRestClient` interface, performs the HTTP POST request using `cpprestsdk`.
3. **NtfSubCtrlHandler**: Contains the `sendNotification` method that uses `std::async` to send the notification asynchronously.
4. **Main Function**: Demonstrates how to use the `NtfSubCtrlHandler` to send a notification and print the result.

This example provides a complete implementation that you can compile and run to see how the `sendNotification` method works in a real-world scenario.

This setup provides a basic HTTPS server that can handle GET requests by responding with a simple message and POST requests by reading and printing JSON data sent to the `/notificationSink` path. You can extend and modify the server to handle more complex scenarios as needed.

Sure, let's dive into each of these components and explain why they are used in this code:

### 1. Why `std::future`?
`std::future` is used to represent a result that will be available in the future. It is part of C++11's standard library, which supports asynchronous programming.

In this context, `std::future<std::pair<int, std::string>>` is used to:

- **Run the notification sending task asynchronously**: The `sendNotification` method returns a `std::future`, which means the task of sending the notification can run concurrently with other tasks.
- **Retrieve the result later**: The main thread can continue doing other work and later use `future.get()` to get the result of the notification sending task.

### 2. Why `std::weak_ptr` and not `std::shared_ptr`?
`std::weak_ptr` is used to avoid cyclic dependencies and memory leaks. 

- **Avoiding cyclic dependencies**: If `NtfSubCtrlHandler` held a `std::shared_ptr<IRestClient>` and the asynchronous task captured this shared pointer, it would create a reference cycle. The handler and the task would keep each other alive indefinitely, leading to a memory leak.
- **Check if object is still valid**: `std::weak_ptr` allows you to check if the object still exists (i.e., it hasn't been destroyed) before accessing it. This is done using `weakRestClient.lock()` which tries to convert the `weak_ptr` to a `shared_ptr`.

### 3. Why `std::async` and `std::launch::async`?
`std::async` is used to launch a function asynchronously. `std::launch::async` ensures that the function is run on a separate thread immediately.

- **Asynchronous execution**: Using `std::async` with `std::launch::async` ensures that the function will run on a separate thread, allowing the main thread to continue executing other tasks.
- **Concurrency**: This enables the program to handle multiple tasks concurrently, improving performance and responsiveness, especially in I/O-bound operations like network requests.

### 4. Why using `weakRestClient.lock()`?
`weakRestClient.lock()` is used to convert the `std::weak_ptr` to a `std::shared_ptr`.

- **Checking validity**: `weakRestClient.lock()` returns a `shared_ptr` if the object still exists, and `nullptr` if the object has been destroyed. This check is crucial to avoid dereferencing a `nullptr`.
- **Thread safety**: It ensures that the `shared_ptr` will keep the object alive while the asynchronous task is running, avoiding potential race conditions and dangling pointers.

### Putting It All Together
Here's how it works in context:

1. **std::future**:
   - The `sendNotification` method returns a `std::future` so that the caller can retrieve the result of the asynchronous operation later.

2. **std::weak_ptr**:
   - A `std::weak_ptr` to the `IRestClient` is captured to avoid creating a reference cycle and potential memory leak.

3. **std::async**:
   - `std::async` with `std::launch::async` ensures the `postReq` method runs on a separate thread immediately.

4. **weakRestClient.lock()**:
   - Before calling `postReq`, the `weak_ptr` is locked to check if the `IRestClient` is still valid. This ensures safe access to the client object.

### Example Flow
- When `sendNotification` is called, it launches an asynchronous task using `std::async`.
- The task captures a `weak_ptr` to the `IRestClient`.
- Inside the task, it locks the `weak_ptr` to get a `shared_ptr` before calling `postReq`.
- The task runs concurrently, and the main thread can continue its execution.
- The result of the task can be obtained later using the `std::future` returned by `sendNotification`.

This design ensures that the program handles asynchronous operations safely and efficiently, avoiding common pitfalls like memory leaks and race conditions.





