var products = []; 

function createProduct() {
    // Nếu chưa có dữ liệu trong máy, mới lấy danh sách này
    if (localStorage.getItem('products') == null) {
        products = [
/* ===== 1–15: CHĂM SÓC DA MẶT ===== */
{id:1,title:"Kem chống nắng Anessa",category:"Chăm sóc da mặt",img:"./assets/img/sp1.png",price:350000,discount:15,rating:4.9,sold:3200,variants: [
        { label: "Tuýp 60ml", addPrice: 0 },      // Giá không đổi
        { label: "Tuýp 90ml", addPrice: 150000 }, // Cộng thêm 150k
        { label: "Dạng xịt", addPrice: 50000 }     // Cộng thêm 50k
    ],description:"Chống nắng mạnh, không nhờn."},
{id:2,title:"Serum The Ordinary",category:"Chăm sóc da mặt",img:"./assets/img/sp2.png",price:250000,discount:50,rating:4.8,sold:2800,description:"Giảm mụn, kiềm dầu."},
{id:3,title:"Mask ngủ Laneige",category:"Chăm sóc da mặt",img:"./assets/img/sp3.png",price:450000,discount:50,rating:4.9,sold:1500,description:"Cấp ẩm sâu qua đêm."},
{id:4,title:"Sữa rửa mặt Cetaphil",category:"Chăm sóc da mặt",img:"./assets/img/sp4.png",price:200000,discount:50,rating:4.8,sold:4100,description:"Dịu nhẹ cho da."},
{id:5,title:"Tẩy trang Bioderma",category:"Chăm sóc da mặt",img:"./assets/img/sp5.png",price:300000,discount:12,rating:4.9,sold:3600,description:"Làm sạch sâu."},
{id:6,title:"Kem dưỡng La Roche",category:"Chăm sóc da mặt",img:"./assets/img/sp6.png",price:400000,discount:18,rating:4.9,sold:2100,description:"Phục hồi da."},
{id:7,title:"BHA Paula Choice",category:"Chăm sóc da mặt",img:"./assets/img/sp7.png",price:800000,discount:25,rating:4.9,sold:1700,description:"Giảm mụn hiệu quả."},
{id:8,title:"Phấn Innisfree",category:"Chăm sóc da mặt",img:"./assets/img/sp8.png",price:150000,discount:10,rating:4.7,sold:5000,description:"Kiềm dầu tốt."},
{id:9,title:"Lotion Hada Labo",category:"Chăm sóc da mặt",img:"./assets/img/sp9.png",price:180000,discount:8,rating:4.8,sold:2900,description:"Cấp ẩm HA."},
{id:10,title:"Nước Tẩy Trang Micellar Làm Sạch Sâu 400ml",category:"Chăm sóc da mặt",img:"../assets/img/SP2.1.jpg",price:250000,discount:30,rating:4.5,sold:850,description:"Làm sạch sâu bụi bẩn và lớp trang điểm mà không gây khô da."},

    {
        id: 113,
        title: "Mặt Nạ Giấy Dưỡng Ẩm Chiết Xuất Tràm Trà",
        category: "Chăm sóc da mặt",
        img: "./assets/img/SP3.jpg",
        price: 30000,
        discount: 50,
        rating: 4.2,
        sold: 3000,
        description: "Dưỡng ẩm, hỗ trợ làm dịu da mụn với chiết xuất tràm trà."
    },
    {
        id: 114,
        title: "Kem Chống Nắng SPF50+ Bảo Vệ Da Toàn Diện",
        category: "Chăm sóc da mặt",
        img: "./assets/img/SP4.JPG",
        price: 320000,
        discount: 15,
        rating: 4.8,
        sold: 1500,
        description: "Chống nắng phổ rộng, bảo vệ da khỏi tia UV gây hại."
    },
    {
        id: 102,
        title: "Kem Chống Nắng Kiểm Soát Nhờn Anthelios XL",
        category: "Chăm sóc da mặt",
        img: "./assets/img/uu dai 2.jpg",
        price: 999000,
        discount: 20,
        rating: 4.6,
        sold: 2100,
        description: "Kiểm soát bóng nhờn vượt trội, phù hợp cho da dầu."
    },
    {
        id: 103,
        title: "Kem Dưỡng Ẩm Vitamin C Dry Touch Cream",
        category: "Chăm sóc da mặt",
        img: "./assets/img/uu dai 3.jpg",
        price: 259000,
        discount: 25,
        rating: 4.0,
        sold: 320,
        description: "Làm sáng da và cấp ẩm với Vitamin C."
    },
    {
        id: 131,
        title: "Mặt Nạ Dưỡng Sáng Da Colorkey Luminous Facial Mask",
        category: "Chăm sóc da mặt",
        img: "./assets/img/banchay.jpg",
        price: 15000,
        discount: 33,
        rating: 4.0,
        sold: 150000,
        description: "Dưỡng sáng da chuyên sâu, giúp da rạng rỡ."
    },
    {id: 132,title: "Mặt Nạ Dưỡng Da Mediheal Essential Mask 24ml", category: "Chăm sóc da mặt",img: "./assets/img/banchay 2.1.jpg",price: 35000,discount: 35,rating: 4.3,sold: 26000,description: "Cung cấp dưỡng chất thiết yếu giúp phục hồi da."},
    {id: 135,title: "Mặt Nạ Vitamin Banobagi Jelly Mask", category: "Chăm sóc da mặt",img: "./assets/img/bano.jpg",price: 25000,discount: 28,rating: 4.5,sold: 12000,description: "Bổ sung vitamin cho làn da căng mọng."},

/* ===== 16–30: TRANG ĐIỂM ===== */
{id:16,title:"Kem nền Maybelline",category:"Trang điểm",img:"./assets/img/sp16.png",price:220000,discount:15,rating:4.8,sold:4200,hasGift: true,description:"Che phủ tốt."},
{id:17,title:"Son Black Rouge",category:"Trang điểm",img:"./assets/img/sp17.png",price:150000,discount:70,rating:4.8,sold:5100, hasGift: true,description:"Son lì đẹp."},
{id:18,title:"Son Romand",category:"Trang điểm",img:"./assets/img/sp18.png",price:170000,discount:12,rating:4.9,sold:4800,hasGift: true,description:"Tint bóng."},
{id:19,title:"Cushion Clio",category:"Trang điểm",img:"./assets/img/sp19.png",price:450000,discount:20,rating:4.9,sold:2200,description:"Nền mịn."},
{id:20,title:"Mascara JUDYDOLL",category:"Trang điểm",img:"./assets/img/sp20.png",price:200000,discount:67,rating:4.8,sold:3100,description:"Dày mi."},
{id:21,title:"Son Dưỡng Môi Cấp Ẩm Chuyên Sâu 24h",category:"Trang điểm",img:"./assets/img/sp21.png",price:160000,discount:10,rating:4.7,sold:4000,description:"Tint nhẹ."},
{id:22,title:"Son Etude",category:"Trang điểm",img:"./assets/img/sp22.png",price:140000,discount:80,rating:4.7,sold:3500,hasGift: true,description:"Mềm môi."},
{id:23,title:"Son 3CE",category:"Trang điểm",img:"./assets/img/sp23.png",price:300000,discount:15,rating:4.9,sold:2000,hasGift: true,description:"Cao cấp."},
{id:24,title:"Phấn phủ Lemonade",category:"Trang điểm",img:"./assets/img/sp24.png",price:250000,discount:10,rating:4.8,hasGift: true,sold:2700,description:"Kiềm dầu."},
{id:25,title:"Highlight JUDYDOLL",category:"Trang điểm",img:"./assets/img/sp25.png",price:280000,discount:12,rating:4.8,sold:1900,hasGift: true,description:"Bắt sáng."},
{id:26,title:"Phấn mắt Romand",category:"Trang điểm",img:"./assets/img/sp26.png",price:300000,discount:15,rating:4.8,sold:2100,hasGift: true,description:"Lên màu chuẩn."},
{id:27,title:"Kem lót JUDYDOLL",category:"Trang điểm",img:"./assets/img/sp27.png",price:250000,discount:10,rating:4.7,sold:2300,hasGift: true,description:"Mịn da."},
{id:28,title:"Xịt khóa makeup CARSLAN",category:"Trang điểm",img:"./assets/img/sp28.png",price:300000,discount:12,rating:4.8,sold:1800,description:"Giữ lớp nền."},
{id:29,title:"Kẻ mắt JUDYDOLL",category:"Trang điểm",img:"./assets/img/sp29.png",price:120000,discount:5,rating:4.7,sold:4200,hasGift: true,description:"Dễ vẽ."},
{id:30,title:"Phấn má 3CE",category:"Trang điểm",img:"./assets/img/sp30.png",price:200000,discount:10,rating:4.8,sold:2600,hasGift: true,description:"Má hồng tự nhiên."},

{id:31,title:"Dầu gội TRESemmé",category:"Chăm sóc tóc",img:"./assets/img/sp31.png",price:180000,discount:10,rating:4.7,sold:3800,description:"Sạch tóc."},
{id:32,title:"Dove dưỡng tóc",category:"Chăm sóc tóc",img:"./assets/img/sp32.png",price:150000,discount:85,rating:4.7,sold:3600,description:"Mềm tóc."},
{id:33,title:"Dầu xả PANTENE",category:"Chăm sóc tóc",img:"./assets/img/sp33.png",price:180000,discount:80,rating:4.7,sold:2500,description:"Mềm tóc."},
{id:34,title:"Xịt tạo kiểu",category:"Chăm sóc tóc",img:"./assets/img/sp34.png",price:200000,discount:10,rating:4.7,sold:2000,description:"Giữ nếp lâu."},

{id:35,title:"Lotion Vaseline",category:"Chăm sóc cơ thể",img:"./assets/img/sp35.png",price:150000,discount:50,rating:4.8,sold:4200,description:"Dưỡng trắng."},
{id:36,title:"Sữa tắm Dove",category:"Chăm sóc cơ thể",img:"./assets/img/sp36.png",price:180000,discount:50,rating:4.8,sold:3900,description:"Dịu nhẹ."},
{id:37,title:"Lotion Nivea",category:"Chăm sóc cơ thể",img:"./assets/img/sp37.png",price:170000,discount:60,rating:4.7,sold:3100,description:"Dưỡng ẩm."},
{id:38,title:"Tẩy da chết St Ives",category:"Chăm sóc cơ thể",img:"./assets/img/sp38.png",price:200000,discount:12,rating:4.8,sold:2800,description:"Sáng da."},
{id:39,title:"Xịt thơm VS",category:"Chăm sóc cơ thể",img:"./assets/img/sp39.png",price:300000,discount:15,rating:4.8,sold:2600,description:"Thơm lâu."},
{id:40,title:"Body mist",category:"Chăm sóc cơ thể",img:"./assets/img/sp40.png",price:250000,discount:10,rating:4.7,sold:2300,description:"Mùi nhẹ."},

{id:41,title:"Dior Sauvage",category:"Nước hoa",img:"./assets/img/sp41.png",price:2500000,discount:50,rating:4.9,sold:1200,description:"Mùi nam tính."},
{id:42,title:"Chanel Coco",category:"Nước hoa",img:"./assets/img/sp42.png",price:2800000,discount:18,rating:4.9,sold:900,hasGift: true,description:"Sang trọng."},
{id:43,title:"YSL Libre",category:"Nước hoa",img:"./assets/img/sp43.png",price:2600000,discount:50,rating:4.9,sold:1000,hasGift: true,description:"Quyến rũ."},
{id:44,title:"Gucci Bloom",category:"Nước hoa",img:"./assets/img/sp44.png",price:2400000,discount:15,rating:4.8,sold:800,description:"Hoa cỏ."},
{id:45,title:"Versace Bright",category:"Nước hoa",img:"./assets/img/sp45.png",price:2300000,discount:15,rating:4.8,sold:850,description:"Tươi mát."},
{id:46,title:"Mút trang điểm",category:"Dụng cụ & phụ kiện làm đẹp",img:"./assets/img/sp46.png",price:80000,discount:5,rating:4.7,sold:5000,description:"Tán nền."},
{id:47,title:"Cọ trang điểm",category:"Dụng cụ & phụ kiện làm đẹp",img:"./assets/img/sp47.png",price:150000,discount:50,rating:4.8,sold:4200,description:"Trang điểm."},
    {
        id: 201,
        title: "Dầu Gội Bưởi Phục Hồi Tóc",
        category: "Chăm sóc tóc",
        img: "./assets/img/toc1.jpg",
        price: 150000,
        discount: 10,
        rating: 4.5,
        sold: 800,
        description: "Giúp tóc chắc khỏe, giảm gãy rụng hiệu quả."
    },
    {
        id: 301,
        title: "Nước Hoa Nữ Bloom Eau de Parfum",
        category: "Nước hoa",
        img: "./assets/img/nuochoa1.jpg",
        price: 1200000,
        discount: 5,
        rating: 4.9,
        sold: 150,
        description: "Hương thơm ngọt ngào, sang trọng và quý phái."
    }, 
    {
        id: 36,
        title: "Sữa Tắm Guardian Hương Hoa Anh Đào 1000ml",
        category: "Chăm sóc cơ thể",
        img: "./assets/img/SP1.1.JPG",
        price: 180000,
        discount: 25,
        rating: 5.0,
        sold: 1200,
        description: "Làm sạch dịu nhẹ và lưu hương hoa anh đào quyến rũ."
    },
    {
        id: 101,
        title: "Viên Uống Tinh Dầu Hoa Anh Thảo Blackmores",
        category: "Chăm sóc cơ thể",
        img: "./assets/img/uu dai 1.jpg",
        price: 969000,
        discount: 20,
        rating: 5.0,
        sold: 500,
        description: "Hỗ trợ nội tiết tố và duy trì độ ẩm cho làn da khỏe mạnh."
    },
    {
        id: 104,
        title: "Nước Uống Collagen Dipeptide Sáng Da",
        category: "Chăm sóc cơ thể",
        img: "./assets/img/uu dai4.jpg",
        price: 799000,
        discount: 20,
        rating: 5.0,
        sold: 310,
        description: "Bổ sung collagen giúp da săn chắc và mờ thâm nám."
    },
    {
        id: 105,
        title: "Chì Kẻ Mày Want It Got It 2g+2ml",
        category: "Trang điểm",
        img: "./assets/img/uu dai 5.jpg",
        price: 299000,
        discount: 15,
        rating: 5.0,
        sold: 120,
        description: "Thiết kế 2 đầu tiện lợi, giúp chân mày sắc nét và bền màu."
    },
    {
        id: 115,
        title: "Son Dưỡng Môi Cấp Ẩm Chuyên Sâu 24h",
        category: "Trang điểm",
        img: "./assets/img/SP5.JPG",
        price: 85000,
        discount: 20,
        rating: 4.7,
        sold: 560,
        description: "Dưỡng môi mềm mịn, ngăn ngừa khô nứt suốt ngày dài."
    }

];
localStorage.setItem('products', JSON.stringify(products));
    } else {
        // Nếu máy đã có dữ liệu rồi thì lấy ra dùng
        products = JSON.parse(localStorage.getItem('products'));
    }
}
// Create admin account 
function createAdminAccount() {
    let accounts = localStorage.getItem("accounts");
    if (!accounts) {
        accounts = [];
        accounts.push({
            fullname: "abc",
            phone: "11223344",
            password: "123456",
            address: '',
            email: '',
            status: 1,
            join: new Date(),
            cart: [],
            userType: 1
        })
        accounts.push({
            fullname: "aaa",
            phone: "0123456789",
            password: "123456",
            address: '',
            email: '',
            status: 1,
            join: new Date(),
            cart: [],
            userType: 1
        })
        localStorage.setItem('accounts', JSON.stringify(accounts));
    }
}

    createProduct();
    createAdminAccount();

const listSP = window.allProducts || JSON.parse(localStorage.getItem('products')) || [];