import './App.css';
import SimpleCounter from './features/demos/SimpleCounter';
import ManageStrings from './features/demos/ManageStrings';
import Header from './Components/layout/Header';
import TimeDemo from './features/demos/TimeDemo';
import ContextDemo from './features/demos/ContextDemo';
import FunctionalComp from './features/demos/FunctionalComp';
import './Components/layout/Header.css';
import Checkbox from './Components/common/Checkbox';
import Form from './Components/common/Form';
import MainComponent from './features/auth/MainComponent';
import UseReducerDemo from './Components/common/UseReducer';
import ToDoMain from './features/todo/ToDoMain';
import FileUpload from './features/auth/Uploadfile';
import Stopwatch from './features/todo/Stopwatch';
import ThemeProvider from './features/context-demo/ThemeProvider';
import ComponentA from './features/context-demo/ComponentA';
import MyButton from './Components/common/Button';




export default function MyApp() {
  return (
    <ThemeProvider>
      <div className="app-container">
        <header className="app-header">
          <h1>Dynamic Developer Toolkit</h1>
          <Header />
          <TimeDemo />
        </header>

        <div className="featured-grid">
          <section className="featured-section">
            <h2> Efficiency Tracker</h2>
            <Stopwatch />
          </section>

          <section className="featured-section">
            <h2>Goal Manager</h2>
            <ToDoMain />
          </section>
        </div>

        <main className="main-grid">
          <section className="demo-section">
            <h2>Core Components & Demos</h2>
            <div className="demo-list">
              <div className="demo-item-card">
                <h3>Interactive Counter</h3>
                <SimpleCounter />
              </div>
              <div className="demo-item-card">
                <h3>State Management</h3>
                <UseReducerDemo />
              </div>
              <div className="demo-item-card">
                <h3>Dynamic String Lab</h3>
                <ManageStrings />
              </div>
              <div className="demo-item-card">
                <h3>Logic Toggle</h3>
                <Checkbox />
              </div>
              <div className="demo-item-card">
                <h3>Smart Forms</h3>
                <Form />
              </div>
              <div className="demo-item-card">
                <h3>Advanced Patterns</h3>
                <FunctionalComp />
                <ContextDemo />
              </div>
            </div>
          </section>

          <aside className="side-panel">
            <section className="auth-section">
              <h2>Secure Access</h2>
              <MainComponent />
              <FileUpload />
            </section>
          </aside>
        </main>

        <footer className="app-footer">
          <ComponentA />
          <p style={{ marginTop: '1rem', color: '#64748b' }}> &copy; {new Date().getFullYear()} This is a Footer. </p>
        </footer>
      </div>
    </ThemeProvider>
  );
}

