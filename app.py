from flask import Flask, render_template

app = Flask(__name__, static_folder='public', static_url_path='/')

menu_items = [
    {"id": 1, "name": "Truffle Risotto", "description": "Creamy arborio rice with wild mushrooms and black truffle oil.", "price": "$24", "category": "Mains"},
    {"id": 2, "name": "Seared Scallops", "description": "Pan-seared scallops with pea purée and crispy pancetta.", "price": "$18", "category": "Appetizers"},
    {"id": 3, "name": "Grilled Ribeye", "description": "400g grass-fed ribeye served with roasted root vegetables.", "price": "$38", "category": "Mains"},
    {"id": 4, "name": "Chocolate Fondant", "description": "Warm chocolate cake with a molten center and vanilla bean gelato.", "price": "$12", "category": "Desserts"},
    {"id": 5, "name": "Burrata Salad", "description": "Fresh burrata cheese with heirloom tomatoes and basil pesto.", "price": "$16", "category": "Appetizers"},
    {"id": 6, "name": "Pan-Roasted Salmon", "description": "Atlantic salmon with asparagus and lemon butter sauce.", "price": "$28", "category": "Mains"},
]

@app.route('/')
def home():
    return render_template('index.html', menu_items=menu_items)

if __name__ == '__main__':
    app.run(debug=True, port=5000)
