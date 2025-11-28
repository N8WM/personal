import type { Component } from 'solid-js';
import { Route, Router } from '@solidjs/router';

import { Layout } from './pages/Layout';

import { Home } from './pages/Home';
import { Projects } from './pages/Projects';
import { Resume } from './pages/Resume';
import { Socials } from './pages/Socials';

const App: Component = () => {
  return (
    <Router root={Layout}>
      <Route path="/" component={Home} />
      <Route path="/projects" component={Projects} />
      <Route path="/resume" component={Resume} />
      <Route path="/socials" component={Socials} />
    </Router>
  );
};

export default App;
