import React from 'react';
import { createRoot } from 'react-dom/client';
import { Navigation, Stage } from './components';
import './style.css';

const pages = {
  verify: ['Catch defects early', [
    ['Lint', 'Check the Java and JavaScript sources for mistakes such as duplicate imports or unreachable code.'],
    ['Test the database', 'Write a course to PostgreSQL. Clear the persistence context and read the row back to check what the database stored.'],
    ['Use the browser', 'Create, inspect, edit and delete a draft. Reload between operations to check that changes survive a refresh.']
  ]],
  release: ['Ship the tested image', [
    ['Build once', 'Package the backend and web server after all checks pass. Cache unchanged layers for the next build.'],
    ['Transfer', 'Save the two images together and load that archive in the publishing job. Rebuilding could change the result.'],
    ['Tag', 'Publish both images with the commit identifier. Use that identifier for deployment because latest can move.']
  ]],
  recover: ['Restore a healthy version', [
    ['Save the baseline', 'Record the working image tags and configuration. Store a sample course through the public API.'],
    ['Detect a fault', 'Check readiness on each replica. Through Nginx, verify the release identifier and read the saved course.'],
    ['Roll back', 'Restore the previous images and settings, then repeat every check. Keep the failed deployment visible in the run history.']
  ]]
};
const root = createRoot(document.getElementById('root'));
function render() {
  const hash = window.location.hash.slice(1);
  const active = Object.hasOwn(pages, hash) ? hash : 'verify';
  const [heading, steps] = pages[active];
  root.render(<>
    <header><strong>CI/CD &nbsp; / &nbsp; Release field guide</strong><Navigation active={active} /></header>
    <section><small>SOFTWARE LAB &nbsp; / &nbsp; 06</small><h1>{heading}</h1></section>
    <div>{steps.map(([title, text], i) => <Stage key={title} number={i+1} title={title}>{text}</Stage>)}</div>
  </>);
}
window.addEventListener('hashchange', render);
render();
