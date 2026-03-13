import fs from 'fs';
import path from 'path';

// Files to check and replace remaining hardcoded colors
const files = [
  'src/pages/GameRoom.jsx',
  'src/components/GameCard.jsx',
  'src/components/HeroBanner.jsx',
  'src/components/Sidebar.jsx',
  'src/components/Header.jsx',
  'src/components/CategoryNav.jsx',
  'src/App.jsx'
];

files.forEach(file => {
  const filePath = path.join(process.cwd(), file);
  if (!fs.existsSync(filePath)) return;
  
  let content = fs.readFileSync(filePath, 'utf-8');

  // Hex colors that need strictly mapping to themes
  // Backgrounds
  content = content.replace(/bg-\[\#0a0a0a\]/g, 'bg-background');
  content = content.replace(/bg-\[\#111\]/g, 'bg-casino-surface');
  content = content.replace(/bg-\[\#151515\]/g, 'bg-casino-surface');
  content = content.replace(/bg-\[\#1a1a1a\]/g, 'bg-casino-surfaceLight');
  content = content.replace(/bg-\[\#1c1c1c\]/g, 'bg-casino-surfaceLight');
  content = content.replace(/bg-\[\#1f1f1f\]/g, 'bg-casino-surfaceLight');
  content = content.replace(/bg-\[\#141414\]/g, 'bg-casino-surface');
  
  // Accents (Gold -> Theme Accent)
  content = content.replace(/text-\[\#c5a365\]/g, 'text-casino-gold');
  content = content.replace(/bg-\[\#c5a365\]/g, 'bg-casino-gold');
  content = content.replace(/border-\[\#c5a365\]/g, 'border-casino-gold');
  content = content.replace(/from-\[\#c5a365\]/g, 'from-casino-gold');
  
  content = content.replace(/text-\[\#c2a363\]/g, 'text-casino-gold');
  content = content.replace(/bg-\[\#c2a363\]/g, 'bg-casino-gold');
  content = content.replace(/border-\[\#c2a363\]/g, 'border-casino-gold');
  content = content.replace(/from-\[\#c2a363\]/g, 'from-casino-gold');

  // Hardcoded standard text colors that should be text-foreground or text-muted
  // We need to be careful with text-white because it might be needed for contrast on colored buttons
  // But for standard text, it's better to use text-foreground
  
  // Custom specific replacements for GameRoom footer gradient
  content = content.replace(/from-\[\#1a1a1a\]/g, 'from-casino-surfaceLight');
  content = content.replace(/to-\[\#0a0a0a\]/g, 'to-background');

  // Fix GameRoom variable syntax errors from previous script run (e.g. text-[var(--color-...)] -> text-casino-gold)
  content = content.replace(/text-\[var\(--color-accent-primary\)\]/g, 'text-casino-gold');
  content = content.replace(/border-\[var\(--color-accent-primary\)\]/g, 'border-casino-gold');
  content = content.replace(/bg-\[var\(--color-accent-primary\)\]/g, 'bg-casino-gold');

  fs.writeFileSync(filePath, content, 'utf-8');
  console.log(`Replaced colors in ${file}`);
});
