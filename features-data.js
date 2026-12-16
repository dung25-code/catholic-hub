// =========================================================
// CATHOLIC HUB – NỘI DUNG CHO CÁC TÍNH NĂNG "ĐỒNG HÀNH MỖI NGÀY"
// =========================================================

// ---------- Xét mình trước khi xưng tội ----------
// g: nhóm áp dụng – tn: thiếu nhi · gt: giới trẻ · nl: người lớn · vc: vợ chồng
const EXAMEN_GROUPS = { tn: "Thiếu nhi", gt: "Giới trẻ", nl: "Người lớn", vc: "Vợ chồng" };
const EXAMEN = [
  { t: "Điều răn thứ nhất", s: "Thờ phượng một Đức Chúa Trời và kính mến Người trên hết mọi sự", q: [
    ["Tôi có bỏ đọc kinh sáng tối, ít cầu nguyện với Chúa không?", "tn gt nl vc"],
    ["Tôi có để điện thoại, trò chơi chiếm hết thời giờ dành cho Chúa không?", "tn gt"],
    ["Tôi có tin bói toán, xem tuổi, cúng sao giải hạn, bùa ngải không?", "gt nl vc"],
    ["Tôi có xấu hổ không dám nhận mình là người Công giáo không?", "tn gt nl"],
    ["Tôi có rước lễ khi đang mắc tội trọng hoặc cố ý giấu tội khi xưng tội không?", "gt nl vc"],
  ] },
  { t: "Điều răn thứ hai", s: "Chớ kêu tên Đức Chúa Trời vô cớ", q: [
    ["Tôi có gọi tên Chúa, Đức Mẹ, các thánh cách bất kính hay để đùa cợt không?", "tn gt nl vc"],
    ["Tôi có thề thốt sai sự thật, hoặc không giữ lời đã hứa với Chúa không?", "gt nl vc"],
    ["Tôi có chế giễu những điều thánh, linh mục, tu sĩ không?", "gt nl vc"],
  ] },
  { t: "Điều răn thứ ba", s: "Giữ ngày Chúa Nhật", q: [
    ["Tôi có bỏ lễ Chúa Nhật hoặc lễ buộc mà không có lý do chính đáng không?", "tn gt nl vc"],
    ["Tôi có đi lễ trễ, nói chuyện, nghịch điện thoại trong nhà thờ không?", "tn gt"],
    ["Tôi có làm việc không cần thiết đến mức không dành ngày Chúa Nhật cho Chúa và gia đình không?", "nl vc"],
    ["Tôi có giữ chay, kiêng thịt theo luật Hội Thánh không?", "gt nl vc"],
  ] },
  { t: "Điều răn thứ bốn", s: "Thảo kính cha mẹ", q: [
    ["Tôi có cãi lời, hỗn láo hay làm buồn lòng cha mẹ, ông bà không?", "tn gt"],
    ["Tôi có lười học, lười giúp việc nhà không?", "tn gt"],
    ["Tôi có vô lễ với thầy cô, người lớn tuổi không?", "tn gt"],
    ["Tôi có quan tâm, chăm sóc cha mẹ già yếu không?", "nl vc"],
    ["Tôi có dạy con cầu nguyện, đi lễ, học giáo lý và làm gương sáng cho con không?", "nl vc"],
  ] },
  { t: "Điều răn thứ năm", s: "Chớ giết người", q: [
    ["Tôi có đánh nhau, nói lời làm tổn thương người khác không?", "tn gt nl vc"],
    ["Tôi có ghen ghét, giận hờn lâu ngày, không chịu tha thứ không?", "tn gt nl vc"],
    ["Tôi có bắt nạt, chế giễu người khác, kể cả trên mạng xã hội không?", "tn gt"],
    ["Tôi có say rượu, dùng chất gây nghiện, lái xe ẩu làm hại mình và người khác không?", "gt nl vc"],
    ["Tôi có cổ võ hay tham gia vào việc phá thai không?", "gt nl vc"],
    ["Tôi có xui giục người khác làm điều xấu, gây gương mù không?", "gt nl vc"],
  ] },
  { t: "Điều răn thứ sáu và thứ chín", s: "Chớ làm sự dâm dục · Chớ muốn vợ chồng người", q: [
    ["Tôi có nói lời tục tĩu hay xem những hình ảnh không đẹp không?", "tn"],
    ["Tôi có xem phim ảnh, hình ảnh, trang mạng không trong sạch không?", "gt nl vc"],
    ["Tôi có những tư tưởng, lời nói, việc làm không trong sạch không?", "gt nl vc"],
    ["Tôi có ăn mặc, nói đùa thiếu đứng đắn không?", "gt nl"],
    ["Tôi có trung thành với vợ/chồng trong ý nghĩ, lời nói và việc làm không?", "vc"],
    ["Vợ chồng có tôn trọng nhau và sống đời hôn nhân theo giáo huấn Hội Thánh không?", "vc"],
  ] },
  { t: "Điều răn thứ bảy và thứ mười", s: "Chớ lấy của người · Chớ tham của người", q: [
    ["Tôi có lấy đồ của người khác, gian lận trong thi cử hay trò chơi không?", "tn gt"],
    ["Tôi có gian lận trong buôn bán, công việc, hay trả lương bất công không?", "nl vc"],
    ["Tôi có làm hư của chung, mượn không trả, nợ không trả không?", "tn gt nl vc"],
    ["Tôi có ghen tị, tham lam, ham tiền của quá mức không?", "tn gt nl vc"],
    ["Tôi có giúp đỡ người nghèo khó tùy khả năng của mình không?", "gt nl vc"],
  ] },
  { t: "Điều răn thứ tám", s: "Chớ làm chứng dối", q: [
    ["Tôi có nói dối không?", "tn gt nl vc"],
    ["Tôi có nói xấu, nói hành, đặt điều hay lan truyền tin đồn (kể cả trên mạng) không?", "tn gt nl vc"],
    ["Tôi có tiết lộ bí mật của người khác hay vội vàng phán xét người khác không?", "gt nl vc"],
  ] },
  { t: "Bổn phận với Hội Thánh", s: "Các điều luật của Hội Thánh", q: [
    ["Tôi có xưng tội ít là mỗi năm một lần và rước lễ trong Mùa Phục Sinh không?", "gt nl vc"],
    ["Tôi có góp phần vào nhu cầu của giáo xứ và tham gia sinh hoạt cộng đoàn không?", "nl vc"],
    ["Tôi có chăm chỉ học giáo lý không?", "tn gt"],
  ] },
];

