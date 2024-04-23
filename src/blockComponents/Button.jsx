import React from 'react';

const Button = ({ action }) => {
  return (
    <div>
      <h2>My Custom Component</h2>
      <p>This is some content from a React component.</p>
      <button onClick={action}>Click me!</button>
    </div>
  );
}

export default Button;