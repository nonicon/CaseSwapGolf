r = require('fs');
[x]=r.readdirSync('/input');
r.writeFileSync('/output/'+x.slice(0,-2)+'out',r.readFileSync('/input/'+x).map(b=>b^32*((b&223)-65>>>0<26)));