// ---------- Kinh Ngắm Đàng Thánh Giá (bản kinh truyền thống trong sách kinh Việt Nam) ----------
// Mỗi nơi: [tên nơi, lời ngắm, lời xin ơn]
const STATIONS_OPEN = "Lạy ơn Đức Chúa Giêsu! Chúng con ước ao ngắm mười bốn nơi thương khó Đức Chúa Giêsu trong đàng Thánh giá này, cho được kính mến trả nghĩa Đức Chúa Giêsu. Ước gì chúng con được đến viếng những nơi thương khó ấy, như bổn đạo thành Giêrusalem, cho được lãnh nhận các ơn bởi đàng Thánh giá mà ra; song le chúng con là con chiên lạc xa đàng, thì xin dâng lòng chúng con làm đàng Thánh giá mà ngắm, cùng in vào lòng những sự thương khó Đức Chúa Giêsu đã chịu, để mà yên ủi chúng con ở chốn khách đời này, cho ngày sau được trông cậy mười bốn nơi thương khó ấy, như bậc thang đem chúng con về thiên đàng, mà hát mừng tạ ơn Đức Chúa Giêsu đời đời chẳng cùng. Amen.";
const STATIONS = [
  ["Quan Philatô luận giết Đức Chúa Giêsu", "Lạy ơn Đức Chúa Giêsu, là Vua Cả trên trời dưới đất, là Đấng thiên hạ ước ao lâu đời, mà Philatô luận giết Chúa cách xấu hổ nhuốc nha dường ấy.", "Xin ban ơn cho con ăn năn đền tội, cho đáng Chúa cứu lấy con nơi tòa phán xét sau này."],
  ["Đức Chúa Giêsu vác Thánh giá", "Lạy ơn Đức Chúa Giêsu, chịu đánh nát cả và mình ra cùng vác Thánh giá nặng vì tội chúng con.", "Xin ban ơn cho con chịu các sự khốn khó trong bậc con, như thánh giá Đức Chúa Trời đã định cho con phải chịu, mà theo chân Đức Chúa Giêsu cho trọn."],
  ["Đức Chúa Giêsu ngã xuống đất lần thứ nhất", "Lạy ơn Đức Chúa Giêsu, chịu nhiều sự khốn khó cùng nhịn đói, vác Thánh giá nặng yếu nhọc hết sức, thì ngã xuống đất.", "Xin ban ơn cho con giữ mình cho đến chết, chớ để con phạm tội lỗi gì mất lòng Chúa."],
  ["Đức Mẹ gặp Đức Chúa Giêsu vác Thánh giá", "Lạy ơn Đức Mẹ, khi trước thấy Con ra đời, thì Thiên thần hát mừng, mà rầy thấy Con nát cả và mình ra trong tay quân dữ đem đi giết, thì lòng Đức Mẹ đau đớn như phải dao sắc thâu qua lòng vậy.", "Xin Đức Mẹ cầu bầu cho chúng con được lòng ăn năn đau đớn, và cầu cho kẻ có tội được trở lại cùng Đức Chúa Trời."],
  ["Ông Simon vác Thánh giá đỡ Đức Chúa Giêsu", "Khi quân dữ thấy Đức Chúa Giêsu yếu nhọc gần chết, thì nó bắt ông Simon vác Thánh giá đỡ Đức Chúa Giêsu. Thương ơi! Nào con chiên Chúa tôi đâu hết, mà để Thánh giá nặng cho kẻ ngoại vác làm vậy?", "Xin ban ơn giúp sức cho con cùng kẻ thuộc về con, được chịu mọi sự khó bằng lòng, như vác đỡ Thánh giá Đức Chúa Giêsu vậy."],
  ["Bà Veronica trao khăn cho Đức Chúa Giêsu", "Con khen lòng mạnh bạo bà Veronica, chẳng sợ quân dữ, một mến Đức Chúa Giêsu, mà thấy cả và mình máu chảy ra, thì trao khăn cho Người lọt mặt.", "Xin in hình tượng Đức Chúa Giêsu vào lòng con, như in vào khăn bà Veronica, cho con được lòng mến Đức Chúa Giêsu cho trọn."],
  ["Đức Chúa Giêsu ngã xuống đất lần thứ hai", "Các sự khốn khó Đức Chúa Giêsu chịu một ngày một hơn, gượng đi chẳng được, thì ngã xuống đất lần nữa, quân dữ đạp dậy giục đi cho chóng.", "Xin Đức Chúa Giêsu ban ơn cho con, được giữ lòng vững vàng đi đàng nhân đức một ngày một hơn."],
  ["Đức Chúa Giêsu yên ủi con thành Giêrusalem", "Lạy ơn Đức Chúa Giêsu, chẳng nề chịu trăm nghìn sự thương khó, cho được đứng lại yên ủi con thành Giêrusalem, như cha yên ủi con trong cơn khóc lóc.", "Xin Đức Chúa Giêsu yên ủi linh hồn con, cùng các con chiên nước này, như yên ủi con thành Giêrusalem vậy, chớ bỏ chúng con mồ côi làm chi."],
  ["Đức Chúa Giêsu ngã xuống đất lần thứ ba", "Lạy ơn Đức Chúa Giêsu, đã gần đến núi Can-va-ri-ô, chẳng còn ai nhìn, máu đã chảy ra hết, thì ngã xuống đất một lần nữa. Hỡi con cháu A-dong! Hãy xem Chúa mình ngã xuống đất nhiều lần làm vậy vì ai.", "Xin Đức Chúa Giêsu thương chúng con cho đến sau hết, chớ bỏ con mọn yếu đuối dại dột làm chi."],
  ["Quân dữ lột áo Đức Chúa Giêsu", "Lạy ơn Đức Chúa Giêsu, khi quân dữ toan đóng đinh Đức Chúa Giêsu, thì nó lột áo ra hết, để cho xấu hổ cùng đau đớn.", "Xin ban ơn cho con giữ mình cho khỏi chước ma quỷ cám dỗ."],
  ["Quân dữ đóng đinh Đức Chúa Giêsu", "Lạy ơn Đức Chúa Giêsu, chịu đóng đinh vào Thánh giá vì tội con.", "Xin ban ơn cho con đóng đinh xác thịt con vào Thánh giá Chúa, kẻo còn phạm tội lỗi nữa."],
  ["Đức Chúa Giêsu chết trên Thánh giá", "Lạy ơn Đức Chúa Giêsu, chịu mọi sự khốn khó cho đến gần hết hơi, thì gục đầu xuống lạy Đức Mẹ mà sinh thì.", "Xin ban ơn cho con giữ đạo cho đến giờ sau hết, được phó linh hồn trong tay Chúa."],
  ["Tháo đinh Đức Chúa Giêsu", "Ai xem thấy hai ông thánh tháo đinh Đức Chúa Giêsu, mà đem xác xuống cách thảm thiết làm vậy, mà cầm nước mắt được ư?", "Xin ban ơn cho con gỡ mình cho khỏi các tội, như tháo đinh Đức Chúa Giêsu vậy."],
  ["Táng xác Đức Chúa Giêsu", "Ông thánh Giuse, ông thánh Nicôđêmô, ông thánh Gioan, tắm xác Đức Chúa Giêsu cho sạch các dấu, lấy thuốc thơm mà xức, lấy khăn sạch mà bọc, cùng táng trong hang đá. Mọi sự khốn khó Đức Chúa Giêsu chịu, nào có khi nào khó khăn thiếu thốn cho bằng khi táng xác ư?", "Xin ban lòng mến cho con như thuốc thơm và lòng sạch sẽ như khăn sạch, cùng lòng vững vàng như hang đá, và các ơn bởi sự thương khó Đức Chúa Giêsu, cho con dọn mình chịu Mình Thánh - Máu Thánh Đức Chúa Giêsu vào lòng, như táng liệm ở đời này, cho ngày sau được xem thấy tỏ tường Đức Chúa Giêsu hằng sống hằng trị cùng Đức Chúa Cha và Đức Chúa Thánh Thần đời đời chẳng cùng. Amen."]
];

