"""ChaatMap REST API. Run with: python app.py"""
from __future__ import annotations
import os, re, sqlite3
from pathlib import Path
from functools import wraps
from flask import Flask, jsonify, request, session, send_from_directory, g
from werkzeug.security import generate_password_hash, check_password_hash
from werkzeug.exceptions import BadRequest

BASE = Path(__file__).resolve().parent
DB_PATH = Path(os.environ.get('CHAATMAP_DB', BASE / 'chaatmap.db'))
app = Flask(__name__, static_folder='.', static_url_path='')
app.config.update(SECRET_KEY=os.environ.get('CHAATMAP_SECRET', 'development-only-change-this-secret'), SESSION_COOKIE_HTTPONLY=True, SESSION_COOKIE_SAMESITE='Lax')

SEED = [
(1,'Mahalaxmi Chaat Center','Sindhi Colony','Pani Puri',40,17.4435,78.4983,5,5,5,4,1,'4 PM - 10 PM'),
(2,'Ram Ki Bandi','Nampally','Dosa',60,17.3850,78.4747,5,4,5,5,1,'6 AM - 11 AM'),
(3,'Gokul Chat','Koti','Chaat',50,17.3855,78.4830,4,5,5,5,1,'4 PM - 10 PM'),
(4,'Shah Ghouse Snacks','Tolichowki','Pav Bhaji',80,17.3995,78.4130,4,4,5,5,0,'5 PM - 11 PM'),
(5,'Momos Point','Madhapur','Momos',70,17.4485,78.3915,4,5,4,4,0,'4 PM - 11 PM'),
(6,'Bansilal Mirchi Bajji','Abids','Mirchi Bajji',30,17.3890,78.4750,4,4,4,5,0,'4 PM - 9 PM'),
(7,'Tiffin House','Ameerpet','Idli',35,17.4375,78.4483,5,4,5,4,1,'7 AM - 11 AM'),
(8,'Chutneys Street Corner','Banjara Hills','Dosa',90,17.4156,78.4347,5,5,5,4,1,'7 AM - 10 PM'),
(9,'Pani Puri Junction','Kukatpally','Pani Puri',40,17.4933,78.3990,4,4,4,4,0,'4 PM - 10 PM'),
(10,'Royal Pav Bhaji','Miyapur','Pav Bhaji',75,17.4968,78.3560,5,4,4,5,0,'5 PM - 10 PM'),
(11,'Street Spice Chaat','Dilsukhnagar','Chaat',45,17.3688,78.5247,4,4,4,4,0,'4 PM - 10 PM'),
(12,'Sai Tiffins','Kukatpally','Idli',30,17.4850,78.4100,4,5,4,4,0,'6 AM - 11 AM'),
(13,'Spicy Momos Hub','Gachibowli','Momos',80,17.4401,78.3489,5,5,4,4,1,'4 PM - 11 PM'),
(14,'Charminar Chaat','Charminar','Chaat',40,17.3616,78.4747,5,4,5,5,1,'4 PM - 11 PM'),
(15,'Dosa Corner','Madhapur','Dosa',65,17.4520,78.3850,4,4,4,4,0,'7 AM - 10 PM'),
(16,'Green Chilli Snacks','Ameerpet','Mirchi Bajji',25,17.4385,78.4500,4,4,4,4,0,'4 PM - 9 PM'),
(17,'Sindhi Pani Puri','Sindhi Colony','Pani Puri',35,17.4450,78.5010,5,5,5,4,1,'4 PM - 10 PM'),
(18,'Old City Tiffins','Charminar','Idli',30,17.3600,78.4780,4,4,4,4,0,'7 AM - 11 AM'),
(19,'Food Street Bites','Gachibowli','Pav Bhaji',85,17.4430,78.3500,5,4,5,4,0,'5 PM - 11 PM'),
(20,'Madhapur Chat House','Madhapur','Chaat',55,17.4500,78.3920,4,4,5,4,0,'4 PM - 10 PM')]

def connect():
    if 'db' not in g:
        g.db = sqlite3.connect(DB_PATH)
        g.db.row_factory = sqlite3.Row
        g.db.execute('PRAGMA foreign_keys = ON')
    return g.db

@app.teardown_appcontext
def close_db(_error=None):
    db = g.pop('db', None)
    if db is not None: db.close()

