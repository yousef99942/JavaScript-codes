{
  document.getElementById("97588").style.display = "block"; // العنوان
  var Group_IDs = [
    "35903_group", //مجموعة بيانات المخول
    "35783_group", // كتاب التخصيص الرسمي(كتاب مجلس المحافظة) والموافقة
    "35789_group", // كتاب الناحية / مجلس المحافظة
    "35859_group", // معلومات كتاب التجديد
    "35923_group", // معلومات المتنازل اليه
  ];

  Group_IDs.forEach(
    (Hiding) => (document.getElementById(Hiding).style.display = "none"),
  );

  //----------------------------------------------------------------------------------------
  //حصر الحقول باللغة العربيه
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
    //بيانات المخول
    "97577", // الاسم الاول
    "97578", // الاسم الثاني
    "97580", // الاسم الثالث
    "97582", // الاسم الرابع
    "97584", // اسم الام الاول
    "97586", // اسم الام الثاني
    "97587", // اسم الام الثالث
    "97588", // العنوان
  ];

  Arabic_Only(Fields_ID);
}
