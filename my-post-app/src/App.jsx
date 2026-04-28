import { useState } from 'react';
import Post from './component/Post';
import AddPostForm from './component/AddPostForm';

function App() {
  const [posts, setPosts] = useState([
    { id: 1, author: 'יעל עסיס', content: 'פוסט ראשון' },
    { id: 2, author: 'ישראלה כהן', content: 'פוסט שני' },
    { id: 3, author: 'מפתחת', content: 'פוסט שלישי' }
  ]);
  const [showAddForm, setShowAddForm] = useState(false);

  // עדכון פוסט קיים
  const updatePost = (id, newContent) => {
    setPosts(posts.map(p => p.id === id ? { ...p, content: newContent } : p));
  };

  // מחיקת פוסט
  const deletePost = (id) => {
    setPosts(posts.filter(p => p.id !== id));
  };

  // הוספת פוסט חדש
  const addPost = (author, content) => {
    const newPost = { id: Date.now(), author, content };
    setPosts([...posts, newPost]);
    setShowAddForm(false);
  };

  return (
    <div style={{ padding: '20px' }}>
      <h1>ניהול פוסטים</h1>
      
      <button onClick={() => console.log(posts)}>הדפס מערך ל-Console</button>
      <br /><br />

      {!showAddForm ? (
        <button onClick={() => setShowAddForm(true)}>Add Post</button>
      ) : (
        <AddPostForm onAdd={addPost} onCancel={() => setShowAddForm(false)} />
      )}

      <hr />

      {posts.map(post => (
        <Post 
          key={post.id} 
          {...post} 
          onUpdate={updatePost} 
          onDelete={deletePost} 
        />
      ))}
    </div>
  );
}

export default App;