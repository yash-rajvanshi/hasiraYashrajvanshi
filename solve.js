const fs = require('fs');


const file = process.argv[2];
if (!file) {
  console.error("Error: Please provide the path to the JSON file.");
  process.exit(1);
}
const data = JSON.parse(fs.readFileSync(file, 'utf-8'));


const { k } = data.keys;
const points = Object.keys(data)
  .filter(key => key !== 'keys')
  .sort((a, b) => parseInt(a) - parseInt(b)) 
  .slice(0, k)
  .map(key => {
    const { base, value } = data[key];
    return {
      x: BigInt(key),
      
      y: [...value].reduce((acc, char) => 
          acc * BigInt(base) + BigInt(parseInt(char, base)), 0n)
    };
  });


const secret = points.reduce((sum, point_j, j) => {
  let numerator = 1n;
  let denominator = 1n;

  
  for (let i = 0; i < k; i++) {
    if (i === j) continue;
    const point_i = points[i];
    numerator *= -point_i.x;
    denominator *= (point_j.x - point_i.x);
  }
  
  
  return sum + (point_j.y * numerator) / denominator;
}, 0n);


console.log("Constant is "+secret.toString());