def init_db():
    db = sqlite3.connect(DB_PATH)
    db.executescript('''
    CREATE TABLE IF NOT EXISTS users(id INTEGER PRIMARY KEY, name TEXT NOT NULL, email TEXT NOT NULL UNIQUE COLLATE NOCASE, area TEXT NOT NULL, role TEXT NOT NULL CHECK(role IN ('foodie','vendor')), password_hash TEXT NOT NULL, created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP);
    CREATE TABLE IF NOT EXISTS vendors(id INTEGER PRIMARY KEY, name TEXT NOT NULL, area TEXT NOT NULL, food TEXT NOT NULL, price INTEGER NOT NULL CHECK(price>=0), lat REAL NOT NULL, lng REAL NOT NULL, water REAL NOT NULL, covered REAL NOT NULL, gloves REAL NOT NULL, surroundings REAL NOT NULL, ro INTEGER NOT NULL DEFAULT 0, fssai_status TEXT NOT NULL DEFAULT 'unverified', opening_time TEXT NOT NULL);
    CREATE TABLE IF NOT EXISTS reviews(id INTEGER PRIMARY KEY, vendor_id INTEGER NOT NULL REFERENCES vendors(id) ON DELETE CASCADE, user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE, water INTEGER NOT NULL CHECK(water BETWEEN 1 AND 5), covered INTEGER NOT NULL CHECK(covered BETWEEN 1 AND 5), gloves INTEGER NOT NULL CHECK(gloves BETWEEN 1 AND 5), surroundings INTEGER NOT NULL CHECK(surroundings BETWEEN 1 AND 5), comment TEXT NOT NULL DEFAULT '', created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP, UNIQUE(vendor_id,user_id));
    CREATE INDEX IF NOT EXISTS idx_vendors_area ON vendors(area);
    CREATE INDEX IF NOT EXISTS idx_vendors_food ON vendors(food);
    CREATE INDEX IF NOT EXISTS idx_reviews_vendor ON reviews(vendor_id);
    CREATE TABLE IF NOT EXISTS verification_requests(id INTEGER PRIMARY KEY, vendor_id INTEGER NOT NULL REFERENCES vendors(id) ON DELETE CASCADE, user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE, license_number TEXT NOT NULL, status TEXT NOT NULL DEFAULT 'pending' CHECK(status IN ('pending','approved','rejected')), created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP, reviewed_at TEXT);
    CREATE INDEX IF NOT EXISTS idx_verification_status ON verification_requests(status);
    ''')
    count = db.execute('SELECT COUNT(*) FROM vendors').fetchone()[0]
    if count == 0:
        db.executemany('INSERT INTO vendors(id,name,area,food,price,lat,lng,water,covered,gloves,surroundings,ro,fssai_status,opening_time) VALUES(?,?,?,?,?,?,?,?,?,?,?,?,?,?)', [(*v[:12], 'unverified', v[12]) for v in SEED])
    db.commit(); db.close()

def require_user(fn):
    @wraps(fn)
    def wrapper(*args, **kwargs):
        if not session.get('user_id'): return jsonify(error='Sign in is required for this action.'), 401
        return fn(*args, **kwargs)
    return wrapper

def valid_json():
    data = request.get_json(silent=True)
    if not isinstance(data, dict): raise BadRequest('A JSON object is required.')
    return data

@app.get('/')
def home(): return send_from_directory(BASE, 'index.html')

@app.get('/api/health')
def health(): return jsonify(status='ok', service='ChaatMap API', database='SQLite')

@app.get('/api/vendors')
def vendors():
    rows = connect().execute('''SELECT v.*, COUNT(r.id) review_count,
      COALESCE(AVG(r.water),v.water) avg_water, COALESCE(AVG(r.covered),v.covered) avg_covered,
      COALESCE(AVG(r.gloves),v.gloves) avg_gloves, COALESCE(AVG(r.surroundings),v.surroundings) avg_surroundings
      FROM vendors v LEFT JOIN reviews r ON r.vendor_id=v.id GROUP BY v.id ORDER BY v.name''').fetchall()
    result=[]
    for row in rows:
        d=dict(row); d.update(water=d.pop('avg_water'), covered=d.pop('avg_covered'), gloves=d.pop('avg_gloves'), surroundings=d.pop('avg_surroundings'), fssai=d['fssai_status']=='verified', description='Community-listed street-food location. Hygiene scores are community observations, not an official inspection.')
        result.append(d)
    return jsonify(result)

@app.post('/api/register')
def register():
    d=valid_json(); name=str(d.get('name','')).strip(); email=str(d.get('email','')).strip().lower(); password=str(d.get('password','')); area=str(d.get('area','Other')).strip(); role=str(d.get('role','foodie'))
    if not 2 <= len(name) <= 80: return jsonify(error='Name must contain 2 to 80 characters.'),400
    if not re.fullmatch(r'[^\s@]+@[^\s@]+\.[^\s@]+',email) or len(email)>254: return jsonify(error='Enter a valid email address.'),400
    if len(password)<10 or not re.search(r'[A-Za-z]',password) or not re.search(r'\d',password): return jsonify(error='Password must be at least 10 characters and include a number.'),400
    if role not in ('foodie','vendor'): return jsonify(error='Invalid account role.'),400
    db=connect()
    try:
        cur=db.execute('INSERT INTO users(name,email,area,role,password_hash) VALUES(?,?,?,?,?)',(name,email,area,role,generate_password_hash(password)))
        db.commit()
    except sqlite3.IntegrityError: return jsonify(error='An account with this email already exists.'),409
    session.clear(); session['user_id']=cur.lastrowid; session['user_name']=name
    return jsonify(user={'id':cur.lastrowid,'name':name,'email':email,'area':area,'role':role}),201

