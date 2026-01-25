import React from 'react';
import Story from '../Story/Story';
import './Feed.css';

const Feed = () => {
    return (
        <div className="feed-container">
            <div className="feed-wrapper">
                <Story />
                {/* Post Component will eventually go here */}
            </div>
        </div>
    );
};

export default Feed;
