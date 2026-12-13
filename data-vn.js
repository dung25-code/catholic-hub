/* =========================================================
   CATHOLIC HUB – GIÁO HỘI VIỆT NAM
   Thánh Tử đạo Việt Nam, các giáo phận, lịch sử hình thành, hướng dẫn đời sống đức tin.
   Nguồn đối chiếu: danh sách 117 vị của Tòa Thánh (vatican.va), HĐGMVN, các giáo phận,
   GCatholic, Catholic-Hierarchy. Có thể sửa/bổ sung trực tiếp trong file này.
   ========================================================= */

// ---------- 117 THÁNH TỬ ĐẠO VIỆT NAM ----------
// STT | Tên | Chức vụ | Năm sinh, quê | Ngày tử đạo | Nơi tử đạo | Hình thức | Quốc tịch (bỏ trống = Việt Nam)
const VN_MARTYRS_RAW = `
1|Phêrô Almató Bình|Linh mục Dòng Đa Minh|1830, San Feliz Saserra|1/11/1861|Hải Dương|Xử trảm|Tây Ban Nha
2|Mátthêu Alonso Leciniana Đậu|Linh mục Dòng Đa Minh|1702, Nava del Rey|22/1/1745|Thăng Long|Xử trảm|Tây Ban Nha
3|Valentinô Berrio Ochoa Vinh|Giám mục Dòng Đa Minh|1827, Elorrio|1/11/1861|Hải Dương|Xử trảm|Tây Ban Nha
4|Gioan Louis Bonnard Hương|Linh mục Hội Thừa Sai Paris|1824, Saint-Christo-en-Jarez|1/5/1852|Nam Định|Xử trảm|Pháp
5|Phaolô Tống Viết Bường|Quan thị vệ|1773, Phủ Cam, Huế|23/10/1833|Thợ Đúc, Huế|Xử trảm|
6|Đaminh Cẩm|Linh mục Dòng Ba Đa Minh|1810, Cẩm Chương, Bắc Ninh|11/3/1859|Ba Tòa, Hưng Yên|Xử trảm|
7|Phanxicô Xaviê Cần|Thầy giảng|1803, Sơn Miêng, Hà Đông|20/11/1837|Ô Cầu Giấy, Hà Nội|Xử giảo|
8|Giuse Hoàng Lương Cảnh|Y sĩ, trùm họ, Dòng Ba Đa Minh|1763, Làng Vân, Bắc Giang|5/9/1838|Bắc Ninh|Xử trảm|
9|Hyacintho Castañeda Gia|Linh mục Dòng Đa Minh|1743, Játiva|7/11/1773|Đồng Mơ, Thăng Long|Xử trảm|Tây Ban Nha
10|Phanxicô Đỗ Văn Chiểu|Thầy giảng|1797, Trung Lễ, Nam Định|25/6/1838|Nam Định|Xử trảm|
11|Gioan Baotixita Cỏn|Lý trưởng|1805, Kẻ Báng, Nam Định|8/11/1840|Bảy Mẫu, Nam Định|Xử trảm|
12|Gioan Carôlô Cornay Tân|Linh mục Hội Thừa Sai Paris|1809, Loudun|20/9/1837|Sơn Tây|Xử lăng trì|Pháp
13|Stêphanô Théodore Cuénot Thể|Giám mục Hội Thừa Sai Paris|1802, Bélieu|14/11/1861|Bình Định|Chết trong tù|Pháp
14|Clêmentê Ignatiô Delgado Y|Giám mục Dòng Đa Minh|1761, Villafeliche|21/7/1838|Nam Định|Chết rũ tù|Tây Ban Nha
15|Giuse Maria Díaz Sanjurjo An|Giám mục Dòng Đa Minh|1818, Santa Eulalia de Suegos|20/7/1857|Nam Định|Xử trảm|Tây Ban Nha
16|Tôma Đinh Viết Dụ|Linh mục Dòng Đa Minh|1783, Phú Nhai, Nam Định|26/11/1839|Bảy Mẫu, Nam Định|Xử trảm|
17|Bênađô Vũ Văn Duệ|Linh mục|1755, Quần Anh, Nam Định|1/8/1838|Bảy Mẫu, Nam Định|Xử trảm|
18|Phêrô Dumoulin-Borie Cao|Giám mục Hội Thừa Sai Paris|1808, Beynat|24/11/1838|Đồng Hới|Xử trảm|Pháp
19|Anrê Trần An Dũng Lạc|Linh mục|1795, Bắc Ninh|21/12/1839|Ô Cầu Giấy, Hà Nội|Xử trảm|
20|Phêrô Đinh Văn Dũng|Giáo dân|1800, Doãn Trung, Thái Bình|6/6/1862|Nam Định|Thiêu sống|
21|Vinh Sơn Phạm Văn Dương|Giáo dân|1821, Doãn Trung, Thái Bình|6/6/1862|Nam Định|Thiêu sống|
22|Phaolô Vũ Văn Dương (Đổng)|Giáo dân|1792, Doãn Trung, Thái Bình|3/6/1862|Nam Định|Xử trảm|
23|Phêrô Đa|Giáo dân, thợ mộc|1802, Ngọc Cục, Nam Định|17/6/1862|Nam Định|Thiêu sống|
24|Đaminh Đinh Đạt|Binh sĩ|1803, Phú Nhai, Nam Định|18/7/1839|Nam Định|Xử giảo|
25|Gioan Đạt|Linh mục|1765, Đồng Chuối, Hà Nam|28/10/1798|Chợ Rạ, Thanh Hóa|Xử trảm|
26|Mátthêu Nguyễn Văn Đắc (Phượng)|Trùm họ|1801, Kẻ Lái, Quảng Bình|26/5/1861|Đồng Hới|Xử trảm|
27|Tôma Nguyễn Văn Đệ|Giáo dân|1810, Bồ Trang, Nam Định|19/12/1839|Cổ Mễ, Bắc Ninh|Xử giảo|
28|Antôn Nguyễn Tiến Đích|Trùm họ|1769, Chi Long, Hà Nam|12/8/1838|Bảy Mẫu, Nam Định|Xử trảm|
29|Vinh Sơn Nguyễn Thế Điểm|Linh mục|1761, An Đôn, Quảng Trị|24/11/1838|Đồng Hới|Xử giảo|
30|Phêrô Trương Văn Đường|Thầy giảng|1808, Kẻ Sở, Hà Nam|18/12/1838|Sơn Tây|Xử giảo|
31|Giuse Fernández Hiền|Linh mục Dòng Đa Minh|1775, Ventosa de la Cueva|24/7/1838|Nam Định|Xử trảm|Tây Ban Nha
32|Phanxicô Isiđôrô Gagelin Kính|Linh mục Hội Thừa Sai Paris|1799, Montperreux|17/10/1833|Bãi Dâu, Huế|Xử giảo|Pháp
33|Mátthêu Lê Văn Gẫm|Thương gia|1813, Gò Công, Biên Hòa|11/5/1847|Chợ Đũi, Sài Gòn|Xử trảm|
34|Melchior García Sampedro Xuyên|Giám mục Dòng Đa Minh|1821, Cortes, Asturias|28/7/1858|Nam Định|Xử lăng trì|Tây Ban Nha
35|Phanxicô Gil de Federich Tế|Linh mục Dòng Đa Minh|1702, Tortosa|22/1/1745|Thăng Long|Xử trảm|Tây Ban Nha
36|Đaminh Nguyễn Văn Hạnh|Linh mục Dòng Đa Minh|1772, Năng A, Nghệ An|1/8/1838|Bảy Mẫu, Nam Định|Xử trảm|
37|Phaolô Trần Văn Hạnh|Giáo dân|1826, Chợ Quán, Gia Định|28/5/1859|Sài Gòn|Xử trảm|
38|Đaminh Henares Minh|Giám mục Dòng Đa Minh|1765, Baena|25/6/1838|Nam Định|Xử trảm|Tây Ban Nha
39|Giêrônimô Hermosilla Liêm|Giám mục Dòng Đa Minh|1800, Santo Domingo de la Calzada|1/11/1861|Hải Dương|Xử trảm|Tây Ban Nha
40|Giuse Ngô Duy Hiển|Linh mục Dòng Đa Minh|1775, Quần Anh, Nam Định|9/5/1840|Bảy Mẫu, Nam Định|Xử trảm|
41|Phêrô Nguyễn Văn Hiếu|Thầy giảng|1783, Đồng Chuối, Hà Nam|28/4/1840|Ninh Bình|Xử trảm|
42|Simon Phan Đắc Hòa|Y sĩ|1787, Mai Vĩnh, Thừa Thiên|12/12/1840|An Hòa, Huế|Xử trảm|
43|Gioan Đoàn Trinh Hoan|Linh mục|1798, Kim Long, Huế|26/5/1861|Đồng Hới|Xử trảm|
44|Augustinô Phan Viết Huy|Binh sĩ|1795, Hạ Linh, Nam Định|13/6/1839|Thuận An, Huế|Xử lăng trì|
45|Đaminh Huyện|Giáo dân|1817, Đông Thành, Thái Bình|5/6/1862|Nam Định|Thiêu sống|
46|Lôrensô Nguyễn Văn Hưởng|Linh mục|1802, Kẻ Sải, Hà Nội|13/2/1856|Ninh Bình|Xử trảm|
47|Micae Hồ Đình Hy|Quan Thái bộc|1808, Như Lâm, Thừa Thiên|22/5/1857|An Hòa, Huế|Xử trảm|
48|Phanxicô Jaccard Phan|Linh mục Hội Thừa Sai Paris|1799, Onnion|21/9/1838|Quảng Trị|Xử giảo|Pháp
49|Đaminh Phạm Trọng Khảm|Quan án, Dòng Ba Đa Minh|1779, Quần Cống, Nam Định|13/1/1859|Nam Định|Xử giảo|
50|Giuse Nguyễn Duy Khang|Thầy giảng|1832, Trà Vi, Nam Định|6/12/1861|Hải Dương|Xử trảm|
51|Phêrô Hoàng Khanh|Linh mục|1790, Hòa Duệ, Hà Tĩnh|12/7/1842|Hà Tĩnh|Xử trảm|
52|Phêrô Vũ Đăng Khoa|Linh mục|1790, Thuận Nghĩa, Nghệ An|24/11/1838|Đồng Hới|Xử trảm|
53|Phaolô Phạm Khắc Khoan|Linh mục|1771, Duyên Mậu, Ninh Bình|28/4/1840|Ninh Bình|Xử trảm|
54|Tôma Khuông|Linh mục Dòng Ba Đa Minh|1780, Nam Hòa, Hưng Yên|30/1/1860|Hưng Yên|Xử trảm|
55|Vinh Sơn Phạm Hiếu Liêm|Linh mục Dòng Đa Minh|1732, Trà Lũ, Nam Định|7/11/1773|Đồng Mơ, Thăng Long|Xử trảm|
56|Luca Vũ Bá Loan|Linh mục|1756, Bút Đông, Hà Nam|5/6/1840|Ô Cầu Giấy, Hà Nội|Xử trảm|
57|Phaolô Lê Văn Lộc|Linh mục|1830, An Nhơn, Gia Định|13/2/1859|Gia Định|Xử trảm|
58|Giuse Nguyễn Văn Lựu|Trùm họ|1790, Cái Nhum, Vĩnh Long|2/5/1854|Vĩnh Long|Chết rũ tù|
59|Phêrô Nguyễn Văn Lựu|Linh mục|1812, Gò Vấp, Gia Định|7/4/1861|Mỹ Tho|Xử trảm|
60|Đaminh Mạo|Giáo dân|1818, Ngọc Cục, Nam Định|16/6/1862|Làng Cốc, Nam Định|Xử trảm|
61|Giuse Marchand Du|Linh mục Hội Thừa Sai Paris|1803, Passavant|30/11/1835|Huế|Xử lăng trì|Pháp
62|Đaminh Đinh Đức Mậu|Linh mục Dòng Đa Minh|1808, Phú Nhai, Nam Định|5/11/1858|Hưng Yên|Xử trảm|
63|Phanxicô Xaviê Hà Trọng Mậu|Thầy giảng, Dòng Ba Đa Minh|1790, Kẻ Diền, Thái Bình|19/12/1839|Cổ Mễ, Bắc Ninh|Xử giảo|
64|Philípphê Phan Văn Minh|Linh mục|1815, Cái Mơn, Vĩnh Long|3/7/1853|Đình Khao, Vĩnh Long|Xử trảm|
65|Augustinô Nguyễn Văn Mới|Giáo dân|1806, Bồ Trang, Nam Định|19/12/1839|Cổ Mễ, Bắc Ninh|Xử giảo|
66|Micae Nguyễn Huy Mỹ|Lý trưởng|1804, Vân Sàng, Ninh Bình|12/8/1838|Bảy Mẫu, Nam Định|Xử trảm|
67|Phaolô Nguyễn Văn Mỹ|Thầy giảng|1798, Kẻ Non, Hà Nam|18/12/1838|Sơn Tây|Xử giảo|
68|Giacôbê Đỗ Mai Năm|Linh mục|1781, Đông Biên, Thanh Hóa|12/8/1838|Bảy Mẫu, Nam Định|Xử trảm|
69|Phêrô Phanxicô Néron Bắc|Linh mục Hội Thừa Sai Paris|1818, Bornay|3/11/1860|Sơn Tây|Xử trảm|Pháp
70|Phaolô Nguyễn Ngân|Linh mục|1771, Kẻ Bền, Thanh Hóa|8/11/1840|Bảy Mẫu, Nam Định|Xử trảm|
71|Giuse Nguyễn Đình Nghi|Linh mục|1771, Kẻ Vồi, Hà Nội|8/11/1840|Bảy Mẫu, Nam Định|Xử trảm|
72|Lôrensô Phạm Viết Ngôn|Giáo dân|1840, Lục Thủy, Nam Định|22/5/1862|Nam Định|Xử trảm|
73|Đaminh Nguyên|Giáo dân|1802, Ngọc Cục, Nam Định|16/6/1862|Làng Cốc, Nam Định|Xử trảm|
74|Đaminh Nhi|Giáo dân|1822, Ngọc Cục, Nam Định|16/6/1862|Làng Cốc, Nam Định|Xử trảm|
75|Đaminh Trần Duy Ninh|Giáo dân|1835, Trung Linh, Nam Định|2/6/1862|An Triêm, Nam Định|Xử trảm|
76|Emmanuel Lê Văn Phụng|Trùm họ|1796, Đầu Nước, Cù Lao Giêng|31/7/1859|Châu Đốc|Xử giảo|
77|Phêrô Đoàn Công Quí|Linh mục|1826, Hưng Định, Biên Hòa|31/7/1859|Châu Đốc|Xử trảm|
78|Antôn Nguyễn Hữu Quỳnh|Y sĩ|1768, Mỹ Thủy, Quảng Bình|10/7/1840|Đồng Hới|Xử giảo|
79|Augustinô Schoeffler Đông|Linh mục Hội Thừa Sai Paris|1822, Mittelbronn|1/5/1851|Sơn Tây|Xử trảm|Pháp
80|Giuse Phạm Trọng Tả|Cai tổng|1800, Thọ Nghiệp, Nam Định|13/1/1859|Nam Định|Xử giảo|
81|Gioan Baotixita Đinh Văn Thành|Thầy giảng|1796, Nộn Khê, Ninh Bình|28/4/1840|Ninh Bình|Xử trảm|
82|Anê Lê Thị Thành|Giáo dân, người mẹ|1781, Hà Long, Thanh Hóa|12/7/1841|Nam Định|Chết rũ tù|
83|Nicôla Bùi Đức Thể|Binh sĩ|1792, Hải Vân, Nam Định|13/6/1839|Thuận An, Huế|Xử lăng trì|
84|Phêrô Trương Văn Thi|Linh mục|1763, Sở Kiện, Hà Nam|21/12/1839|Ô Cầu Giấy, Hà Nội|Xử trảm|
85|Giuse Lê Đăng Thị|Cai đội|1825, Kẻ Văn, Quảng Trị|25/10/1860|An Hòa, Huế|Xử giảo|
86|Tôma Trần Văn Thiện|Chủng sinh|1820, Duy Ninh, Quảng Bình|21/9/1838|Quảng Trị|Xử giảo|
87|Luca Phạm Trọng Thìn|Cai tổng|1819, Thọ Nghiệp, Nam Định|13/1/1859|Nam Định|Xử giảo|
88|Máctinô Tạ Đức Thịnh|Linh mục|1760, Kẻ Sét, Hà Nội|8/11/1840|Bảy Mẫu, Nam Định|Xử trảm|
89|Máctinô Thọ|Trùm họ|1787, Kim Thái, Nam Định|8/11/1840|Bảy Mẫu, Nam Định|Xử trảm|
90|Anrê Nguyễn Kim Thông (Năm Thuông)|Trùm họ|1790, Phước Sơn, Bình Định|15/7/1855|Mỹ Tho|Chết rũ tù|
91|Phêrô Thuần|Giáo dân|1802, Đông Phú, Thái Bình|6/6/1862|Nam Định|Thiêu sống|
92|Phaolô Lê Bảo Tịnh|Linh mục|1793, Trinh Hà, Thanh Hóa|6/4/1857|Bảy Mẫu, Nam Định|Xử trảm|
93|Đaminh Toại|Giáo dân|1811, Đông Thành, Thái Bình|5/6/1862|Nam Định|Thiêu sống|
94|Tôma Toán|Thầy giảng, Dòng Ba Đa Minh|1767, Cần Phán, Thái Bình|27/6/1840|Nam Định|Chết rũ tù|
95|Đaminh Trạch (Đoài)|Linh mục Dòng Đa Minh|1772, Ngoại Vối, Nam Định|18/9/1840|Bảy Mẫu, Nam Định|Xử trảm|
96|Emmanuel Nguyễn Văn Triệu|Linh mục|1756, Kim Long, Huế|17/9/1798|Bãi Dâu, Huế|Xử trảm|
97|Anrê Trần Văn Trông|Binh sĩ|1808, Kim Long, Huế|28/11/1835|An Hòa, Huế|Xử trảm|
98|Phêrô Vũ Văn Truật|Thầy giảng|1816, Kẻ Thiếc, Hưng Hóa|18/12/1838|Sơn Tây|Xử giảo|
99|Phanxicô Trần Văn Trung|Cai đội|1825, Phan Xá, Quảng Trị|6/10/1858|An Hòa, Huế|Xử trảm|
100|Giuse Tuân|Linh mục Dòng Đa Minh|1821, Trần Xá, Hưng Yên|30/4/1861|Hưng Yên|Xử trảm|
101|Giuse Trần Văn Tuấn|Giáo dân|1825, Nam Điền, Nam Định|7/1/1862|Nam Định|Xử trảm|
102|Phêrô Nguyễn Bá Tuần|Linh mục|1766, Ngọc Đồng, Hưng Yên|15/7/1838|Nam Định|Chết rũ tù|
103|Giuse Phạm Quang Túc|Giáo dân, thiếu niên|1843, Hoàng Xá, Hưng Yên|1/6/1862|Hưng Yên|Xử trảm|
104|Phêrô Lê Tùy|Linh mục|1773, Bằng Sở, Hà Đông|11/10/1833|Quán Bàu, Nghệ An|Xử trảm|
105|Phêrô Nguyễn Văn Tự|Linh mục Dòng Đa Minh|1796, Ninh Cường, Nam Định|5/9/1838|Bắc Ninh|Xử trảm|
106|Phêrô Nguyễn Khắc Tự|Thầy giảng|1811, Bình Hòa, Ninh Bình|10/7/1840|Đồng Hới|Xử giảo|
107|Đaminh Vũ Đình Tước|Linh mục Dòng Đa Minh|1775, Trung Lao, Nam Định|2/4/1839|Nam Định|Chết do tra tấn|
108|Anrê Tường|Giáo dân|1812, Ngọc Cục, Nam Định|16/6/1862|Làng Cốc, Nam Định|Xử trảm|
109|Vinh Sơn Tường|Giáo dân|1814, Ngọc Cục, Nam Định|16/6/1862|Làng Cốc, Nam Định|Xử trảm|
110|Đaminh Bùi Văn Úy|Thầy giảng, Dòng Ba Đa Minh|1801, Tiền Môn, Thái Bình|19/12/1839|Cổ Mễ, Bắc Ninh|Xử giảo|
111|Giuse Nguyễn Đình Uyển|Thầy giảng, Dòng Ba Đa Minh|1775, Ninh Cường, Nam Định|4/7/1838|Hưng Yên|Chết rũ tù|
112|Phêrô Đoàn Văn Vân|Thầy giảng|1780, Kẻ Bói, Hà Nam|25/5/1857|Sơn Tây|Xử trảm|
113|Gioan Théophane Vénard Ven|Linh mục Hội Thừa Sai Paris|1829, Saint-Loup-sur-Thouet|2/2/1861|Ô Cầu Giấy, Hà Nội|Xử trảm|Pháp
114|Giuse Đặng Đình Viên|Linh mục|1787, Tiên Chu, Hưng Yên|21/8/1838|Bảy Mẫu, Nam Định|Xử trảm|
115|Stêphanô Nguyễn Văn Vinh|Giáo dân|1814, Bồ Trang, Nam Định|19/12/1839|Cổ Mễ, Bắc Ninh|Xử giảo|
116|Đaminh Nguyễn Văn Xuyên|Linh mục Dòng Đa Minh|1786, Hưng Lập, Nam Định|26/11/1839|Bảy Mẫu, Nam Định|Xử trảm|
117|Vinh Sơn Đỗ Yến|Linh mục Dòng Đa Minh|1764, Trà Lũ, Nam Định|30/6/1838|Xứ Đông, Hải Dương|Xử trảm|
`;

