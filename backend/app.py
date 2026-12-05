from flask import *
import base64
import datetime
import json
import os
import sys
import sqlite3
import urllib.request
import urllib.error
import uuid
import pymysql

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
# Load backend/.env if present
_env_path = os.path.join(os.path.dirname(os.path.abspath(__file__)), ".env")
if os.path.exists(_env_path):
    with open(_env_path, "r", encoding="utf-8") as _ef:
        for _line in _ef:
            _line = _line.strip()
            if _line and not _line.startswith("#") and "=" in _line:
                _k, _v = _line.split("=", 1)
                os.environ.setdefault(_k.strip(), _v.strip())
# import helper module
from helper import upload_photo

# initialize web application
app = Flask(__name__, static_folder=os.path.join(os.path.dirname(os.path.abspath(__file__)), "static"))


@app.after_request
def add_cors(response):
    response.headers["Access-Control-Allow-Origin"] = "*"
    response.headers["Access-Control-Allow-Headers"] = "Content-Type, Authorization"
    response.headers["Access-Control-Allow-Methods"] = "GET, POST, PUT, DELETE, OPTIONS"
    return response


# --- SQLite fallback if Alwaysdata MySQL denies access ---
class _CompatCursor:
    def __init__(self, cur, as_dict=False):
        self._cur = cur
        self._as_dict = as_dict
        self._rows = None
        self.rowcount = 0

    def execute(self, sql, params=()):
        self._cur.execute(sql.replace("%s", "?"), params)
        if sql.lstrip().lower().startswith("select"):
            rows = self._cur.fetchall()
            if self._as_dict:
                cols = [d[0] for d in self._cur.description]
                self._rows = [dict(zip(cols, r)) for r in rows]
            else:
                self._rows = rows
            self.rowcount = len(self._rows)
        else:
            self._rows = None
            self.rowcount = self._cur.rowcount

    def fetchone(self):
        return self._rows.pop(0) if self._rows else None

    def fetchall(self):
        return self._rows or []


class _CompatConn:
    def __init__(self, conn):
        self._conn = conn

    def cursor(self, cursorclass=None):
        return _CompatCursor(self._conn.cursor(), as_dict=(cursorclass == pymysql.cursors.DictCursor))

    def commit(self):
        self._conn.commit()

    def close(self):
        self._conn.close()


def connect_db():
    try:
        return pymysql.connect(
            host="mysql-kevinassignment.alwaysdata.net",
            user="kevinassignment_23",
            password=os.environ.get("MYSQL_PASSWORD", ""),
            database="kevinassignment_23",
            connect_timeout=4,
        )
    except Exception:
        db_path = os.path.join(os.path.dirname(os.path.abspath(__file__)), "fruitworld.db")
        conn = sqlite3.connect(db_path)
        cur = conn.cursor()
        cur.execute("CREATE TABLE IF NOT EXISTS users (id INTEGER PRIMARY KEY AUTOINCREMENT, username TEXT, password TEXT, email TEXT UNIQUE, phone TEXT, role TEXT)")
        cur.execute("CREATE TABLE IF NOT EXISTS products (id INTEGER PRIMARY KEY AUTOINCREMENT, product_name TEXT, product_description TEXT, product_category TEXT, product_cost TEXT, product_photo TEXT)")
        cur.execute("CREATE TABLE IF NOT EXISTS mpesa_transactions (id INTEGER PRIMARY KEY AUTOINCREMENT, phone TEXT, amount TEXT, transaction_id TEXT, status TEXT)")
        if cur.execute("SELECT COUNT(*) FROM products").fetchone()[0] == 0:
            cur.executemany(
                "INSERT INTO products (product_name, product_description, product_category, product_cost, product_photo) VALUES (?, ?, ?, ?, ?)",
                [
                    ("Fresh Mango Juice", "100% freshly squeezed ripe tropical mangoes from Machakos.", "Juices", "150", "/images/fruits/farm_mango.jpg"),
                    ("Sweet Ripe Pineapples", "Sun-ripened Thika pineapples, juicy and bursting with sweetness.", "Tropical Fruits", "200", "/images/fruits/farm_pineapple.jpg"),
                    ("Organic Sweet Bananas", "Farm-fresh Kisii Cavendish and sweet yellow bananas.", "Sweet Fruits", "100", "/images/fruits/farm_banana.jpg"),
                    ("Organic Strawberries", "Handpicked fresh highland strawberries with natural aroma.", "Berries", "300", "/images/fruits/farm_strawberry.jpg"),
                    ("Fresh Green Apples", "Crisp, tart, and refreshing Grade-A green apples.", "Sweet Fruits", "250", "/images/fruits/farm_apple.jpg"),
                    ("Fresh Lemon & Lime Pack", "Tangy citrus blend loaded with natural vitamin C.", "Sour Fruits", "120", "/images/fruits/farm_citrus.jpg"),
                    ("Dragon Fruit (Pitaya)", "Exotic tropical fruit packed with antioxidants and fiber.", "Tropical Fruits", "450", "/images/fruits/farm_dragonfruit.jpg"),
                    ("Fresh Blueberries Cup", "Delicious sweet berries ideal for fruit bowls and juices.", "Berries", "350", "/images/fruits/farm_blueberry.jpg"),
                ],
            )
        conn.commit()
        return _CompatConn(conn)