// ---------- Hành trình 40 ngày (Mùa Chay hoặc tự chọn) ----------
const JOURNEY40 = [
  "Nhận tro trên trán và chọn một điều cụ thể muốn thay đổi trong Mùa Chay này.",
  "Dành 5 phút thinh lặng trước khi ngủ, nhìn lại một ngày với Chúa.",
  "Nhịn một món ăn hoặc thức uống bạn thích, dành tiền đó giúp người nghèo.",
  "Đọc chậm Tin Mừng hôm nay và chọn một câu để nhớ cả ngày.",
  "Gọi điện hỏi thăm ông bà hoặc một người lớn tuổi.",
  "Tắt mạng xã hội một giờ để cầu nguyện hoặc đọc sách tốt.",
  "Nói một lời khen chân thành với một người trong nhà.",
  "Lần một chục kinh Mân Côi cho người bạn đang gặp khó khăn.",
  "Tha thứ trong lòng cho một người đã làm bạn tổn thương.",
  "Không phàn nàn suốt cả ngày hôm nay.",
  "Dọn dẹp giúp gia đình một việc mà không cần ai nhắc.",
  "Viết ra ba điều bạn muốn tạ ơn Chúa hôm nay.",
  "Đi lễ một ngày trong tuần, ngoài Chúa Nhật.",
  "Gửi một lời động viên đến người đang buồn.",
  "Quyên góp quần áo, sách vở bạn không còn dùng.",
  "Dành 10 phút chầu Thánh Thể hoặc cầu nguyện trước Thánh Giá.",
  "Không nói xấu ai cả ngày hôm nay.",
  "Giúp một người lạ: chỉ đường, nhường chỗ, xách đồ…",
  "Cầu nguyện cho một người bạn không ưa.",
  "Đọc hạnh một vị thánh Tử đạo Việt Nam trên Catholic Hub.",
  "Ăn chay một bữa đơn giản và dâng hy sinh cho các linh hồn.",
  "Xin lỗi một người mà bạn đã làm phiền lòng.",
  "Đọc chậm Kinh Lạy Cha, suy nghĩ từng câu.",
  "Đi bộ thay vì đi xe một quãng ngắn, dâng hy sinh nhỏ.",
  "Lắng nghe trọn vẹn một người nói chuyện mà không nhìn điện thoại.",
  "Đi Đàng Thánh Giá (có sẵn trên Catholic Hub).",
  "Chuẩn bị xét mình và lên lịch đi xưng tội.",
  "Chia sẻ một câu Lời Chúa cho bạn bè.",
  "Thăm hoặc gọi cho một người bệnh, người cô đơn.",
  "Hy sinh một giờ giải trí để giúp việc nhà thờ hoặc giáo xứ.",
  "Cầu nguyện cho các linh mục, tu sĩ trong giáo xứ.",
  "Cảm ơn cha mẹ bằng một việc làm cụ thể.",
  "Đọc Chuỗi Lòng Chúa Thương Xót lúc 3 giờ chiều.",
  "Không mua sắm thứ không cần thiết hôm nay.",
  "Viết một lá thư tay cho người bạn quý mến.",
  "Đi xưng tội để chuẩn bị mừng lễ Phục Sinh.",
  "Đọc trình thuật Thương Khó trong Tin Mừng (Ga 18–19).",
  "Tham dự Thánh lễ Tiệc Ly, cảm tạ Chúa vì Bí tích Thánh Thể.",
  "Giữ chay và thinh lặng nhiều hơn để hiệp thông với Chúa chịu chết.",
  "Chuẩn bị tâm hồn cho Đêm Vọng Phục Sinh: niềm vui đang đến gần!",
];