// Tiểu sử chi tiết một số vị tiêu biểu (theo STT)
const VN_MARTYR_BIOS = {
  19: { b: "Tên thật là Trần An Dũng, sinh trong một gia đình nghèo, ngoại giáo ở Bắc Ninh. Theo một thầy giảng học đạo, ngài được rửa tội, trở thành thầy giảng rồi chịu chức linh mục năm 1823. Nhiều lần bị bắt và được giáo dân góp tiền chuộc ra, ngài đổi tên thành Lạc để tiếp tục phục vụ đoàn chiên. Ngài bị xử trảm tại Ô Cầu Giấy ngày 21/12/1839 cùng cha Phêrô Trương Văn Thi.",
        l: "Can đảm loan báo Tin Mừng trong mọi hoàn cảnh.", p: "Đứng đầu danh sách 117 Thánh Tử đạo Việt Nam" },
  82: { b: "Vị nữ thánh duy nhất trong 117 vị. Bà là người mẹ của sáu người con, sống đạo đức, mở nhà cho các linh mục thừa sai ẩn náu trong thời bách hại. Bị bắt, bị tra tấn nhưng không chối bỏ đức tin, bà chết trong ngục tại Nam Định ngày 12/7/1841.",
        l: "Đức tin được nuôi dưỡng và trao truyền trong gia đình.", p: "Các bà mẹ, gia đình Công giáo" },
  92: { b: "Linh mục quê Thanh Hóa. Trong thời gian bị giam, ngài viết một lá thư nổi tiếng gửi các chủng sinh, kể về những đau khổ chốn lao tù nhưng tràn đầy niềm vui vì có Chúa ở cùng. Lá thư ấy được Hội Thánh dùng trong Giờ Kinh Phụng vụ lễ các Thánh Tử đạo Việt Nam. Ngài bị xử trảm năm 1857.",
        l: "Giữa đau khổ, vẫn có thể hát lên niềm vui vì Chúa ở cùng." },
  47: { b: "Một vị quan cao cấp (Quan Thái bộc) dưới triều vua Tự Đức, giữ đạo kín đáo và âm thầm che chở nhiều tín hữu. Khi bị phát giác, ngài can đảm tuyên xưng đức tin, chấp nhận mất hết chức quyền và bị xử trảm tại An Hòa (Huế) năm 1857.",
        l: "Trung thành với Chúa quý hơn mọi danh vọng." },
  113: { b: "Linh mục thừa sai Hội Thừa Sai Paris. Nhiều năm ngài sống ẩn náu trong hang hốc, thuyền nhỏ để phục vụ giáo dân miền Bắc. Bị bắt và giam trong cũi, ngài vẫn viết những lá thư dịu dàng, bình an gửi gia đình. Ngài bị xử trảm tại Ô Cầu Giấy ngày 2/2/1861. Những lá thư của ngài đã khơi dậy ước mơ truyền giáo nơi Thánh Têrêsa Hài Đồng Giêsu.",
        l: "Bình an và hiền hòa ngay cả trước cái chết." },
  76: { b: "Trùm họ Đầu Nước (Cù Lao Giêng, An Giang), người cha gia đình đông con, nhiệt thành giúp đỡ các linh mục. Bị bắt cùng cha Phêrô Đoàn Công Quí, ông bị xử giảo tại Châu Đốc năm 1859. Truyền thống kể rằng trước khi chết, ông dặn con cái hãy tha thứ cho người đã tố cáo mình.",
        l: "Tha thứ là đỉnh cao của tình yêu." },
  5: { b: "Quan thị vệ dưới triều vua Minh Mạng, từng được nhà vua tin dùng. Vì nhất quyết không bỏ đạo, ngài bị cách chức, giam giữ và xử trảm tại Thợ Đúc (Huế) năm 1833.",
        l: "Không gì có thể tách ta khỏi tình yêu Chúa." },
  103: { b: "Một trong những vị thánh trẻ nhất, chưa đầy 20 tuổi, quê Hưng Yên. Dù bị tra khảo và dụ dỗ, anh vẫn một lòng trung thành với Chúa và bị xử trảm năm 1862.",
        l: "Tuổi trẻ có thể sống đức tin trọn vẹn.", p: "Giới trẻ Việt Nam" },
  23: { b: "Người thợ mộc hiền lành ở Ngọc Cục (Nam Định). Bị bắt vì không chịu bước qua Thánh giá, ông bị thiêu sống năm 1862.",
        l: "Làm việc lương thiện và giữ đức tin trong đời thường." },
  86: { b: "Vị chủng sinh duy nhất trong 117 thánh, khi ấy mới 18 tuổi. Trong ngục, cậu không ngừng cầu nguyện và nâng đỡ các bạn tù. Cậu bị xử giảo tại Quảng Trị năm 1838.",
        l: "Dâng hiến trọn vẹn cho Chúa ngay từ tuổi thanh xuân.", p: "Các chủng sinh" },
};

