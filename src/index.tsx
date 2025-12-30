/// <reference types="@rspack/core/module" />
import { createRoot } from 'react-dom/client';

const element = document.createElement('div');
element.id = 'root';
document.body.appendChild(element);
const root = createRoot(element);
root.render(<h1>Hello, world!</h1>);
