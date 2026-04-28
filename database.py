from flask_sqlalchemy import SQLAlchemy
from datetime import datetime

db = SQLAlchemy()

class Analysis(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    title = db.Column(db.String(200))
    platform = db.Column(db.String(50))
    views = db.Column(db.String(50))
    likes = db.Column(db.String(50))
    comments = db.Column(db.String(50))
    duration = db.Column(db.String(50))
    hashtags = db.Column(db.String(500))
    description = db.Column(db.Text)
    result = db.Column(db.Text)
    created_at = db.Column(db.DateTime, default=datetime.utcnow)

    def to_dict(self):
        return {
            'id': self.id,
            'title': self.title,
            'platform': self.platform,
            'views': self.views,
            'likes': self.likes,
            'comments': self.comments,
            'duration': self.duration,
            'hashtags': self.hashtags,
            'description': self.description,
            'result': self.result,
            'created_at': self.created_at.strftime('%d/%m/%Y %H:%M')
        }