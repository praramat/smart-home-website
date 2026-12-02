
// สถานะไฟเริ่มต้นของแต่ละห้อง
let roomStates = {
    bedroom1Status: false,
    bedroom2Status: false,
    livingStatus: false,
    kitchenStatus: false,
    bathroomStatus: false
};

// เก็บ ID ของห้องที่กำลังใช้งาน
let currentRoomID = "";

// เข้าห้อง
function openRoom(roomID, roomName) {

    currentRoomID = roomID;

    // ซ่อนหน้าแรก
    document.getElementById("homePage").classList.add("hidden");

    // แสดงหน้าควบคุม
    document.getElementById("roomPage").classList.remove("hidden");

    // แสดงชื่อห้อง
    document.getElementById("roomTitle").innerHTML = roomName;

    // แสดงสถานะไฟ
    updateStatus();
}

// อัปเดตสถานะไฟ
function updateStatus() {

    let isOn = roomStates[currentRoomID];

    let status = document.getElementById("roomStatus");
    let icon = document.getElementById("lightIcon");

    if (isOn) {
        status.innerHTML = "💡 เปิดไฟอยู่";
        icon.classList.add("on");
    } else {
        status.innerHTML = "🌙 ปิดไฟอยู่";
        icon.classList.remove("on");
    }
}

// อัปเดตสถานะบนการ์ดหน้าแรก
function updateOverview() {

    let overviewIDs = {
        bedroom1Status: "bedroom1Overview",
        bedroom2Status: "bedroom2Overview",
        livingStatus: "livingOverview",
        kitchenStatus: "kitchenOverview",
        bathroomStatus: "bathroomOverview"
    };

    for (let roomID in overviewIDs) {

        let overview = document.getElementById(
            overviewIDs[roomID]
        );

        if (roomStates[roomID]) {
            overview.innerHTML = "💡 เปิดไฟ";
        } else {
            overview.innerHTML = "🌙 ปิดไฟ";
        }
    }
}

// เปิดไฟ
function turnOnLight() {

    roomStates[currentRoomID] = true;

    updateStatus();
    updateOverview();
}

// ปิดไฟ
function turnOffLight() {

    roomStates[currentRoomID] = false;

    updateStatus();
    updateOverview();
}

// กลับหน้าหลัก
function goHome() {

    document.getElementById("roomPage").classList.add("hidden");

    document.getElementById("homePage").classList.remove("hidden");

    currentRoomID = "";
}
