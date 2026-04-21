import './App.css'
import Post from './component/Post';
function App() {
  return (
    <div style={{ padding: '20px' }}>
      <h1>הפוסטים שלי</h1>
      
      {/* הצגת 3 מופעים של הקומפוננטה עם נתונים שונים */}
      <Post author="יעל עסיס" content="זה הפוסט הראשון שלי בריאקט!" />
      <Post author="ישראל ישראלי" content="ללמוד פיתוח זה מאתגר אבל מהנה." />
      <Post author="מפתחת מתחילה" content="אל תשכחו להגיש את התרגיל בזמן!" />
    </div>
  );
}

export default App;