// ====== GIỮ NGUYÊN TOÀN BỘ gameData CỦA BẠN ======
const gameData = [
    {
        topic: "Vòng 1: Hỗ trợ khôi phục tài khoản", correctId: 4, 
        situation: "Bạn đang bị khóa tài khoản ảo, hãy tỉnh táo trước những chiêu trò lừa đảo. Hãy nói chuyện cùng 4 nhân vật sau và tìm ra người không lừa đảo.",
        npcs: [
            { id: 1, role: "Scam", img: "", text: "Nếu làm theo quy trình thường cũng được nhưng phải chờ khá lâu. Nếu bạn vội thì mình có hỗ trợ, mình sẽ kiểm tra mức độ can thiệp theo quy trình của facebook và mở lại quyền truy cập. Tuy nhiên để xử lý thì cần một khoản phí xác minh ban đầu vì hệ thống yêu cầu tạo yêu cầu ưu tiên." },
            { id: 2, role: "Scam", img: "", text: "Bạn nên xác minh lại quyền sở hữu tài khoản qua link hỗ trợ này của facebook nhé: https://hotrofacebookk.com . Sau đó xem họ báo tài khoản đang ở mức nào và mình sẽ hỗ trợ tiếp nhé" },
            { id: 3, role: "Scam", img: "", text: "Tài khoản bị xâm nhập thường có dấu hiệu cài thêm quản trị ẩn, bạn có thể tải công cụ hỗ trợ của facebook này để kiểm tra bảo mật thiết bị xem có mã độc hay không. Xong việc thì bạn hoàn toàn có thể gỡ phần mềm nhé" },
            { id: 4, role: "Real", img: "", text: "Bạn nên tự thực hiện các bước khôi phục chính thức trên nền tảng bằng các ấn 'Quên mật khẩu' hoặc 'Tài khoản bị xâm phạm' để xác minh qua Email, số điện thoại hoặc giấy tờ tùy thân để lấy lại tài khoản" }
        ],
        summaries: [
            "Theo chính sách của Meta Platforms: Người dùng không phải trả phí để lấy lại tài khoản và xác minh danh tính. Tất cả quy trình đều thực hiện trực tiếp trên hệ thống chính thức của facebook (https://www.facebook.com/ và meta.com).",
            "Quy trình khôi phục đúng: Bước 1: Truy cập facebook.com → Quên mật khẩu hoặc mục tài khoản bị xâm phạm. Bước 2: Xác minh qua email đã đăng ký, số điện thoại hoặc giấy tờ tùy thân (giấy phép lái xe, CCCD,...). Bước 3: Chờ xác minh, tiến hành đặt lại mật khẩu và đăng xuất tài khoản khỏi các thiết bị lạ",
            "Không tải phần mềm không rõ nguồn gốc. Một số kẻ lừa đảo yêu cầu tải “công cụ hỗ trợ” để kiểm tra hoặc khôi phục tài khoản. Thực chất đây có thể là phần mềm chứa mã độc, cho phép hacker kiểm soát thiết bị hoặc lấy thêm thông tin cá nhân. Chỉ nên cài đặt phần mềm từ nguồn chính thức và đáng tin cậy.",
            "Theo nghị định 15/2020/NĐ-CP (sửa đổi bởi Nghị định 14/2022): Hành vi giả mạo tổ chức, lừa đảo chiếm đoạt tài sản trên mạng có thể bị phạt hành chính hoặc truy cứu hình sự theo Bộ luật Hình sự 2015 (Điều 174 – Lừa đảo chiếm đoạt tài sản)"
        ]
    },
    {
        topic: "Vòng 2: Cuộc gọi từ cơ quan chức năng", correctId: 4,
        situation: "Bạn đã nhận được thông báo từ cơ quan chức năng, hãy bình tĩnh xử lý. Hãy nói chuyện cùng 4 nhân vật sau và tìm ra người không lừa đảo.",
        npcs: [
            { id: 1, role: "Scam", img: "", text: "Thông báo đến ông/bà về việc phương tiện mang biển kiểm soát của ông/bà có vi phạm trật tự an toàn giao thông và hiện đã quá thời hạn xử lý. Hồ sơ đang được chuyển sang bộ phận cưỡng chế thi hành nếu không hoàn tất nghĩa vụ tài chính theo quy định. Để tạo điều kiện giải quyết nhanh chóng, chúng tôi hướng dẫn ông/bà thực hiện nghĩa vụ nộp phạt trực tuyến theo mã hồ sơ được cung cấp. Đề nghị ông/bà phối hợp xử lý trong hôm nay để tránh phát sinh tình tiết bất lợi." },
            { id: 2, role: "Scam", img: "", text: "Ông/bà nhận được văn bản “Lệnh bắt tạm giam” đến từ cơ quan chức năng tại bưu điện, yêu cầu ông bà cung cấp thông tin cá nhân để phục vụ quá trình điều tra, đây có khả năng là “manh mối” để ông/bà “tránh bị sai oan”" },
            { id: 3, role: "Scam", img: "", text: "Nhằm phục vụ công tác xác minh thông tin công dân trên môi trường số, đề nghị ông/bà cài đặt ứng dụng hỗ trợ tra cứu hồ sơ điện tử. Sau khi đăng nhập và cung cấp thông tin theo hướng dẫn, hệ thống sẽ tự động đối chiếu dữ liệu liên quan. Việc xác minh trực tuyến sẽ giúp rút ngắn thời gian làm việc và hạn chế phải di chuyển trực tiếp. Đề nghị ông/bà thực hiện theo hướng dẫn để đảm bảo tiến độ xử lý" },
            { id: 4, role: "Real", img: "", text: "Ông/bà hiện nhận được “Văn bản vi phạm hành chính” đến từ cơ quan chức năng, yêu cầu ông/bà đến công an phường xxx để hoàn tất các thủ tục còn lại." }
        ],
        summaries: [
            "Cơ quan công an có thể gọi điện thoại để trao đổi thông tin, nhưng TUYỆT ĐỐI KHÔNG yêu cầu chuyển tiền, không yêu cầu cung cấp mã OTP và không yêu cầu cài đặt các ứng dụng lạ.",
            "Theo quy định của Cục Cảnh sát Giao thông: Sau khi phát hiện vi phạm qua camera, CSGT sẽ gửi thông báo bằng văn bản về địa chỉ cư trú, hoặc thông báo qua ứng dụng VNeTraffic, VNeID (đối với tài khoản định danh mức độ 2).",
            "Theo Bộ luật Tố tụng Hình sự 2015: Lệnh bắt giữ bắt buộc phải được lập thành văn bản chính thức, có đầy đủ chữ ký và con dấu hợp lệ. Khi thi hành lệnh, phải có cán bộ công an trực tiếp làm việc và có sự hiện diện của người chứng kiến.",
            "Ứng dụng chính thức của nhà nước (ví dụ: VNeID, Cổng Dịch vụ công Quốc gia) luôn có sẵn trên các cửa hàng ứng dụng uy tín như App Store hoặc Google Play và đã được xác minh rõ ràng bởi cơ quan chức năng."
        ]
    },
    {
        topic: "Vòng 3: Thao túng tâm lý khi mua bán online", correctId: 4,
        situation: "Bạn đang mua hàng online, hãy tỉnh táo trước những chiêu trò lừa đảo. Hãy nói chuyện cùng 4 nhân vật sau và tìm ra người không lừa đảo.",
        npcs: [
            { id: 1, role: "Scam", img: "", text: "Giá món này hiện tại đang được giảm 50% so với giá gốc, để giữ hàng thì anh/chị vui lòng cọc 10% giá trị đơn hàng giúp shop bằng thẻ cào để shop giữ đơn cho anh/chị ạ, sau đó mình chỉ cần thanh toán số tiền còn lại cho shipper sau khi nhận hàng" },
            { id: 2, role: "Scam", img: "", text: "Mình chuyển khoản rồi đó, chắc ngân hàng cập nhật nên chưa có thông báo thôi, shop gửi hàng luôn giúp mình để kịp chuyến xe nhé, có gì mình sẽ chịu trách nhiệm." },
            { id: 3, role: "Scam", img: "", text: "Giờ lừa đảo nhiều nên để đảm bảo cho cả hai bên thì mình dùng thanh toán trung gian nhé, bạn chuyển tiền lên hệ thống, hệ thống sẽ giữ lại tiền, khi bạn xác nhận nhận hàng rồi thì hệ thống mới nhả tiền để mình lấy ạ." },
            { id: 4, role: "Real", img: "", text: "Nếu tiện ở gần thì mình hẹn bạn sang test chất lượng sản phẩm trước nhé, còn nếu không thì mình call video với bạn khi giao đồ cho shipper, xong xuôi bạn chuyển khoản giúp mình nha." }
        ],
        summaries: [
            "Không có quy định thương mại điện tử nào cho phép sử dụng thẻ cào để đặt cọc, vì phương thức này không thể truy vết và không thể hoàn tiền.",
            "Biên lai (bill) chuyển khoản chỉ có giá trị khi tiền đã thực tế vào tài khoản nhận. Ảnh chụp màn hình hoàn toàn có thể bị chỉnh sửa, do đó đây không được coi là bằng chứng giao dịch hợp lệ.",
            "Giao dịch thanh toán trung gian chỉ đảm bảo an toàn khi được thực hiện qua hệ thống của các sàn thương mại điện tử uy tín (như Shopee, Lazada...), tuyệt đối không chuyển tiền thông qua tài khoản của một cá nhân cụ thể nào."
        ]
    },
    {
        topic: "Vòng 4: Việc nhẹ lương cao & Đầu tư", correctId: 4,
        situation: "Bạn đang tìm việc online, hãy tìm đúng công việc uy tín. Hãy nói chuyện cùng 4 nhân vật sau và tìm ra người không lừa đảo.",
        npcs: [
            { id: 1, role: "Scam", img: "", text: "Bên mình tuyển CTV viết bài seeding, phù hợp với học sinh, sinh viên, mẹ bỉm sữa, không yêu cầu kinh nghiệm, lương tính theo sản phẩm. Để kích hoạt quyền lợi thì bạn vui lòng đóng trước 100K tiền mở thẻ giúp mình để hệ thống bắt đầu đếm bài tính lương bạn nhé." },
            { id: 2, role: "Scam", img: "", text: "Đây là đồng coin mới, hiện chưa nhiều người biết nên giá vẫn phù hợp, khả năng tăng tài sản cao, anh chị có thể thử trước với số vốn nhỏ, sau đó đầu tư dần để sinh lời." },
            { id: 3, role: "Scam", img: "", text: "Bên mình tuyển CTV đánh giá sản phẩm shop để tăng uy tín, mỗi nhiệm vụ được thưởng hoa hồng 5-10%. Bạn chỉ cần mua sản phẩm, sau khi đơn hàng hoàn tất shop sẽ chuyển tiền hàng và tiền hoa hồng." },
            { id: 4, role: "Real", img: "", text: "Bên mình tuyển CTV viết bài online, bạn vui lòng gửi CV cũng như hoàn thiện bài viết test để bên mình đánh giá. Thu nhập sẽ được tính theo sản phẩm và thanh toán vào ngày 15 hàng tháng." }
        ],
        summaries: [
            "Theo Bộ luật Lao động 2019: Người lao động không phải trả bất kỳ khoản phí nào để được nhận việc. Mọi yêu cầu nộp “phí mở tài khoản”, “phí kích hoạt” hay “phí giữ chỗ” đều là dấu hiệu rõ ràng của hành vi lừa đảo.",
            "Theo Ngân hàng Nhà nước Việt Nam: Hoàn toàn không tồn tại hình thức đầu tư nào “cam kết lợi nhuận cao, không rủi ro”. Đây thực chất là những mô hình lừa đảo chiếm đoạt tài sản hoặc đa cấp biến tướng."
        ]
    },
    {
        topic: "Vòng 5: Deepfake & Tình huống khẩn cấp", correctId: 4,
        situation: "Bạn đang rơi vào một tình huống khẩn cấp, hãy tỉnh táo trước những chiêu trò tinh vi. Hãy nói chuyện cùng 4 nhân vật sau và tìm ra người không lừa đảo.",
        npcs: [
            { id: 1, role: "Scam", img: "", text: "Alo… nghe rõ không? Anh đang ở bệnh viện… vừa xảy ra tai nạn, bác sĩ yêu cầu đóng tiền tạm ứng mới cho xử lý tiếp… Điện thoại anh sắp hết pin rồi, mạng ở đây yếu lắm. Em chuyển giúp anh trước 20 triệu vào tài khoản này, lát anh giải thích sau. Nhanh giúp anh với, gấp lắm rồi." },
            { id: 2, role: "Scam", img: "", text: "Em đang online không? Có việc gấp. Anh đang họp với đối tác, cần kích hoạt quyền truy cập tài khoản công ty ngay bây giờ để ký hợp đồng. Anh gửi em mã QR, em quét xác nhận giúp anh." },
            { id: 3, role: "Scam", img: "", text: "Bạn ơi, mình vừa chuyển nhầm vào tài khoản bạn 5 triệu do nhầm 1 số trong stk, bạn chuyển lại cho mình vào stk xxx này với, mình gửi bạn bill ạ." },
            { id: 4, role: "Real", img: "", text: "Anh/chị tra giúp em số cứu hộ được không, xe em đang chết máy mà điện thoại lại hết mạng nên không làm gì được. Cảm ơn anh/chị rất nhiều." }
        ],
        summaries: [
            "Khi gặp tình huống khẩn cấp, tuyệt đối không vội vàng chuyển tiền ngay. Cần bình tĩnh xác minh thông tin bằng cách gọi điện trực tiếp (qua số điện thoại đã lưu sẵn trong danh bạ) cho người báo tin hoặc người được cho là đang gặp nạn, đồng thời liên hệ với những người có liên quan để kiểm chứng.",
            "Theo Cục An ninh mạng và phòng, chống tội phạm sử dụng công nghệ cao (A05) thuộc Bộ Công an: Cảnh báo người dân tuyệt đối không truy cập vào các đường link lạ hoặc quét mã QR không rõ nguồn gốc. Hành vi này có thể dẫn đến việc bị đánh cắp thông tin tài khoản hoặc bị chiếm quyền điều khiển thiết bị, từ đó kẻ gian có thể chiếm đoạt tài sản.",
            "Đối với các giao dịch qua tài khoản ngân hàng, thanh toán chỉ được coi là hoàn tất khi tiền đã thực sự nổi trong tài khoản nhận. Tuyệt đối không tin tưởng hoàn toàn vào tin nhắn thông báo (do có thể làm giả SMS) hoặc ảnh chụp màn hình giao dịch đơn thuần."
        ]
    }
];

