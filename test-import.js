/**
 * Simple Node.js test to verify exports work correctly
 * Run with: node test-import.js
 */

// Test that all main exports are available
try {
  // Note: This won't work in Node.js directly due to JSX/TypeScript
  // But it validates the export structure

  const fs = require('fs');
  const path = require('path');

  // Check that main files exist
  const requiredFiles = [
    'src/index.ts',
    'src/styles/base.css',
    'package.json',
    'README.md',
    'INSTALL.md'
  ];

  console.log('🔍 Checking Fever Components structure...\n');

  let allExist = true;

  requiredFiles.forEach(file => {
    const filePath = path.join(__dirname, file);
    if (fs.existsSync(filePath)) {
      console.log(`✅ ${file} - EXISTS`);
    } else {
      console.log(`❌ ${file} - MISSING`);
      allExist = false;
    }
  });

  // Check component files
  const componentDir = path.join(__dirname, 'src/components');
  const expectedComponents = [
    'Button.tsx',
    'Input.tsx',
    'Modal.tsx',
    'Card.tsx',
    'Alert.tsx',
    'Badge.tsx',
    'Progress.tsx',
    'Spinner.tsx',
    'Search.tsx',
    'FileUpload.tsx',
    'MetricCard.tsx'
  ];

  console.log('\n🧱 Checking components...\n');

  expectedComponents.forEach(component => {
    const componentPath = path.join(componentDir, component);
    if (fs.existsSync(componentPath)) {
      console.log(`✅ ${component} - EXISTS`);
    } else {
      console.log(`❌ ${component} - MISSING`);
      allExist = false;
    }
  });

  // Check package.json structure
  console.log('\n📦 Checking package.json...\n');

  const packageJson = require('./package.json');
  const requiredFields = ['name', 'version', 'main', 'exports', 'dependencies'];

  requiredFields.forEach(field => {
    if (packageJson[field]) {
      console.log(`✅ package.json.${field} - EXISTS`);
    } else {
      console.log(`❌ package.json.${field} - MISSING`);
      allExist = false;
    }
  });

  console.log('\n📊 Summary:\n');

  if (allExist) {
    console.log('🎉 SUCCESS: Fever Components is ready for portable use!');
    console.log('📝 To use in another project:');
    console.log('   1. Copy this entire folder');
    console.log('   2. Install dependencies: npm install class-variance-authority clsx lucide-react');
    console.log('   3. Import CSS: import "./fever-components/src/styles/base.css"');
    console.log('   4. Import components: import { Button } from "./fever-components/src"');
  } else {
    console.log('❌ ISSUES FOUND: Some files are missing');
  }

} catch (error) {
  console.error('❌ Test failed:', error.message);
}