const { execSync } = require('child_process');
const path = require('path');
const fs = require('fs');

const rootDir = __dirname;

const packages = [
  'packages/shared',
  'api-gateway',
  'services/auth-service',
  'services/catalog-service',
  'services/order-service'
];

console.log('Setting up API Gateway Microservices Starter...');

// Install root dependencies
console.log('\nInstalling root dependencies...');
try {
  execSync('npm install', { stdio: 'inherit', cwd: rootDir });
} catch (error) {
  console.error('Error installing root dependencies:', error);
  process.exit(1);
}

// Install and build each package
for (const pkg of packages) {
  const pkgPath = path.join(rootDir, pkg);
  const pkgName = path.basename(pkg);
  
  console.log(`\nSetting up ${pkgName}...`);
  
  try {
    console.log(`Installing dependencies for ${pkgName}...`);
    execSync('npm install', { stdio: 'inherit', cwd: pkgPath });
    
    console.log(`Building ${pkgName}...`);
    execSync('npm run build', { stdio: 'inherit', cwd: pkgPath });
    
    console.log(`${pkgName} setup completed successfully!`);
  } catch (error) {
    console.error(`Error setting up ${pkgName}:`, error);
    process.exit(1);
  }
}

console.log('\nAll packages have been set up successfully!');
console.log('\nTo start all services with Docker:');
console.log('  npm run docker:up');
console.log('\nTo start services individually:');
console.log('  npm run start:dev:api-gateway');
console.log('  npm run start:dev:auth');
console.log('  npm run start:dev:catalog');
console.log('  npm run start:dev:order');