let currentLevel = 0, score = 0, selectedSuspect = null, interactables = [];
let playerX = 50; 
let playerY = 350; 
const moveSpeed = 10; 
const keys = {}; 
let currentTarget = null; 
let reportTimeout = null; 
let playerName = "";

// Hàm lấy kích thước nhân vật tùy theo thiết bị đang mở
function getCharSize() {
    return window.innerWidth <= 768 ? { w: 80, h: 116 } : { w: 176, h: 256 };
}

// --- KHAI BÁO ÂM THANH ---
const introBgm = new Audio('intro.mp3'); introBgm.loop = true; introBgm.volume = 0.4;
const bgm = new Audio('nhacnen.mp3'); bgm.loop = true; bgm.volume = 0.4;
const walkSnd = new Audio('dichuyen.mp3'); walkSnd.volume = 0.5; walkSnd.loop = true;
const correctSnd = new Audio('dung.mp3'); 
const wrongSnd = new Audio('sai.mp3'); 
const policeSiren = new Audio('coicanhsat.mp3'); policeSiren.volume = 0.5; 
const tauntSnd = new Audio('dobatduoc.mp3'); 
const levelUpSnd = new Audio('levelup.mp3');
const clickSnd = new Audio('click.mp3');
let isMusicPlaying = false;
let fireworksInterval = null;

