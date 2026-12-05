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
*(Opens at `http://localhost:5173`, but data is fetched from the Alwaysdata backend by default)*

---

## ▲ Deploying the Frontend on Vercel (Alwaysdata Backend)

The React app is a static Vite build and the API lives on Alwaysdata, so:

1. Push this repository to GitHub and import it in [Vercel](https://vercel.com/new).
2. Vercel auto-detects **Vite**. Keep:
   - Build command: `npm run build`
   - Output directory: `dist`
3. **Do not set `VITE_API_URL`** in the Vercel project (or set it to `https://kevinassignment.alwaysdata.net`).
   The production build always calls `https://kevinassignment.alwaysdata.net`; a `localhost`
   value in the environment is ignored on purpose, so the deployed site can never try to
   reach your machine.
4. Deploy. `vercel.json` already rewrites client-side routes (`/getproducts`, `/signin`, ...)
   back to `index.html` so React Router works on refresh.

### Alwaysdata backend checklist
- The Flask app must be reachable at `https://kevinassignment.alwaysdata.net`:
  - `/getproducts`, `/addproduct`, `/deleteproduct/<id>`, `/signin`, `/signup`, `/mpesa_payment`
  - `/static/images/<file>` for product photos
- CORS is already enabled in `backend/app.py` (`Access-Control-Allow-Origin: *`), so the
  Vercel domain can call the API from the browser.
- Uploaded photos are stored on Alwaysdata, and the frontend resolves their filenames to
  `https://kevinassignment.alwaysdata.net/static/images/<file>` automatically.

> Note: if you later add cookie-based auth, replace the `*` CORS policy with the exact
> Vercel domain and enable `Access-Control-Allow-Credentials`.

---

## 🐍 Deploying the Flask Backend on Alwaysdata

`https://kevinassignment.alwaysdata.net` returning **502 Bad Gateway** means Passenger could not
reach the Python app. The site itself is down, so every route (including `/`) fails — this is a
server/deployment problem, not a bad Insomnia request.

### 1. Site configuration (admin.alwaysdata.com → Web → Sites)
- Site type: **Python**.
- **WSGI file**: `/home/kevinassignment/<path-to-project>/backend/passenger_wsgi.py`
  (or the repository-root `passenger_wsgi.py`, which loads the same app)
- **Working directory**: the `backend` folder (so `helper.py` and `fruitworld.db` are found).
- Enable the site and note the exact Python version it uses.

### 2. Install the Python packages
Alwaysdata does **not** install `requirements.txt` automatically. Either:
- Admin → Web → your site → **Pip packages**: add `flask` and `pymysql`, or
- SSH: `pip install --user -r requirements.txt`

If `flask` is missing the app cannot start at all; if only `pymysql` is missing the app now
starts anyway and falls back to the bundled SQLite database.

### 3. Environment variables (optional)
The backend reads `MYSQL_HOST`, `MYSQL_USER`, `MYSQL_PASSWORD`, `MYSQL_DATABASE` (defaults match
the current Alwaysdata MySQL account). Set `MYSQL_PASSWORD` in the site environment instead of
keeping it in code. `MPESA_*` variables are read the same way.

### 4. Deploy the code
Upload/pull the repo onto the Alwaysdata account (SSH or their Git deployment), then restart the
site from the admin panel.

### 5. Verify
Open these in a browser or `curl`:
- `https://kevinassignment.alwaysdata.net/` → JSON with the endpoint list
- `https://kevinassignment.alwaysdata.net/health` → `{"status": "ok", "database_backend": ...}`
- `https://kevinassignment.alwaysdata.net/getproducts` → JSON array of products

If `/health` is still 502, read **admin → Logs → error logs**; it shows the Python traceback
(usually a missing package, a wrong WSGI path, or a syntax error) that the 502 page hides.

### Notes
- The username, password and host in `backend/app.py` currently can be rejected by MySQL
  (`1045 Access denied`); the app then falls back to `backend/fruitworld.db`. Fix the credentials
  with the `MYSQL_*` variables above to actually persist data in Alwaysdata MySQL.
- `backend/static/images` and `backend/fruitworld.db` must be writable by the site user.
