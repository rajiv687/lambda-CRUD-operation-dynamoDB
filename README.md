
# Lambda CRUD Operations on DynamoDB (TypeScript + Node.js 20 + SAM)

This project demonstrates a **modular CRUD Lambda** using **AWS SAM**, **TypeScript**, and **DynamoDB**. Each CRUD operation is implemented in a separate file for maintainability.

---

## 📂 Project Structure

![alt text](assets/image1.png)



---

## ⚡ Features

- Create, Read, Update, Delete items in **DynamoDB**  
- Modular structure with separate files for each operation  
- TypeScript + Node.js 20  
- Testable via **Thunder Client / Postman**  
- Deployed using **AWS SAM**  

---

## 🛠️ Setup Instructions

1. **Install dependencies**

```bash
npm install
```

2. **Compile TypeScript**

```bash
npm run build
```

3. **Deploy with SAM**

```bash
sam build
sam deploy --guided
```
![alt text](assets/image3.png)

![alt text](assets/image2.png)
- Note the **API Gateway URL** after deployment


---

## 📌 API Endpoints

### 1. Create Item

- **POST** `/items`

![alt text](assets/image4.png)

dynamoDB Console:
![alt text](assets/image5.png)


---

### 2. Read All Items

- **GET** `/items`
![alt text](assets/image6.png)

---

### 3. Read One Item

- **GET** `/items/{id}`
![alt text](assets/image7.png)

---

### 4. Update Item

- **PUT** `/items/{id}`
![alt text](assets/image8.png)


---

### 5. Delete Item

- **DELETE** `/items/{id}`
![alt text](assets/image9.png)


---

## 💡 Notes

- `id` is optional when creating a new item; it will auto-generate if not provided  
- Currently, only the `name` field is updated in the PUT request. You can extend it to update multiple fields  

---

## API Gateway 


![alt text](assets/image10.png)


```text
https://o2yzm34mha.execute-api.us-west-1.amazonaws.com/Prod/items
```

---

## 📦 Dependencies

- TypeScript  
- Node.js 20.x  
- AWS SDK v3 (`@aws-sdk/client-dynamodb`, `@aws-sdk/lib-dynamodb`)  
- AWS Lambda Types (`@types/aws-lambda`)  

---
