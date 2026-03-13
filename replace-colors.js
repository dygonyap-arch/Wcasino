import fs from 'fs';
import path from 'path';

const filePath = path.join(process.cwd(), 'src/pages/GameRoom.jsx');
let content = fs.readFileSync(filePath, 'utf-8');

// Replace colors
content = content.replace(/bg-black/g, 'bg-background');
content = content.replace(/bg-\[\#151515\]/g, 'bg-casino-surface');
content = content.replace(/bg-\[\#0a0a0a\]/g, 'bg-background');
content = content.replace(/bg-\[\#111\]/g, 'bg-casino-surface');
content = content.replace(/bg-\[\#1a1a1a\]/g, 'bg-casino-surfaceLight');
content = content.replace(/bg-\[\#1f1f1f\]/g, 'bg-casino-surfaceLight');

content = content.replace(/#c2a363/g, 'var(--color-accent-primary)'); 
content = content.replace(/text-\[\#c2a363\]/g, 'text-casino-gold');
content = content.replace(/border-\[\#c2a363\]/g, 'border-casino-gold');
content = content.replace(/bg-\[\#c2a363\]/g, 'bg-casino-gold');

fs.writeFileSync(filePath, content, 'utf-8');
console.log('Replaced colors in GameRoom.jsx successfully.');
