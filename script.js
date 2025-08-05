document.addEventListener('DOMContentLoaded', () => {
    const exhibitions = [
        // 로봇
        { name: 'World Robot Conference & Expo', category: 'robot', country: '중국, 베이징', date: '2025-08-08 ~ 2025-08-12', continent: 'asia', website: 'http://www.worldrobotconference.com/' },
        { name: 'iREX 2025 (국제 로봇 전시회)', category: 'robot', country: '일본, 도쿄', date: '2025-12-03 ~ 2025-12-06', continent: 'asia', website: 'https://irex.nikkan.co.jp/' },
        { name: '로보월드 (ROBOTWORLD) 2025', category: 'robot', country: '대한민국, 고양', date: '2025-11-05 ~ 2025-11-08', continent: 'asia', website: 'http://www.robotworld.or.kr/' },
        { name: 'AUTOMATE SHOW 2025', category: 'robot', country: '미국, 디트로이트', date: '2025-05-12 ~ 2025-05-15', continent: 'north_america', website: 'https://www.automateshow.com/' },
        { name: 'Commercial UAV Expo', category: 'robot', country: '미국, 라스베이거스', date: '2025-09-02 ~ 2025-09-04', continent: 'north_america', website: 'https://www.expouav.com/' },
        { name: 'RoboBusiness', category: 'robot', country: '미국, 산타클라라', date: '2025-10-15 ~ 2025-10-16', continent: 'north_america', website: 'https://www.robobusiness.com/' },
        { name: 'International Robot Safety Conference 2025 (IRSC)', category: 'robot', country: '미국, 휴스턴', date: '2025-11-03 ~ 2025-11-05', continent: 'north_america', website: 'https://www.a3automate.org/events' },
        { name: 'IROS 2025', category: 'robot', country: '중국, 항저우', date: '2025-10-19 ~ 2025-10-25', continent: 'asia', website: 'https://iros2025.org/' },
        { name: 'ICCAS 2025', category: 'robot', country: '대한민국, 인천', date: '2025-11-04 ~ 2025-11-07', continent: 'asia', website: 'http://2025.iccas.org/' },
        { name: 'European Humanoid Robot Summit 2025', category: 'robot', country: '독일, 뒤셀도르프', date: '2025-11-17 ~ 2025-11-18', continent: 'europe', website: 'https://humanoid-robot.eu/' },

        // 가구
        { name: 'Maison & Objet', category: 'furniture', country: '프랑스, 파리', date: '2025-01-16 ~ 2025-01-20', continent: 'europe', website: 'https://www.maison-objet.com/' },
        { name: 'Salone del Mobile.Milano', category: 'furniture', country: '이탈리아, 밀라노', date: '2025-04-08 ~ 2025-04-13', continent: 'europe', website: 'https://www.salonemilano.it/' },
        { name: 'Stockholm Furniture Fair', category: 'furniture', country: '스웨덴, 스톡홀름', date: '2025-02-04 ~ 2025-02-08', continent: 'europe', website: 'https://www.stockholmfurniturefair.se/' },
        { name: 'Interzum', category: 'furniture', country: '독일, 쾰른', date: '2025-05-20 ~ 2025-05-23', continent: 'europe', website: 'https://www.interzum.com/' },
        { name: '3daysofdesign', category: 'furniture', country: '덴마크, 코펜하겐', date: '2025-06-18 ~ 2025-06-20', continent: 'europe', website: 'https://www.3daysofdesign.dk/' },
        { name: 'London Design Festival', category: 'furniture', country: '영국, 런던', date: '2025-09-13 ~ 2025-09-21', continent: 'europe', website: 'https://www.londondesignfestival.com/' },
        { name: 'High Point Market', category: 'furniture', country: '미국, 하이포인트', date: '2025-04-26 ~ 2025-04-30', continent: 'north_america', website: 'https://www.highpointmarket.org/' },
        { name: 'International Contemporary Furniture Fair (ICFF)', category: 'furniture', country: '미국, 뉴욕', date: '2025-05-18 ~ 2025-05-20', continent: 'north_america', website: 'https://icff.com/' },
        { name: 'IDS Vancouver', category: 'furniture', country: '캐나다, 밴쿠버', date: '미정', continent: 'north_america', website: 'https://interiordesignshow.com/vancouver/' },
        { name: 'Design Shanghai', category: 'furniture', country: '중국, 상하이', date: '2025-06-04 ~ 2025-06-07', continent: 'asia', website: 'https://www.designshanghai.com/' },
        { name: 'Furniture China', category: 'furniture', country: '중국, 상하이', date: '2025-09-10 ~ 2025-09-13', continent: 'asia', website: 'https://www.furniture-china.cn/en' },
        { name: 'MIFF (Malaysia International Furniture Fair)', category: 'furniture', country: '말레이시아, 쿠알라룸푸르', date: '2025-03-01 ~ 2025-03-04', continent: 'asia', website: 'https://www.miff.com.my/' },
        { name: 'IFEX (Indonesia International Furniture Expo)', category: 'furniture', country: '인도네시아, 자카르타', date: '2025-03-06 ~ 2025-03-09', continent: 'asia', website: 'https://ifexindonesia.com/' },
        { name: 'NeoCon', category: 'furniture', country: '미국, 시카고', date: '2025-06-09 ~ 2025-06-11', continent: 'north_america', website: 'https://neocon.com/' },

        // 자동화
        { name: 'Automation Expo 2025', category: 'automation', country: '인도, 뭄바이', date: '2025-08-11 ~ 2025-08-14', continent: 'asia', website: 'https://www.automationindiaexpo.com/' },
        { name: 'Factory Automation & Industrial Robotics Expo', category: 'automation', country: '인도, 푸네', date: '2025-11-21 ~ 2025-11-23', continent: 'asia', website: 'https://www.factoryautomationexpo.com/' },
        { name: 'automatica 2025', category: 'automation', country: '독일, 뮌헨', date: '2025-06-24 ~ 2025-06-27', continent: 'europe', website: 'https://automatica-munich.com/en/' },
        { name: 'Hannover Messe', category: 'automation', country: '독일, 하노버', date: '2025-03-31 ~ 2025-04-04', continent: 'europe', website: 'https://www.hannovermesse.de/' },
        { name: 'SPS - Smart Production Solutions', category: 'automation', country: '독일, 뉘른베르크', date: '2025-11-25 ~ 2025-11-27', continent: 'europe', website: 'https://sps.mesago.com/' },
        { name: 'LogiMAT', category: 'automation', country: '독일, 슈투트가르트', date: '2025-03-11 ~ 2025-03-13', continent: 'europe', website: 'https://www.logimat-messe.de/' },
        { name: 'Automation Fair 2025', category: 'automation', country: '미국, 시카고', date: '2025-11-17 ~ 2025-11-20', continent: 'north_america', website: 'https://www.rockwellautomation.com/en-us/events/automation-fair.html' },
        { name: '스마트공장·자동화산업전 (Smart Factory + Automation World)', category: 'automation', country: '대한민국, 서울', date: '2025-03-12 ~ 2025-03-14', continent: 'asia', website: 'https://automationworld.co.kr/' },
        { name: 'Automation Taipei 2025', category: 'automation', country: '대만, 타이베이', date: '2025-08-20 ~ 2025-08-23', continent: 'asia', website: 'https://www.autotaiwan.com.tw/en/' },
        { name: 'FABTECH 2025', category: 'automation', country: '미국, 시카고', date: '2025-09-08 ~ 2025-09-11', continent: 'north_america', website: 'https://www.fabtechexpo.com/' },
        { name: 'SPS - Smart Production Solutions Atlanta 2025', category: 'automation', country: '미국, 애틀랜타', date: '2025-09-16 ~ 2025-09-18', continent: 'north_america', website: 'https://sps.mesago.com/atlanta/en.html' },
        { name: 'PACK EXPO Las Vegas', category: 'automation', country: '미국, 라스베이거스', date: '2025-09-29 ~ 2025-10-01', continent: 'north_america', website: 'https://www.packexpolasvegas.com/' },
        { name: 'Advanced Manufacturing Expo (AME)', category: 'automation', country: '미국, 그랜드래피즈', date: '2025-08-06 ~ 2025-08-07', continent: 'north_america', website: 'https://www.advancedmanufacturingexpo.com/' },
        { name: 'CeMAT ASIA', category: 'automation', country: '중국, 상하이', date: '2025-10-28 ~ 2025-10-31', continent: 'asia', website: 'https://www.cemat-asia.com/' },
        { name: 'Industrial Transformation ASIA-PACIFIC (ITAP)', category: 'automation', country: '싱가포르', date: '2025-10-15 ~ 2025-10-17', continent: 'asia', website: 'https://www.industrial-transformation.com/' }
    ];

    const exhibitionList = document.getElementById('exhibition-list');
    const categoryFilter = document.getElementById('category-filter');
    const continentFilter = document.getElementById('continent-filter');
    const sortByDateButton = document.getElementById('sort-by-date');
    const excludeEndedExhibitionsCheckbox = document.getElementById('exclude-ended-exhibitions');

    let currentExhibitions = [...exhibitions];

    function displayExhibitions(filteredExhibitions) {
        exhibitionList.innerHTML = '';
        filteredExhibitions.forEach(exhibition => {
            const card = document.createElement('div');
            card.className = 'exhibition-card';

            let websiteButton = '';
            if (exhibition.website) {
                websiteButton = `<a href="${exhibition.website}" target="_blank" class="website-button">공식 홈페이지</a>`;
            }

            card.innerHTML = `
                <h3>${exhibition.name}</h3>
                <p class="category">분야: ${exhibition.category}</p>
                <p>국가: ${exhibition.country}</p>
                <p>날짜: ${exhibition.date}</p>
                <p class="continent">대륙: ${exhibition.continent}</p>
                ${websiteButton}
            `;
            exhibitionList.appendChild(card);
        });
    }

    function filterAndDisplay() {
        const category = categoryFilter.value;
        const continent = continentFilter.value;
        const excludeEnded = excludeEndedExhibitionsCheckbox.checked;

        let filteredExhibitions = exhibitions;

        if (category !== 'all') {
            filteredExhibitions = filteredExhibitions.filter(exhibition => exhibition.category === category);
        }

        if (continent !== 'all') {
            filteredExhibitions = filteredExhibitions.filter(exhibition => exhibition.continent === continent);
        }

        if (excludeEnded) {
            const today = new Date();
            today.setHours(0, 0, 0, 0);

            filteredExhibitions = filteredExhibitions.filter(exhibition => {
                if (exhibition.date === '미정') return true;
                const endDate = new Date(exhibition.date.split('~')[1].trim());
                return endDate >= today;
            });
        }

        currentExhibitions = filteredExhibitions;
        displayExhibitions(currentExhibitions);
    }

    function sortByDate() {
        currentExhibitions.sort((a, b) => {
            if (a.date === '미정' && b.date === '미정') return 0;
            if (a.date === '미정') return 1;
            if (b.date === '미정') return -1;

            const dateA = new Date(a.date.split('~')[0].trim());
            const dateB = new Date(b.date.split('~')[0].trim());

            return dateA - dateB;
        });
        displayExhibitions(currentExhibitions);
    }

    categoryFilter.addEventListener('change', filterAndDisplay);
    continentFilter.addEventListener('change', filterAndDisplay);
    sortByDateButton.addEventListener('click', sortByDate);
    excludeEndedExhibitionsCheckbox.addEventListener('change', filterAndDisplay);

    // 초기 로드
    filterAndDisplay();
});