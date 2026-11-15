{
  if (this.tab_click == "form") {
    let Values = [
      {
        Selected_Value: "طلب منح حصة جديدة",
        Groups_ID: [
          "35903_group", //مجموعة بيانات المخول
          "35789_group", // كتاب الناحية / مجلس المحافظة
          "35859_group", // معلومات كتاب التجديد
          "35923_group", // معلومات المتنازل اليه
        ],
      },
      {
        Selected_Value: "طلب استبدال محرك او رأس توليد او إعادة كشف",
        Groups_ID: [
          "35903_group", //مجموعة بيانات المخول
          "35783_group", // كتاب التخصيص الرسمي(كتاب مجلس المحافظة) والموافقة
          "35859_group", // معلومات كتاب التجديد
          "35923_group", // معلومات المتنازل اليه
        ],
      },
      {
        Selected_Value: "طلب تجديد حصة",
        Groups_ID: [
          "35903_group", //مجموعة بيانات المخول
          "35783_group", // كتاب التخصيص الرسمي(كتاب مجلس المحافظة) والموافقة
          "35789_group", // كتاب الناحية / مجلس المحافظة
          "35923_group", // معلومات المتنازل اليه
        ],
      },
      {
        Selected_Value: "طلب تنازل الى شخص آخر",
        Groups_ID: [
          "35903_group", //مجموعة بيانات المخول
          "35789_group", // كتاب الناحية / مجلس المحافظة
          "35859_group", // معلومات كتاب التجديد
        ],
      },
      {
        Selected_Value: "طلب تخصيص مخول",
        Groups_ID: [
          "35783_group", // كتاب التخصيص الرسمي(كتاب مجلس المحافظة) والموافقة
          "35789_group", // كتاب الناحية / مجلس المحافظة
          "35859_group", // معلومات كتاب التجديد
          "35923_group", // معلومات المتنازل اليه
        ],
      },
    ];

    let Result = Values.find(
      (Checking) => this.form_data.Dnm === Checking.Selected_Value,
    );
    if (Result) {
      Result.Groups_ID.forEach((GroupID) => {
        document.getElementById(GroupID).style.visibility = "collapse";
      });
    }
  }
}
