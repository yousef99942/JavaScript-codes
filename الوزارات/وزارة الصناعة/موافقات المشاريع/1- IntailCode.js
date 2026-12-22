{
    /*      
        document.getElementById("72653").style.display="none"; 
       
        this.inputFormField.externalReqAppName = this.user.first_name;
        document.getElementsByName('externalReqAppName')[0].disabled = true;//الاسم الاول

        this.inputFormField.FatherName = this.user.middle_name;
        document.getElementsByName('FatherName')[0].disabled = true;//الاسم الثاني

        this.inputFormField.GrandFather = this.user.last_name;
        document.getElementsByName('GrandFather')[0].disabled = true;//الاسم الثالث
  
        this.inputFormField.externalReqAppMob = this.user.phone_num;
        document.getElementsByName('externalReqAppMob')[0].disabled = true;//رقم الهاتف
    
    */
    
    
    document.getElementById("72613").addEventListener("keydown", function (event) { event.preventDefault();  });
    document.getElementsByName("ExternalPortalLicDate")[0].setAttribute("min", "1985-01-01");
    document.getElementsByName("ExternalPortalLicDate")[0].setAttribute("max", "2035-12-31");

    
    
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
        "72601", //الحقل الاولى ID
        "72644", //الحقل الثاني ID
        "72645", //الحقل الثالث ID
        "75772", //الحقل الرابع ID
        "75770", //الحقل الخامس ID

    ];

    //لا يحتاج تغيير في ما يخص استدعاء الدالة التي سوف تقوم بغلق الحقل على الاحرف المطلوبة
    Arabic_Only(Fields_ID);

    //--------------------------------------------------------------------------------------------------------
    const now = new Date();
    const currentHour = now.getHours();
    const currentDay = now.getDay();

    let Values = [
        "72599", // التقديم عن طريق
        "72603", // صفة مقدم الطلب
        "72725", // معلومات صاحب المشروع
        "72601", // الاسم الاول
        "72644", // الاسم الثاني
        "72645", // الاسم الثالث
        "72602", // رقم هاتف صاحب المشروع
        "72653", // معلومات مقدم الطلب
        "72604", // الأسم الاول
        "72655", // الأسم الثاني
        "72656", // الأسم الثالث
        "72606", // رقم هاتف مقدم الطلب
        "72607", // رقم كتاب التخويل الإلكتروني
        "72608", // اسم المشروع
        "72673", // نوع الصناعة
        "72609", // المنطوق
        "72612", // رقم الإجازة
        "72613", // تأريخ الاجازة
        "72616", // مضمون الطلب
        "34947_group", //عنوان المشروع
    ];

    let IsVaildTime = currentHour >= 7 && currentHour <= 15;
    let IsVaildDay = currentDay >= 0 && currentDay <= 4;

    if(IsVaildTime && IsVaildDay){
        Values.forEach((Hiding) => document.getElementById(Hiding).style.display = "block");
        document.getElementById("98335").style.display = "none"; //ليبل التنبيه
    }else{
        Values.forEach((Hiding) => document.getElementById(Hiding).style.display = "none");
        document.getElementById("98335").style.display = "block"; //ليبل التنبيه
        document.getElementById("98335").style.cssText =
            "color: #610000; font-size: 20px; font-weight: bold; padding-top: 15px; padding-bottom: 15px; text-align: center;";
    }




     document.getElementById("34322").style.display = "none";
   this.inputFormField["externalOfficeName"] = null;
}