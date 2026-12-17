import config from '../vite.config.ts';

// Testkørslen har sin egen Vite. En ny index.html i en anden worktree under
// projektroden udløser ellers en fuld genindlæsning midt i oprettelsen af spillet.
export default { ...config, server: { ...config.server, watch: null, hmr: false } };
