f=require('fs');
f.writeFileSync('/output/'+(n=f.readdirSync(p='/input/')[0]).slice(0,-2)+'out',(f.readFileSync(p+n)+'').replace(/\d+\n|(.)\1*/g,(a,b)=>b?a.length+b:''))
