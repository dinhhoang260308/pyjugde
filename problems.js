const PROBLEMS = [
    // ================= MỨC ĐỘ DỄ (1 - 35): Nhập xuất, If-Else, Vòng lặp cơ bản =================
    {
        id: 1, title: "Xin chào Python", difficulty: "Dễ", topic: "Nhập xuất cơ bản",
        desc: "Nhập tên của bạn từ bàn phím và in ra lời chào theo mẫu <code>Hello, [tên]!</code>.",
        inputDesc: "Một dòng chứa chuỗi tên <code>S</code>.",
        outputDesc: "In ra <code>Hello, S!</code>",
        starterCode: "s = input().strip()\n# In ra kết quả bên dưới\n",
        tests: [
            { in: "Hoang", out: "Hello, Hoang!" },
            { in: "UET K71", out: "Hello, UET K71!" },
            { in: "Python", out: "Hello, Python!" }
        ]
    },
    {
        id: 2, title: "Tổng hiệu tích thương", difficulty: "Dễ", topic: "Nhập xuất cơ bản",
        desc: "Cho hai số nguyên <code>a</code> và <code>b</code>. Hãy tính tổng, hiệu, tích và phần nguyên của phép chia <code>a // b</code>.",
        inputDesc: "Hai số nguyên <code>a, b</code> trên một dòng cách nhau bởi dấu cách (<code>b != 0</code>).",
        outputDesc: "In ra 4 số trên một dòng cách nhau bởi dấu cách: tổng, hiệu, tích, thương nguyên.",
        starterCode: "a, b = map(int, input().split())\n",
        tests: [
            { in: "10 3", out: "13 7 30 3" },
            { in: "20 5", out: "25 15 100 4" },
            { in: "-7 2", out: "-5 -9 -14 -4" }
        ]
    },
    {
        id: 3, title: "Chẵn hay Lẻ", difficulty: "Dễ", topic: "Câu điều kiện if-else",
        desc: "Kiểm tra số nguyên <code>n</code> là số chẵn hay số lẻ.",
        inputDesc: "Một số nguyên <code>n</code>.",
        outputDesc: "In ra <code>CHAN</code> nếu n chia hết cho 2, ngược lại in ra <code>LE</code>.",
        starterCode: "n = int(input())\n",
        tests: [
            { in: "4", out: "CHAN" },
            { in: "7", out: "LE" },
            { in: "0", out: "CHAN" },
            { in: "-5", out: "LE" }
        ]
    },
    {
        id: 4, title: "Số lớn nhất trong 3 số", difficulty: "Dễ", topic: "Câu điều kiện if-else",
        desc: "Nhập vào 3 số nguyên <code>a, b, c</code>. Tìm và in ra giá trị lớn nhất mà không dùng hàm <code>max()</code> (hãy luyện tập dùng <code>if-else</code>).",
        inputDesc: "Ba số nguyên <code>a, b, c</code> trên một dòng.",
        outputDesc: "Một số nguyên duy nhất là số lớn nhất.",
        starterCode: "a, b, c = map(int, input().split())\n",
        tests: [
            { in: "3 9 5", out: "9" },
            { in: "-10 -2 -5", out: "-2" },
            { in: "7 7 1", out: "7" }
        ]
    },
    {
        id: 5, title: "Kiểm tra năm nhuận", difficulty: "Dễ", topic: "Câu điều kiện if-else",
        desc: "Năm nhuận là năm chia hết cho 400, hoặc chia hết cho 4 nhưng không chia hết cho 100.",
        inputDesc: "Một số nguyên dương <code>Y</code> là số năm.",
        outputDesc: "In <code>YES</code> nếu là năm nhuận, ngược lại in <code>NO</code>.",
        starterCode: "y = int(input())\n",
        tests: [
            { in: "2024", out: "YES" },
            { in: "1900", out: "NO" },
            { in: "2000", out: "YES" },
            { in: "2026", out: "NO" }
        ]
    },
    {
        id: 6, title: "Xếp loại học lực", difficulty: "Dễ", topic: "Câu điều kiện if-else",
        desc: "Cho điểm trung bình <code>dtb</code> (thang 10). Xếp loại: <code>Gioi</code> nếu >= 8.0, <code>Kha</code> nếu >= 6.5, <code>Trung binh</code> nếu >= 5.0, còn lại là <code>Yeu</code>.",
        inputDesc: "Một số thực <code>dtb</code>.",
        outputDesc: "In ra xếp loại tương ứng không dấu.",
        starterCode: "dtb = float(input())\n",
        tests: [
            { in: "8.5", out: "Gioi" },
            { in: "6.5", out: "Kha" },
            { in: "5.2", out: "Trung binh" },
            { in: "4.9", out: "Yeu" }
        ]
    },
    {
        id: 7, title: "Kiểm tra tam giác", difficulty: "Dễ", topic: "Câu điều kiện if-else",
        desc: "Cho 3 số nguyên dương <code>a, b, c</code>. Kiểm tra xem chúng có lập thành 3 cạnh của một tam giác không.",
        inputDesc: "Ba số nguyên dương <code>a, b, c</code>.",
        outputDesc: "In <code>YES</code> nếu lập thành tam giác, ngược lại in <code>NO</code>.",
        starterCode: "a, b, c = map(int, input().split())\n",
        tests: [
            { in: "3 4 5", out: "YES" },
            { in: "1 2 3", out: "NO" },
            { in: "5 5 8", out: "YES" }
        ]
    },
    {
        id: 8, title: "Tính tiền điện bậc thang", difficulty: "Dễ", topic: "Câu điều kiện if-else",
        desc: "Giá điện tính như sau: 50 kWh đầu giá 1500đ/kWh; từ kWh 51 đến 100 giá 2000đ/kWh; trên 100 kWh giá 3000đ/kWh. Tính tổng tiền phải trả.",
        inputDesc: "Số nguyên không âm <code>k</code> (số kWh tiêu thụ).",
        outputDesc: "Một số nguyên là tổng tiền điện.",
        starterCode: "k = int(input())\n",
        tests: [
            { in: "40", out: "60000" },
            { in: "80", out: "135000" },
            { in: "120", out: "235000" }
        ]
    },
    {
        id: 9, title: "Giải phương trình bậc nhất", difficulty: "Dễ", topic: "Câu điều kiện if-else",
        desc: "Giải phương trình <code>ax + b = 0</code>. Nếu vô số nghiệm in <code>VO SO NGHIEM</code>, vô nghiệm in <code>VO NGHIEM</code>, có nghiệm duy nhất in ra làm tròn 2 chữ số thập phân.",
        inputDesc: "Hai số thực <code>a, b</code> trên một dòng.",
        outputDesc: "Kết quả nghiệm phương trình.",
        starterCode: "a, b = map(float, input().split())\n",
        tests: [
            { in: "2 -4", out: "2.00" },
            { in: "0 0", out: "VO SO NGHIEM" },
            { in: "0 5", out: "VO NGHIEM" }
        ]
    },
    {
        id: 10, title: "Ý nghĩa của cuộc sống (Số 42)", difficulty: "Dễ", topic: "Vòng lặp & Danh sách",
        desc: "Cho dãy gồm <code>n</code> số nguyên. Kiểm tra xem số <code>42</code> có xuất hiện trong dãy hay không.",
        inputDesc: "Dòng 1: số nguyên <code>n</code>. Dòng 2: <code>n</code> số nguyên cách nhau bởi dấu cách.",
        outputDesc: "In <code>I've found the meaning of life!</code> nếu có số 42, ngược lại in <code>It's a joke!</code>",
        starterCode: "n = int(input())\narr = list(map(int, input().split()))\n",
        tests: [
            { in: "5\n10 20 42 5 6", out: "I've found the meaning of life!" },
            { in: "4\n1 2 3 4", out: "It's a joke!" },
            { in: "1\n42", out: "I've found the meaning of life!" }
        ]
    },
    {
        id: 11, title: "Tổng từ 1 đến N", difficulty: "Dễ", topic: "Vòng lặp for",
        desc: "Tính tổng <code>S = 1 + 2 + ... + n</code> bằng vòng lặp <code>for</code>.",
        inputDesc: "Một số nguyên dương <code>n</code> (1 <= n <= 10000).",
        outputDesc: "Tổng S.",
        starterCode: "n = int(input())\n",
        tests: [
            { in: "5", out: "15" },
            { in: "100", out: "5050" },
            { in: "1", out: "1" }
        ]
    },
    {
        id: 12, title: "Tổng các số chẵn", difficulty: "Dễ", topic: "Vòng lặp for",
        desc: "Tính tổng các số nguyên dương chẵn không vượt quá <code>n</code>.",
        inputDesc: "Một số nguyên dương <code>n</code>.",
        outputDesc: "Tổng các số chẵn từ 1 đến n.",
        starterCode: "n = int(input())\n",
        tests: [
            { in: "6", out: "12" },
            { in: "7", out: "12" },
            { in: "1", out: "0" }
        ]
    },
    {
        id: 13, title: "Tính giai thừa N!", difficulty: "Dễ", topic: "Vòng lặp for",
        desc: "Tính <code>n! = 1 * 2 * ... * n</code> (quy ước <code>0! = 1</code>).",
        inputDesc: "Số nguyên không âm <code>n</code> (0 <= n <= 20).",
        outputDesc: "Giá trị của n!",
        starterCode: "n = int(input())\n",
        tests: [
            { in: "5", out: "120" },
            { in: "0", out: "1" },
            { in: "10", out: "3628800" }
        ]
    },
    {
        id: 14, title: "Bảng cửu chương", difficulty: "Dễ", topic: "Vòng lặp for",
        desc: "In ra bảng cửu chương của số <code>n</code> từ <code>n x 1</code> đến <code>n x 10</code>.",
        inputDesc: "Số nguyên <code>n</code> (1 <= n <= 9).",
        outputDesc: "10 dòng theo định dạng <code>n x i = k</code>.",
        starterCode: "n = int(input())\n",
        tests: [
            { in: "3", out: "3 x 1 = 3\n3 x 2 = 6\n3 x 3 = 9\n3 x 4 = 12\n3 x 5 = 15\n3 x 6 = 18\n3 x 7 = 21\n3 x 8 = 24\n3 x 9 = 27\n3 x 10 = 30" },
            { in: "5", out: "5 x 1 = 5\n5 x 2 = 10\n5 x 3 = 15\n5 x 4 = 20\n5 x 5 = 25\n5 x 6 = 30\n5 x 7 = 35\n5 x 8 = 40\n5 x 9 = 45\n5 x 10 = 50" }
        ]
    },
    {
        id: 15, title: "Đếm số chữ số", difficulty: "Dễ", topic: "Vòng lặp while",
        desc: "Dùng vòng lặp <code>while</code> chia lấy nguyên cho 10 để đếm xem số nguyên không âm <code>n</code> có bao nhiêu chữ số.",
        inputDesc: "Số nguyên không âm <code>n</code>.",
        outputDesc: "Số lượng chữ số của n.",
        starterCode: "n = int(input())\n",
        tests: [
            { in: "12345", out: "5" },
            { in: "0", out: "1" },
            { in: "900", out: "3" }
        ]
    },
    {
        id: 16, title: "Tổng các chữ số", difficulty: "Dễ", topic: "Vòng lặp while",
        desc: "Tính tổng tất cả các chữ số của số nguyên không âm <code>n</code> bằng vòng lặp <code>while</code>.",
        inputDesc: "Số nguyên không âm <code>n</code>.",
        outputDesc: "Tổng các chữ số.",
        starterCode: "n = int(input())\n",
        tests: [
            { in: "1234", out: "10" },
            { in: "0", out: "0" },
            { in: "999", out: "27" }
        ]
    },
    {
        id: 17, title: "Đảo ngược số nguyên", difficulty: "Dễ", topic: "Vòng lặp while",
        desc: "Cho số nguyên dương <code>n</code>. Hãy tìm số đảo ngược của nó (bỏ các số 0 vô nghĩa ở đầu sau khi đảo).",
        inputDesc: "Số nguyên dương <code>n</code>.",
        outputDesc: "Số đảo ngược của n.",
        starterCode: "n = int(input())\n",
        tests: [
            { in: "1234", out: "4321" },
            { in: "1200", out: "21" },
            { in: "7", out: "7" }
        ]
    },
    {
        id: 18, title: "Liệt kê ước số", difficulty: "Dễ", topic: "Vòng lặp for",
        desc: "In ra tất cả các ước nguyên dương của <code>n</code> theo thứ tự tăng dần.",
        inputDesc: "Số nguyên dương <code>n</code> (1 <= n <= 10000).",
        outputDesc: "Các ước số trên cùng một dòng cách nhau bởi dấu cách.",
        starterCode: "n = int(input())\n",
        tests: [
            { in: "12", out: "1 2 3 4 6 12" },
            { in: "7", out: "1 7" },
            { in: "1", out: "1" }
        ]
    },
    {
        id: 19, title: "Đếm số lượng ước", difficulty: "Dễ", topic: "Vòng lặp for",
        desc: "Đếm xem số nguyên dương <code>n</code> có bao nhiêu ước số nguyên dương.",
        inputDesc: "Số nguyên dương <code>n</code>.",
        outputDesc: "Số lượng ước số.",
        starterCode: "n = int(input())\n",
        tests: [
            { in: "12", out: "6" },
            { in: "16", out: "5" },
            { in: "13", out: "2" }
        ]
    },
    {
        id: 20, title: "Số hoàn hảo", difficulty: "Dễ", topic: "Vòng lặp for",
        desc: "Số hoàn hảo là số nguyên dương bằng tổng các ước thực sự (nhỏ hơn chính nó) của nó. Ví dụ: 6 = 1 + 2 + 3.",
        inputDesc: "Số nguyên dương <code>n</code> (1 <= n <= 10000).",
        outputDesc: "In <code>YES</code> nếu là số hoàn hảo, ngược lại in <code>NO</code>.",
        starterCode: "n = int(input())\n",
        tests: [
            { in: "6", out: "YES" },
            { in: "28", out: "YES" },
            { in: "12", out: "NO" }
        ]
    },
    {
        id: 21, title: "Lũy thừa a mũ b", difficulty: "Dễ", topic: "Vòng lặp for",
        desc: "Tính <code>a^b</code> bằng vòng lặp nhân dồn (không dùng toán tử <code>**</code>).",
        inputDesc: "Hai số nguyên không âm <code>a, b</code> (b <= 20).",
        outputDesc: "Giá trị a^b.",
        starterCode: "a, b = map(int, input().split())\n",
        tests: [
            { in: "2 10", out: "1024" },
            { in: "5 0", out: "1" },
            { in: "3 4", out: "81" }
        ]
    },
    {
        id: 22, title: "Ước chung lớn nhất (UCLN)", difficulty: "Dễ", topic: "Vòng lặp while",
        desc: "Tìm ước chung lớn nhất của hai số nguyên dương <code>a</code> và <code>b</code> bằng thuật toán Euclid (vòng lặp <code>while</code>).",
        inputDesc: "Hai số nguyên dương <code>a, b</code>.",
        outputDesc: "UCLN(a, b).",
        starterCode: "a, b = map(int, input().split())\n",
        tests: [
            { in: "12 18", out: "6" },
            { in: "7 13", out: "1" },
            { in: "100 25", out: "25" }
        ]
    },
    {
        id: 23, title: "Bội chung nhỏ nhất (BCNN)", difficulty: "Dễ", topic: "Vòng lặp while",
        desc: "Tìm bội chung nhỏ nhất của hai số nguyên dương <code>a</code> và <code>b</code>.",
        inputDesc: "Hai số nguyên dương <code>a, b</code>.",
        outputDesc: "BCNN(a, b).",
        starterCode: "a, b = map(int, input().split())\n",
        tests: [
            { in: "12 18", out: "36" },
            { in: "4 6", out: "12" },
            { in: "5 7", out: "35" }
        ]
    },
    {
        id: 24, title: "Số Fibonacci thứ N", difficulty: "Dễ", topic: "Vòng lặp for",
        desc: "Dãy Fibonacci: <code>F(1) = 1, F(2) = 1, F(n) = F(n-1) + F(n-2)</code>. Tìm số Fibonacci thứ <code>n</code>.",
        inputDesc: "Số nguyên dương <code>n</code> (1 <= n <= 50).",
        outputDesc: "Giá trị F(n).",
        starterCode: "n = int(input())\n",
        tests: [
            { in: "1", out: "1" },
            { in: "6", out: "8" },
            { in: "10", out: "55" }
        ]
    },
    {
        id: 25, title: "Vẽ hình chữ nhật dấu sao", difficulty: "Dễ", topic: "Vòng lặp lồng nhau",
        desc: "In ra hình chữ nhật đặc gồm <code>m</code> dòng, mỗi dòng <code>n</code> dấu <code>*</code>.",
        inputDesc: "Hai số nguyên dương <code>m, n</code>.",
        outputDesc: "Hình chữ nhật dấu sao.",
        starterCode: "m, n = map(int, input().split())\n",
        tests: [
            { in: "3 4", out: "****\n****\n****" },
            { in: "2 2", out: "**\n**" }
        ]
    },
    {
        id: 26, title: "Tam giác vuông dấu sao", difficulty: "Dễ", topic: "Vòng lặp lồng nhau",
        desc: "In tam giác vuông cân chiều cao <code>n</code> bằng dấu <code>*</code> (dòng i có i dấu sao).",
        inputDesc: "Số nguyên dương <code>n</code>.",
        outputDesc: "Tam giác dấu sao.",
        starterCode: "n = int(input())\n",
        tests: [
            { in: "4", out: "*\n**\n***\n****" },
            { in: "2", out: "*\n**" }
        ]
    },
    {
        id: 27, title: "Nhập dãy đến khi gặp số 0", difficulty: "Dễ", topic: "Vòng lặp while & break",
        desc: "Đọc liên tiếp các số nguyên trên một dòng, tính tổng các số đứng trước số <code>0</code> đầu tiên.",
        inputDesc: "Một dòng chứa các số nguyên, chắc chắn có chứa ít nhất một số 0.",
        outputDesc: "Tổng các số trước số 0.",
        starterCode: "nums = list(map(int, input().split()))\n",
        tests: [
            { in: "5 10 -3 0 8 9", out: "12" },
            { in: "0 1 2", out: "0" },
            { in: "1 2 3 4 0", out: "10" }
        ]
    },
    {
        id: 28, title: "Tổng phân số 1 + 1/2 + ... + 1/n", difficulty: "Dễ", topic: "Vòng lặp for",
        desc: "Tính tổng <code>S = 1 + 1/2 + 1/3 + ... + 1/n</code>, in kết quả làm tròn 4 chữ số thập phân.",
        inputDesc: "Số nguyên dương <code>n</code>.",
        outputDesc: "Tổng S làm tròn 4 chữ số thập phân.",
        starterCode: "n = int(input())\n",
        tests: [
            { in: "3", out: "1.8333" },
            { in: "1", out: "1.0000" },
            { in: "10", out: "2.9290" }
        ]
    },
    {
        id: 29, title: "Tổng các phần tử trong danh sách", difficulty: "Dễ", topic: "Danh sách (List)",
        desc: "Cho danh sách <code>n</code> số nguyên. Tính tổng các phần tử âm và tổng các phần tử dương trong danh sách.",
        inputDesc: "Dòng 1: <code>n</code>. Dòng 2: <code>n</code> số nguyên.",
        outputDesc: "Hai số trên một dòng: tổng số dương và tổng số âm.",
        starterCode: "n = int(input())\na = list(map(int, input().split()))\n",
        tests: [
            { in: "5\n3 -2 7 -5 0", out: "10 -7" },
            { in: "3\n-1 -2 -3", out: "0 -6" }
        ]
    },
    {
        id: 30, title: "Đếm số phần tử chia hết cho K", difficulty: "Dễ", topic: "Danh sách (List)",
        desc: "Cho dãy <code>n</code> số nguyên và số nguyên dương <code>k</code>. Đếm xem có bao nhiêu phần tử chia hết cho <code>k</code>.",
        inputDesc: "Dòng 1: <code>n k</code>. Dòng 2: <code>n</code> số nguyên.",
        outputDesc: "Số lượng phần tử chia hết cho k.",
        starterCode: "n, k = map(int, input().split())\na = list(map(int, input().split()))\n",
        tests: [
            { in: "6 3\n3 5 6 9 10 12", out: "4" },
            { in: "4 5\n1 2 3 4", out: "0" }
        ]
    },
    {
        id: 31, title: "Tìm vị trí đầu tiên và cuối cùng", difficulty: "Dễ", topic: "Danh sách (List)",
        desc: "Cho dãy <code>n</code> số nguyên và số <code>x</code>. In ra chỉ số (tính từ 0) xuất hiện đầu tiên và cuối cùng của <code>x</code>. Nếu không có in <code>-1 -1</code>.",
        inputDesc: "Dòng 1: <code>n x</code>. Dòng 2: <code>n</code> số nguyên.",
        outputDesc: "Hai chỉ số đầu và cuối.",
        starterCode: "n, x = map(int, input().split())\na = list(map(int, input().split()))\n",
        tests: [
            { in: "6 5\n1 5 3 5 2 5", out: "1 5" },
            { in: "4 9\n1 2 3 4", out: "-1 -1" },
            { in: "3 7\n1 7 2", out: "1 1" }
        ]
    },
    {
        id: 32, title: "Chuyển đổi nhị phân", difficulty: "Dễ", topic: "Vòng lặp while",
        desc: "Chuyển số nguyên không âm <code>n</code> từ hệ thập phân sang biểu diễn nhị phân (dùng vòng lặp chia lấy dư cho 2).",
        inputDesc: "Số nguyên không âm <code>n</code>.",
        outputDesc: "Chuỗi nhị phân của n.",
        starterCode: "n = int(input())\n",
        tests: [
            { in: "10", out: "1010" },
            { in: "0", out: "0" },
            { in: "31", out: "11111" }
        ]
    },
    {
        id: 33, title: "Số chính phương", difficulty: "Dễ", topic: "Toán học & Rẽ nhánh",
        desc: "Kiểm tra số nguyên dương <code>n</code> có phải là số chính phương (bình phương của một số nguyên) hay không.",
        inputDesc: "Số nguyên dương <code>n</code>.",
        outputDesc: "In <code>YES</code> hoặc <code>NO</code>.",
        starterCode: "import math\nn = int(input())\n",
        tests: [
            { in: "25", out: "YES" },
            { in: "26", out: "NO" },
            { in: "1", out: "YES" }
        ]
    },
    {
        id: 34, title: "Cắt lát danh sách (List Slicing)", difficulty: "Dễ", topic: "Danh sách (List)",
        desc: "Cho danh sách <code>n</code> số nguyên và hai chỉ số <code>L, R</code> (<code>0 <= L <= R < n</code>). Tính tổng các phần tử từ vị trí <code>L</code> đến <code>R</code>.",
        inputDesc: "Dòng 1: <code>n L R</code>. Dòng 2: <code>n</code> số nguyên.",
        outputDesc: "Tổng đoạn [L, R].",
        starterCode: "n, L, R = map(int, input().split())\na = list(map(int, input().split()))\n",
        tests: [
            { in: "5 1 3\n10 20 30 40 50", out: "90" },
            { in: "4 0 0\n7 8 9 10", out: "7" }
        ]
    },
    {
        id: 35, title: "Đảo ngược danh sách tại chỗ", difficulty: "Dễ", topic: "Vòng lặp while",
        desc: "Cho dãy <code>n</code> số nguyên. Hãy đảo ngược dãy bằng kỹ thuật hai con trỏ (<code>left, right</code>) với vòng lặp <code>while</code>.",
        inputDesc: "Dòng 1: <code>n</code>. Dòng 2: <code>n</code> số nguyên.",
        outputDesc: "Dãy sau khi đảo ngược trên một dòng.",
        starterCode: "n = int(input())\na = list(map(int, input().split()))\n",
        tests: [
            { in: "5\n1 2 3 4 5", out: "5 4 3 2 1" },
            { in: "4\n10 20 30 40", out: "40 30 20 10" }
        ]
    },

    // ================= MỨC ĐỘ TRUNG BÌNH (36 - 75): Số nguyên tố, Collatz, Tìm kiếm, Tần suất, Chuỗi =================
    {
        id: 36, title: "Kiểm tra số nguyên tố", difficulty: "Trung bình", topic: "Số học & Căn bậc hai",
        desc: "Kiểm tra số nguyên <code>n</code> có phải là số nguyên tố không. Lưu ý: số <code>1</code> và các số âm không phải số nguyên tố; duyệt ước đến <code>math.isqrt(n)</code>.",
        inputDesc: "Số nguyên <code>n</code> (|n| <= 10^12).",
        outputDesc: "In <code>YES</code> nếu là số nguyên tố, ngược lại in <code>NO</code>.",
        starterCode: "import math\nn = int(input())\n",
        tests: [
            { in: "1", out: "NO" },
            { in: "2", out: "YES" },
            { in: "97", out: "YES" },
            { in: "1000000007", out: "YES" },
            { in: "999999999", out: "NO" }
        ]
    },
    {
        id: 37, title: "Tổng số nguyên tố trong đoạn [a, b]", difficulty: "Trung bình", topic: "Số nguyên tố & Nhiều test",
        desc: "Cho <code>T</code> truy vấn, mỗi truy vấn gồm hai số nguyên dương <code>a, b</code>. Tính tổng tất cả các số nguyên tố nằm trong đoạn <code>[a, b]</code>.",
        inputDesc: "Dòng 1: số truy vấn <code>T</code>. T dòng tiếp theo mỗi dòng chứa <code>a b</code> (1 <= a <= b <= 5000).",
        outputDesc: "T dòng, mỗi dòng là tổng các số nguyên tố trong đoạn [a, b].",
        starterCode: "import math\nt = int(input())\n",
        tests: [
            { in: "3\n1 10\n10 20\n1 1", out: "17\n60\n0" },
            { in: "2\n2 2\n14 16", out: "2\n0" }
        ]
    },
    {
        id: 38, title: "Phân tích thừa số nguyên tố", difficulty: "Trung bình", topic: "Số học",
        desc: "Phân tích số nguyên dương <code>n</code> (<code>n >= 2</code>) thành tích các thừa số nguyên tố tăng dần.",
        inputDesc: "Số nguyên dương <code>n</code> (2 <= n <= 10^9).",
        outputDesc: "In ra dạng <code>p1^k1 * p2^k2 ...</code> (nếu số mũ bằng 1 vẫn in <code>^1</code>).",
        starterCode: "import math\nn = int(input())\n",
        tests: [
            { in: "60", out: "2^2 * 3^1 * 5^1" },
            { in: "17", out: "17^1" },
            { in: "1024", out: "2^10" }
        ]
    },
    {
        id: 39, title: "Ước nguyên tố lớn nhất", difficulty: "Trung bình", topic: "Số học",
        desc: "Tìm ước số nguyên tố lớn nhất của số nguyên dương <code>n</code> (<code>n >= 2</code>).",
        inputDesc: "Số nguyên dương <code>n</code> (2 <= n <= 10^10).",
        outputDesc: "Ước nguyên tố lớn nhất của n.",
        starterCode: "import math\nn = int(input())\n",
        tests: [
            { in: "13195", out: "29" },
            { in: "28", out: "7" },
            { in: "97", out: "97" }
        ]
    },
    {
        id: 40, title: "Số thân thiết (Amicable Numbers)", difficulty: "Trung bình", topic: "Hàm & Số học",
        desc: "Hai số nguyên dương <code>a</code> và <code>b</code> (<code>a != b</code>) gọi là thân thiết nếu tổng các ước thực sự của <code>a</code> bằng <code>b</code> và ngược lại. Ví dụ: 220 và 284.",
        inputDesc: "Hai số nguyên dương <code>a, b</code> (1 <= a, b <= 10^6).",
        outputDesc: "In <code>YES</code> nếu là cặp số thân thiết, ngược lại in <code>NO</code>.",
        starterCode: "import math\na, b = map(int, input().split())\n",
        tests: [
            { in: "220 284", out: "YES" },
            { in: "1184 1210", out: "YES" },
            { in: "220 220", out: "NO" },
            { in: "10 20", out: "NO" }
        ]
    },
    {
        id: 41, title: "Dãy Collatz dài nhất", difficulty: "Trung bình", topic: "Vòng lặp while & Tối ưu",
        desc: "Chuỗi Collatz của số <code>x</code>: nếu x chẵn thì <code>x = x // 2</code>, nếu x lẻ thì <code>x = 3x + 1</code>, lặp đến khi <code>x = 1</code>. Tìm số <code>x</code> trong đoạn <code>[1, n]</code> có độ dài chuỗi lớn nhất (nếu bằng nhau chọn <code>x</code> nhỏ nhất).",
        inputDesc: "Số nguyên dương <code>n</code> (1 <= n <= 200).",
        outputDesc: "In ra <code>x</code> và độ dài chuỗi (tính cả số đầu và số 1) cách nhau bởi dấu cách.",
        starterCode: "n = int(input())\n",
        tests: [
            { in: "1", out: "1 1" },
            { in: "10", out: "9 20" },
            { in: "200", out: "171 125" }
        ]
    },
    {
        id: 42, title: "Tìm số lớn thứ nhì", difficulty: "Trung bình", topic: "Danh sách & Điều kiện",
        desc: "Cho một danh sách các số nguyên phân cách bởi dấu phẩy. Tìm giá trị lớn thứ nhì (phải nhỏ hơn giá trị lớn nhất). Nếu không tồn tại (dãy rỗng, 1 phần tử hoặc mọi phần tử bằng nhau), in <code>None</code>.",
        inputDesc: "Một dòng chứa các số nguyên cách nhau bởi dấu phẩy (có thể rỗng).",
        outputDesc: "Số lớn thứ nhì hoặc <code>None</code>.",
        starterCode: "s = input().strip()\n",
        tests: [
            { in: "10, 5, 10, 8, 3", out: "8" },
            { in: "7, 7, 7", out: "None" },
            { in: "-5, -1, -9", out: "-5" },
            { in: "", out: "None" }
        ]
    },
    {
        id: 43, title: "Phần tử xuất hiện nhiều nhất", difficulty: "Trung bình", topic: "Từ điển (Dictionary) & Vòng lặp",
        desc: "Tìm số nguyên xuất hiện nhiều lần nhất trong danh sách. Nếu có nhiều số cùng tần suất cao nhất, chọn số có giá trị nhỏ nhất. Nếu danh sách rỗng, in <code>None 0</code>.",
        inputDesc: "Một dòng chứa các số nguyên cách nhau bởi dấu cách (có thể rỗng).",
        outputDesc: "In ra <code>số_đó số_lần_xuất_hiện</code>.",
        starterCode: "s = input().strip()\n",
        tests: [
            { in: "4 2 4 3 2 1", out: "2 2" },
            { in: "5 5 5 1 2", out: "5 3" },
            { in: "", out: "None 0" }
        ]
    },
    {
        id: 44, title: "Chỉ số cân bằng mảng (Equilibrium Index)", difficulty: "Trung bình", topic: "Danh sách & Vòng lặp",
        desc: "Chỉ số <code>i</code> (tính từ 0) gọi là chỉ số cân bằng nếu tổng các phần tử bên trái <code>i</code> bằng tổng các phần tử bên phải <code>i</code>. In ra chỉ số cân bằng đầu tiên tìm thấy, nếu không có in <code>-1</code>.",
        inputDesc: "Dòng 1: <code>n</code>. Dòng 2: <code>n</code> số nguyên.",
        outputDesc: "Chỉ số cân bằng nhỏ nhất hoặc <code>-1</code>.",
        starterCode: "n = int(input())\na = list(map(int, input().split()))\n",
        tests: [
            { in: "7\n-7 1 5 2 -4 3 0", out: "3" },
            { in: "3\n1 2 3", out: "-1" },
            { in: "3\n0 5 -5", out: "0" }
        ]
    },
    {
        id: 45, title: "Số đối xứng (Palindrome Number)", difficulty: "Trung bình", topic: "Vòng lặp while",
        desc: "Kiểm tra số nguyên dương <code>n</code> đọc xuôi và đọc ngược có giống nhau không.",
        inputDesc: "Số nguyên dương <code>n</code>.",
        outputDesc: "In <code>YES</code> hoặc <code>NO</code>.",
        starterCode: "n = int(input())\n",
        tests: [
            { in: "12321", out: "YES" },
            { in: "1234", out: "NO" },
            { in: "9", out: "YES" }
        ]
    },
    {
        id: 46, title: "Số Armstrong", difficulty: "Trung bình", topic: "Vòng lặp while",
        desc: "Số Armstrong có <code>k</code> chữ số là số bằng tổng lũy thừa bậc <code>k</code> của từng chữ số của nó. Ví dụ: <code>153 = 1^3 + 5^3 + 3^3</code>.",
        inputDesc: "Số nguyên dương <code>n</code>.",
        outputDesc: "In <code>YES</code> hoặc <code>NO</code>.",
        starterCode: "n = int(input())\n",
        tests: [
            { in: "153", out: "YES" },
            { in: "9474", out: "YES" },
            { in: "123", out: "NO" }
        ]
    },
    {
        id: 47, title: "Số Strong (Krishnamurthy)", difficulty: "Trung bình", topic: "Vòng lặp & Giai thừa",
        desc: "Số Strong là số nguyên dương bằng tổng giai thừa các chữ số của nó. Ví dụ: <code>145 = 1! + 4! + 5!</code>.",
        inputDesc: "Số nguyên dương <code>n</code>.",
        outputDesc: "In <code>YES</code> hoặc <code>NO</code>.",
        starterCode: "n = int(input())\n",
        tests: [
            { in: "145", out: "YES" },
            { in: "2", out: "YES" },
            { in: "100", out: "NO" }
        ]
    },
    {
        id: 48, title: "Dịch xoay vòng mảng sang phải K bước", difficulty: "Trung bình", topic: "Danh sách (List)",
        desc: "Cho mảng <code>n</code> phần tử và số nguyên không âm <code>k</code>. Dịch chuyển vòng tròn các phần tử sang phải <code>k</code> vị trí.",
        inputDesc: "Dòng 1: <code>n k</code>. Dòng 2: <code>n</code> số nguyên.",
        outputDesc: "Mảng sau khi dịch chuyển.",
        starterCode: "n, k = map(int, input().split())\na = list(map(int, input().split()))\n",
        tests: [
            { in: "5 2\n1 2 3 4 5", out: "4 5 1 2 3" },
            { in: "4 6\n10 20 30 40", out: "30 40 10 20" }
        ]
    },
    {
        id: 49, title: "Loại bỏ phần tử trùng lặp giữ nguyên thứ tự", difficulty: "Trung bình", topic: "Danh sách & Set",
        desc: "Cho danh sách <code>n</code> số nguyên. Hãy lọc bỏ các phần tử xuất hiện từ lần thứ 2 trở đi, giữ nguyên thứ tự xuất hiện đầu tiên.",
        inputDesc: "Dòng 1: <code>n</code>. Dòng 2: <code>n</code> số nguyên.",
        outputDesc: "Các phần tử phân biệt theo thứ tự ban đầu.",
        starterCode: "n = int(input())\na = list(map(int, input().split()))\n",
        tests: [
            { in: "7\n3 1 2 3 4 1 5", out: "3 1 2 4 5" },
            { in: "4\n9 9 9 9", out: "9" }
        ]
    },
    {
        id: 50, title: "Gộp hai mảng đã sắp xếp", difficulty: "Trung bình", topic: "Hai con trỏ (Two Pointers)",
        desc: "Cho hai dãy số nguyên đã sắp xếp tăng dần. Hãy trộn chúng thành một dãy tăng dần bằng vòng lặp <code>while</code> (không dùng <code>sort()</code>).",
        inputDesc: "Dòng 1: <code>n m</code>. Dòng 2: <code>n</code> số tăng dần. Dòng 3: <code>m</code> số tăng dần.",
        outputDesc: "Dãy gồm <code>n + m</code> số tăng dần.",
        starterCode: "n, m = map(int, input().split())\na = list(map(int, input().split()))\nb = list(map(int, input().split()))\n",
        tests: [
            { in: "3 4\n1 4 7\n2 3 6 9", out: "1 2 3 4 6 7 9" },
            { in: "2 2\n5 10\n1 2", out: "1 2 5 10" }
        ]
    },
    {
        id: 51, title: "Tìm cặp số có tổng bằng K", difficulty: "Trung bình", topic: "Danh sách & Tìm kiếm",
        desc: "Cho mảng <code>n</code> số nguyên và số <code>K</code>. Đếm số cặp chỉ số <code>(i, j)</code> với <code>i < j</code> sao cho <code>a[i] + a[j] == K</code>.",
        inputDesc: "Dòng 1: <code>n K</code>. Dòng 2: <code>n</code> số nguyên.",
        outputDesc: "Số lượng cặp thỏa mãn.",
        starterCode: "n, k = map(int, input().split())\na = list(map(int, input().split()))\n",
        tests: [
            { in: "5 6\n1 5 7 -1 5", out: "3" },
            { in: "4 10\n2 3 4 5", out: "0" }
        ]
    },
    {
        id: 52, title: "Chuyển số 0 về cuối mảng", difficulty: "Trung bình", topic: "Danh sách (List)",
        desc: "Đưa tất cả các số <code>0</code> trong mảng về cuối mảng mà vẫn giữ nguyên thứ tự tương đối của các phần tử khác 0.",
        inputDesc: "Dòng 1: <code>n</code>. Dòng 2: <code>n</code> số nguyên.",
        outputDesc: "Mảng sau khi biến đổi.",
        starterCode: "n = int(input())\na = list(map(int, input().split()))\n",
        tests: [
            { in: "6\n0 1 0 3 12 0", out: "1 3 12 0 0 0" },
            { in: "3\n0 0 0", out: "0 0 0" }
        ]
    },
    {
        id: 53, title: "Kiểm tra mảng đơn điệu", difficulty: "Trung bình", topic: "Danh sách & Rẽ nhánh",
        desc: "Kiểm tra mảng <code>n</code> phần tử có phải là dãy không giảm (<code>a[i] <= a[i+1]</code>) hoặc không tăng (<code>a[i] >= a[i+1]</code>) hay không.",
        inputDesc: "Dòng 1: <code>n</code>. Dòng 2: <code>n</code> số nguyên.",
        outputDesc: "In <code>YES</code> hoặc <code>NO</code>.",
        starterCode: "n = int(input())\na = list(map(int, input().split()))\n",
        tests: [
            { in: "5\n1 2 2 5 9", out: "YES" },
            { in: "4\n8 6 6 1", out: "YES" },
            { in: "4\n1 5 2 6", out: "NO" }
        ]
    },
    {
        id: 54, title: "Số bị thiếu trong dãy 1..N", difficulty: "Trung bình", topic: "Toán học & Mảng",
        desc: "Cho mảng gồm <code>n - 1</code> số nguyên phân biệt lấy từ tập <code>{1, 2, ..., n}</code>. Tìm số còn thiếu.",
        inputDesc: "Dòng 1: <code>n</code>. Dòng 2: <code>n - 1</code> số nguyên.",
        outputDesc: "Số bị thiếu.",
        starterCode: "n = int(input())\na = list(map(int, input().split()))\n",
        tests: [
            { in: "5\n2 5 1 4", out: "3" },
            { in: "2\n2", out: "1" }
        ]
    },
    {
        id: 55, title: "Phần tử xuất hiện lẻ lần (Bitwise XOR)", difficulty: "Trung bình", topic: "Phép toán Bitwise",
        desc: "Trong mảng có đúng một số xuất hiện lẻ lần, các số còn lại đều xuất hiện chẵn lần. Tìm số đó bằng phép toán <code>^</code> (XOR).",
        inputDesc: "Dòng 1: <code>n</code>. Dòng 2: <code>n</code> số nguyên.",
        outputDesc: "Số xuất hiện lẻ lần.",
        starterCode: "n = int(input())\na = list(map(int, input().split()))\n",
        tests: [
            { in: "7\n4 1 2 1 2 4 9", out: "9" },
            { in: "5\n3 3 3 7 7", out: "3" }
        ]
    },
    {
        id: 56, title: "Chuẩn hóa họ tên", difficulty: "Trung bình", topic: "Xử lý chuỗi (String)",
        desc: "Nhập một xâu họ tên có thể thừa dấu cách ở đầu, cuối, giữa các từ và viết hoa/thường lộn xộn. Chuẩn hóa về dạng viết hoa chữ cái đầu mỗi từ.",
        inputDesc: "Một dòng chứa chuỗi họ tên.",
        outputDesc: "Chuỗi họ tên đã chuẩn hóa.",
        starterCode: "s = input()\n",
        tests: [
            { in: "   nGuYen   dInH   le   hOaNg  ", out: "Nguyen Dinh Le Hoang" },
            { in: "trAn vAn a", out: "Tran Van A" }
        ]
    },
    {
        id: 57, title: "Đếm nguyên âm và phụ âm", difficulty: "Trung bình", topic: "Xử lý chuỗi (String)",
        desc: "Cho chuỗi ký tự tiếng Anh. Đếm số lượng chữ cái nguyên âm (<code>a, e, i, o, u</code> không phân biệt hoa thường) và phụ âm (bỏ qua khoảng trắng và ký tự không phải chữ cái).",
        inputDesc: "Một dòng chứa chuỗi <code>S</code>.",
        outputDesc: "Hai số nguyên: số nguyên âm và số phụ âm.",
        starterCode: "s = input()\n",
        tests: [
            { in: "Hello World 2026!", out: "3 7" },
            { in: "AEIOU", out: "5 0" }
        ]
    },
    {
        id: 58, title: "Kiểm tra chuỗi Anagram (Đảo chữ)", difficulty: "Trung bình", topic: "Xử lý chuỗi & Từ điển",
        desc: "Hai chuỗi gọi là Anagram nếu chúng chứa các ký tự giống hệt nhau với cùng tần suất (không phân biệt hoa thường, bỏ qua dấu cách).",
        inputDesc: "Hai dòng chứa hai chuỗi <code>S1</code> và <code>S2</code>.",
        outputDesc: "In <code>YES</code> hoặc <code>NO</code>.",
        starterCode: "s1 = input()\ns2 = input()\n",
        tests: [
            { in: "Listen\nSilent", out: "YES" },
            { in: "Dormitory\nDirty room", out: "YES" },
            { in: "Hello\nWorld", out: "NO" }
        ]
    },
    {
        id: 59, title: "Nén chuỗi RLE (Run-Length Encoding)", difficulty: "Trung bình", topic: "Xử lý chuỗi & Vòng lặp",
        desc: "Nén chuỗi ký tự liên tiếp giống nhau thành dạng <code>ký_tự + số_lần_lặp</code>. Ví dụ: <code>aaabbc</code> -> <code>a3b2c1</code>.",
        inputDesc: "Một chuỗi ký tự không rỗng <code>S</code>.",
        outputDesc: "Chuỗi sau khi nén.",
        starterCode: "s = input().strip()\n",
        tests: [
            { in: "aaabbc", out: "a3b2c1" },
            { in: "abcd", out: "a1b1c1d1" },
            { in: "zzzzz", out: "z5" }
        ]
    },
    {
        id: 60, title: "Kiểm tra dấu ngoặc hợp lệ", difficulty: "Trung bình", topic: "Ngăn xếp (Stack) & Chuỗi",
        desc: "Cho chuỗi chỉ gồm các ký tự <code>(</code> và <code>)</code>. Kiểm tra xem chuỗi ngoặc có đóng mở đúng thứ tự hay không.",
        inputDesc: "Chuỗi ngoặc <code>S</code>.",
        outputDesc: "In <code>YES</code> hoặc <code>NO</code>.",
        starterCode: "s = input().strip()\n",
        tests: [
            { in: "(())()", out: "YES" },
            { in: "(()", out: "NO" },
            { in: ")(", out: "NO" }
        ]
    },
    {
        id: 61, title: "Mật mã Caesar", difficulty: "Trung bình", topic: "Mã ASCII & Chuỗi",
        desc: "Dịch chuyển mỗi chữ cái tiếng Anh trong chuỗi tiến lên <code>k</code> vị trí trong bảng chữ cái (xoay vòng từ Z về A), giữ nguyên ký tự khác.",
        inputDesc: "Dòng 1: chuỗi <code>S</code>. Dòng 2: số nguyên <code>k</code>.",
        outputDesc: "Chuỗi đã mã hóa.",
        starterCode: "s = input()\nk = int(input())\n",
        tests: [
            { in: "Abc Xyz!\n3", out: "Def Abc!" },
            { in: "Python\n26", out: "Python" }
        ]
    },
    {
        id: 62, title: "Số siêu nguyên tố", difficulty: "Trung bình", topic: "Số nguyên tố & Vòng lặp while",
        desc: "Số siêu nguyên tố là số nguyên tố mà khi lần lượt bỏ đi từng chữ số bên phải của nó, các số còn lại đều là số nguyên tố. Ví dụ: 2333 -> 233 -> 23 -> 2.",
        inputDesc: "Số nguyên dương <code>n</code>.",
        outputDesc: "In <code>YES</code> hoặc <code>NO</code>.",
        starterCode: "import math\nn = int(input())\n",
        tests: [
            { in: "2333", out: "YES" },
            { in: "29", out: "NO" },
            { in: "73", out: "YES" }
        ]
    },
    {
        id: 63, title: "Cặp số nguyên tố sinh đôi", difficulty: "Trung bình", topic: "Số nguyên tố",
        desc: "Đếm số cặp số nguyên tố <code>(p, p + 2)</code> sao cho cả hai đều không vượt quá <code>n</code>.",
        inputDesc: "Số nguyên dương <code>n</code> (1 <= n <= 10000).",
        outputDesc: "Số lượng cặp số nguyên tố sinh đôi.",
        starterCode: "import math\nn = int(input())\n",
        tests: [
            { in: "10", out: "2" },
            { in: "20", out: "4" },
            { in: "4", out: "0" }
        ]
    },
    {
        id: 64, title: "Tổng đường chéo chính và phụ ma trận", difficulty: "Trung bình", topic: "Mảng 2 chiều (Ma trận)",
        desc: "Cho ma trận vuông kích thước <code>n x n</code>. Tính tổng các phần tử trên đường chéo chính và tổng các phần tử trên đường chéo phụ.",
        inputDesc: "Dòng 1: <code>n</code>. <code>n</code> dòng tiếp theo mỗi dòng <code>n</code> số nguyên.",
        outputDesc: "Hai số nguyên: tổng chéo chính và tổng chéo phụ.",
        starterCode: "n = int(input())\nmat = [list(map(int, input().split())) for _ in range(n)]\n",
        tests: [
            { in: "3\n1 2 3\n4 5 6\n7 8 9", out: "15 15" },
            { in: "2\n1 2\n3 4", out: "5 5" }
        ]
    },
    {
        id: 65, title: "Chuyển vị ma trận", difficulty: "Trung bình", topic: "Mảng 2 chiều (Ma trận)",
        desc: "Cho ma trận kích thước <code>m x n</code>. In ra ma trận chuyển vị kích thước <code>n x m</code> (biến hàng thành cột).",
        inputDesc: "Dòng 1: <code>m n</code>. <code>m</code> dòng tiếp theo mỗi dòng <code>n</code> số nguyên.",
        outputDesc: "<code>n</code> dòng, mỗi dòng <code>m</code> số nguyên.",
        starterCode: "m, n = map(int, input().split())\nmat = [list(map(int, input().split())) for _ in range(m)]\n",
        tests: [
            { in: "2 3\n1 2 3\n4 5 6", out: "1 4\n2 5\n3 6" },
            { in: "1 3\n7 8 9", out: "7\n8\n9" }
        ]
    },
    {
        id: 66, title: "Tổng từng hàng và từng cột của ma trận", difficulty: "Trung bình", topic: "Mảng 2 chiều (Ma trận)",
        desc: "Cho ma trận <code>m x n</code>. In ra tổng của từng hàng và tổng của từng cột.",
        inputDesc: "Dòng 1: <code>m n</code>. <code>m</code> dòng tiếp theo mỗi dòng <code>n</code> số nguyên.",
        outputDesc: "Dòng 1: <code>m</code> số là tổng từng hàng. Dòng 2: <code>n</code> số là tổng từng cột.",
        starterCode: "m, n = map(int, input().split())\nmat = [list(map(int, input().split())) for _ in range(m)]\n",
        tests: [
            { in: "2 3\n1 2 3\n4 5 6", out: "6 15\n5 7 9" },
            { in: "2 2\n10 20\n30 40", out: "30 70\n40 60" }
        ]
    },
    {
        id: 67, title: "Tìm phần tử yên ngựa trong ma trận", difficulty: "Trung bình", topic: "Mảng 2 chiều (Ma trận)",
        desc: "Phần tử yên ngựa là phần tử nhỏ nhất trên hàng của nó đồng thời lớn nhất trên cột của nó. Tìm và in ra giá trị yên ngựa đầu tiên tìm thấy, nếu không có in <code>None</code>.",
        inputDesc: "Dòng 1: <code>m n</code>. <code>m</code> dòng tiếp theo mỗi dòng <code>n</code> số nguyên phân biệt.",
        outputDesc: "Giá trị phần tử yên ngựa hoặc <code>None</code>.",
        starterCode: "m, n = map(int, input().split())\nmat = [list(map(int, input().split())) for _ in range(m)]\n",
        tests: [
            { in: "3 3\n3 7 8\n9 11 13\n15 16 17", out: "15" },
            { in: "2 2\n1 4\n3 2", out: "None" }
        ]
    },
    {
        id: 68, title: "Sắp xếp chọn (Selection Sort)", difficulty: "Trung bình", topic: "Thuật toán sắp xếp",
        desc: "Cài đặt thuật toán sắp xếp chọn bằng hai vòng lặp <code>for</code> để sắp xếp dãy <code>n</code> số nguyên tăng dần (không dùng hàm <code>sort()</code> có sẵn).",
        inputDesc: "Dòng 1: <code>n</code>. Dòng 2: <code>n</code> số nguyên.",
        outputDesc: "Dãy đã sắp xếp tăng dần.",
        starterCode: "n = int(input())\na = list(map(int, input().split()))\n",
        tests: [
            { in: "5\n64 25 12 22 11", out: "11 12 22 25 64" },
            { in: "4\n5 -1 3 0", out: "-1 0 3 5" }
        ]
    },
    {
        id: 69, title: "Tìm kiếm nhị phân (Binary Search)", difficulty: "Trung bình", topic: "Vòng lặp while & Tìm kiếm",
        desc: "Cho mảng <code>n</code> số nguyên đã sắp xếp tăng dần và số <code>x</code>. Dùng vòng lặp <code>while</code> tìm vị trí của <code>x</code> (nếu không có in <code>-1</code>).",
        inputDesc: "Dòng 1: <code>n x</code>. Dòng 2: <code>n</code> số nguyên tăng dần.",
        outputDesc: "Chỉ số của x (tính từ 0) hoặc -1.",
        starterCode: "n, x = map(int, input().split())\na = list(map(int, input().split()))\n",
        tests: [
            { in: "6 15\n2 5 8 12 15 20", out: "4" },
            { in: "5 7\n1 3 5 9 11", out: "-1" }
        ]
    },
    {
        id: 70, title: "Giao của hai danh sách", difficulty: "Trung bình", topic: "Danh sách & Set",
        desc: "Cho hai danh sách số nguyên. In ra các phần tử xuất hiện ở cả hai danh sách theo thứ tự tăng dần, mỗi số chỉ in một lần.",
        inputDesc: "Dòng 1: <code>n m</code>. Dòng 2: <code>n</code> số. Dòng 3: <code>m</code> số.",
        outputDesc: "Các phần tử chung tăng dần (nếu không có in <code>EMPTY</code>).",
        starterCode: "n, m = map(int, input().split())\na = list(map(int, input().split()))\nb = list(map(int, input().split()))\n",
        tests: [
            { in: "5 4\n4 9 5 4 1\n9 4 9 8", out: "4 9" },
            { in: "3 3\n1 2 3\n4 5 6", out: "EMPTY" }
        ]
    },
    {
        id: 71, title: "Số Happy (Số hạnh phúc)", difficulty: "Trung bình", topic: "Vòng lặp while & Set",
        desc: "Thay thế một số nguyên dương bằng tổng bình phương các chữ số của nó, lặp lại quá trình cho đến khi bằng <code>1</code> (số Happy) hoặc rơi vào vòng lặp vô hạn (không phải số Happy).",
        inputDesc: "Số nguyên dương <code>n</code>.",
        outputDesc: "In <code>YES</code> hoặc <code>NO</code>.",
        starterCode: "n = int(input())\n",
        tests: [
            { in: "19", out: "YES" },
            { in: "2", out: "NO" },
            { in: "7", out: "YES" }
        ]
    },
    {
        id: 72, title: "Tổng các số trong chuỗi", difficulty: "Trung bình", topic: "Xử lý chuỗi & Vòng lặp",
        desc: "Cho một chuỗi lẫn lộn chữ cái và chữ số. Hãy trích xuất tất cả các số nguyên không âm liên tiếp và tính tổng của chúng. Ví dụ: <code>abc12xy34z5</code> -> <code>12 + 34 + 5 = 51</code>.",
        inputDesc: "Chuỗi ký tự <code>S</code>.",
        outputDesc: "Tổng các số nguyên xuất hiện trong chuỗi.",
        starterCode: "s = input()\n",
        tests: [
            { in: "abc12xy34z5", out: "51" },
            { in: "python2026uet71", out: "2097" },
            { in: "abcdef", out: "0" }
        ]
    },
    {
        id: 73, title: "Đếm số lần xuất hiện của các từ", difficulty: "Trung bình", topic: "Từ điển (Dictionary)",
        desc: "Cho một đoạn văn bản gồm các từ cách nhau bởi dấu cách (không phân biệt hoa thường). In ra tần suất của từng từ theo thứ tự từ điển (alphabet).",
        inputDesc: "Một dòng văn bản.",
        outputDesc: "Mỗi dòng in <code>từ số_lần</code> theo thứ tự bảng chữ cái.",
        starterCode: "words = input().lower().split()\n",
        tests: [
            { in: "Python is fun and Python is easy", out: "and 1\neasy 1\nfun 1\nis 2\npython 2" },
            { in: "Code code CODE", out: "code 3" }
        ]
    },
    {
        id: 74, title: "Tam giác Pascal", difficulty: "Trung bình", topic: "Mảng 2 chiều & Vòng lặp",
        desc: "In ra <code>n</code> dòng đầu tiên của tam giác Pascal.",
        inputDesc: "Số nguyên dương <code>n</code> (1 <= n <= 15).",
        outputDesc: "<code>n</code> dòng của tam giác Pascal.",
        starterCode: "n = int(input())\n",
        tests: [
            { in: "5", out: "1\n1 1\n1 2 1\n1 3 3 1\n1 4 6 4 1" },
            { in: "1", out: "1" }
        ]
    },
    {
        id: 75, title: "Tìm phần tử đa số (Majority Element)", difficulty: "Trung bình", topic: "Thuật toán Boyer-Moore",
        desc: "Phần tử đa số là phần tử xuất hiện nhiều hơn <code>n // 2</code> lần trong mảng. Tìm phần tử đó, nếu không tồn tại in <code>-1</code>.",
        inputDesc: "Dòng 1: <code>n</code>. Dòng 2: <code>n</code> số nguyên.",
        outputDesc: "Phần tử đa số hoặc -1.",
        starterCode: "n = int(input())\na = list(map(int, input().split()))\n",
        tests: [
            { in: "7\n2 2 1 1 1 2 2", out: "2" },
            { in: "4\n1 2 3 4", out: "-1" }
        ]
    },

    // ================= MỨC ĐỘ KHÓ (76 - 100): Dãy con tăng, Prefix Sum 1D/2D, Ma trận con k x k, Tối ưu hóa =================
    {
        id: 76, title: "Dãy con tăng nghiêm ngặt liên tiếp dài nhất", difficulty: "Khó", topic: "Duyệt mảng O(n)",
        desc: "Cho danh sách số nguyên. Tìm đoạn con liên tiếp tăng nghiêm ngặt (<code>a[i] < a[i+1]</code>) dài nhất. In ra chỉ số bắt đầu (tính từ 0) và độ dài của nó. Nếu có nhiều đoạn dài bằng nhau, chọn đoạn xuất hiện đầu tiên; nếu dãy rỗng in <code>-1 0</code>.",
        inputDesc: "Một dòng chứa các số nguyên cách nhau bởi dấu cách (có thể rỗng).",
        outputDesc: "Hai số nguyên: <code>start_index length</code>.",
        starterCode: "s = input().strip()\n",
        tests: [
            { in: "1 2 3 2 4 5 6 1", out: "3 4" },
            { in: "5 4 3 2 1", out: "0 1" },
            { in: "1 2 1 2 3 1 2 3", out: "2 3" },
            { in: "", out: "-1 0" }
        ]
    },
    {
        id: 77, title: "Mảng cộng dồn 1D (Prefix Sum)", difficulty: "Khó", topic: "Mảng cộng dồn",
        desc: "Cho mảng <code>n</code> số nguyên và <code>q</code> truy vấn. Mỗi truy vấn yêu cầu tính tổng các phần tử từ chỉ số <code>L</code> đến <code>R</code> (tính từ 0) trong thời gian <code>O(1)</code> mỗi truy vấn.",
        inputDesc: "Dòng 1: <code>n q</code>. Dòng 2: <code>n</code> số nguyên. <code>q</code> dòng tiếp theo mỗi dòng chứa <code>L R</code>.",
        outputDesc: "<code>q</code> dòng là kết quả từng truy vấn.",
        starterCode: "n, q = map(int, input().split())\na = list(map(int, input().split()))\n",
        tests: [
            { in: "5 3\n2 4 6 8 10\n0 2\n1 4\n3 3", out: "12\n28\n8" },
            { in: "4 2\n-5 10 -3 7\n0 3\n1 2", out: "9\n7" }
        ]
    },
    {
        id: 78, title: "Tổng hình vuông con K x K lớn nhất", difficulty: "Khó", topic: "Mảng cộng dồn 2D (2D Prefix Sum)",
        desc: "Cho ma trận số nguyên kích thước <code>m x n</code> và số nguyên dương <code>k</code> (<code>1 <= k <= min(m, n)</code>). Tìm tổng lớn nhất của một ma trận con hình vuông kích thước <code>k x k</code>.",
        inputDesc: "Dòng 1: <code>m n k</code>. <code>m</code> dòng tiếp theo mỗi dòng <code>n</code> số nguyên.",
        outputDesc: "Tổng lớn nhất của hình vuông con k x k.",
        starterCode: "m, n, k = map(int, input().split())\nmat = [list(map(int, input().split())) for _ in range(m)]\n",
        tests: [
            { in: "3 3 2\n1 2 3\n4 5 6\n7 8 9", out: "28" },
            { in: "3 4 2\n-1 -2 -3 -4\n-5 10 20 -1\n-2 5 6 -3", out: "41" },
            { in: "2 2 1\n-5 -2\n-9 -4", out: "-2" }
        ]
    },
    {
        id: 79, title: "Truy vấn tổng hình chữ nhật con (2D Prefix Sum)", difficulty: "Khó", topic: "Mảng cộng dồn 2D",
        desc: "Cho ma trận <code>m x n</code> và <code>q</code> truy vấn. Mỗi truy vấn cho 4 số <code>r1 c1 r2 c2</code> (chỉ số từ 0), tính tổng các phần tử trong hình chữ nhật từ góc trên trái <code>(r1, c1)</code> đến góc dưới phải <code>(r2, c2)</code>.",
        inputDesc: "Dòng 1: <code>m n q</code>. <code>m</code> dòng tiếp theo là ma trận. <code>q</code> dòng cuối mỗi dòng <code>r1 c1 r2 c2</code>.",
        outputDesc: "<code>q</code> dòng là tổng từng hình chữ nhật con.",
        starterCode: "m, n, q = map(int, input().split())\nmat = [list(map(int, input().split())) for _ in range(m)]\n",
        tests: [
            { in: "3 3 2\n1 2 3\n4 5 6\n7 8 9\n0 0 1 1\n1 1 2 2", out: "12\n28" },
            { in: "2 3 1\n5 5 5\n5 5 5\n0 1 1 2", out: "20" }
        ]
    },
    {
        id: 80, title: "Tổng dãy con liên tiếp lớn nhất (Kadane)", difficulty: "Khó", topic: "Quy hoạch động cơ bản",
        desc: "Cho mảng <code>n</code> số nguyên (có thể chứa số âm). Tìm tổng lớn nhất của một dãy con liên tiếp khác rỗng bằng thuật toán Kadane <code>O(n)</code>.",
        inputDesc: "Dòng 1: <code>n</code>. Dòng 2: <code>n</code> số nguyên.",
        outputDesc: "Tổng lớn nhất tìm được.",
        starterCode: "n = int(input())\na = list(map(int, input().split()))\n",
        tests: [
            { in: "9\n-2 1 -3 4 -1 2 1 -5 4", out: "6" },
            { in: "4\n-5 -2 -9 -1", out: "-1" }
        ]
    },
    {
        id: 81, title: "Sàng nguyên tố Eratosthenes", difficulty: "Khó", topic: "Sàng số nguyên tố",
        desc: "Đếm xem có bao nhiêu số nguyên tố không vượt quá <code>n</code> (<code>n <= 10^6</code>). Hãy dùng thuật toán Sàng Eratosthenes để đạt tốc độ cao.",
        inputDesc: "Số nguyên dương <code>n</code> (1 <= n <= 1000000).",
        outputDesc: "Số lượng số nguyên tố <= n.",
        starterCode: "n = int(input())\n",
        tests: [
            { in: "10", out: "4" },
            { in: "100", out: "25" },
            { in: "100000", out: "9592" }
        ]
    },
    {
        id: 82, title: "Duyệt ma trận xoắn ốc", difficulty: "Khó", topic: "Mảng 2 chiều & 4 biên",
        desc: "Cho ma trận <code>m x n</code>. In ra tất cả các phần tử của ma trận theo thứ tự xoắn ốc chiều kim đồng hồ từ ngoài vào trong.",
        inputDesc: "Dòng 1: <code>m n</code>. <code>m</code> dòng tiếp theo mỗi dòng <code>n</code> số nguyên.",
        outputDesc: "Các phần tử trên một dòng theo thứ tự xoắn ốc.",
        starterCode: "m, n = map(int, input().split())\nmat = [list(map(int, input().split())) for _ in range(m)]\n",
        tests: [
            { in: "3 3\n1 2 3\n4 5 6\n7 8 9", out: "1 2 3 6 9 8 7 4 5" },
            { in: "3 4\n1 2 3 4\n5 6 7 8\n9 10 11 12", out: "1 2 3 4 8 12 11 10 9 5 6 7" }
        ]
    },
    {
        id: 83, title: "Xoay ma trận vuông 90 độ", difficulty: "Khó", topic: "Mảng 2 chiều",
        desc: "Cho ma trận vuông <code>n x n</code>. Xoay ma trận 90 độ theo chiều kim đồng hồ.",
        inputDesc: "Dòng 1: <code>n</code>. <code>n</code> dòng tiếp theo mỗi dòng <code>n</code> số.",
        outputDesc: "Ma trận sau khi xoay 90 độ.",
        starterCode: "n = int(input())\nmat = [list(map(int, input().split())) for _ in range(n)]\n",
        tests: [
            { in: "3\n1 2 3\n4 5 6\n7 8 9", out: "7 4 1\n8 5 2\n9 6 3" },
            { in: "2\n1 2\n3 4", out: "3 1\n4 2" }
        ]
    },
    {
        id: 84, title: "Nhân hai ma trận", difficulty: "Khó", topic: "Mảng 2 chiều & Đại số tuyến tính",
        desc: "Cho ma trận <code>A</code> kích thước <code>m x p</code> và ma trận <code>B</code> kích thước <code>p x n</code>. Tính ma trận tích <code>C = A * B</code> kích thước <code>m x n</code>.",
        inputDesc: "Dòng 1: <code>m p n</code>. Tiếp theo <code>m</code> dòng của ma trận A, sau đó <code>p</code> dòng của ma trận B.",
        outputDesc: "<code>m</code> dòng của ma trận kết quả C.",
        starterCode: "m, p, n = map(int, input().split())\nA = [list(map(int, input().split())) for _ in range(m)]\nB = [list(map(int, input().split())) for _ in range(p)]\n",
        tests: [
            { in: "2 3 2\n1 2 3\n4 5 6\n7 8\n9 10\n11 12", out: "58 64\n139 154" },
            { in: "2 2 2\n1 0\n0 1\n5 6\n7 8", out: "5 6\n7 8" }
        ]
    },
    {
        id: 85, title: "Đoạn con có tổng bằng K", difficulty: "Khó", topic: "Prefix Sum & Dictionary",
        desc: "Cho mảng <code>n</code> số nguyên (có cả số âm, dương, 0) và số nguyên <code>K</code>. Đếm số lượng dãy con liên tiếp có tổng đúng bằng <code>K</code>.",
        inputDesc: "Dòng 1: <code>n K</code>. Dòng 2: <code>n</code> số nguyên.",
        outputDesc: "Số lượng đoạn con liên tiếp có tổng bằng K.",
        starterCode: "n, k = map(int, input().split())\na = list(map(int, input().split()))\n",
        tests: [
            { in: "5 3\n1 2 3 -2 5", out: "2" },
            { in: "3 0\n0 0 0", out: "6" }
        ]
    },
    {
        id: 86, title: "Chuỗi con không lặp ký tự dài nhất", difficulty: "Khó", topic: "Cửa sổ trượt (Sliding Window)",
        desc: "Cho chuỗi <code>S</code>. Tìm độ dài của chuỗi con liên tiếp dài nhất không chứa bất kỳ ký tự nào lặp lại.",
        inputDesc: "Chuỗi ký tự <code>S</code>.",
        outputDesc: "Độ dài lớn nhất tìm được.",
        starterCode: "s = input().strip()\n",
        tests: [
            { in: "abcabcbb", out: "3" },
            { in: "bbbbb", out: "1" },
            { in: "pwwkew", out: "3" }
        ]
    },
    {
        id: 87, title: "Đoạn con dài nhất có tổng <= K", difficulty: "Khó", topic: "Cửa sổ trượt (Sliding Window)",
        desc: "Cho mảng <code>n</code> số nguyên dương và số nguyên dương <code>K</code>. Tìm độ dài lớn nhất của một đoạn con liên tiếp có tổng các phần tử không vượt quá <code>K</code>.",
        inputDesc: "Dòng 1: <code>n K</code>. Dòng 2: <code>n</code> số nguyên dương.",
        outputDesc: "Độ dài lớn nhất (0 nếu không có).",
        starterCode: "n, k = map(int, input().split())\na = list(map(int, input().split()))\n",
        tests: [
            { in: "6 8\n3 1 2 7 4 2", out: "3" },
            { in: "4 2\n5 6 7 8", out: "0" }
        ]
    },
    {
        id: 88, title: "Tích của mảng ngoại trừ chính nó", difficulty: "Khó", topic: "Mảng tiền tố & hậu tố",
        desc: "Cho mảng <code>n</code> số nguyên. Tạo mảng <code>res</code> sao cho <code>res[i]</code> bằng tích của tất cả các phần tử trong mảng trừ <code>a[i]</code> (không dùng phép chia).",
        inputDesc: "Dòng 1: <code>n</code>. Dòng 2: <code>n</code> số nguyên.",
        outputDesc: "Mảng <code>res</code> trên một dòng.",
        starterCode: "n = int(input())\na = list(map(int, input().split()))\n",
        tests: [
            { in: "4\n1 2 3 4", out: "24 12 8 6" },
            { in: "5\n-1 1 0 -3 3", out: "0 0 9 0 0" }
        ]
    },
    {
        id: 89, title: "Hứng nước mưa (Trapping Rain Water)", difficulty: "Khó", topic: "Hai con trỏ (Two Pointers)",
        desc: "Cho <code>n</code> cột có chiều cao không âm biểu diễn bản đồ độ cao. Tính lượng nước mưa tối đa có thể đọng lại giữa các cột sau khi mưa.",
        inputDesc: "Dòng 1: <code>n</code>. Dòng 2: <code>n</code> số nguyên không âm.",
        outputDesc: "Tổng đơn vị nước đọng lại.",
        starterCode: "n = int(input())\nh = list(map(int, input().split()))\n",
        tests: [
            { in: "12\n0 1 0 2 1 0 1 3 2 1 2 1", out: "6" },
            { in: "6\n4 2 0 3 2 5", out: "9" }
        ]
    },
    {
        id: 90, title: "Bình chứa nhiều nước nhất", difficulty: "Khó", topic: "Hai con trỏ (Two Pointers)",
        desc: "Cho mảng <code>h</code> gồm <code>n</code> đường thẳng đứng. Tìm hai đường thẳng cùng với trục hoành tạo thành thùng chứa được nhiều nước nhất.",
        inputDesc: "Dòng 1: <code>n</code>. Dòng 2: <code>n</code> số nguyên dương.",
        outputDesc: "Diện tích nước lớn nhất.",
        starterCode: "n = int(input())\nh = list(map(int, input().split()))\n",
        tests: [
            { in: "9\n1 8 6 2 5 4 8 3 7", out: "49" },
            { in: "2\n1 1", out: "1" }
        ]
    },
    {
        id: 91, title: "Bộ ba có tổng bằng 0 (3Sum)", difficulty: "Khó", topic: "Sắp xếp & Hai con trỏ",
        desc: "Đếm số bộ ba giá trị phân biệt <code>(a, b, c)</code> trích ra từ mảng sao cho <code>a + b + c == 0</code>.",
        inputDesc: "Dòng 1: <code>n</code>. Dòng 2: <code>n</code> số nguyên.",
        outputDesc: "Số lượng bộ ba giá trị phân biệt.",
        starterCode: "n = int(input())\na = list(map(int, input().split()))\n",
        tests: [
            { in: "6\n-1 0 1 2 -1 -4", out: "2" },
            { in: "3\n0 0 0", out: "1" },
            { in: "3\n1 2 3", out: "0" }
        ]
    },
    {
        id: 92, title: "Kiểm tra ngoặc đa loại", difficulty: "Khó", topic: "Ngăn xếp (Stack)",
        desc: "Kiểm tra chuỗi gồm 3 loại ngoặc <code>(), [], {}</code> có hợp lệ hay không.",
        inputDesc: "Chuỗi ngoặc <code>S</code>.",
        outputDesc: "In <code>YES</code> hoặc <code>NO</code>.",
        starterCode: "s = input().strip()\n",
        tests: [
            { in: "{[()]}", out: "YES" },
            { in: "([)]", out: "NO" },
            { in: "(([]){})", out: "YES" }
        ]
    },
    {
        id: 93, title: "Lũy thừa nhị phân (a^b mod 10^9+7)", difficulty: "Khó", topic: "Chia để trị & Vòng lặp while",
        desc: "Tính <code>(a^b) % 1000000007</code> với <code>a, b</code> rất lớn bằng thuật toán bình phương và nhân (<code>while b > 0</code>).",
        inputDesc: "Hai số nguyên không âm <code>a, b</code> (0 <= a, b <= 10^15).",
        outputDesc: "Kết quả phép chia dư.",
        starterCode: "a, b = map(int, input().split())\nMOD = 1000000007\n",
        tests: [
            { in: "2 10", out: "1024" },
            { in: "3 1000000000000", out: "287018294" },
            { in: "5 0", out: "1" }
        ]
    },
    {
        id: 94, title: "Đếm số đảo trong ma trận nhị phân", difficulty: "Khó", topic: "Ma trận & Loang (BFS/DFS)",
        desc: "Cho ma trận <code>m x n</code> gồm các số <code>0</code> (nước) và <code>1</code> (đất). Các ô số <code>1</code> kề nhau theo 4 hướng (trên, dưới, trái, phải) tạo thành một hòn đảo. Đếm số hòn đảo.",
        inputDesc: "Dòng 1: <code>m n</code>. <code>m</code> dòng tiếp theo mỗi dòng <code>n</code> số (0 hoặc 1).",
        outputDesc: "Số lượng hòn đảo.",
        starterCode: "m, n = map(int, input().split())\ngrid = [list(map(int, input().split())) for _ in range(m)]\n",
        tests: [
            { in: "4 5\n1 1 0 0 0\n1 1 0 0 0\n0 0 1 0 0\n0 0 0 1 1", out: "3" },
            { in: "2 2\n1 1\n1 1", out: "1" }
        ]
    },
    {
        id: 95, title: "Gộp các khoảng giao nhau (Merge Intervals)", difficulty: "Khó", topic: "Sắp xếp & Khoảng đoạn",
        desc: "Cho <code>n</code> đoạn thẳng <code>[start, end]</code>. Gộp tất cả các đoạn giao nhau và in ra các đoạn rời nhau sau khi gộp theo thứ tự tăng dần.",
        inputDesc: "Dòng 1: <code>n</code>. <code>n</code> dòng tiếp theo mỗi dòng <code>start end</code>.",
        outputDesc: "Mỗi dòng in <code>start end</code> của từng đoạn sau khi gộp.",
        starterCode: "n = int(input())\nintervals = [list(map(int, input().split())) for _ in range(n)]\n",
        tests: [
            { in: "4\n1 3\n2 6\n8 10\n15 18", out: "1 6\n8 10\n15 18" },
            { in: "2\n1 4\n4 5", out: "1 5" }
        ]
    },
    {
        id: 96, title: "Dãy số nguyên tiếp dài nhất (Longest Consecutive)", difficulty: "Khó", topic: "Set & Tối ưu O(n)",
        desc: "Cho mảng <code>n</code> số nguyên chưa sắp xếp. Tìm độ dài của chuỗi các số nguyên liên tiếp dài nhất (ví dụ <code>1, 2, 3, 4</code> có độ dài 4) trong độ phức tạp <code>O(n)</code>.",
        inputDesc: "Dòng 1: <code>n</code>. Dòng 2: <code>n</code> số nguyên.",
        outputDesc: "Độ dài dãy liên tiếp dài nhất.",
        starterCode: "n = int(input())\na = list(map(int, input().split()))\n",
        tests: [
            { in: "6\n100 4 200 1 3 2", out: "4" },
            { in: "10\n0 3 7 2 5 8 4 6 0 1", out: "9" }
        ]
    },
    {
        id: 97, title: "Cập nhật đoạn bằng Mảng hiệu (Difference Array)", difficulty: "Khó", topic: "Mảng hiệu (Difference Array)",
        desc: "Cho mảng <code>n</code> phần tử ban đầu đều bằng <code>0</code>. Thực hiện <code>q</code> thao tác, mỗi thao tác tăng tất cả phần tử từ vị trí <code>L</code> đến <code>R</code> lên <code>val</code> đơn vị. In mảng cuối cùng.",
        inputDesc: "Dòng 1: <code>n q</code>. <code>q</code> dòng tiếp theo mỗi dòng <code>L R val</code> (chỉ số từ 0).",
        outputDesc: "<code>n</code> số nguyên của mảng sau q thao tác.",
        starterCode: "n, q = map(int, input().split())\n",
        tests: [
            { in: "5 3\n1 3 2\n2 4 3\n0 2 -2", out: "-2 0 3 5 3" },
            { in: "4 1\n0 3 10", out: "10 10 10 10" }
        ]
    },
    {
        id: 98, title: "Phần tử lớn hơn tiếp theo (Next Greater Element)", difficulty: "Khó", topic: "Ngăn xếp đơn điệu (Monotonic Stack)",
        desc: "Với mỗi phần tử trong mảng <code>n</code> số nguyên, tìm phần tử đầu tiên nằm bên phải nó và lớn hơn nó. Nếu không có in <code>-1</code>.",
        inputDesc: "Dòng 1: <code>n</code>. Dòng 2: <code>n</code> số nguyên.",
        outputDesc: "<code>n</code> số nguyên là kết quả tương ứng.",
        starterCode: "n = int(input())\na = list(map(int, input().split()))\n",
        tests: [
            { in: "4\n4 5 2 25", out: "5 25 25 -1" },
            { in: "4\n13 7 6 12", out: "-1 12 12 -1" }
        ]
    },
    {
        id: 99, title: "Tìm kiếm trong ma trận đã sắp xếp", difficulty: "Khó", topic: "Mảng 2 chiều & Hai con trỏ",
        desc: "Cho ma trận <code>m x n</code> mà mỗi hàng tăng dần từ trái sang phải và mỗi cột tăng dần từ trên xuống dưới. Kiểm tra số <code>target</code> có tồn tại trong ma trận không trong thời gian <code>O(m + n)</code>.",
        inputDesc: "Dòng 1: <code>m n target</code>. <code>m</code> dòng tiếp theo là ma trận.",
        outputDesc: "In <code>YES</code> hoặc <code>NO</code>.",
        starterCode: "m, n, target = map(int, input().split())\nmat = [list(map(int, input().split())) for _ in range(m)]\n",
        tests: [
            { in: "4 4 14\n1 4 7 11\n2 5 8 12\n3 6 9 16\n10 13 14 17", out: "YES" },
            { in: "3 3 20\n1 3 5\n2 4 6\n7 8 9", out: "NO" }
        ]
    },
    {
        id: 100, title: "Trò chơi nhảy bậc (Jump Game)", difficulty: "Khó", topic: "Thuật toán tham lam (Greedy)",
        desc: "Bạn đứng ở vị trí <code>0</code> của mảng <code>n</code> số nguyên không âm. Giá trị <code>a[i]</code> cho biết độ dài bước nhảy tối đa từ vị trí <code>i</code>. Tìm số bước nhảy ít nhất để đến được vị trí cuối cùng <code>n - 1</code> (đảm bảo luôn đến được).",
        inputDesc: "Dòng 1: <code>n</code>. Dòng 2: <code>n</code> số nguyên không âm.",
        outputDesc: "Số bước nhảy tối thiểu.",
        starterCode: "n = int(input())\na = list(map(int, input().split()))\n",
        tests: [
            { in: "5\n2 3 1 1 4", out: "2" },
            { in: "5\n2 3 0 1 4", out: "2" },
            { in: "1\n0", out: "0" }
        ]
    }
];