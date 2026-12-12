g=require('fs')
q='/input/';f=g.readdirSync(q)[0];g.writeFileSync('/output/'+f.slice(0,-2)+'out',g.readFileSync(q+f,'utf8').replace(/\d+\n|(.)\1*/g,(x,y)=>y?x.length+y:''))