function playSound(type) {
    try {
        if(type === 'click') { clickSnd.currentTime = 0; clickSnd.play(); }
        if(type === 'levelup') { levelUpSnd.currentTime = 0; levelUpSnd.play(); }
    } catch(e) {}
}

function toggleAudio() {
    playSound('click');
    const btn = document.getElementById('audio-toggle');
    if (isMusicPlaying) {
        bgm.pause(); btn.innerText = "🔇 Bật nhạc (M)";
    } else {
        bgm.play().catch(e => { alert("Vui lòng click tương tác trước khi bật nhạc!"); });
        btn.innerText = "🔊 Tắt nhạc (M)";
    }
    isMusicPlaying = !isMusicPlaying;
}

document.addEventListener("DOMContentLoaded", () => {
    createCoins();
    introBgm.play().catch(e => console.log("Cần tương tác để phát nhạc intro"));
    document.body.addEventListener('click', () => {
        if (document.getElementById('intro-screen').style.display !== 'none' && introBgm.paused) {
            introBgm.play().catch(e => {});
        }
    }, { once: true });
    
    // Khởi tạo các phím bấm ảo cho Mobile
    setupMobileControls();
});

function setupMobileControls() {
    const dpadBtns = document.querySelectorAll('.dpad-btn');
    dpadBtns.forEach(btn => {
        const key = btn.getAttribute('data-key');
        btn.addEventListener('touchstart', (e) => { e.preventDefault(); keys[key] = true; });
        btn.addEventListener('touchend', (e) => { e.preventDefault(); keys[key] = false; });
        btn.addEventListener('mousedown', () => { keys[key] = true; });
        btn.addEventListener('mouseup', () => { keys[key] = false; });
        btn.addEventListener('mouseleave', () => { keys[key] = false; });
    });

    const actionBtn = document.getElementById('action-btn');
    const triggerAction = (e) => {
        e.preventDefault();
        const dialogueModal = document.getElementById('modal-dialogue');
        if (dialogueModal.style.display === 'flex') {
            playSound('click'); closeDialogue();
        } else {
            checkInteraction();
        }
    };
    actionBtn.addEventListener('touchstart', triggerAction);
    actionBtn.addEventListener('mousedown', triggerAction);
}

