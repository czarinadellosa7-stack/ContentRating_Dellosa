import React, { useState } from "react";
import "./ContentRating.css";

interface ContentRatingProps {
  title?: string;
  children?: React.ReactNode;
}

const ContentRating: React.FC<ContentRatingProps> = ({
  title = "Text",
}) => {
  const [likes, setLikes] = useState<number>(0);
  const [dislikes, setDislikes] = useState<number>(0);

  return (
    <div className="cr-outer">
      <div className="cr-card">
        <div className="cr-article">
          { (
            <p>
            React, a JavaScript library developed by Facebook, has revolutionized the landscape of
            front-end web development with its component-based architecture. At its core, React 
            enables developers to break down complex user interfaces into reusable, encapsulated 
            components, each managing its own state and behavior. By utilizing a virtual DOM, React
            efficiently updates the UI in response to changes in data, resulting in faster and smoother
            user experiences. Widely adopted for building single-page applications (SPAs), web applications,
            and even mobile apps through frameworks like React Native, React offers a declarative approach to 
            UI development, where developers describe how the UI should look based on the application state.
            Its ecosystem is rich with tools and libraries, such as React Router for navigation and Redux for 
            state management, facilitating the creation of robust and scalable applications. With its emphasis 
            on component reusability, performance optimizations, and developer-friendly features, React has become
            a cornerstone of modern web development, empowering developers to create dynamic and interactive user 
            interfaces with ease.
            </p>
          )}
        </div>

        <div className="cr-title">{title}</div>

        <div className="cr-buttons" role="group" aria-label="content rating">
          <button
            className="cr-btn cr-like"
            onClick={() => setLikes((s) => s + 1)}
            title="Like"
            aria-pressed="false"
          >
            Like <span className="count">({likes})</span>
          </button>

          <button
            className="cr-btn cr-dislike"
            onClick={() => setDislikes((s) => s + 1)}
            title="Dislike"
            aria-pressed="false"
          >
            Dislike <span className="count">({dislikes})</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default ContentRating;