// Chân phước Anrê Phú Yên – vị tử đạo tiên khởi (không thuộc nhóm 117)
const ANRE_PHU_YEN = {
  n: "Chân phước Anrê Phú Yên", d: "26/7", t: "Thầy giảng, Tử đạo tiên khởi Việt Nam", y: "khoảng 1625–1644", r: "Chân phước",
  b: "Sinh khoảng năm 1625 tại Phú Yên. Năm 15 tuổi, cậu được cha Đắc Lộ (Alexandre de Rhodes) rửa tội cùng với mẹ và các anh chị, rồi gia nhập nhóm thầy giảng giúp các thừa sai. Năm 1644, cậu bị bắt và bị giết tại dinh trấn Quảng Nam khi mới khoảng 19 tuổi, trở thành vị tử đạo tiên khởi của Việt Nam. Thánh Giáo hoàng Gioan Phaolô II phong Chân phước cho cậu ngày 5/3/2000.",
  l: "Hãy lấy tình yêu đáp lại tình yêu.", p: "Giới trẻ Việt Nam, các giáo lý viên",
};

// ---------- LỊCH SỬ HÌNH THÀNH GIÁO HỘI VIỆT NAM ----------
const VN_HISTORY = [
  { era: "Giai đoạn 1", title: "Hạt giống Tin Mừng", years: "1533 – 1658", color: "#2e7d4f",
    intro: "Những nhà truyền giáo đầu tiên đến dải đất hình chữ S, gieo hạt giống đức tin và đặt nền móng cho chữ Quốc ngữ.",
    events: [
      ["1533", "Sử nhà Nguyễn ghi nhận một nhà truyền giáo tên I-nê-khu đến giảng đạo tại vùng Nam Định – mốc đầu tiên được nhắc đến."],
      ["1615", "Các tu sĩ Dòng Tên đặt chân đến Cửa Hàn (Đà Nẵng), mở đầu công cuộc truyền giáo có tổ chức tại Đàng Trong."],
      ["1624–1645", "Cha Đắc Lộ (Alexandre de Rhodes) truyền giáo ở cả Đàng Trong lẫn Đàng Ngoài, góp phần lớn vào việc hình thành chữ Quốc ngữ."],
      ["1644", "Thầy giảng Anrê Phú Yên tử đạo khi khoảng 19 tuổi – vị tử đạo tiên khởi của Việt Nam."],
    ] },
  { era: "Giai đoạn 2", title: "Hai giáo phận tiên khởi", years: "1659 – 1843", color: "#b08d57",
    intro: "Tòa Thánh thành lập hai Hạt Đại diện Tông tòa đầu tiên, lấy sông Gianh làm ranh giới. Hàng giáo sĩ bản xứ bắt đầu hình thành.",
    events: [
      ["9/9/1659", "Thành lập Giáo phận Đàng Ngoài (Đức cha François Pallu) và Giáo phận Đàng Trong (Đức cha Lambert de la Motte)."],
      ["1668", "Truyền chức những linh mục Việt Nam đầu tiên."],
      ["1679", "Đàng Ngoài chia thành Tây Đàng Ngoài (nay là Hà Nội) và Đông Đàng Ngoài (nay là Hải Phòng)."],
      ["1745–1840", "Những đợt bách hại đầu tiên dưới thời chúa Trịnh, Tây Sơn và vua Minh Mạng."],
    ] },
  { era: "Giai đoạn 3", title: "Máu tử đạo và các địa phận mới", years: "1844 – 1932", color: "#b3261e",
    intro: "Giữa những cuộc bách hại khốc liệt nhất, Hội Thánh Việt Nam vẫn lớn mạnh: nhiều địa phận mới ra đời.",
    events: [
      ["1844", "Đàng Trong chia thành Đông Đàng Trong (nay là Qui Nhơn) và Tây Đàng Trong (nay là Sài Gòn)."],
      ["1846–1850", "Thành lập Nam Đàng Ngoài (Vinh, 1846), Trung Đàng Ngoài (Bùi Chu, 1848) và Bắc Đàng Trong (Huế, 1850)."],
      ["1745–1862", "Thời kỳ của 117 Thánh Tử đạo; ước tính khoảng 130.000 tín hữu đã ngã xuống vì đức tin."],
      ["1883–1901", "Thành lập Bắc Ninh (1883), Hưng Hóa (1895) và Phát Diệm (1901)."],
      ["3/12/1924", "Các địa phận đổi tên theo nơi đặt tòa giám mục: Hà Nội, Hải Phòng, Bùi Chu, Vinh, Huế, Qui Nhơn, Sài Gòn…"],
    ] },
  { era: "Giai đoạn 4", title: "Giáo hội trưởng thành", years: "1933 – 1959", color: "#6b3fa0",
    intro: "Những giám mục Việt Nam đầu tiên được tấn phong; các địa phận do hàng giáo sĩ bản xứ coi sóc ngày càng nhiều.",
    events: [
      ["11/6/1933", "Đức cha Gioan Baotixita Nguyễn Bá Tòng trở thành giám mục Việt Nam đầu tiên."],
      ["1932–1939", "Thành lập Thanh Hóa, Kon Tum (1932), Thái Bình (1936), Vĩnh Long (1938) và Lạng Sơn (1939)."],
      ["1955–1957", "Thành lập Cần Thơ (1955) và Nha Trang (1957)."],
    ] },
  { era: "Giai đoạn 5", title: "Hàng Giáo phẩm Việt Nam", years: "1960 – nay", color: "#1f3a8a",
    intro: "Giáo hội Việt Nam trở thành Giáo hội địa phương với ba giáo tỉnh. Ngày nay có 27 giáo phận.",
    events: [
      ["24/11/1960", "Thánh Giáo hoàng Gioan XXIII thiết lập Hàng Giáo phẩm Việt Nam với ba giáo tỉnh Hà Nội, Huế, Sài Gòn; lập thêm Đà Lạt, Mỹ Tho, Long Xuyên."],
      ["1963–1975", "Thành lập Đà Nẵng (1963), Xuân Lộc và Phú Cường (1965), Ban Mê Thuột (1967), Phan Thiết (1975)."],
      ["1980", "Hội Đồng Giám Mục Việt Nam được thành lập."],
      ["19/6/1988", "Thánh Giáo hoàng Gioan Phaolô II tôn phong 117 Thánh Tử đạo Việt Nam."],
      ["5/3/2000", "Thầy giảng Anrê Phú Yên được phong Chân phước."],
      ["2005 · 2018", "Thành lập Bà Rịa (2005) và Hà Tĩnh (2018), nâng tổng số lên 27 giáo phận."],
    ] },
];

