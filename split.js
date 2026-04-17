const fs = require('fs');
let html = fs.readFileSync('index.html', 'utf8');

const cssMatch = html.match(/<style>([\s\S]*?)<\/style>/);
if (cssMatch) {
    fs.writeFileSync('style.css', cssMatch[1].trim());
    html = html.replace(cssMatch[0], '<link rel="stylesheet" href="style.css" />');
}

const jsMatch = html.match(/<script>([\s\S]*?)<\/script>(?=\s*<\/body>)/);
if (jsMatch) {
    let jsContent = jsMatch[1].trim();
    jsContent = jsContent.replace(/\\`/g, '`').replace(/\\\$/g, '$');
    fs.writeFileSync('script.js', jsContent);
    html = html.replace(jsMatch[0], '<script src="script.js"></script>');
}

fs.writeFileSync('index.html', html);
console.log('Splitting and syntax fixing completed successfully!');