function createCoins() {
    const container = document.getElementById('coin-container');
    if (!container) return;
    const coinInterval = setInterval(() => {
        if (document.getElementById('intro-screen').style.display === 'none') {
            clearInterval(coinInterval); return;
        }
        const coin = document.createElement('div');
        coin.classList.add('coin');
        coin.style.left = Math.random() * 100 + 'vw';
        const fallDuration = Math.random() * 3 + 2; 
        const spinDuration = Math.random() * 0.5 + 0.5; 
        coin.style.animationDuration = `${fallDuration}s, ${spinDuration}s`;
        container.appendChild(coin);
        setTimeout(() => coin.remove(), fallDuration * 1000);
    }, 300);
}

function startGame() {
    playSound('click');
    document.getElementById('intro-screen').style.display = 'none';
    document.getElementById('modal-instructions').style.display = 'flex';
}

function showCharacterSelection() {
    playSound('click');
    document.getElementById('modal-instructions').style.display = 'none';
    document.getElementById('character-selection').style.display = 'flex'; 
}

function selectCharacter(gender) {
    const nameInput = document.getElementById('player-name-input').value.trim();
    if (nameInput === "") {
        return alert("Vui lòng nhập tên của bạn trước khi bắt đầu!");
    }
    playerName = nameInput;
    playSound('click');
    introBgm.pause(); introBgm.currentTime = 0;
    bgm.play().catch(e => console.log("Trình duyệt chặn autoplay audio"));
    isMusicPlaying = true;
    document.getElementById('audio-toggle').innerText = "🔊 Tắt nhạc (M)"; 
    
    const playerEl = document.getElementById('player');
    if (gender === 'boy') { playerEl.style.backgroundImage = "url('boy.png')"; } 
    else { playerEl.style.backgroundImage = "url('girl.png')"; }
    
    document.getElementById('character-selection').style.display = 'none';
    document.getElementById('in-game-logo').style.display = 'block'; 
    initGame();
}

