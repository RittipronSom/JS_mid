function calculateGrade() {
    let score = parseInt(prompt("กรอกคะแนน"));
    let result = "";

    if (score < 0 || isNaN(score)) {
        result = "กรอกข้อมูลให้ถูกต้อง";
    } else if (score >= 80) {
        result = "A";
    } else if (score >= 75) {
        result = "B+";
    } else if (score >= 70) {
        result = "B";
    } else if (score >= 65) {
        result = "C+";
    } else if (score >= 60) {
        result = "C";
    } else if (score >= 55) {
        result = "D+";
    } else if (score >= 50) {
        result = "D";
    } else {
        result = "F";
    }

    console.log("เกรดที่ได้: " + result);
}

calculateGrade();