@app.route("/")
def home():
    return send_from_directory(os.path.dirname(os.path.abspath(__file__)), "index.html")


# 1. define your route/endpoint
@app.route("/signup", methods=["POST"])
# 2. define signup function
def signup():
    # 3. get user inputs from the form
    username = request.form.get("username", "")
    password = request.form.get("password", "")
    email = request.form.get("email", "")
    phone = request.form.get("phone", "")
    role = request.form.get("role", "user")

    if not email or not password:
        return jsonify({"message": "email and password are required"}), 400

    # 4. establish connection to database
    connection = connect_db()

    # 5. define your cursor
    cursor = connection.cursor()

    # 6. define sql to insert users
    sql = "insert into users(username, password, email, phone, role) values (%s, %s, %s, %s, %s)"

    # 7. define your data
    data = (username, password, email, phone, role)

    # 8. execute / run query
    cursor.execute(sql, data)

    # 9. commit / save changes
    connection.commit()
    connection.close()

    # 10. give response to the user
    return jsonify({"message": "account created successful"})


# 1. Define your route/endpoint
@app.route("/signin", methods=["POST"])
# 2. Define signin function
def signin():
    # 3. Get user inputs from the form
    email = request.form.get("email", "")
    password = request.form.get("password", "")

    if not email or not password:
        return jsonify({"message": "email and password are required"}), 400

    # 4. establish connection to database
    connection = connect_db()

    # 5. define your cursor
    cursor = connection.cursor(pymysql.cursors.DictCursor)

    # 6. sql to select
    sql = "select * from users where email = %s and password = %s"

    # 7. define your data
    data = (email, password)

    # 8. execute/run query
    cursor.execute(sql, data)
    if cursor.rowcount == 1:
        loginuser = cursor.fetchone()
        connection.close()
        return jsonify({"message": "login successfully", "user": loginuser})
    else:
        connection.close()
        return jsonify({"message": "login failed"})


# 1. Define your route/endpoint
@app.route("/addproduct", methods=["POST"])
# 2. Define addproduct function
def addproduct():
    # 3. Get product inputs from the form
    product_name = request.form.get("product_name", "").strip()
    product_description = request.form.get("product_description", "Fresh farm produce.").strip()
    product_category = request.form.get("product_category", "Fruits").strip()
    product_cost = request.form.get("product_cost", "100").strip()
    product_photo = request.files.get("product_photo")

    if not product_name:
        return jsonify({"message": "product_name is required"}), 400

    photo_value = upload_photo(product_photo) if (product_photo and product_photo.filename) else (request.form.get("product_photo_url") or "/images/hero.png")

    # 4. Connection to database
    connection = connect_db()

    # 5. Define your Cursor
    cursor = connection.cursor()

    # 6. Define sql to insert products
    sql = "insert into products (product_name, product_description, product_category, product_cost, product_photo) values(%s, %s, %s, %s, %s)"

    # 7. Define your data
    data = (product_name, product_description, product_category, product_cost, photo_value)

    # 8. execute / run query
    cursor.execute(sql, data)

    # 9. Commit / save changes
    connection.commit()
    connection.close()

    # 10. Give response to the user
    return jsonify({"message": "product added successful"})


# 1. Define your route/endpoint
@app.route("/getproducts")
# 2. define function to get products
def getproducts():
    # 3. connection to database
    connection = connect_db()

    # 4. define your cursor
    cursor = connection.cursor(pymysql.cursors.DictCursor)

    # 5. define sql to select products
    sql = "select * from products"

    # 6. execute / run query
    cursor.execute(sql)

    # 7. fetch all products
    allproducts = cursor.fetchall()
    connection.close()

    # 8. return all products to the user
    return jsonify(allproducts)


# 1. Define your route/endpoint
@app.route("/deleteproduct/<int:product_id>", methods=["DELETE", "POST"])
# 2. define function to delete product
def deleteproduct(product_id):
    # 3. connection to database
    connection = connect_db()

    # 4. define your cursor
    cursor = connection.cursor()

    # 5. define sql to delete product
    sql = "delete from products where id = %s"

    # 6. execute / run query
    cursor.execute(sql, (product_id,))
    deleted = cursor.rowcount
    connection.commit()
    connection.close()

    # 7. give response to the user
    if deleted == 0:
        return jsonify({"message": "product not found"}), 404
    return jsonify({"message": "product deleted successful", "id": product_id})


def _format_kenya_phone(raw_phone):
    digits = "".join(ch for ch in str(raw_phone or "") if ch.isdigit())
    if digits.startswith("0") and len(digits) == 10:
        return "254" + digits[1:]
    if digits.startswith(("7", "1")) and len(digits) == 9:
        return "254" + digits
    if digits.startswith("254") and len(digits) == 12:
        return digits
    return None


