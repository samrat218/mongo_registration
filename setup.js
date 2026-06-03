const fs = require('fs');
const path = require('path');

// Define directory structure
const directories = ['public', 'views', 'models'];
const files = {
    'server.js': '',
    'package.json': '{\n  "name": "my-project",\n  "version": "1.0.0"\n}',
    'public/index.html': '<!DOCTYPE html>\n<html>\n<head>\n  <title>Home</title>\n</head>\n<body>\n  <h1>Welcome</h1>\n</body>\n</html>',
    'public/style.css': 'body { font-family: Arial, sans-serif; }',
    'views/success.html': '<!DOCTYPE html>\n<html>\n<head>\n  <title>Success</title>\n</head>\n<body>\n  <h1>Success Page</h1>\n</body>\n</html>',
    'models/User.js': 'class User {\n  constructor(name, email) {\n    this.name = name;\n    this.email = email;\n  }\n}\n\nmodule.exports = User;'
};

// Create directories if they don't exist
directories.forEach(dir => {
    if (!fs.existsSync(dir)) {
        fs.mkdirSync(dir);
        console.log(`Created folder: ${dir}`);
    }
});

// Create files with content
Object.keys(files).forEach(filePath => {
    const dir = path.dirname(filePath);
    if (dir !== '.' && !fs.existsSync(dir)) {
        fs.mkdirSync(dir);
    }
    fs.writeFileSync(filePath, files[filePath]);
    console.log(`Created file: ${filePath}`);
});

console.log('Project setup completed successfully.');
