import json
import sqlite3
import os

def init_db():

    json_file = 'US_recipes_null.json'
    
    if not os.path.exists(json_file):
        print(f"Error: {json_file} not found!")
        return

    with open(json_file, 'r') as f:
        data = json.load(f)

    conn = sqlite3.connect('recipes.db')
    cursor = conn.cursor()

    cursor.execute('DROP TABLE IF EXISTS recipes')
    cursor.execute('''
        CREATE TABLE recipes (
            id INTEGER PRIMARY KEY,
            title TEXT,
            cuisine TEXT,
            description TEXT,
            rating REAL,
            total_time INTEGER,
            ingredients TEXT
        )
    ''')

    for key in data:
        val = data[key]
        cursor.execute('''
            INSERT INTO recipes (title, cuisine, description, rating, total_time, ingredients)
            VALUES (?, ?, ?, ?, ?, ?)
        ''', (
            val.get('title', 'Untitled Recipe'),
            val.get('cuisine', 'Southern'),
            val.get('description', ''),
            val.get('rating') if val.get('rating') is not None else 0.0,
            val.get('total_time') if val.get('total_time') is not None else 0,
            ", ".join(val.get('ingredients', []))
        ))

    conn.commit()
    conn.close()
    print("Database created and cleaned!")

if __name__ == "__main__":
    init_db()