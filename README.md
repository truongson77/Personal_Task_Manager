# 📝 Personal Task Manager – ASP.NET Web API + React

Ứng dụng gồm:
- Backend: ASP.NET Core Web API (.NET 8)
- Frontend: React + Vite
- Database: MySQL (Docker)

## 1. Chuẩn bị môi trường
- NodeJS >= 18
- .NET SDK 8
- Docker Desktop

## 2. Cài MySQL bằng Docker
docker run --name task-mysql \
 -e MYSQL_ROOT_PASSWORD=123456 \
 -e MYSQL_DATABASE=taskdb \
 -p 3306:3306 \
 -d mysql:8.0

## 3. Tạo bảng
USE taskdb;
CREATE TABLE tasks (
    id INT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    due_date DATE NOT NULL,
    status VARCHAR(50) NOT NULL,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

## 4. Config Backend
ConnectionStrings.Default:
server=localhost;port=3306;user=root;password=123456;database=taskdb;

## 5. Chạy Backend
cd TaskApi
dotnet run

Backend chạy tại: http://localhost:5008

## 6. Config Frontend
task-client/src/api/taskApi.js:
API = "http://localhost:5008/api/task";

## 7. Chạy Frontend
cd task-client
npm install
npm run dev
Frontend chạy tại: http://localhost:5173

## 8. Test API - Postman
GET  http://localhost:5008/api/task
POST http://localhost:5008/api/task
PUT  http://localhost:5008/api/task/1
DELETE http://localhost:5008/api/task/1