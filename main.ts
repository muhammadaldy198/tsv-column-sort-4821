import { readFileSync, writeFileSync, existsSync, mkdirSync, readdirSync } from 'node:fs';
const [b] = readdirSync('/input');
writeFileSync('/output/'+ b.slice(0, -2) + 'out', readFileSync('/input/'+ b, 'utf8').split('\n').slice(0, -1).sort((a, b) => a.replace(/\d+/g, a => a.padStart(202, 0)).split('\t')[1]< b.replace(/\d+/g, a => a.padStart(202, 0)).split('\t')[1]?-1: a.replace(/\d+/g, a => a.padStart(202, 0)).split('\t')[1]> b.replace(/\d+/g, a => a.padStart(202, 0)).split('\t')[1]).join('\n') + '\n');