// ---------- Tên thánh quan thầy thông dụng (ngày lễ chính) ----------
// [tên gọi, các tên thường dùng không dấu để tìm, ngày lễ d/m, ghi chú]
const PATRON_NAMES = [
  ["Đức Maria", "maria ma ria duc me", "15/8", "Đức Mẹ Hồn Xác Lên Trời; nhiều nơi cũng mừng 8/12 (Vô Nhiễm) hoặc 1/1 (Mẹ Thiên Chúa)."],
  ["Thánh Giuse", "giuse giu se joseph", "19/3", "Bạn Trăm Năm Đức Maria; ngày 1/5 kính Thánh Giuse Thợ."],
  ["Thánh Phêrô Tông đồ", "phero phe ro peter", "29/6", "Lễ trọng kính hai Thánh Phêrô và Phaolô."],
  ["Thánh Phaolô Tông đồ", "phaolo phao lo paul", "29/6", "Lễ trọng kính hai Thánh Phêrô và Phaolô; 25/1 lễ Thánh Phaolô trở lại."],
  ["Thánh Gioan Tông đồ", "gioan gio an john", "27/12", "Tác giả Tin Mừng thứ tư."],
  ["Thánh Gioan Baotixita", "gioan baotixita gioan tay gia john baptist", "24/6", "Lễ Sinh nhật Thánh Gioan Tẩy Giả."],
  ["Thánh Anna", "anna an na", "26/7", "Thân mẫu Đức Maria (kính cùng Thánh Gioakim)."],
  ["Thánh Gioakim", "gioakim gio a kim", "26/7", "Thân phụ Đức Maria."],
  ["Thánh Antôn Pađôva", "anton an ton antonio", "13/6", "Tiến sĩ Hội Thánh, bổn mạng người tìm đồ thất lạc."],
  ["Thánh Đaminh", "daminh da minh dominic", "8/8", "Đấng sáng lập Dòng Anh Em Giảng Thuyết."],
  ["Thánh Phanxicô Assisi", "phanxico phan xi co francis", "4/10", "Đấng sáng lập Dòng Anh Em Hèn Mọn."],
  ["Thánh Phanxicô Xaviê", "phanxico xavie phan xi co xa vie", "3/12", "Bổn mạng các xứ truyền giáo."],
  ["Thánh Têrêsa Hài Đồng Giêsu", "teresa te re sa therese hai dong", "1/10", "Bổn mạng các xứ truyền giáo."],
  ["Thánh Têrêsa Avila", "teresa avila te re sa", "15/10", "Tiến sĩ Hội Thánh."],
  ["Thánh Monica", "monica mo ni ca", "27/8", "Thân mẫu Thánh Augustinô."],
  ["Thánh Augustinô", "augustino au gus ti no augustine", "28/8", "Giám mục, Tiến sĩ Hội Thánh."],
  ["Thánh Catarina Siena", "catarina ca ta ri na catherine", "29/4", "Tiến sĩ Hội Thánh, bổn mạng châu Âu."],
  ["Thánh Cêcilia", "cecilia ce ci li a", "22/11", "Bổn mạng âm nhạc thánh, ca đoàn."],
  ["Thánh Lucia", "lucia lu ci a", "13/12", "Trinh nữ tử đạo."],
  ["Thánh Agnès", "agnes anes a nes", "21/1", "Trinh nữ tử đạo."],
  ["Thánh Rosa Lima", "rosa ro sa", "23/8", "Vị thánh đầu tiên của châu Mỹ."],
  ["Thánh Matta", "matta mat ta martha", "29/7", "Kính cùng Thánh Maria và Lazarô."],
  ["Thánh Maria Mađalêna", "maria madalena ma da le na", "22/7", "Sứ giả của Tin Mừng Phục Sinh."],
  ["Thánh Martinô Porres", "martino mac ti no porres", "3/11", "Tu sĩ Đa Minh, bổn mạng công bằng xã hội."],
  ["Thánh Vinh Sơn Phaolô", "vinh son vincent", "27/9", "Bổn mạng các hội bác ái."],
  ["Thánh Luy Gonzaga", "luy gonzaga aloisio", "21/6", "Bổn mạng giới trẻ."],
  ["Thánh Giacôbê Tông đồ", "giacobe gia co be james", "25/7", "Thánh Giacôbê Tiền."],
  ["Thánh Anrê Tông đồ", "anre an re andrew", "30/11", "Anh của Thánh Phêrô."],
  ["Thánh Tôma Tông đồ", "toma to ma thomas", "3/7", "“Lạy Chúa con, lạy Thiên Chúa của con!”"],
  ["Thánh Stêphanô", "stephano te pha no stephen", "26/12", "Vị tử đạo tiên khởi."],
  ["Các Tổng lãnh Thiên thần Micae, Gáprien, Raphaen", "micae mi ca e gabriel raphael raphaen gaprien", "29/9", "Kính chung ba Tổng lãnh Thiên thần."],
  ["Thánh Laurensô", "laurenso lau ren so lorenzo", "10/8", "Phó tế tử đạo."],
  ["Thánh Inhaxiô Loyola", "inhaxio i nha xi o ignatius", "31/7", "Đấng sáng lập Dòng Tên."],
  ["Thánh Gioan Bosco", "gioan bosco don bosco", "31/1", "Bổn mạng thanh thiếu niên."],
  ["Thánh Gioan Phaolô II", "gioan phaolo ii john paul", "22/10", "Giáo hoàng, bổn mạng Ngày Giới trẻ Thế giới."],
  ["Thánh Gioan Maria Vianney", "gioan maria vianney cha so ars", "4/8", "Bổn mạng các cha xứ."],
  ["Thánh Batôlômêô", "batolomeo ba to lo me o", "24/8", "Tông đồ."],
  ["Thánh Mátthêu", "matheu mat theu matthew", "21/9", "Tông đồ, tác giả sách Tin Mừng."],
  ["Thánh Luca", "luca lu ca luke", "18/10", "Tác giả sách Tin Mừng."],
  ["Thánh Máccô", "macco mac co mark", "25/4", "Tác giả sách Tin Mừng."],
  ["Thánh Philípphê và Thánh Giacôbê", "philipphe phi lip phe giacobe", "3/5", "Hai Tông đồ."],
  ["Thánh Simon và Thánh Giuđa", "simon si mon giuda jude", "28/10", "Hai Tông đồ."],
  ["Thánh Bênêđictô", "benedicto be ne dic to benedict", "11/7", "Tổ phụ đời sống đan tu phương Tây."],
  ["Thánh Clara", "clara cla ra", "11/8", "Đấng sáng lập Dòng Nữ Clara."],
  ["Thánh Carlo Acutis", "carlo acutis", "12/10", "Vị thánh trẻ của thời Internet, hiển thánh ngày 7/9/2025."],
];

