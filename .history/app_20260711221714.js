 (function() {
        // ---------- 99 NAMES (Arabic, transliteration, Pashto meaning) ----------
        const namesData = [
            { arabic: "الرحمن", translit: "Ar-Rahman", meaning: "بې حده مهربان" },
            { arabic: "الرحيم", translit: "Ar-Rahim", meaning: "ډېر رحم کوونکی" },
            { arabic: "الملك", translit: "Al-Malik", meaning: "پاچا (حقیقی مالک)" },
            { arabic: "القدوس", translit: "Al-Quddus", meaning: "پاک (له هر عیبه پاک)" },
            { arabic: "السلام", translit: "As-Salam", meaning: "سوله او امن ورکوونکی" },
            { arabic: "المؤمن", translit: "Al-Mu'min", meaning: "امان ورکوونکی (باور کوونکی)" },
            { arabic: "المهيمن", translit: "Al-Muhaymin", meaning: "ساتونکی (څارونکی)" },
            { arabic: "العزيز", translit: "Al-'Aziz", meaning: "ځواکمن (غالب)" },
            { arabic: "الجبار", translit: "Al-Jabbar", meaning: "زورور (اصلاح کوونکی)" },
            { arabic: "المتكبر", translit: "Al-Mutakabbir", meaning: "لوی (عظمت والا)" },
            { arabic: "الخالق", translit: "Al-Khaliq", meaning: "پیدا کوونکی" },
            { arabic: "البارئ", translit: "Al-Bari'", meaning: "جوړونکی (بې مثاله جوړونکی)" },
            { arabic: "المصور", translit: "Al-Musawwir", meaning: "شکل ورکوونکی" },
            { arabic: "الغفار", translit: "Al-Ghaffar", meaning: "ډېر بخښونکی" },
            { arabic: "القهار", translit: "Al-Qahhar", meaning: "مجبور کوونکی (غالب)" },
            { arabic: "الوهاب", translit: "Al-Wahhab", meaning: "ډېر ورکوونکی" },
            { arabic: "الرزاق", translit: "Ar-Razzaq", meaning: "روزۍ ورکوونکی" },
            { arabic: "الفتاح", translit: "Al-Fattah", meaning: "پرانیستونکی (فیصله کوونکی)" },
            { arabic: "العليم", translit: "Al-'Alim", meaning: "ډېر پوه" },
            { arabic: "القابض", translit: "Al-Qabid", meaning: "نیوونکی (تنګ کوونکی)" },
            { arabic: "الباسط", translit: "Al-Basit", meaning: "پراخونکی (فراخ کوونکی)" },
            { arabic: "الخافض", translit: "Al-Khafid", meaning: "ټیټوونکی (رسوا کوونکی)" },
            { arabic: "الرافع", translit: "Ar-Rafi'", meaning: "پورته کوونکی" },
            { arabic: "المعز", translit: "Al-Mu'izz", meaning: "عزت ورکوونکی" },
            { arabic: "المذل", translit: "Al-Mudhill", meaning: "ذلیل کوونکی" },
            { arabic: "السميع", translit: "As-Sami'", meaning: "ډېر اورېدونکی" },
            { arabic: "البصير", translit: "Al-Basir", meaning: "ډېر لیدونکی" },
            { arabic: "الحكم", translit: "Al-Hakam", meaning: "فیصله کوونکی (حکم والا)" },
            { arabic: "العدل", translit: "Al-'Adl", meaning: "ډېر عادل" },
            { arabic: "اللطيف", translit: "Al-Latif", meaning: "نرم (مهربان)" },
            { arabic: "الخبير", translit: "Al-Khabir", meaning: "ښه خبردار" },
            { arabic: "الحليم", translit: "Al-Halim", meaning: "ډېر زغمونکی" },
            { arabic: "العظيم", translit: "Al-'Azim", meaning: "ډېر لوی" },
            { arabic: "الغفور", translit: "Al-Ghafur", meaning: "بخښونکی" },
            { arabic: "الشكور", translit: "Ash-Shakur", meaning: "ډېر قدردان" },
            { arabic: "العلي", translit: "Al-'Ali", meaning: "ډېر لوړ" },
            { arabic: "الكبير", translit: "Al-Kabir", meaning: "ډېر لوی (بزرګ)" },
            { arabic: "الحفيظ", translit: "Al-Hafiz", meaning: "ساتونکی (حفاظت کوونکی)" },
            { arabic: "المقيت", translit: "Al-Muqit", meaning: "قوت ورکوونکی" },
            { arabic: "الحسيب", translit: "Al-Hasib", meaning: "حساب کوونکی (کافي)" },
            { arabic: "الجليل", translit: "Al-Jalil", meaning: "عظمت والا" },
            { arabic: "الكريم", translit: "Al-Karim", meaning: "ډېر سخي" },
            { arabic: "الرقيب", translit: "Ar-Raqib", meaning: "څارونکی (نظاره کوونکی)" },
            { arabic: "المجيب", translit: "Al-Mujib", meaning: "ځواب ورکوونکی" },
            { arabic: "الواسع", translit: "Al-Wasi'", meaning: "پراخ (فراخ)" },
            { arabic: "الحكيم", translit: "Al-Hakim", meaning: "ډېر حکیم" },
            { arabic: "الودود", translit: "Al-Wadud", meaning: "محبت کوونکی" },
            { arabic: "المجيد", translit: "Al-Majid", meaning: "ډېر جلیل" },
            { arabic: "الباعث", translit: "Al-Ba'ith", meaning: "پورته کوونکی (ژوندي کوونکی)" },
            { arabic: "الشهيد", translit: "Ash-Shahid", meaning: "ګواه" },
            { arabic: "الحق", translit: "Al-Haqq", meaning: "حق (ریښتینی)" },
            { arabic: "الوكيل", translit: "Al-Wakil", meaning: "کارسپارونکی (ټاکل شوی)" },
            { arabic: "القوي", translit: "Al-Qawiyy", meaning: "ځواکمن" },
            { arabic: "المتين", translit: "Al-Matin", meaning: "مضبوط" },
            { arabic: "الولي", translit: "Al-Waliyy", meaning: "ملګری (ساتونکی)" },
            { arabic: "الحميد", translit: "Al-Hamid", meaning: "ډېر ستایل شوی" },
            { arabic: "المحصي", translit: "Al-Muhsi", meaning: "شمېرونکی (احصاء کوونکی)" },
            { arabic: "المبدئ", translit: "Al-Mubdi'", meaning: "پیل کوونکی (پیدا کوونکی)" },
            { arabic: "المعيد", translit: "Al-Mu'id", meaning: "بیا راګرځوونکی" },
            { arabic: "المحيي", translit: "Al-Muhyi", meaning: "ژوندی کوونکی" },
            { arabic: "المميت", translit: "Al-Mumit", meaning: "مرګ ورکوونکی" },
            { arabic: "الحي", translit: "Al-Hayy", meaning: "تل ژوندی" },
            { arabic: "القيوم", translit: "Al-Qayyum", meaning: "تل پايدونکی (پاینده)" },
            { arabic: "الواجد", translit: "Al-Wajid", meaning: "موندونکی (بې نیازه)" },
            { arabic: "الماجد", translit: "Al-Majid", meaning: "ډېر عزتمند" },
            { arabic: "الواحد", translit: "Al-Wahid", meaning: "یو (بې شریکه)" },
            { arabic: "الأحد", translit: "Al-Ahad", meaning: "یوازینی (بې نظیره)" },
            { arabic: "الصمد", translit: "As-Samad", meaning: "بې نیازه (ټول ورته اړ دي)" },
            { arabic: "القادر", translit: "Al-Qadir", meaning: "ځواکمن (توانا)" },
            { arabic: "المقتدر", translit: "Al-Muqtadir", meaning: "غوره قدرت والا" },
            { arabic: "المقدم", translit: "Al-Muqaddim", meaning: "مخکې کوونکی" },
            { arabic: "المؤخر", translit: "Al-Mu'akhkhir", meaning: "شاته کوونکی" },
            { arabic: "الأول", translit: "Al-Awwal", meaning: "لومړی (له هر څه مخکې)" },
            { arabic: "الأخر", translit: "Al-Akhir", meaning: "وروستنی (له هر څه وروسته)" },
            { arabic: "الظاهر", translit: "Az-Zahir", meaning: "ښکاره (پیدا)" },
            { arabic: "الباطن", translit: "Al-Batin", meaning: "پټ (پنهان)" },
            { arabic: "الوالي", translit: "Al-Wali", meaning: "حاکم (والی)" },
            { arabic: "المتعالي", translit: "Al-Muta'ali", meaning: "ډېر اوچت" },
            { arabic: "البر", translit: "Al-Barr", meaning: "ډېر نیک (ښه)" },
            { arabic: "التواب", translit: "At-Tawwab", meaning: "توبه قبلوونکی" },
            { arabic: "المنتقم", translit: "Al-Muntaqim", meaning: "انتقام اخيستونکی" },
            { arabic: "العفو", translit: "Al-'Afuww", meaning: "ډېر معاف کوونکی" },
            { arabic: "الرؤف", translit: "Ar-Ra'uf", meaning: "ډېر مهربان" },
            { arabic: "مالك الملك", translit: "Malik-ul-Mulk", meaning: "د سلطنت مالک" },
            { arabic: "ذو الجلال والإكرام", translit: "Dhul-Jalali wal-Ikram", meaning: "د جلال او عزت خاوند" },
            { arabic: "المقسط", translit: "Al-Muqsit", meaning: "انصاف کوونکی" },
            { arabic: "الجامع", translit: "Al-Jami'", meaning: "ټولونکی (جمع کوونکی)" },
            { arabic: "الغني", translit: "Al-Ghani", meaning: "بې نیازه" },
            { arabic: "المغني", translit: "Al-Mughni", meaning: "غني کونکی (بې نیاز کوونکی)" },
            { arabic: "المانع", translit: "Al-Mani'", meaning: "مخ نیوونکی (منع کوونکی)" },
            { arabic: "الضار", translit: "Ad-Darr", meaning: "زیان رسوونکی" },
            { arabic: "النافع", translit: "An-Nafi'", meaning: "ګټه رسوونکی" },
            { arabic: "النور", translit: "An-Nur", meaning: "رڼا (روښانه کوونکی)" },
            { arabic: "الهادي", translit: "Al-Hadi", meaning: "لارښود (هدایت کوونکی)" },
            { arabic: "البديع", translit: "Al-Badi'", meaning: "بې ساری جوړونکی" },
            { arabic: "الباقي", translit: "Al-Baqi", meaning: "تل پاتې (همېشني)" },
            { arabic: "الوارث", translit: "Al-Warith", meaning: "وارث (هر څه یې پاتې کیږي)" },
            { arabic: "الرشيد", translit: "Ar-Rashid", meaning: "سمه لار ښودونکی" },
            { arabic: "الصبور", translit: "As-Sabur", meaning: "ډېر زغمونکی" }
        ];

        // ---------- render grid ----------
        const grid = document.getElementById('namesGrid');
        const selectedNameEl = document.getElementById('selectedName');
        const selectedMeaningEl = document.getElementById('selectedMeaning');
        const placeholderHint = document.getElementById('placeholderHint');

        // clear any existing
        grid.innerHTML = '';

        namesData.forEach((item, index) => {
            const card = document.createElement('div');
            card.className = 'name-card';
            card.setAttribute('data-index', index);

            const num = (index + 1).toString().padStart(2, '0');

            const arabicSpan = document.createElement('div');
            arabicSpan.className = 'arabic';
            arabicSpan.textContent = item.arabic;

            const translitSpan = document.createElement('div');
            translitSpan.className = 'translit';
            translitSpan.textContent = item.translit;

            const numberSpan = document.createElement('div');
            numberSpan.className = 'number';
            numberSpan.textContent = num;

            card.appendChild(arabicSpan);
            card.appendChild(translitSpan);
            card.appendChild(numberSpan);

            // click event to show meaning
            card.addEventListener('click', function(e) {
                const idx = parseInt(this.getAttribute('data-index'), 10);
                const data = namesData[idx];
                if (data) {
                    // show arabic name + meaning in Pashto
                    selectedNameEl.textContent = data.arabic + '  ·  ' + data.translit;
                    selectedMeaningEl.textContent = data.meaning;
                    placeholderHint.style.display = 'none';
                    // subtle animation (re-trigger)
                    const panel = document.getElementById('meaningPanel');
                    panel.style.transition = 'transform 0.08s';
                    panel.style.transform = 'scale(0.99)';
                    setTimeout(() => { panel.style.transform = 'scale(1)'; }, 80);
                }
            });

            grid.appendChild(card);
        });

        // set default: show first name's meaning on load? 
        // we want a nice placeholder: "click any name" 
        // but we also set first name as default? we will show placeholder.
        // after load, show first name meaning optionally. 
        // I'll set first name as active on load (so the page feels alive)
        window.addEventListener('load', function() {
            if (namesData.length > 0) {
                const first = namesData[0];
                selectedNameEl.textContent = first.arabic + '  ·  ' + first.translit;
                selectedMeaningEl.textContent = first.meaning;
                placeholderHint.style.display = 'none';
                // highlight first card slightly? 
                const firstCard = document.querySelector('.name-card');
                if (firstCard) {
                    firstCard.style.borderColor = '#e8c78c';
                    firstCard.style.background = 'rgba(60, 90, 110, 0.6)';
                }
            }
        });

    })();