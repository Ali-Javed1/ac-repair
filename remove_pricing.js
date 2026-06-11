const fs = require('fs');
const path = require('path');

const files = fs.readdirSync('.').filter(f => f.endsWith('.html') && f !== 'price.html');

for (const file of files) {
    let content = fs.readFileSync(file, 'utf8');
    let index = content.indexOf('<div class="aprice-bg');
    if (index === -1) index = content.indexOf('<h6 class="subtitle mb-20 bdevs-el-subtitle">\n                                        Choose Package');
    if (index === -1) index = content.indexOf('Cheaf and global standard <br>\n                                        price packages');
    
    if (index !== -1) {
        // Find the start of the top-level section
        let start = content.lastIndexOf('<section', index);
        // We must ensure it's the top section, not an inner section
        let prevStart = start;
        while (prevStart !== -1) {
            const temp = content.substring(prevStart, prevStart + 100);
            if (temp.includes('elementor-top-section')) {
                start = prevStart;
                break;
            }
            prevStart = content.lastIndexOf('<section', prevStart - 1);
        }

        // Find the matching end tag
        let end = -1;
        let depth = 0;
        const tagRegex = /<\/?section\b[^>]*>/g;
        tagRegex.lastIndex = start;
        let match;
        while ((match = tagRegex.exec(content)) !== null) {
            if (match[0].startsWith('</')) {
                depth--;
                if (depth === 0) {
                    end = match.index + match[0].length;
                    break;
                }
            } else {
                depth++;
            }
        }

        if (start !== -1 && end !== -1 && start < index && end > index) {
            content = content.substring(0, start) + content.substring(end);
            fs.writeFileSync(file, content);
            console.log('Removed pricing section from ' + file);
        } else {
            console.log('Failed to parse bounds in ' + file + ' (start: ' + start + ', end: ' + end + ')');
        }
    } else {
        console.log('Pricing section not found in ' + file);
    }
}