// ---------- 27 GIÁO PHẬN ----------
// id, tên, giáo tỉnh, loại, năm, ngày thành lập, tên xưa, tách từ (id), nhà thờ chính tòa, khu vực, ghi chú
const DIOCESES = [
  // Giáo tỉnh Hà Nội
  { id: "hanoi", pat: "Thánh Giuse", n: "Hà Nội", prov: "Hà Nội", tgp: true, y: 1659, date: "9/9/1659", old: "Đàng Ngoài, rồi Tây Đàng Ngoài (1679)", cat: "Thánh Giuse", area: "Hà Nội và các vùng phụ cận",
    note: "Giáo phận mẹ của toàn miền Bắc. Từ đây lần lượt sinh ra các giáo phận Vinh, Hưng Hóa và Phát Diệm." },
  { id: "haiphong", pat: "Đức Mẹ Mân Côi", n: "Hải Phòng", prov: "Hà Nội", y: 1679, old: "Đông Đàng Ngoài", parent: "hanoi", cat: "Nữ Vương Rất Thánh Mân Côi", area: "Hải Phòng, Quảng Ninh, Hải Dương",
    note: "Hình thành khi Đàng Ngoài được chia đôi năm 1679; từng được các tu sĩ Dòng Đa Minh coi sóc." },
  { id: "vinh", n: "Vinh", prov: "Hà Nội", y: 1846, old: "Nam Đàng Ngoài", parent: "hanoi", cat: "Đức Mẹ Lên Trời (Xã Đoài)", area: "Nghệ An",
    note: "Năm 2018, phần đất Hà Tĩnh và Quảng Bình được tách ra lập Giáo phận Hà Tĩnh." },
  { id: "buichu", pat: "Đức Mẹ Vô Nhiễm Nguyên Tội", n: "Bùi Chu", prov: "Hà Nội", y: 1848, old: "Trung Đàng Ngoài", parent: "haiphong", cat: "Nữ Vương Rất Thánh Mân Côi", area: "Nam Định",
    note: "Giáo phận nhỏ nhất về diện tích nhưng là cái nôi của nhiều thánh tử đạo." },
  { id: "bacninh", pat: "Đức Mẹ Mân Côi", n: "Bắc Ninh", prov: "Hà Nội", y: 1883, old: "Bắc Đàng Ngoài", parent: "haiphong", cat: "Nữ Vương Rất Thánh Mân Côi", area: "Bắc Ninh, Bắc Giang, Thái Nguyên và vùng phụ cận",
    note: "Khi thành lập gồm các tỉnh Bắc Ninh, Thái Nguyên, Lạng Sơn và Cao Bằng." },
  { id: "hunghoa", pat: "Đức Mẹ Vô Nhiễm Nguyên Tội", n: "Hưng Hóa", prov: "Hà Nội", y: 1895, old: "Thượng Đàng Ngoài (Địa phận Đoài)", parent: "hanoi", cat: "Thánh Têrêsa Hài Đồng (Sơn Tây)", area: "Vùng Tây Bắc và trung du Bắc Bộ",
    note: "Giáo phận rộng lớn nhất Việt Nam." },
  { id: "phatdiem", pat: "Thánh Phêrô và Thánh Phaolô", n: "Phát Diệm", prov: "Hà Nội", y: 1901, old: "Duyên Hải Đàng Ngoài (Địa phận Thanh)", parent: "hanoi", cat: "Nữ Vương Rất Thánh Mân Côi", area: "Ninh Bình",
    note: "Nổi tiếng với quần thể nhà thờ đá Phát Diệm kiến trúc Việt độc đáo do cha Phêrô Trần Lục xây dựng cuối thế kỷ XIX." },
  { id: "langson", pat: "Thánh Đaminh", n: "Lạng Sơn và Cao Bằng", prov: "Hà Nội", y: 1913, old: "Phủ Doãn Tông tòa Lạng Sơn (1913), Giáo phận từ 1939", parent: "bacninh", cat: "Thánh Đaminh", area: "Lạng Sơn, Cao Bằng",
    note: "Giáo phận có ít giáo dân nhất Việt Nam, vùng truyền giáo miền núi biên cương." },
  { id: "thanhhoa", pat: "Thánh Giuse", n: "Thanh Hóa", prov: "Hà Nội", y: 1932, parent: "phatdiem", cat: "Đức Mẹ Vô Nhiễm Nguyên Tội", area: "Thanh Hóa",
    note: "Tách từ Phát Diệm năm 1932." },
  { id: "thaibinh", pat: "Đức Mẹ Vô Nhiễm Nguyên Tội", n: "Thái Bình", prov: "Hà Nội", y: 1936, parent: "buichu", cat: "Thánh Tâm Chúa Giêsu", area: "Thái Bình",
    note: "Tách từ Bùi Chu năm 1936." },
  { id: "hatinh", pat: "Đức Maria Mẹ Thiên Chúa", n: "Hà Tĩnh", prov: "Hà Nội", y: 2018, date: "22/12/2018", parent: "vinh", cat: "Thánh Tổng lãnh Thiên thần Micae", area: "Hà Tĩnh, Quảng Bình",
    note: "Giáo phận trẻ nhất Việt Nam, giáo phận thứ 27. Nhà thờ chính tòa kính Thánh Micae tại Văn Hạnh, còn bổn mạng giáo phận là Đức Maria Mẹ Thiên Chúa." },
  // Giáo tỉnh Huế
  { id: "hue", pat: "Đức Mẹ La Vang", n: "Huế", prov: "Huế", tgp: true, y: 1850, old: "Bắc Đàng Trong", parent: "quinhon", cat: "Trái Tim Cực Sạch Đức Mẹ (Phủ Cam)", area: "Thừa Thiên Huế, Quảng Trị",
    note: "Nơi có Trung tâm Hành hương Đức Mẹ La Vang, được nâng lên Vương cung Thánh đường năm 1961." },
  { id: "quinhon", pat: "Thánh Giuse", n: "Qui Nhơn", prov: "Huế", y: 1659, date: "9/9/1659", old: "Đàng Trong, rồi Đông Đàng Trong (1844)", cat: "Đức Mẹ Lên Trời", area: "Bình Định, Quảng Ngãi, Phú Yên",
    note: "Giáo phận mẹ của miền Trung và miền Nam; mang tên Qui Nhơn từ năm 1924." },
  { id: "kontum", pat: "Thánh Stêphanô Théodore Cuénot Thể", n: "Kon Tum", prov: "Huế", y: 1932, date: "18/1/1932", parent: "quinhon", cat: "Đức Mẹ Vô Nhiễm Nguyên Tội", area: "Kon Tum, Gia Lai",
    note: "Giáo phận truyền giáo giữa các dân tộc Tây Nguyên." },
  { id: "nhatrang", pat: "Đức Mẹ Vô Nhiễm Nguyên Tội", n: "Nha Trang", prov: "Huế", y: 1957, date: "5/7/1957", parent: "quinhon", cat: "Chúa Kitô Vua", area: "Khánh Hòa, Ninh Thuận",
    note: "Hình thành từ phần đất của Qui Nhơn và Sài Gòn." },
  { id: "danang", pat: "Thánh Tâm Chúa Giêsu", n: "Đà Nẵng", prov: "Huế", y: 1963, date: "18/1/1963", parent: "quinhon", cat: "Thánh Tâm Chúa Giêsu", area: "Đà Nẵng, Quảng Nam",
    note: "Tuy là giáo phận “đàn em”, nhưng Đà Nẵng – Hội An là nơi các thừa sai đặt chân năm 1615, mở đầu công cuộc truyền giáo tại Đàng Trong." },
  { id: "banmethuot", pat: "Các Thánh Tử đạo Việt Nam", n: "Ban Mê Thuột", prov: "Huế", y: 1967, date: "22/6/1967", parent: "kontum", cat: "Thánh Tâm Chúa Giêsu", area: "Đắk Lắk, Đắk Nông",
    note: "Tách từ Kon Tum năm 1967. Từ năm 2008, giáo phận tôn nhận Các Thánh Tử đạo Việt Nam làm bổn mạng và mừng lễ vào ngày 22/6 – ngày thành lập giáo phận." },
  // Giáo tỉnh TP. Hồ Chí Minh
  { id: "saigon", pat: "Đức Mẹ Vô Nhiễm Nguyên Tội", n: "TP. Hồ Chí Minh", prov: "TP. Hồ Chí Minh", tgp: true, y: 1844, old: "Tây Đàng Trong, rồi Sài Gòn (đổi tên năm 1976)", parent: "quinhon", cat: "Đức Mẹ Vô Nhiễm Nguyên Tội (Nhà thờ Đức Bà)", area: "TP. Hồ Chí Minh",
    note: "Nhà thờ Đức Bà Sài Gòn được nâng lên Vương cung Thánh đường năm 1962." },
  { id: "vinhlong", pat: "Thánh Philípphê Phan Văn Minh", n: "Vĩnh Long", prov: "TP. Hồ Chí Minh", y: 1938, date: "8/1/1938", parent: "saigon", cat: "Thánh Anna", area: "Vĩnh Long, Bến Tre, Trà Vinh",
    note: "Giám mục tiên khởi là Đức cha Phêrô Máctinô Ngô Đình Thục." },
  { id: "cantho", pat: "Thánh Tâm Chúa Giêsu", n: "Cần Thơ", prov: "TP. Hồ Chí Minh", y: 1955, parent: null, from: "Hạt Đại diện Tông tòa Nam Vang (Phnôm Pênh)", cat: "Thánh Tâm Chúa Giêsu", area: "Cần Thơ và miền Tây Nam Bộ",
    note: "Tách từ Nam Vang (Campuchia) năm 1955." },
  { id: "dalat", pat: "Thánh Giuse", n: "Đà Lạt", prov: "TP. Hồ Chí Minh", y: 1960, date: "24/11/1960", parent: "saigon", cat: "Thánh Nicôla Bari", area: "Lâm Đồng",
    note: "Nhà thờ chính tòa thường được gọi là “nhà thờ Con Gà” vì có tượng con gà trên đỉnh tháp." },
  { id: "mytho", pat: "Thánh Phêrô Nguyễn Văn Lựu", n: "Mỹ Tho", prov: "TP. Hồ Chí Minh", y: 1960, date: "24/11/1960", parent: "saigon", cat: "Đức Mẹ Vô Nhiễm Nguyên Tội", area: "Tiền Giang, Long An",
    note: "Thành lập cùng ngày thiết lập Hàng Giáo phẩm Việt Nam." },
  { id: "longxuyen", pat: "Đức Maria Mẹ Thiên Chúa", n: "Long Xuyên", prov: "TP. Hồ Chí Minh", y: 1960, date: "24/11/1960", parent: "cantho", cat: "Đức Maria Nữ Vương Hòa Bình", area: "An Giang, Kiên Giang",
    note: "Thành lập cùng ngày thiết lập Hàng Giáo phẩm Việt Nam." },
  { id: "xuanloc", pat: "Thánh Giuse", n: "Xuân Lộc", prov: "TP. Hồ Chí Minh", y: 1965, date: "14/10/1965", parent: "saigon", cat: "Chúa Giêsu Vua (Long Khánh)", area: "Đồng Nai",
    note: "Giáo phận đông giáo dân nhất Việt Nam." },
  { id: "phucuong", pat: "Thánh Tâm Chúa Giêsu", n: "Phú Cường", prov: "TP. Hồ Chí Minh", y: 1965, date: "14/10/1965", parent: "saigon", cat: "Thánh Tâm Chúa Giêsu (Thủ Dầu Một)", area: "Bình Dương, Bình Phước, Tây Ninh",
    note: "Thành lập cùng ngày với Xuân Lộc." },
  { id: "phanthiet", pat: "Đức Maria Mẹ Thiên Chúa", n: "Phan Thiết", prov: "TP. Hồ Chí Minh", y: 1975, date: "30/1/1975", parent: null, cat: "Thánh Tâm Chúa Giêsu", area: "Bình Thuận",
    note: "Thành lập năm 1975." },
  { id: "baria", pat: "Đức Maria Mẹ Thiên Chúa", n: "Bà Rịa", prov: "TP. Hồ Chí Minh", y: 2005, date: "22/11/2005", parent: "xuanloc", cat: "Thánh Giacôbê và Thánh Philípphê", area: "Bà Rịa – Vũng Tàu",
    note: "Tách từ Xuân Lộc năm 2005." },
];

