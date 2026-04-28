import { useState } from 'react';

function Post({ id, author, content, onUpdate, onDelete }) {
  const [isEditMode, setIsEditMode] = useState(false);
  const [tempContent, setTempContent] = useState(content);

  const handleSave = () => {
    onUpdate(id, tempContent); // מעדכן את האבא (App)
    setIsEditMode(false);
  };

  const handleCancel = () => {
    setTempContent(content); // מחזיר לתוכן המקורי
    setIsEditMode(false);
  };

  return (
    <div style={{ border: '1px solid #ccc', padding: '15px', margin: '10px', borderRadius: '8px' }}>
      <h3>כותב: {author}</h3>
      
      {isEditMode ? (
        <div>
          <textarea 
            value={tempContent} 
            onChange={(e) => setTempContent(e.target.value)} 
          />
          <br />
          <button onClick={handleSave}>Save</button>
          <button onClick={handleCancel}>Cancel</button>
        </div>
      ) : (
        <div>
          <p>{content}</p>
          <button onClick={() => setIsEditMode(true)}>Edit</button>
          <button onClick={() => onDelete(id)} style={{ color: 'red', marginLeft: '10px' }}>Delete</button>
        </div>
      )}
    </div>
  );
}

export default Post;