@app.post('/api/login')
def login():
    d=valid_json(); email=str(d.get('email','')).strip().lower(); password=str(d.get('password',''))
    row=connect().execute('SELECT * FROM users WHERE email=?',(email,)).fetchone()
    if not row or not check_password_hash(row['password_hash'],password): return jsonify(error='Email or password is incorrect.'),401
    session.clear(); session['user_id']=row['id']; session['user_name']=row['name']
    return jsonify(user={'id':row['id'],'name':row['name'],'email':row['email'],'area':row['area'],'role':row['role']})

@app.post('/api/logout')
def logout(): session.clear(); return jsonify(message='Signed out.')

@app.get('/api/me')
@require_user
def me():
    row=connect().execute('SELECT id,name,email,area,role FROM users WHERE id=?',(session['user_id'],)).fetchone()
    return jsonify(user=dict(row))

@app.post('/api/vendors/<int:vendor_id>/verification')
@require_user
def request_fssai_verification(vendor_id):
    d=valid_json(); license_number=str(d.get('licenseNumber','')).strip().upper()
    if not re.fullmatch(r'\d{14}', license_number):
        return jsonify(error='Enter a 14-digit FSSAI licence/registration number.'),400
    db=connect()
    vendor=db.execute('SELECT id FROM vendors WHERE id=?',(vendor_id,)).fetchone()
    if not vendor: return jsonify(error='Vendor not found.'),404
    pending=db.execute("SELECT 1 FROM verification_requests WHERE vendor_id=? AND status='pending'",(vendor_id,)).fetchone()
    if pending: return jsonify(error='A verification request is already pending for this vendor.'),409
    db.execute('INSERT INTO verification_requests(vendor_id,user_id,license_number) VALUES(?,?,?)',(vendor_id,session['user_id'],license_number)); db.commit()
    return jsonify(message='Verification request submitted for manual review. The listing remains unverified until approved.'),202

@app.post('/api/admin/verification/<int:request_id>/decision')
def decide_verification(request_id):
    admin_token=os.environ.get('CHAATMAP_ADMIN_TOKEN')
    if not admin_token or request.headers.get('X-Admin-Token') != admin_token:
        return jsonify(error='Administrator authorization required.'),403
    d=valid_json(); decision=d.get('decision')
    if decision not in ('approved','rejected'): return jsonify(error='Decision must be approved or rejected.'),400
    db=connect(); row=db.execute('SELECT vendor_id FROM verification_requests WHERE id=? AND status="pending"',(request_id,)).fetchone()
    if not row: return jsonify(error='Pending verification request not found.'),404
    db.execute('UPDATE verification_requests SET status=?, reviewed_at=CURRENT_TIMESTAMP WHERE id=?',(decision,request_id))
    db.execute('UPDATE vendors SET fssai_status=? WHERE id=?',('verified' if decision=='approved' else 'unverified',row['vendor_id']))
    db.commit(); return jsonify(message=f'Verification request {decision}.')

@app.get('/api/reviews')
def get_reviews():
    rows=connect().execute('SELECT r.*,u.name reviewer_name FROM reviews r JOIN users u ON u.id=r.user_id ORDER BY r.created_at DESC LIMIT 500').fetchall()
    result=[]
    for r in rows:
        d=dict(r); d['vendorId']=d.pop('vendor_id'); d['reviewer']=d.pop('reviewer_name'); d['date']=d['created_at']; d['score']=round(d['water']*.4+d['covered']*.25+d['gloves']*.2+d['surroundings']*.15,1); result.append(d)
    return jsonify(result)

@app.post('/api/reviews')
@require_user
def add_review():
    d=valid_json()
    try:
        vendor_id=int(d.get('vendorId')); scores={k:int(d.get(k)) for k in ('water','covered','gloves','surroundings')}
    except (TypeError,ValueError): return jsonify(error='Vendor and all four hygiene ratings are required.'),400
    if any(v<1 or v>5 for v in scores.values()): return jsonify(error='Each hygiene rating must be from 1 to 5.'),400
    comment=str(d.get('comment','')).strip()
    if len(comment)>500: return jsonify(error='Review comment must be 500 characters or fewer.'),400
    db=connect()
    if not db.execute('SELECT 1 FROM vendors WHERE id=?',(vendor_id,)).fetchone(): return jsonify(error='Vendor not found.'),404
    try:
        db.execute('INSERT INTO reviews(vendor_id,user_id,water,covered,gloves,surroundings,comment) VALUES(?,?,?,?,?,?,?)',(vendor_id,session['user_id'],scores['water'],scores['covered'],scores['gloves'],scores['surroundings'],comment)); db.commit()
    except sqlite3.IntegrityError: return jsonify(error='You have already reviewed this vendor.'),409
    return jsonify(message='Review saved to the shared database.'),201

@app.errorhandler(BadRequest)
def bad_request(error): return jsonify(error=str(error.description)),400

if __name__ == '__main__':
    init_db()
    app.run(host='127.0.0.1', port=int(os.environ.get('PORT',5000)), debug=False)