// ---------- Chuỗi Lòng Chúa Thương Xót ----------
const MERCY = {
  open: [
    ["Dấu Thánh Giá", "Nhân danh Cha, và Con, và Thánh Thần. Amen."],
    ["Kinh Lạy Cha", "Lạy Cha chúng con ở trên trời… (đọc trọn Kinh Lạy Cha)"],
    ["Kinh Kính Mừng", "Kính mừng Maria đầy ơn phúc… (đọc trọn Kinh Kính Mừng)"],
    ["Kinh Tin Kính", "Tôi tin kính Đức Chúa Trời là Cha phép tắc vô cùng… (đọc trọn Kinh Tin Kính)"],
  ],
  big: "Lạy Cha Hằng Hữu, con dâng lên Cha Mình và Máu, Linh Hồn và Thiên Tính của Con rất yêu dấu Cha là Đức Giêsu Kitô, Chúa chúng con, để đền tạ tội lỗi chúng con và tội lỗi cả thế gian.",
  small: "Vì cuộc khổ nạn đau thương của Chúa Giêsu Kitô, xin Cha thương xót chúng con và toàn thể thế giới.",
  close: "Lạy Thiên Chúa Chí Thánh, Chí Thánh Toàn Năng, Chí Thánh Hằng Hữu, xin thương xót chúng con và toàn thể thế giới.",
  end: "Lạy Chúa Giêsu, con tín thác vào Chúa.",
};
