// ข้อมูลตั้งต้น
let nums = [1, 2, 3,4];

// เก็บผลลัพธ์
let result = [];

// วนลูปคูณ 2 ทีละตัว
for (let i = 0; i < nums.length; i++) {
  let value = nums[i];
  let doubled = value * 2;  // 2  4  6
  result.push(doubled);
}

// แสดงผล
console.log(result);
