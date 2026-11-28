document.addEventListener("click", (e) => {
    // จำนวนเม็ดไฟสีขาวที่จะกระจายออกมาต่อการคลิก 1 ครั้ง
    const particleCount = 12;

    for (let i = 0; i < particleCount; i++) {
        const light = document.createElement("div");
        light.classList.add("click-light");

        // สุ่มขนาดของเม็ดไฟ (3px - 7px)
        const size = Math.random() * 4 + 3;
        light.style.width = `${size}px`;
        light.style.height = `${size}px`;

        // กำหนดตำแหน่งเริ่มต้นตรงจุดที่เมาส์คลิก (จัดให้อยู่กึ่งกลางเม็ดไฟ)
        light.style.left = `${e.clientX - size / 2}px`;
        light.style.top = `${e.clientY - size / 2}px`;

        // สุ่มทิศทางและระยะทางการกระจายตัว (360 องศา)
        const angle = Math.random() * Math.PI * 2;
        const distance = Math.random() * 70 + 30; // กระจายออกไป 30px - 100px
        const moveX = Math.cos(angle) * distance;
        const moveY = Math.sin(angle) * distance;

        // ส่งค่าพิกัดปลายทางเข้าตัวแปร CSS (--moveX, --moveY)
        light.style.setProperty("--moveX", `${moveX}px`);
        light.style.setProperty("--moveY", `${moveY}px`);

        document.body.appendChild(light);

        // ลบ Element ทิ้งเมื่อเล่นแอนิเมชันจบ (1.6 วินาทีตาม CSS) เพื่อไม่ให้เว็บค้าง
        setTimeout(() => {
            light.remove();
        }, 1600);
    }
});