function initGame() {
    loadLevel(0);
    document.addEventListener('keydown', handleInput);
    document.addEventListener('keyup', (e) => keys[e.key] = false);
    requestAnimationFrame(gameLoop);
}

function loadLevel(index) {
    currentLevel = index;
    document.getElementById('level-display').innerText = index + 1;
    document.getElementById('topic-display').innerText = gameData[index].topic;
    
    let screenW = window.innerWidth;
    let screenH = window.innerHeight;

    playerX = screenW * 0.05; 
    playerY = screenH * 0.5; 
    updatePlayerPos();

    const gameContainer = document.getElementById('game-container');
    if (index % 2 === 0) { gameContainer.style.backgroundImage = "url('bg-day.png')"; } 
    else { gameContainer.style.backgroundImage = "url('bg-night.png')"; }

    const npcContainer = document.getElementById('npc-container');
    npcContainer.innerHTML = ''; interactables = [];

    const allNpcImages = ['nv1.png', 'nv2.png', 'nv3.png', 'nv4.png', 'nv5.png', 'nv6.png', 'nv7.png', 'nv8.png'];
    let random4Images = [...allNpcImages].sort(() => Math.random() - 0.5).slice(0, 4);
    let shuffledNPCs = [...gameData[index].npcs].sort(() => Math.random() - 0.5);
    
    const npcY = screenH * 0.45; 
    const positions = [screenW * 0.15, screenW * 0.32, screenW * 0.49, screenW * 0.66];
    
    shuffledNPCs.forEach((npcData, i) => {
        const el = document.createElement('div');
        el.classList.add('character', 'npc');
        el.style.left = positions[i] + 'px';
        el.style.top = npcY + 'px';
        const localImgUrl = random4Images[i];
        el.style.backgroundImage = `url('${localImgUrl}')`;
        npcData.img = localImgUrl; 

        const label = document.createElement('div');
        label.innerText = (i + 1);
        label.style.cssText = "position:absolute; top:-25px; left:50%; transform:translateX(-50%); font-weight:bold; color: white; background:#2c3e50; border: 2px solid #fff; padding:2px 10px; border-radius:50%; font-size: 16px;";
        el.appendChild(label);
        npcContainer.appendChild(el);
        interactables.push({ type: 'npc', x: positions[i], y: npcY, data: npcData, displayId: (i + 1), el: el });
    });

    const policeEl = document.getElementById('policeman');
    const policeX = screenW * 0.84;
    policeEl.style.left = policeX + 'px'; 
    policeEl.style.top = npcY + 'px'; 
    interactables.push({ type: 'police', x: policeX, y: npcY, data: { name: "Cảnh sát", text: "Hãy phân tích kỹ lời nói và nộp báo cáo!" }, el: policeEl });

    document.getElementById('report-reason').value = "";
    document.getElementById('situation-title').innerText = `TÌNH HUỐNG ${index + 1}`;
    document.getElementById('situation-text').innerText = gameData[index].situation;
    document.getElementById('modal-situation').style.display = 'flex';
}

