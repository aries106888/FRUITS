# 🌿 Fruit World / Culture Project

Full-stack application combining a **Python (Flask)** backend with a modern **React 19 + Vite + Bootstrap** frontend.

---

## ☁️ How to Host Your Database on Alwaysdata (Not in Code)

You can push and host your entire database directly on your [Alwaysdata Account](https://admin.alwaysdata.com/).

### Method 1: Automatic Push Script
Run the automated migration tool in your terminal:
```bash
python push_to_alwaysdata.py --host mysql-kevinmodcom.alwaysdata.net --user kevinmodcom --password YOUR_MYSQL_PASSWORD --db kevinmodcom_fruitworld
```
*What this script does:*
1. Connects to your remote Alwaysdata MySQL server.
2. Executes [alwaysdata_fruitworld.sql](file:///c:/Users/Kevin/Desktop/MODCOM/REACTJS/CULTURE/alwaysdata_fruitworld.sql).
3. Creates all tables (`products`, `users`, `contact_messages`, `feedback`, `mpesa_transactions`, `fruit_facts`, `quiz_questions`) and populates them.
4. Automatically saves credentials to `backend/.env` so your Python backend connects to Alwaysdata MySQL.

### Method 2: Manual phpMyAdmin Import on Alwaysdata
1. Log in to [https://admin.alwaysdata.com/](https://admin.alwaysdata.com/).
2. Navigate to **Databases** > **MySQL**.
3. Create your database (e.g. `kevinmodcom_fruitworld`) and assign a user with password.
4. Open **phpMyAdmin** on Alwaysdata.
5. Select your database from the left sidebar.
6. Click the **Import** tab, choose the file [alwaysdata_fruitworld.sql](file:///c:/Users/Kevin/Desktop/MODCOM/REACTJS/CULTURE/alwaysdata_fruitworld.sql), and click **Go**.

---

## 💻 How to Use XAMPP (Local MySQL)
1. Start **XAMPP Control Panel** and click **Start** on **Apache** and **MySQL**.
2. Open [http://localhost/phpmyadmin/](http://localhost/phpmyadmin/).
3. Click the **Import** tab.
4. Select the file [fruitworld.sql](file:///c:/Users/Kevin/Desktop/MODCOM/REACTJS/CULTURE/fruitworld.sql) and click **Go**.
5. Your local database `fruitworld` is now ready.

---

## 🚀 Running the Project

### 1. Start Python Backend
```bash
python backend/app.py
```
*(Runs on `http://127.0.0.1:5000`)*

### 2. Start React Frontend
```bash
npm run dev
```
*(Opens at `http://localhost:5173`)*
