from flask import Flask, jsonify, render_template, request
from flask_cors import CORS
from flask_sqlalchemy import SQLAlchemy

app = Flask(__name__)

@app.route("/", methods=["GET"])
def main_page():
    pass

@app.route("/list-data", methods=["GET"])
def send_list():
    pass

@app.route("/signup", methods=["POST"])
def process_signup():
    form_data = request.form
    user_name = form_data["user_name"]
    user_id = form_data["user_id"]
    user_pw = form_data["user_pw"]
    # Check id, name, pw validation.
    # Check id is not courrpted.
    # Save user id with user info.
    # Redirect to login page.

@app.route("/signin", methods=["POST"])
def process_signin():
    form_data = request.form
    user_id = form_data["user_id"]
    user_pw = form_data["user_pw"]
    # Fetch user data from DB.
    # Check users' pw(hashed) is correct.
    # Create Session ID and validation date.
    # Save the Session data into the DB.
    # Return session ID to user and redirect to main page.

if __name__ == "__main__":
    app.run(debug=True)