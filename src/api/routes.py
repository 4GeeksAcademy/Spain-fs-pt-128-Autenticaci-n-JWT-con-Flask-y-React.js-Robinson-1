"""
This module takes care of starting the API Server, Loading the DB and Adding the endpoints
"""
from flask import Flask, request, jsonify, url_for, Blueprint
from api.models import db, User
from api.utils import generate_sitemap, APIException
from flask_cors import CORS
from sqlalchemy import select
from flask_jwt_extended import create_access_token, jwt_required, get_jwt_identity

api = Blueprint('api', __name__)

# Allow CORS requests to this API
CORS(api)

@api.route('/hello', methods=['POST', 'GET'])
def handle_hello():

    response_body = {
        "message": "Hello! I'm a message that came from the backend, check the network tab on the google inspector and you will see the GET request"
    }

    return jsonify(response_body), 200

# --- REGISTRO DE USUARIOS ---
@api.route('/register', methods=['POST'])
def register():
    data = request.get_json()
    if not data:
        return jsonify({"error": "Payload must be a valid JSON"}), 400
    
    username = data.get('user_name')
    email = data.get('email')
    password = data.get('password')   
    
    if not email or not password or not username:
        return jsonify({"error": "Se requiere nombre de usuario, correo electrónico y contraseña."}), 400
   
    existing_email = db.session.execute(
        select(User).where(User.email == email)).scalar_one_or_none()
    existing_username = db.session.execute(select(User).where(
        User.user_name == username)).scalar_one_or_none()
    
    if existing_email:
        return jsonify({"Error": "Este correo electrónico ya está registrado"}), 400
    if existing_username:
        return jsonify({"Error": "Este nombre de usuario ya existe"}), 400
        
    new_user = User(
        user_name = username,
        email = email
    )    
   
    new_user.set_password(password)

    db.session.add(new_user)
    db.session.commit()

    return jsonify({"Info": "Usuario creado con éxito"}), 201

# --- GET USUARIOS ---
@api.route('/users', methods=['GET'])
def get_users():
    users = User.query.all()
    response = [user.serialize() for user in users]
    return jsonify(response), 200

# --- AUTENTICACIÓN (LOGIN) ---
@api.route('/login', methods=['POST'])
def login():
    data = request.get_json()
    email = data.get('email')
    password = data.get('password')

    if not email or not password:
        return jsonify({"error": "Se requiere correo electrónico y contraseña."}), 400
    
    user = db.session.execute(select(User).where(
        User.email == email)).scalar_one_or_none()
        
    if user is None:
        return jsonify({"Error": "Correo electrónico o contraseña incorrectos"}), 401

    
    if user.check_password(password):
        access_token = create_access_token(identity=str(user.id))
        return jsonify({
            "Info": "Inicio de sesión exitoso",
            "token": access_token,
            "user": user.serialize()
        }), 200
    else:
        return jsonify({"Error": "Correo electrónico o contraseña incorrectos"}), 401

# --- PERFIL  ---
@api.route('/profile', methods=['GET'])
@jwt_required()
def get_profile():
    user_id = get_jwt_identity()
    user = db.session.get(User, int(user_id))
    if not user:
        return jsonify({"error": "user not found"}), 404
    return jsonify(user.serialize()), 200