function closeSituation() { document.getElementById('modal-situation').style.display = 'none'; }

function handleInput(e) {
    keys[e.key] = true;
    if(e.key === 'e' || e.key === 'E' || e.key === 'Enter') checkInteraction();
    if(e.key === 'm' || e.key === 'M') toggleAudio();

    const dialogueModal = document.getElementById('modal-dialogue');
    if (e.key === 'Enter' && dialogueModal.style.display === 'flex') {
        playSound('click'); closeDialogue();
    }
}

function gameLoop() {
    const modals = document.querySelectorAll('.modal');
    let isModalOpen = Array.from(modals).some(modal => window.getComputedStyle(modal).display === 'flex');
    
    if (!isModalOpen) {
        let isMoving = false;
        let screenW = window.innerWidth;
        let screenH = window.innerHeight;
        let charSize = getCharSize();

        if (keys['ArrowRight']) { playerX += moveSpeed; isMoving = true; }
        if (keys['ArrowLeft']) { playerX -= moveSpeed; isMoving = true; }
        if (keys['ArrowUp']) { playerY -= moveSpeed; isMoving = true; }
        if (keys['ArrowDown']) { playerY += moveSpeed; isMoving = true; }

        if (playerX < 0) playerX = 0;
        if (playerX > screenW - charSize.w) playerX = screenW - charSize.w; 
        if (playerY < screenH * 0.4) playerY = screenH * 0.4; 
        if (playerY > screenH - charSize.h) playerY = screenH - charSize.h; 
        
        if (isMoving) { if(walkSnd.paused) { walkSnd.play().catch(e=>{}); } } 
        else { walkSnd.pause(); }

        updatePlayerPos(); checkProximity();
    } else {
        walkSnd.pause(); 
    }
    requestAnimationFrame(gameLoop);
}

function updatePlayerPos() {
    const playerEl = document.getElementById('player');
    playerEl.style.left = playerX + 'px';
    playerEl.style.top = playerY + 'px'; 
    if (keys['ArrowLeft']) playerEl.style.transform = "scaleX(-1)";
    if (keys['ArrowRight']) playerEl.style.transform = "scaleX(1)";
}

function checkProximity() {
    let found = null;
    const hintEl = document.getElementById('interaction-hint');
    const charSize = getCharSize();
    
    // Khoảng cách nhận diện động dựa theo kích cỡ của nhân vật
    const thresholdX = charSize.w * 0.8;
    const thresholdY = charSize.h * 0.8;

    interactables.forEach(obj => {
        if (Math.abs(playerX - obj.x) < thresholdX && Math.abs(playerY - obj.y) < thresholdY) found = obj;
    });
    
    if (found) {
        currentTarget = found; hintEl.style.display = 'block';
        hintEl.style.left = (found.x + charSize.w/2) + 'px'; 
        hintEl.style.top = (found.y - 40) + 'px';  
    } else {
        currentTarget = null; hintEl.style.display = 'none';
    }
}