def _send_daraja_stk_push(phone_254, amount_int):
    consumer_key = os.environ.get("MPESA_CONSUMER_KEY", "").strip()
    consumer_secret = os.environ.get("MPESA_CONSUMER_SECRET", "").strip()
    shortcode = os.environ.get("MPESA_SHORTCODE", "174379").strip()
    passkey = os.environ.get("MPESA_PASSKEY", "").strip()
    callback_url = os.environ.get("MPESA_CALLBACK_URL", "https://kevinassignment.alwaysdata.net/mpesa_callback").strip()
    base_url = "https://api.safaricom.co.ke" if os.environ.get("MPESA_ENV") == "production" else "https://sandbox.safaricom.co.ke"

    if not (consumer_key and consumer_secret and passkey):
        return None

    creds = base64.b64encode(f"{consumer_key}:{consumer_secret}".encode()).decode()
    token_req = urllib.request.Request(
        f"{base_url}/oauth/v1/generate?grant_type=client_credentials",
        headers={"Authorization": f"Basic {creds}"},
    )
    with urllib.request.urlopen(token_req, timeout=15) as resp:
        access_token = json.loads(resp.read().decode())["access_token"]

    timestamp = datetime.datetime.now().strftime("%Y%m%d%H%M%S")
    stk_password = base64.b64encode(f"{shortcode}{passkey}{timestamp}".encode()).decode()
    payload = {
        "BusinessShortCode": shortcode,
        "Password": stk_password,
        "Timestamp": timestamp,
        "TransactionType": "CustomerPayBillOnline",
        "Amount": amount_int,
        "PartyA": phone_254,
        "PartyB": shortcode,
        "PhoneNumber": phone_254,
        "CallBackURL": callback_url,
        "AccountReference": "FruitWorld",
        "TransactionDesc": "Fruit World Order Payment",
    }
    stk_req = urllib.request.Request(
        f"{base_url}/mpesa/stkpush/v1/processrequest",
        data=json.dumps(payload).encode(),
        headers={"Authorization": f"Bearer {access_token}", "Content-Type": "application/json"},
        method="POST",
    )
    with urllib.request.urlopen(stk_req, timeout=15) as resp:
        return json.loads(resp.read().decode())


# 1. Define your route/endpoint
@app.route("/mpesa_payment", methods=["POST", "OPTIONS"])
# 2. define mpesa_payment function
def mpesa_payment():
    if request.method == "OPTIONS":
        return jsonify({}), 200

    # 3. get phone and amount from the form (or JSON)
    data = request.form if request.form else (request.get_json(silent=True) or {})
    phone = _format_kenya_phone(data.get("phone", ""))
    if not phone:
        return jsonify({"message": "Invalid phone number. Use 2547XXXXXXXX or 07XXXXXXXX."}), 400

    try:
        amount_int = max(1, int(float(data.get("amount", "0"))))
    except (TypeError, ValueError):
        return jsonify({"message": "Invalid payment amount."}), 400

    # 4. call Daraja STK Push if configured, else simulate locally
    try:
        daraja_res = _send_daraja_stk_push(phone, amount_int)
    except urllib.error.HTTPError as e:
        return jsonify({"message": f"Daraja error: {e.read().decode('utf-8', 'ignore') or e.reason}"}), 502
    except Exception as e:
        return jsonify({"message": f"Failed to reach Safaricom Daraja: {e}"}), 502

    if daraja_res:
        tx_id = daraja_res.get("CheckoutRequestID", f"STK{uuid.uuid4().hex[:8].upper()}")
        msg = daraja_res.get("CustomerMessage") or f"STK Push sent to {phone} for Ksh {amount_int}. Enter your M-Pesa PIN."
        mode = "daraja"
    else:
        tx_id = f"NLK{uuid.uuid4().hex[:7].upper()}"
        msg = f"STK Push initiated to {phone} for Ksh {amount_int}. Please enter your M-Pesa PIN on your phone."
        mode = "simulated"

    # 5. connection to database
    connection = connect_db()

    # 6. define your cursor
    cursor = connection.cursor()

    # 7. define sql to insert transaction
    sql = "insert into mpesa_transactions (phone, amount, transaction_id, status) values (%s, %s, %s, %s)"

    # 8. execute / run query
    cursor.execute(sql, (phone, str(amount_int), tx_id, "Pending" if mode == "daraja" else "Completed"))

    # 9. commit / save changes
    connection.commit()
    connection.close()

    # 10. give response to the user
    return jsonify({
        "status": "success",
        "mode": mode,
        "message": msg,
        "transaction_id": tx_id,
        "amount": str(amount_int),
        "phone": phone,
    })


@app.route("/mpesa_callback", methods=["POST"])
def mpesa_callback():
    return jsonify({"ResultCode": 0, "ResultDesc": "Accepted"})


# run the application
if __name__ == "__main__":
    app.run(debug=True)
