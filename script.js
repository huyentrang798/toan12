// Gợi ý cho bài tập
const goiYData = {
    g1: "Lấy đạo hàm từng hạng tử.",
    g2: "Điều kiện xác định của hàm số.",
    g3: "Giải phương trình y' = 0."
};

function goiY(id) {
    const el = document.getElementById(id);
    if (el && goiYData[id]) {
        el.textContent = "💡 " + goiYData[id];
    }
}

// Kiểm tra đáp án
function kiemTra(dung, id) {
    const el = document.getElementById(id);
    if (!el) return;

    el.textContent = dung ? "✅ Chính xác!" : "❌ Chưa đúng!";
    el.style.color = dung ? "green" : "red";
}
