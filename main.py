from flask import Flask, request, jsonify, send_from_directory
from flask_cors import CORS
from database import db, Analysis
from analyzer import analyze_content, analyze_creator, analyze_flyer, get_youtube_data
from dotenv import load_dotenv
import os

load_dotenv()

app = Flask(__name__, static_folder='.', static_url_path='')

CORS(app, resources={r"/*": {"origins": "*"}})

app.config['SQLALCHEMY_DATABASE_URI'] = 'sqlite:///corevira.db'
app.config['SQLALCHEMY_TRACK_MODIFICATIONS'] = False

db.init_app(app)

with app.app_context():
    db.create_all()

@app.route('/')
def index():
    return send_from_directory('.', 'index.html')

@app.route('/analyze', methods=['POST'])
def analyze():
    data = request.json
    result = analyze_content(data)
    if result['success']:
        analysis = Analysis(
            title=data.get('title'),
            platform=data.get('platform'),
            views=data.get('views'),
            likes=data.get('likes'),
            comments=data.get('comments'),
            duration=data.get('duration'),
            hashtags=data.get('hashtags'),
            description=data.get('description'),
            result=result['analysis']
        )
        db.session.add(analysis)
        db.session.commit()
    return jsonify(result)

@app.route('/history', methods=['GET'])
def history():
    analyses = Analysis.query.order_by(Analysis.created_at.desc()).all()
    return jsonify([a.to_dict() for a in analyses])

@app.route('/history/<int:id>', methods=['GET'])
def get_analysis(id):
    analysis = Analysis.query.get_or_404(id)
    return jsonify(analysis.to_dict())

@app.route('/history/<int:id>', methods=['DELETE'])
def delete_analysis(id):
    analysis = Analysis.query.get_or_404(id)
    db.session.delete(analysis)
    db.session.commit()
    return jsonify({'success': True})

@app.route('/analyze-creator', methods=['POST'])
def creator():
    data = request.json
    result = analyze_creator(data)
    return jsonify(result)

@app.route('/analyze-flyer', methods=['POST'])
def flyer():
    data = request.json
    result = analyze_flyer(data)
    return jsonify(result)

@app.route('/analyze-url', methods=['POST'])
def analyze_url():
    data = request.json
    result = get_youtube_data(data.get('url'))
    return jsonify(result)

if __name__ == '__main__':
    app.run(debug=True, port=5000, host='0.0.0.0')