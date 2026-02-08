
Microservices và Domain Driven Design
Author: Learning Software Engineering with Prof. Trang
Reference: https://www.youtube.com/watch?v=UXHzxX4png0

Microservices Architecture
![image](https://github.com/user-attachments/assets/a7a16a28-71b7-4011-ac4f-e598dc6b19d5)

Monolithic Archetecture 
![image](https://github.com/user-attachments/assets/2c1a6b42-a024-4df5-ba9f-4461eaeb8140)
Scale System:
1. Vertical Scaling: using more powerful Server
2. Horizontal Scaling: using the same server, but use multiple of them
![image](https://github.com/user-attachments/assets/d8a7fa34-0950-4175-a2db-022c0aecb58f)
Probblem of Monolithic:
![image](https://github.com/user-attachments/assets/a0a1a563-fb61-4cf1-bec2-a66b7c9c83b8)

Microservices:
![image](https://github.com/user-attachments/assets/4df57a74-ea2c-4b59-a0f2-296f1f2bb405)
![image](https://github.com/user-attachments/assets/021832b9-a7cc-40cf-96a7-20e496ff700a)
Advantage of Microservices:
![image](https://github.com/user-attachments/assets/f8cd04bf-850d-4ac1-b7a9-3670381a8a77)

Compare Monolithic and Microservices Architecture:
![image](https://github.com/user-attachments/assets/5098688d-b29d-401b-83e0-79beb3665315)

Service discovery
![image](https://github.com/user-attachments/assets/8e9957ce-dc28-4fc4-aa6b-0ef17f5a8345)
2 type:
1. Application-level service discovery
![image](https://github.com/user-attachments/assets/93689eed-db88-4503-94c7-84201a0cec58)
2. Infrastructure deployment service discovery
![image](https://github.com/user-attachments/assets/5027de2b-4eb2-4929-9aa0-f29cb6e3844c)

Service Communication
2 types:
1. Synchronous
![image](https://github.com/user-attachments/assets/25112b02-dea7-437e-add6-deb7fc8d8bac)
Disadvantage:
if inventory Server is delay, the request from another Client will be delay, system stuck at Inventory Service
2. Asynchronous
![image](https://github.com/user-attachments/assets/d0f36b83-c9f7-481c-af87-a5d889d5c85a)

Using:
- Message queue -> each services are independent, do not affect another module

Advantage: More Performance, but usually we use both Synchronous and Asynchronous

Message queue: 0MQ, Kafka
2 types of MQ: 
1. broker: middle processing: A--> Broker --> C
2. broker-less: A----> C
