import React from 'react';
import './Suggestions.css';

const Suggestions = () => {
    return (
        <div className="suggestions-container">
            <div className="suggestions-header">
                <div className="user-profile">
                    <img src="https://ui-avatars.com/api/?name=You&background=random" alt="User" />
                    <div className="user-info">
                        <span className="username">your_story</span>
                        <span className="subtitle">Your Name</span>
                    </div>
                    <button className="switch-btn">Switch</button>
                </div>
            </div>

            <div className="suggestions-title">
                <span>Suggested for you</span>
                <button>See All</button>
            </div>

            <div className="suggestions-list">
                {[1, 2, 3, 4, 5].map((item) => (
                    <div key={item} className="suggestion-item">
                        <div className="user-profile">
                            <img src={`https://i.pravatar.cc/150?img=${item + 10}`} alt="Suggested" />
                            <div className="user-info">
                                <span className="username">suggested_user_{item}</span>
                                <span className="subtitle">New to Instagram</span>
                            </div>
                            <button className="follow-btn">Follow</button>
                        </div>
                    </div>
                ))}
            </div>

            <div className="footer-links">
                <p>About . Help . Press . API . Jobs . Privacy . Terms . Locations . Language . Meta Verified</p>
                <p>© 2026 INSTAGRAM FROM META</p>
            </div>
        </div>
    );
};

export default Suggestions;
