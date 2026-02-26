import json
import sqlite3
import os
from flask import Flask, jsonify, request
from flask_cors import CORS

app = Flask(__name__)
CORS(app)

DB_FILE = 'recipes.db'
JSON_FILE = 'US_recipes_null.json'

def get_db_connection():
    conn = sqlite3.connect(DB_FILE)
    conn.row_factory = sqlite3.Row
    return conn

def init_db():
    if not os.path.exists(JSON_FILE):
        print(f"Error: {JSON_FILE} not found!")
        return

    conn = sqlite3.connect(DB_FILE)
    cursor = conn.cursor()
    cursor.execute('DROP TABLE IF EXISTS recipes')

    cursor.execute('''
        CREATE TABLE recipes (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            title VARCHAR,
            cuisine VARCHAR,
            rating FLOAT,
            prep_time INTEGER,
            cook_time INTEGER,
            total_time INTEGER,
            description TEXT,
            nutrients TEXT,
            serves VARCHAR
        )
    ''')

    with open(JSON_FILE, 'r') as f:
        data = json.load(f)

    for key, val in data.items():

        rating = val.get('rating')
        prep = val.get('prep_time')
        cook = val.get('cook_time')
        total = val.get('total_time')

        cursor.execute('''
            INSERT INTO recipes (title, cuisine, rating, prep_time, cook_time, total_time, description, nutrients, serves)
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
        ''', (
            val.get('title'),
            val.get('cuisine'),
            rating if rating is not None and str(rating) != 'NaN' else None,
            prep if prep is not None and str(prep) != 'NaN' else None,
            cook if cook is not None and str(cook) != 'NaN' else None,
            total if total is not None and str(total) != 'NaN' else None,
            val.get('description'),
            json.dumps(val.get('nutrients')), 
            val.get('serves')
        ))

    conn.commit()
    conn.close()
    print("Database with Nutrients & Serves Ready!")


@app.route('/api/recipes', methods=['GET'])
def get_recipes():
    page = int(request.args.get('page', 1))
    limit = int(request.args.get('limit', 15))
    search = request.args.get('search', '')
    offset = (page - 1) * limit

    conn = get_db_connection()
    
    # Query for Search and Pagination
    query = "SELECT * FROM recipes WHERE title LIKE ? OR cuisine LIKE ? ORDER BY rating DESC LIMIT ? OFFSET ?"
    rows = conn.execute(query, ('%'+search+'%', '%'+search+'%', limit, offset)).fetchall()
    
    # Get total count for pagination
    total_count = conn.execute("SELECT COUNT(*) FROM recipes WHERE title LIKE ?", ('%'+search+'%',)).fetchone()[0]
    
    conn.close()

    result = []
    for row in rows:
        d = dict(row)
        if d['nutrients']:
            d['nutrients'] = json.loads(d['nutrients']) 
        result.append(d)

    return jsonify({
        "page": page,
        "limit": limit,
        "total": total_count,
        "data": result
    })

if __name__ == '__main__':
    init_db()
    app.run(debug=True, port=5000)