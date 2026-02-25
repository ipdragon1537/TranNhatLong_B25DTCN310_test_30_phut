let orders = ["Đơn hàng A", "Đơn hàng B", "Đơn hàng C", "Đơn hang D", "Dơn hang E"];
let revenues = [1500, 2800, 1200, -500, 3200];
const hasNegative = revenues.some(rev => rev < 0);
const dontNegative = revenues.every(rev => rev > 500);
console.log("Kiểm định dòng hàng");
console.log("Có đơn hàng âm:",hasNegative);
console.log("các đơn hàng trên 500:",dontNegative);
const netProfits = revenues.map(rev => rev * 0.9);
console.log("Mảng lợi nhuận:",netProfits);