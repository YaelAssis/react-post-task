import { useState } from 'react';

function Post(props) {
  const [currentContent, setCurrentContent] = useState(props.content);
  const handleInputChange = (event) => {
     setCurrentContent(event.target.value);
  };

  return (
    <div style={{ border: '1px solid #ccc', padding: '15px', margin: '10px', borderRadius: '8px' }}>
      <h3>כותב: {props.author}</h3>
      <p>תוכן הפוסט: {currentContent}</p>
      
      <label>ערוך פוסט: </label>
      <textarea 
        value={currentContent} 
        onChange={handleInputChange} 
      />
    </div>
  );
}

export default Post;