// ---------- ĐỜI SỐNG ĐỨC TIN (hướng dẫn ngay trong app) ----------
const GUIDES = [
  { id: "loichua", icon: "📖", color: "#1f3a8a", t: "Đọc Lời Chúa mỗi ngày", sub: "Phương pháp Lectio Divina – 4 bước",
    intro: "Mỗi ngày Hội Thánh dọn sẵn các bài đọc Kinh Thánh cho Thánh lễ. Bạn có thể đọc bài Tin Mừng trong ngày theo bốn bước của phương pháp “Đọc Lời Chúa cách thánh thiêng” (Lectio Divina).",
    steps: [
      ["Đọc (Lectio)", "Đọc chậm bài Tin Mừng hai lần. Dừng lại ở từ hoặc câu chạm đến lòng bạn."],
      ["Suy niệm (Meditatio)", "Lặp lại câu ấy và tự hỏi: hôm nay Chúa muốn nói gì với tôi?"],
      ["Cầu nguyện (Oratio)", "Đáp lại Chúa bằng lời của chính mình: cảm tạ, xin lỗi hay xin ơn."],
      ["Chiêm niệm (Contemplatio)", "Lặng thinh vài phút, ở lại bên Chúa, rồi chọn một quyết tâm nhỏ cho ngày hôm nay."],
    ],
    tip: "Bài đọc hằng ngày có trong sách “Lời Chúa cho mọi người” hoặc lịch phụng vụ của giáo xứ." },
  { id: "kinhphungvu", icon: "🕯", color: "#6b3fa0", t: "Các Giờ Kinh Phụng vụ", sub: "Lời cầu nguyện chung của Hội Thánh",
    intro: "Các Giờ Kinh Phụng vụ (Kinh Nhật Tụng) là lời cầu nguyện chính thức của Hội Thánh, giúp thánh hóa từng giờ trong ngày. Linh mục và tu sĩ đọc hằng ngày, và giáo dân cũng được khuyến khích tham gia.",
    steps: [
      ["Kinh Sách", "Có thể đọc bất cứ lúc nào trong ngày; gồm các thánh vịnh và hai bài đọc dài (Kinh Thánh và giáo phụ)."],
      ["Kinh Sáng (Kinh Lauds)", "Đọc lúc sáng sớm, dâng ngày mới cho Chúa; có Thánh ca Dacaria (Benedictus)."],
      ["Giờ Ba – Giờ Sáu – Giờ Chín", "Các giờ kinh ngắn lúc khoảng 9 giờ, 12 giờ và 15 giờ; thường chọn đọc một giờ."],
      ["Kinh Chiều (Kinh Vespers)", "Đọc lúc chiều tối, tạ ơn Chúa về một ngày; có Thánh ca Đức Maria (Magnificat)."],
      ["Kinh Tối", "Đọc trước khi đi ngủ, xét mình và phó thác đêm nghỉ cho Chúa; có Thánh ca Simêon."],
    ],
    tip: "Mỗi giờ kinh thường gồm: thánh thi, thánh vịnh, Lời Chúa, lời cầu và lời nguyện kết. Nếu mới bắt đầu, hãy tập đọc Kinh Sáng và Kinh Chiều. Bản văn chính thức do Nhóm Phiên dịch Các Giờ Kinh Phụng vụ phát hành." },
  { id: "xungtoi", icon: "🤍", color: "#2e7d4f", t: "Hướng dẫn xưng tội", sub: "Bí tích Hòa Giải – 5 bước",
    intro: "Bí tích Hòa Giải là món quà của lòng thương xót: Thiên Chúa tha thứ mọi tội lỗi cho người thành tâm sám hối.",
    steps: [
      ["Xét mình", "Dành thời gian nhìn lại đời sống theo Mười Điều Răn và bổn phận của mình; nhớ các tội đã phạm từ lần xưng tội trước."],
      ["Ăn năn tội", "Thật lòng đau buồn vì đã xúc phạm đến Chúa và anh chị em, quyết tâm sửa đổi."],
      ["Xưng tội", "Làm Dấu Thánh Giá, thưa với linh mục lần xưng tội trước cách đây bao lâu, rồi xưng các tội cách đơn sơ, thành thật."],
      ["Nghe lời khuyên và lãnh việc đền tội", "Lắng nghe linh mục, đọc kinh Ăn Năn Tội khi được mời, và nhận lời tha tội."],
      ["Làm việc đền tội", "Thực hiện việc đền tội linh mục trao, tạ ơn Chúa và sống quyết tâm mới."],
    ],
    tip: "Đừng sợ: điều linh mục nghe trong tòa giải tội được giữ bí mật tuyệt đối." },
  { id: "thanhle", icon: "🍞", color: "#b08d57", t: "Hiểu Thánh lễ", sub: "Bốn phần của Thánh lễ",
    intro: "Thánh lễ là trung tâm của đời sống Kitô hữu, nơi Chúa Giêsu hiện diện qua Lời Ngài và qua Bí tích Thánh Thể.",
    steps: [
      ["Nghi thức đầu lễ", "Chào đón, sám hối, Kinh Thương Xót, Kinh Vinh Danh (ngày Chúa Nhật, lễ trọng, lễ kính) và lời nguyện nhập lễ."],
      ["Phụng vụ Lời Chúa", "Các bài đọc, Thánh vịnh đáp ca, Tin Mừng, bài giảng, Kinh Tin Kính và Lời nguyện tín hữu."],
      ["Phụng vụ Thánh Thể", "Dâng lễ vật, Kinh Nguyện Thánh Thể với lời truyền phép, Kinh Lạy Cha, chúc bình an và rước lễ."],
      ["Nghi thức kết lễ", "Linh mục ban phép lành và sai cộng đoàn ra đi sống điều đã cử hành."],
    ],
    tip: "Hãy đến sớm vài phút để thinh lặng dọn lòng, và tắt chuông điện thoại." },
  { id: "bitich", icon: "✝", color: "#b3261e", t: "Bảy Bí tích", sub: "Dấu chỉ ân sủng Chúa Giêsu thiết lập",
    intro: "Bảy Bí tích đồng hành với người Kitô hữu trong mọi chặng đường của cuộc đời.",
    steps: [
      ["Rửa Tội", "Cửa ngõ của đời sống Kitô hữu: được tha tội tổ tông và trở nên con cái Thiên Chúa."],
      ["Thêm Sức", "Lãnh nhận Chúa Thánh Thần cách đặc biệt để can đảm làm chứng cho Chúa."],
      ["Thánh Thể", "Chính Mình và Máu Chúa Giêsu, lương thực nuôi dưỡng linh hồn."],
      ["Hòa Giải", "Được Chúa tha thứ các tội đã phạm sau khi rửa tội."],
      ["Xức Dầu Bệnh Nhân", "Nâng đỡ, ủi an và chữa lành người đau yếu, già cả."],
      ["Truyền Chức Thánh", "Thánh hiến người nam làm phó tế, linh mục, giám mục để phục vụ Dân Chúa."],
      ["Hôn Phối", "Kết hợp vợ chồng trong tình yêu trung thủy, bất khả phân ly."],
    ],
    tip: "Ba bí tích Khai tâm Kitô giáo là Rửa Tội, Thêm Sức và Thánh Thể." },
];


