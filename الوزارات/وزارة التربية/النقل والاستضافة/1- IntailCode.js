{
    //تغيير خصائص الليبل
    document.getElementById("97484").style.cssText =
    "color: #680000; font-size: 20px; font-weight: bold; padding-top: 10px; padding-bottom: 10px;"; //التعهد

    //-------------------------------------------------------------------------------------------------------------------------------------------
    //حصر الحقول باللغة العربية
    function Arabic_Only(Fields_ID) {
        for (var i = 0; i < Fields_ID.length; i++) {
        const input = document.getElementById(Fields_ID[i]);
        input.addEventListener("keydown", (e) => {
            const ctrl = e.ctrlKey || e.metaKey;
            if (ctrl || e.key.length > 1) return; // السماح بالاختصارات والأسهم
            // الأحرف العربية + الهمزة + المسافة
            if (!/^[\u0600-\u06FF\s]$/.test(e.key)) {
            e.preventDefault(); // منع أي شيء غير عربي
            }
        });
        }
    }

    var Fields_ID = [
        "98029", //اسم الدولة المراد النقل منها أو إليها
        "97400", //الاسم الاول
        "97403", //الاسم الثاني
        "97404", //الاسم الثالث
        "97406", //اسم الام الاول
        "97407", //اسم الام الثاني
        "97408", //اسم الام الثالث
        "97430", //اسم المدرسة الحالية
    ];

    Arabic_Only(Fields_ID);

    //-------------------------------------------------------------------------------------------------------------------------------------------
    //حصر الحقول باللغة العربية والرموز والارقام
    function Arabic_Symbols_Numbers_Only(Fields_ID) {
        for (var i = 0; i < Fields_ID.length; i++) {
        const input = document.getElementById(Fields_ID[i]);
        input.addEventListener("keydown", (e) => {
            const ctrl = e.ctrlKey || e.metaKey;
            if (ctrl || e.key.length > 1) return;
            // العربية + الأرقام + الرموز + المسافة
            const regex =
            /^[\u0600-\u06FF0-9\u0660-\u0669\s!"#$%&'()*+,\-./:;<=>?@[\\\]^_`{|}~]$/;
            if (!regex.test(e.key)) {
            e.preventDefault();
            }
        });
        }
    }

    var Fields_ID = [
        "97424", //سبب طلب النقل او الاستضافة
    ];

    Arabic_Symbols_Numbers_Only(Fields_ID);

    //-------------------------------------------------------------------------------------------------------------------------------------------
    //حصر الحقول باللغة العربية والانكليزية فقط
    function Arabic_English_Only(Fields_ID){
        for (var i = 0; i < Fields_ID.length; i++) {
            const input = document.getElementById(Fields_ID[i]);

            input.addEventListener("keydown", (e) => {
                const ctrl = e.ctrlKey || e.metaKey;
                if (ctrl || e.key.length > 1) return; // السماح بالاختصارات والأسهم

                // الأحرف العربية والإنجليزية والمسافة
                if (!/^[\u0600-\u06FFa-zA-Z\s]$/.test(e.key)) {
                    e.preventDefault(); // منع أي شيء غير عربي أو إنجليزي
                }
            });
        }
    }

    var Fields_ID = [
        "97430", //اسم المدرسة الحالية
    ];

    Arabic_English_Only(Fields_ID);

    //-------------------------------------------------------------------------------------------------------------------------------------------
    //حصر حقل تاريخ الميلاد
    let Start_Date = `${new Date().getFullYear() - 25}-01-01`;
    let End_Date = `${new Date().getFullYear() - 6}-12-31`;
    document.getElementById("97410").addEventListener("keydown", function (event) {
        event.preventDefault();
    });
    document.getElementsByName("BirthDate")[0].setAttribute("min", Start_Date);
    document.getElementsByName("BirthDate")[0].setAttribute("max", End_Date);
}