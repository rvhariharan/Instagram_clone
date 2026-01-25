import React from 'react';
import './Story.css';

const stories = [
    { id: 1, username: 'your_story', img: 'https://ui-avatars.com/api/?name=You&background=random', isUser: true },
    { id: 2, username: 'john_doe', img: 'https://i.pravatar.cc/150?img=1' },
    { id: 3, username: 'jane_smith', img: 'https://i.pravatar.cc/150?img=5' },
    { id: 4, username: 'travel_addict', img: 'https://i.pravatar.cc/150?img=8' },
    { id: 5, username: 'foodie_life', img: 'https://i.pravatar.cc/150?img=12' },
    { id: 6, username: 'tech_guru', img: 'https://i.pravatar.cc/150?img=15' },
    { id: 7, username: 'art_lover', img: 'https://i.pravatar.cc/150?img=20' },
    { id: 8, username: 'music_vibes', img: 'https://i.pravatar.cc/150?img=33' },
];

const Story = () => {
    return (
        <div className="story-container">
            {stories.map((story) => (
                <div key={story.id} className="story-item">
                    <div className={`story-img-container ${story.isUser ? 'user-story' : ''}`}>
                        <img src={story.img} alt={story.username} className="story-img" />
                        {story.isUser && <div className="add-story-icon">+</div>}
                    </div>
                    <span className="story-username">
                        {story.username.length > 10 ? story.username.slice(0, 10) + '...' : story.username}
                    </span>
                </div>
            ))}
        </div>
    );
};

export default Story;