// Liên kết bổn mạng giáo phận → nội dung có sẵn trong app (lễ hoặc vị thánh)
const PATRON_LINK = {
  "Thánh Giuse": { feast: "Thánh Giuse, Bạn Trăm Năm Đức Maria" },
  "Đức Mẹ Vô Nhiễm Nguyên Tội": { feast: "Đức Mẹ Vô Nhiễm Nguyên Tội" },
  "Đức Maria Mẹ Thiên Chúa": { feast: "Thánh Maria, Đức Mẹ Chúa Trời" },
  "Thánh Tâm Chúa Giêsu": { feast: "Lễ Thánh Tâm Chúa Giêsu" },
  "Thánh Phêrô và Thánh Phaolô": { feast: "Thánh Phêrô và Thánh Phaolô" },
  "Các Thánh Tử đạo Việt Nam": { feast: "Các Thánh Tử Đạo Việt Nam" },
  "Đức Mẹ Mân Côi": { saint: "7/10" },
  "Thánh Đaminh": { saint: "8/8" },
  "Thánh Stêphanô Théodore Cuénot Thể": { vn: 13 },
  "Thánh Philípphê Phan Văn Minh": { vn: 64 },
  "Thánh Phêrô Nguyễn Văn Lựu": { vn: 59 },
  "Đức Mẹ La Vang": { info: "Theo truyền thống, năm 1798, giữa cơn bách hại, Đức Mẹ đã hiện ra an ủi các tín hữu đang ẩn trốn trong rừng La Vang (Quảng Trị). Nơi đây trở thành Trung tâm Thánh Mẫu toàn quốc và được nâng lên Vương cung Thánh đường năm 1961." },
};