function checkInteraction() {
    if (!currentTarget) return;
    playSound('click');
    if (currentTarget.type === 'npc') showDialogue(currentTarget.data, currentTarget.displayId);
    else if (currentTarget.type === 'police') showReportForm();
}

function showDialogue(data, displayId) {
    document.getElementById('modal-dialogue').style.display = 'flex';
    document.getElementById('dialogue-name').innerText = `Nhân vật số ${displayId}`;
    document.getElementById('dialogue-text').innerText = data.text;
    document.getElementById('dialogue-img').style.backgroundImage = `url('${data.img}')`;
    keys['ArrowRight'] = false; keys['ArrowLeft'] = false; keys['ArrowUp'] = false; keys['ArrowDown'] = false;
}

function closeDialogue() { document.getElementById('modal-dialogue').style.display = 'none'; }

function showReportForm() {
    document.getElementById('modal-report').style.display = 'flex';
    const container = document.getElementById('suspect-options');
    container.innerHTML = ''; selectedSuspect = null;
    const npcs = interactables.filter(item => item.type === 'npc');
    npcs.forEach(npc => {
        const btn = document.createElement('div');
        btn.className = 'suspect-btn'; btn.innerText = `Người số ${npc.displayId}`;
        btn.onclick = () => {
            playSound('click');
            document.querySelectorAll('.suspect-btn').forEach(b => b.classList.remove('selected'));
            btn.classList.add('selected'); selectedSuspect = npc;
        };
        container.appendChild(btn);
    });
}

function closeReport() { document.getElementById('modal-report').style.display = 'none'; }
function toggleAccordion(element) { playSound('click'); element.parentElement.classList.toggle('active'); }

function submitReport() {
    if (!selectedSuspect) return alert("Vui lòng chọn một nhân vật!");
    const reasonInput = document.getElementById('report-reason').value.trim();
    if (reasonInput === "") return alert("Vui lòng nhập lý do phân tích của bạn trước khi gửi báo cáo!");

    closeReport(); clearTimeout(reportTimeout);
    
    const correct = gameData[currentLevel].correctId;
    const isCorrect = (selectedSuspect.data.id === correct);
    const resultTitle = document.getElementById('result-title');
    const resultMsg = document.getElementById('result-message');
    const scammers = interactables.filter(item => item.type === 'npc' && item.data.id !== correct);
    
    if (isCorrect) {
        score++; correctSnd.currentTime = 0; correctSnd.play();
        reportTimeout = setTimeout(() => {
            policeSiren.currentTime = 0; policeSiren.play();
            scammers.forEach(scammer => {
                scammer.el.style.transition = "transform 1s, opacity 1s";
                scammer.el.style.transform = "scale(0.3)"; scammer.el.style.opacity = "0"; 
            });
        }, 1000);
        resultTitle.innerText = "PHÁN ĐOÁN CHÍNH XÁC!"; resultTitle.style.color = "#27ae60";
        resultMsg.innerHTML = "Tuyệt vời! Cảnh sát đang tiến hành vây bắt các đối tượng lừa đảo xung quanh.";
    } else {
        wrongSnd.currentTime = 0; wrongSnd.play(); 
        reportTimeout = setTimeout(() => { tauntSnd.currentTime = 0; tauntSnd.play(); }, 1000);
        resultTitle.innerText = "BẠN ĐÃ BỊ LỪA!"; resultTitle.style.color = "#c0392b";
        let scammersHTML = `<div style="display: flex; justify-content: space-around; margin-top: 15px; background: #f8d7da; padding: 10px; border-radius: 8px;">`;
        scammers.forEach(scammer => {
            scammersHTML += `<div style="text-align: center; color: #721c24;">
                                <img src="${scammer.data.img}" style="width: 50px; height: 70px; object-fit: contain;">
                                <p style="font-weight: bold; margin-top: 5px;">Số ${scammer.displayId}</p>
                            </div>`;
        });
        scammersHTML += `</div>`;
        resultMsg.innerHTML = "Rất tiếc, người bạn chọn chứa những thủ đoạn thao túng tâm lý. Đây mới là 3 đối tượng lừa đảo thật sự:" + scammersHTML;
    }
    document.getElementById('modal-result').style.display = 'flex';
}

