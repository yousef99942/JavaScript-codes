{
    //تغيير خصائص الليبل
    document.getElementById("92387").style.cssText =
    "color: #680000; font-size: 20px; font-weight: bold; padding-top: 10px; padding-bottom: 10px; text-align: center;"; //معلومات السكن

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
        "92380", //الاسم الاول للطالب
        "92381", //الاسم الثاني للطالب
        "92382", //الاسم الثالث للطالب
        "92383", //الاسم الرابع للطالب
        "92385", //اسم المدرسة
        "92433", //المنطقة / الحي
    ];

    Arabic_Only(Fields_ID);

    //-------------------------------------------------------------------------------------------------------------------------------------------
    //حصر الحقول بالارقام والرموز فقط
    function Numbers_Symbols_Only(Fields_ID) {
        for (var i = 0; i < Fields_ID.length; i++) {
        const input = document.getElementById(Fields_ID[i]);
        input.addEventListener("keydown", (e) => {
            const ctrl = e.ctrlKey || e.metaKey;
            if (ctrl || e.key.length > 1) return;
            // الأرقام + الرموز + المسافة
            const regex =
            /^[0-9\u0660-\u0669\s!"#$%&'()*+,\-./:;<=>?@[\\\]^_`{|}~]$/;
            if (!regex.test(e.key)) {
            e.preventDefault();
            }
        });
        }
    }

    var Fields_ID = [
        "92390", //رقم الدار
    ];

    Numbers_Symbols_Only(Fields_ID);

    //-------------------------------------------------------------------------------------------------------------------------------------------
    //حصر حقل العمر
    let Start_Date = `${new Date().getFullYear() - 24}-12-31`;
    let End_Date = `${new Date().getFullYear() - 6}-12-31`;
    ocument.getElementById("92386").addEventListener("keydown", function (event) {
        event.preventDefault();
    });
    document.getElementsByName("dat")[0].setAttribute("min", Start_Date);
    document.getElementsByName("dat")[0].setAttribute("max", End_Date);
}