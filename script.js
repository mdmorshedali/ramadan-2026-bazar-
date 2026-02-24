const products = [
    {
        id: 1,
        serial: 1,
        nameBn: "ট্যাং ম্যাঙ্গো ড্রিংক পাওডার",
        nameEn: "Tang Powder Drink Mango",
        quantity: "৫০০ গ্রাম (BIB)",
        price: 410,
        priceText: "৳৪১০",
        originalPrice: 425,
        category: "ড্রিংকস",
        shopnoLink: "https://www.shwapno.com/tang-powder-drink-mango-500g-bib",
        image: "https://d2t8nl1y0ie1km.cloudfront.net/images/6952636638648239adbc7238_Tang-Powder-Drink-Mango-500g-BIB_1.webp",
        hasOffer: true
    },
    {
        id: 2,
        serial: 2,
        nameBn: "রাঁধুনি হালিম মিক্স",
        nameEn: "Radhuni Haleem Mix",
        quantity: "২০০ গ্রাম",
        price: 60,
        priceText: "৳৬০",
        originalPrice: 70,
        category: "মসলা",
        shopnoLink: "https://www.shwapno.com/radhuni-haleem-mix-200gm",
        image: "https://d2t8nl1y0ie1km.cloudfront.net/images/thumbs/65fa95b2115075f231ecc8f6_Radhuni-Haleem-Mix-200gm_1.webp",
        hasOffer: true
    },
    {
        id: 3,
        serial: 3,
        nameBn: "রাঁধুনি ক্ষীর মিক্স",
        nameEn: "Radhuni Kheer Mix",
        quantity: "১৫০ গ্রাম",
        price: 70,
        priceText: "৳৭০",
        category: "মসলা",
        shopnoLink: "https://www.shwapno.com/radhuni-kheer-mix-150gm",
        image: "https://d2t8nl1y0ie1km.cloudfront.net/images/thumbs/67dfa1732d40def2c1b7372d_Radhuni-Kheer-Mix-150gm_1.webp",
        hasOffer: false
    },
    {
        id: 4,
        serial: 4,
        nameBn: "রাঁধুনি ম্যাঙ্গো ফালুদা মিক্স",
        nameEn: "Radhuni Mango Falooda Mix",
        quantity: "২৫০ গ্রাম",
        price: 120,
        priceText: "৳১২০",
        category: "মসলা",
        shopnoLink: "https://www.shwapno.com/radhuni-mango-falooda-mix-250gm-2",
        image: "https://d2t8nl1y0ie1km.cloudfront.net/images/thumbs/67dfa1772d40def2c1b73742_Radhuni-Mango-Falooda-Mix-250gm_1.webp",
        hasOffer: false
    },
    {
        id: 5,
        serial: 5,
        nameBn: "পুষ্টি সয়াবিন তেল",
        nameEn: "Pusti Soyabean Oil",
        quantity: "১ লিটার",
        price: 195,
        priceText: "৳১৯৫",
        category: "তেল",
        shopnoLink: "https://www.shwapno.com/pusti-soyabean-oil-1liter",
        image: "https://d2t8nl1y0ie1km.cloudfront.net/images/thumbs/66813511f077212bd74ef34b_Pusti-Soyabean-Oil-1L_1.webp",
        hasOffer: false
    },
    {
        id: 6,
        serial: 6,
        nameBn: "অকিজ এসেনশিয়াল প্রিমিয়াম বসুন্ধরা চাল",
        nameEn: "Akij Essential Premium Basmati",
        quantity: "১ কেজি",
        price: 480,
        priceText: "৳৪৮০",
        category: "চাল",
        shopnoLink: "https://www.shwapno.com/akij-essential-premium-basmati-1-kg",
        image: "https://d2t8nl1y0ie1km.cloudfront.net/images/6926aee5c17ff57800d9919b_Akij-Essential-Premium-Basmati-1kg_1.webp",
        hasOffer: false
    },
    {
        id: 7,
        serial: 7,
        nameBn: "পুষ্টি আটা",
        nameEn: "Pusti Atta",
        quantity: "২ কেজি",
        price: 105,
        priceText: "৳১০৫",
        originalPrice: 130,
        category: "আটা",
        shopnoLink: "https://www.shwapno.com/pusti-atta-2kg",
        image: "https://d2t8nl1y0ie1km.cloudfront.net/images/thumbs/65fa94e5115075f231ec53bc_Pusti-Atta-2Kg_1.webp",
        hasOffer: true
    },
    {
        id: 8,
        serial: 8,
        nameBn: "ফ্রেশ রিফাইন্ড সুগার",
        nameEn: "Fresh Refined Sugar",
        quantity: "১ কেজি",
        price: 105,
        priceText: "৳১০৫",
        category: "চিনি",
        shopnoLink: "https://www.shwapno.com/fresh-refined-sugar-1kg",
        image: "https://d2t8nl1y0ie1km.cloudfront.net/images/thumbs/65fa94db115075f231ec4fb1_Fresh-Refined-Sugar-1Kg_1.webp",
        hasOffer: false
    },
    {
        id: 9,
        serial: 9,
        nameBn: "ডুডলস চিকেন কারি নুডলস",
        nameEn: "Doodles Chicken Curry Noodles",
        quantity: "৫৭৬(±)৮০ গ্রাম",
        price: 170,
        priceText: "৳১৭০",
        category: "নুডলস",
        shopnoLink: "https://www.shwapno.com/doodles-chicken-curry-noodles-496gm",
        image: "https://d2t8nl1y0ie1km.cloudfront.net/images/thumbs/65fa9671d61902ef2307b177_Doodles-Chicken-Curry-Noodles-496gm_1.webp",
        hasOffer: false
    },
    {
        id: 10,
        serial: 10,
        nameBn: "ইফাদ ছোলা বুট",
        nameEn: "Ifad Chickpeas (Chola Boot)",
        quantity: "১ কেজি",
        price: 125,
        priceText: "৳১২৫",
        originalPrice: 135,
        category: "ডাল",
        shopnoLink: "https://www.shwapno.com/ifad-chickpeas-chola-boot-1-kg",
        image: "https://d2t8nl1y0ie1km.cloudfront.net/images/thumbs/6819e54c4627ed704a3a1e21_Ifad-Chickpeas-Chola-Boot-1kg_1.webp",
        hasOffer: true
    },
    {
        id: 11,
        serial: 11,
        nameBn: "কিশোয়ান লাচ্ছা সেমাই",
        nameEn: "Kishwan Lashcha Shemai",
        quantity: "২০০ গ্রাম",
        price: 50,
        priceText: "৳৫০",
        category: "সেমাই",
        shopnoLink: "https://www.shwapno.com/kishwan-lashcha-shemai-200gm",
        image: "https://d2t8nl1y0ie1km.cloudfront.net/images/thumbs/65fa967ed61902ef2307b29c_Kishwan-Lashcha-Shemai-200gm_1.webp",
        hasOffer: false
    },
    {
        id: 12,
        serial: 12,
        nameBn: "এসিআই পিওর মসুর ডাল",
        nameEn: "ACI Pure Moshur Dal",
        quantity: "১ কেজি",
        price: 185,
        priceText: "৳১৮৫",
        category: "ডাল",
        shopnoLink: "https://www.shwapno.com/aci-pure-moshur-dal-1kg",
        image: "https://d2t8nl1y0ie1km.cloudfront.net/images/thumbs/65fa94e7115075f231ec5570_ACI-Pure-Moshur-Dal-1kg_1.webp",
        hasOffer: false
    },
    {
        id: 13,
        serial: 13,
        nameBn: "ম্যাগি ২ মিনিট নুডলস মাসালা ফ্যামিলি ফান প্যাক",
        nameEn: "Maggi 2 Minute Noodles Masala Family Fun Pack",
        quantity: "৯৯২ গ্রাম (১৬ পিস প্যাক)",
        price: 340,
        priceText: "৳৩৪০",
        category: "নুডলস",
        shopnoLink: "https://www.shwapno.com/maggi-masala-family-fun-pack-992gm",
        image: "https://d2t8nl1y0ie1km.cloudfront.net/images/thumbs/68621989e770f12a7ec0a1e8_Maggi-2-Minute-Noodles-Masala-Family-Fun-Pack-992gm-16Pcs-Pack_1.webp",
        hasOffer: false
    },
    {
        id: 15,
        serial: 14,
        nameBn: "রাঁধুনি কাচ্চি বিরিয়ানি মসলা",
        nameEn: "Radhuni Kachchi Biryani Masala",
        quantity: "৪০ গ্রাম",
        price: 70,
        priceText: "৳৭০",
        category: "মসলা",
        shopnoLink: "https://www.shwapno.com/radhuni-kachchi-biryani-masala-40gm-2",
        image: "https://d2t8nl1y0ie1km.cloudfront.net/images/thumbs/65fa9606115075f231eccd4b_Radhuni-Kachchi-Biryani-Masala-40gm_1.webp",
        hasOffer: false
    },
    {
        id: 16,
        serial: 15,
        nameBn: "ডেকো পাস্তা",
        nameEn: "Dekko Pasta",
        quantity: "২০০ গ্রাম",
        price: 60,
        priceText: "৳৬০",
        category: "পাস্তা",
        shopnoLink: "https://www.shwapno.com/dekko-pasta-200gm",
        image: "https://d2t8nl1y0ie1km.cloudfront.net/images/thumbs/65fa96f3115075f231eccf04_Dekko-Pasta-200gm_1.webp",
        hasOffer: false
    },
    {
        id: 17,
        serial: 16,
        nameBn: "মার্কস ইনস্ট্যান্ট ফুল ক্রিম মিল্ক পাউডার",
        nameEn: "Marks Instant Full Cream Milk Powder",
        quantity: "২০০ গ্রাম",
        price: 205,
        priceText: "৳২০৫",
        category: "দুধ",
        shopnoLink: "https://www.shwapno.com/marks-instant-full-cream-milk-powder-200gm",
        image: "https://d2t8nl1y0ie1km.cloudfront.net/images/68f60966974218ccf6c62f5d_Marks-Instant-Full-Cream-Milk-Powder-200gm_1.webp",
        hasOffer: false
    },
    {
        id: 18,
        serial: 17,
        nameBn: "খেজুর (মরিয়ম প্রিমিয়াম)",
        nameEn: "Khezur Maryam Premium Dates",
        quantity: "৫০০ গ্রাম (প্যাক)",
        price: 860,
        priceText: "৳৮৬০",
        category: "খেজুর",
        shopnoLink: "https://www.shwapno.com/dates-maryam-premium-500g-pack",
        image: "https://d2t8nl1y0ie1km.cloudfront.net/images/thumbs/67d7c79863084aa5c2f0ec49_Khezur-Dates-Maryam-Premium-Pack-500gm_1.webp",
        hasOffer: false
    }
];