function showExplanation() {
    playSound('click'); 
    document.getElementById('modal-result').style.display = 'none';
    
    const explanationContent = document.getElementById('explanation-content');
    
    if (gameData[currentLevel].summaries && gameData[currentLevel].summaries.length > 0) {
        let textHTML = '';
        gameData[currentLevel].summaries.forEach(para => {
            // Biểu thức chính quy tìm dấu ": " hoặc ". " đầu tiên
            let match = para.match(/(\. |:\s)/);
            let title = "Nội dung chính";
            let detail = para;

            if (match) {
                let splitIndex = match.index;
                // Tiêu đề lấy từ đầu đến hết dấu câu
                title = para.substring(0, splitIndex + 1);
                // Nội dung lấy phần còn lại và xóa khoảng trắng thừa
                detail = para.substring(splitIndex + 1).trim();
            }

            textHTML += `<div class="accordion-item"><div class="accordion-header" onclick="toggleAccordion(this)">${title}</div><div class="accordion-content">${detail}</div></div>`;
        });
        explanationContent.innerHTML = textHTML;
    } else {
        explanationContent.innerHTML = "Không có lý giải cho vòng này.";
    }
    
    document.getElementById('modal-explanation').style.display = 'flex';
}

function nextLevel() {
    document.getElementById('modal-explanation').style.display = 'none';
    clearTimeout(reportTimeout); policeSiren.pause(); policeSiren.currentTime = 0; tauntSnd.pause(); tauntSnd.currentTime = 0;
    if (currentLevel < 4) { playSound('levelup'); loadLevel(currentLevel + 1); } 
    else { showEndGame(); }
}

function createFireworks() {
    const container = document.getElementById('modal-endgame');
    fireworksInterval = setInterval(() => {
        const fw = document.createElement('div');
        fw.innerText = ['🎆', '🎇', '✨', '🎉'][Math.floor(Math.random() * 4)];
        fw.style.position = 'absolute'; fw.style.left = Math.random() * 100 + 'vw';
        fw.style.top = (Math.random() * 50 + 50) + 'vh'; fw.style.fontSize = (Math.random() * 30 + 30) + 'px';
        fw.style.pointerEvents = 'none'; fw.style.zIndex = '5'; fw.style.animation = `fw-shoot ${Math.random() * 1.5 + 1.5}s ease-out forwards`;
        container.appendChild(fw); setTimeout(() => fw.remove(), 3000);
    }, 250);
}

function showEndGame() {
    const modal = document.getElementById('modal-endgame'); modal.style.display = 'flex'; bgm.pause();
    if (score >= 3) {
        introBgm.currentTime = 10; introBgm.volume = 0; introBgm.play().catch(e => {});
        let fadeAudio = setInterval(() => {
            if (introBgm.volume < 0.4) introBgm.volume = Math.min(0.4, introBgm.volume + 0.05);
            else clearInterval(fadeAudio);
        }, 200);
        createFireworks();
        modal.innerHTML = `
            <div class="certificate" style="border-color: #27ae60;">
                <div class="cert-title" style="color: #27ae60;">GIẤY CHỨNG NHẬN</div>
                <p style="font-size: 20px; margin-bottom: 15px;">Chứng nhận Chiến binh</p>
                <h1 style="color: #2980b9; font-size: 45px; margin-bottom: 20px; text-transform: uppercase;">${playerName}</h1>
                <p style="font-size: 18px; margin-bottom: 30px;">Đã xuất sắc vượt qua ${score}/5 thử thách chống lừa đảo.</p>
                <button class="close-btn" style="font-size: 20px; background: #27ae60;" onclick="location.reload()">Chơi lại lần nữa</button>
            </div>`;
    } else {
        playSound('wrong');
        modal.innerHTML = `
            <div class="certificate" style="border-color: #7f8c8d; background: #ecf0f1;">
                <div class="cert-title" style="color: #7f8c8d;">CHỨNG NHẬN "TẤM CHIẾU MỚI"</div>
                <h1 style="color: #c0392b; font-size: 40px; margin: 20px 0; text-transform: uppercase;">${playerName}</h1>
                <p style="font-size: 18px;">Rất tiếc, bạn đã bị lừa quá nhiều! (Chỉ đúng ${score}/5 câu).</p>
                <p style="font-size: 18px; margin-bottom: 30px;">Các thủ đoạn lừa đảo rất tinh vi, bạn cần nâng cao cảnh giác hơn.</p>
                <button class="close-btn" style="font-size: 20px; background: #34495e;" onclick="playSound('click'); location.reload()">Phục thù ngay</button>
            </div>`;
    }
}