import { useState } from 'react';

function AddPostForm({ onAdd, onCancel }) {
  const [name, setName] = useState('');
  const [content, setContent] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name || !content) return alert("נא למלא את כל השדות");
    onAdd(name, content);
    setName('');
    setContent('');
  };

  return (
    <form onSubmit={handleSubmit} style={{ border: '2px solid blue', padding: '15px', marginBottom: '20px' }}>
      <h3>הוספת פוסט חדש</h3>
      <input 
        placeholder="שם הכותב" 
        value={name} 
        onChange={(e) => setName(e.target.value)} 
      /><br /><br />
      <textarea 
        placeholder="תוכן הפוסט" 
        value={content} 
        onChange={(e) => setContent(e.target.value)} 
      /><br />
      <button type="submit">Submit</button>
      <button type="button" onClick={onCancel}>Cancel</button>
    </form>
  );
}

export default AddPostForm;