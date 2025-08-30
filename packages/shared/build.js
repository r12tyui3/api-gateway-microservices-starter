const { execSync } = require('child_process');

console.log('Building shared package...');

try {
  // Clean dist directory
  execSync('rimraf dist', { stdio: 'inherit' });
  
  // Compile TypeScript
  execSync('tsc', { stdio: 'inherit' });
  
  console.log('Shared package built successfully!');
} catch (error) {
  console.error('Error building shared package:', error);
  process.exit(1);
}