// ---------- CÁC GIỜ KINH PHỤNG VỤ ----------
// from/to: giờ trong ngày (để gợi ý giờ kinh hiện tại)
const HOURS = [
  { id: "sach", n: "Kinh Sách", t: "Bất cứ giờ nào", icon: "📜", from: -1, to: -1,
    y: "Giờ kinh dài nhất, có thể đọc vào bất cứ lúc nào trong ngày, kể cả ban đêm.",
    parts: "Thánh thi · Ba thánh vịnh · Bài đọc Kinh Thánh · Bài đọc của các Giáo phụ hoặc hạnh các thánh · Lời nguyện" },
  { id: "sang", n: "Kinh Sáng", t: "Sáng sớm (khoảng 5–8 giờ)", icon: "🌅", from: 5, to: 8,
    y: "Dâng ngày mới cho Chúa, tưởng nhớ Chúa Phục Sinh – Ánh Sáng thật.",
    parts: "Thánh thi · Thánh vịnh – Thánh ca – Thánh vịnh · Lời Chúa · Thánh ca Dacaria (Benedictus) · Lời cầu · Kinh Lạy Cha · Lời nguyện" },
  { id: "ba", n: "Giờ Ba", t: "Khoảng 9 giờ", icon: "☀", from: 8, to: 11,
    y: "Nhớ giờ Chúa Thánh Thần hiện xuống trên các Tông đồ.",
    parts: "Thánh thi · Ba thánh vịnh ngắn · Lời Chúa ngắn · Lời nguyện" },
  { id: "sau", n: "Giờ Sáu", t: "Khoảng 12 giờ trưa", icon: "🌞", from: 11, to: 14,
    y: "Nhớ giờ Chúa Giêsu bị treo trên Thánh giá.",
    parts: "Thánh thi · Ba thánh vịnh ngắn · Lời Chúa ngắn · Lời nguyện" },
  { id: "chin", n: "Giờ Chín", t: "Khoảng 15 giờ", icon: "🌤", from: 14, to: 16.5,
    y: "Nhớ giờ Chúa Giêsu trút linh hồn trên Thánh giá.",
    parts: "Thánh thi · Ba thánh vịnh ngắn · Lời Chúa ngắn · Lời nguyện" },
  { id: "chieu", n: "Kinh Chiều", t: "Chiều tối (khoảng 17–20 giờ)", icon: "🌇", from: 16.5, to: 20,
    y: "Tạ ơn Chúa về một ngày đã qua, dâng lời chiều như hương trầm.",
    parts: "Thánh thi · Hai thánh vịnh – Thánh ca Tân Ước · Lời Chúa · Thánh ca Đức Maria (Magnificat) · Lời cầu · Kinh Lạy Cha · Lời nguyện" },
  { id: "toi", n: "Kinh Tối", t: "Trước khi đi ngủ", icon: "🌙", from: 20, to: 29,
    y: "Xét mình, phó thác đêm nghỉ trong tay Chúa và kết thúc ngày sống.",
    parts: "Xét mình · Thánh thi · Thánh vịnh · Lời Chúa · Thánh ca Simêon (Nunc dimittis) · Lời nguyện · Kinh kính Đức Mẹ" },
];