const totalPrice = products.reduce((sum, product) => sum + product.price, 0);
const offerCount = products.filter(p => p.hasOffer).length;

let currentFilter = 'all';
let searchTerm = '';


function switchTab(category) {
    currentFilter = category;
    
    document.querySelectorAll('.tab-button').forEach(btn => {
        btn.classList.remove('active');
    });

    const buttons = document.querySelectorAll('.tab-button');
    buttons.forEach(btn => {
        if (btn.innerText.includes(category === 'all' ? 'সব পণ্য' : category)) {
            btn.classList.add('active');
        }
    });
    
    renderProducts();
}

function renderProducts() {
    const grid = document.getElementById('productsGrid');
    const totalSpan = document.getElementById('totalItems');
    const tableBody = document.getElementById('tableBody');
    const tabTotalPrice = document.getElementById('tabTotalPrice');
    
    let filtered = products;
    
    if (currentFilter !== 'all') {
        filtered = filtered.filter(p => p.category === currentFilter);
    }
    
    if (searchTerm) {
        filtered = filtered.filter(p => 
            p.nameBn.includes(searchTerm) || 
            p.nameEn.toLowerCase().includes(searchTerm.toLowerCase())
        );
    }
    
    totalSpan.textContent = filtered.length;
    
    const tabTotal = filtered.reduce((sum, product) => sum + product.price, 0);
    tabTotalPrice.innerText = `মোট: ৳${tabTotal.toLocaleString('bn-BD')}`;
    
    let gridHtml = '';
    filtered.forEach(product => {
        gridHtml += `
            <div class="product-card" onclick="window.open('${product.shopnoLink}', '_blank')"> 
                <div class="serial-badge">${product.serial}</div>
                <div class="product-image-container">
                    <img src="${product.image}" alt="${product.nameEn}" class="product-image" loading="lazy">
                </div>
                <div class="product-info">
                    <div class="product-name-bn">${product.serial}. ${product.nameBn}</div>
                    <div class="product-name-en">${product.nameEn}</div>
                    <div class="price-section">
                        <span class="current-price">${product.priceText}</span>
                        ${product.originalPrice ? `<span class="original-price">৳${product.originalPrice}</span>` : ''}
                    </div>
                    <div class="product-meta">
                        <span class="store-badge">
                            <span>🛒</span> এড টু র্কাট 
                        </span>
                        <button class="view-btn">দেখুন →</button>
                    </div>
                </div>
            </div>
        `;
    });
    
    grid.innerHTML = gridHtml;
    
    let tableHtml = '';
    filtered.forEach(product => {
        tableHtml += `
            <tr>
                <td><strong>${product.serial}</strong></td>
                <td>${product.nameBn}</td>
                <td>${product.nameEn}</td>
                <td>${product.quantity}</td>
                <td><strong>${product.priceText}</strong></td>
            </tr>
        `;
    });
    
    tableBody.innerHTML = tableHtml;
    
    document.getElementById('totalAmount').innerText = `৳${totalPrice.toLocaleString('bn-BD')}`;
    document.getElementById('copyTotal').innerText = `মোট: ৳${totalPrice.toLocaleString('bn-BD')}`;
    document.getElementById('summaryTotal').innerHTML = `৳${totalPrice.toLocaleString('bn-BD')}`;
    document.getElementById('footerTotal').innerHTML = `৳${totalPrice.toLocaleString('bn-BD')}`;
    document.getElementById('totalItemsWithOffer').innerText = offerCount;
}

function filterProducts(category) {
    currentFilter = category;
    
    document.querySelectorAll('.cat-btn').forEach(btn => {
        btn.classList.remove('active');
    });
  
    
    renderProducts();
}

document.getElementById('searchInput').addEventListener('input', (e) => {
    searchTerm = e.target.value;
    renderProducts();
});

function copyToClipboard() {
    let text = "ক্রমিক\tপণ্যের নাম (বাংলা)\tইংরেজি নাম\tপরিমাণ\tদাম\n";
    
    products.forEach(p => {
        text += `${p.serial}\t${p.nameBn}\t${p.nameEn}\t${p.quantity}\t${p.priceText}\n`;
    });
    
    text += `\nমোট মূল্য: ৳${totalPrice} টাকা`;
    
    navigator.clipboard.writeText(text).then(() => {
        alert('✅ সম্পূর্ণ তালিকা কপি হয়েছে! এখন Excel এ Paste (Ctrl+V) করুন');
    });
}

document.addEventListener('DOMContentLoaded', () => {
    renderProducts();
    console.log('🛒 মোট মূল্য:', totalPrice);
});