// ---------- BẢN ĐỒ: tọa độ tòa giám mục (vĩ độ, kinh độ) ----------
const DIO_GEO = {
  hanoi: [21.0287, 105.8489], haiphong: [20.858, 106.684], bacninh: [21.186, 106.076], langson: [21.853, 106.761],
  hunghoa: [21.138, 105.505], buichu: [20.30, 106.36], thaibinh: [20.446, 106.336], phatdiem: [20.090, 106.083],
  thanhhoa: [19.807, 105.776], vinh: [18.75, 105.67], hatinh: [18.35, 105.90],
  hue: [16.463, 107.590], danang: [16.067, 108.221], quinhon: [13.776, 109.223], kontum: [14.355, 108.0],
  banmethuot: [12.679, 108.04], nhatrang: [12.246, 109.19], dalat: [11.937, 108.437], phanthiet: [10.928, 108.102],
  xuanloc: [10.94, 107.24], baria: [10.50, 107.17], phucuong: [10.98, 106.65], saigon: [10.7798, 106.699],
  mytho: [10.36, 106.36], vinhlong: [10.25, 105.97], cantho: [10.033, 105.78], longxuyen: [10.386, 105.435]
};

// ---------- CHỦ CHĂN HIỆN NAY ----------
// Nguồn: GCatholic.org (cập nhật 13/12/2026), Vatican News, HĐGM Việt Nam.
// r: tgm = Tổng Giám mục chính tòa · gm = Giám mục chính tòa · pho = Giám mục phó · pt = Giám mục phụ tá
//    gqtt = Giám quản Tông tòa · hu = nghỉ hưu (danh dự) · hy = Hồng y (nghỉ hưu)
// Ảnh chân dung (tùy chọn): đặt file icons/bishops/<mã>.jpg – mã = tên không dấu, nối bằng gạch ngang
// ví dụ "giuse-vu-van-thien.jpg". Không có ảnh thì web tự hiện huy hiệu chữ cái.
const BISHOPS_UPDATED = "13/12/2026";
const DIO_BISHOPS = {
  hanoi: [{ n: "Giuse Vũ Văn Thiên", r: "tgm" }, { n: "Giuse Vũ Công Viện", r: "pt" }, { n: "Phêrô Nguyễn Văn Nhơn", r: "hy" }, { n: "Giuse Ngô Quang Kiệt", r: "hu", tgm: true }],
  bacninh: [{ n: "Giuse Đỗ Quang Khang", r: "gm" }, { n: "Cosma Hoàng Văn Đạt, SJ", r: "hu" }],
  buichu: [{ n: "Tôma Vũ Đình Hiệu", r: "gm" }],
  hatinh: [{ n: "Louis Nguyễn Anh Tuấn", r: "gm" }, { n: "Phaolô Nguyễn Thái Hợp, OP", r: "hu" }],
  haiphong: [{ n: "Vinhsơn Nguyễn Văn Bản", r: "gm" }],
  hunghoa: [{ n: "Đaminh Hoàng Minh Tiến", r: "gm" }, { n: "Phaolô Nguyễn Quang Đĩnh", r: "pt" }, { n: "Gioan Maria Vũ Tất", r: "hu" }],
  langson: [{ n: "Giuse Châu Ngọc Tri", r: "gm" }],
  phatdiem: [{ n: "Phêrô Kiều Công Tùng", r: "gm" }, { n: "Giuse Nguyễn Văn Yến", r: "hu" }],
  thaibinh: [{ n: "Đaminh Đặng Văn Cầu", r: "gm" }, { n: "Phêrô Nguyễn Văn Đệ, SDB", r: "hu" }],
  thanhhoa: [{ n: "Giuse Nguyễn Đức Cường", r: "gm" }],
  vinh: [{ n: "Anphong Nguyễn Hữu Long, PSS", r: "gm" }, { n: "Phêrô Nguyễn Văn Viên", r: "pt" }],
  hue: [{ n: "Giuse Đặng Đức Ngân", r: "tgm" }, { n: "Giuse Nguyễn Chí Linh", r: "hu", tgm: true }, { n: "Phanxicô Xaviê Lê Văn Hồng", r: "hu", tgm: true }],
  banmethuot: [{ n: "Gioan Baotixita Nguyễn Huy Bắc", r: "gm" }],
  danang: [{ n: "Giuse Đặng Đức Ngân", r: "gqtt", tgm: true }],
  kontum: [{ n: "Aloisiô Nguyễn Hùng Vị", r: "gm" }, { n: "Micae Hoàng Đức Oanh", r: "hu" }],
  nhatrang: [{ n: "Giuse Huỳnh Văn Sỹ", r: "gm" }, { n: "Giuse Võ Đức Minh", r: "hu" }],
  quinhon: [{ n: "Matthêô Nguyễn Văn Khôi", r: "gm" }, { n: "Gioan Baotixita Nguyễn Quốc Hưng", r: "pho" }],
  saigon: [{ n: "Giuse Nguyễn Năng", r: "tgm" }, { n: "Giuse Bùi Công Trác", r: "pt" }, { n: "Gioan Baotixita Nguyễn Quang Tuyến", r: "pt" }],
  baria: [{ n: "Emmanuel Nguyễn Hồng Sơn", r: "gm" }, { n: "Tôma Nguyễn Văn Trâm", r: "hu" }],
  cantho: [{ n: "Phêrô Lê Tấn Lợi", r: "gm" }, { n: "Stêphanô Tri Bửu Thiên", r: "hu" }],
  dalat: [{ n: "Đaminh Nguyễn Văn Mạnh", r: "gm" }, { n: "Antôn Vũ Huy Chương", r: "hu" }],
  longxuyen: [{ n: "Giuse Trần Văn Toản", r: "gm" }],
  mytho: [{ n: "Phêrô Nguyễn Văn Khảm", r: "gm" }],
  phanthiet: [{ n: "Giuse Đỗ Mạnh Hùng", r: "gm" }],
  phucuong: [{ n: "Giuse Nguyễn Tấn Tước", r: "gm" }, { n: "Phêrô Trần Đình Tứ", r: "hu" }],
  vinhlong: [{ n: "Phêrô Huỳnh Văn Hai", r: "gm" }],
  xuanloc: [{ n: "Gioan Đỗ Văn Ngân", r: "gm" }, { n: "Đaminh Nguyễn Tuấn Anh", r: "pt" }, { n: "Đaminh Nguyễn Chu Trinh", r: "hu" }, { n: "Giuse Đinh Đức Đạo", r: "hu" }]
};
const DIO_NOTE = { danang: "Giáo phận Đà Nẵng hiện trống tòa (từ 21/9/2023). Đức Tổng Giám mục Giuse Đặng Đức Ngân (Huế) làm Giám quản Tông tòa." };
