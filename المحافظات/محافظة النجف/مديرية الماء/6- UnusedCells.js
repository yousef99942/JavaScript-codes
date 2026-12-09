{
  if (this.tab_click == "form") {
    let Fields = [
      {Field_ID: "74363", Field_Prog: "oname"}, //اسم صاحب الاشتراك الحالي
      {Field_ID: "86212", Field_Prog: "nosub"}, //رقم الاشتراك
      {Field_ID: "74351", Field_Prog: "orgname"}, //اسم المؤسسة
      {Field_ID: "74352", Field_Prog: "ministryname"}, //اسم الوزارة
      {Field_ID: "74353", Field_Prog: "authorized"}, //اسم المخول
      {Field_ID: "74354", Field_Prog: "address"}, //العنوان
      {Field_ID: "74355", Field_Prog: "phone"}, //رقم الهاتف
      {Field_ID: "74356", Field_Prog: "email"}, //البريد الإلكتروني
      {Field_ID: "74357", Field_Prog: "website"}, //الموقع الإلكتروني
      {Field_ID: "74358", Field_Prog: "fax"}, //رقم الفاكس
      {Field_ID: "74359", Field_Prog: "contactperson"}, //اسم الشخص المسؤول
      {Field_ID: "74360", Field_Prog: "position"}, //المنصب
      {Field_ID: "74361", Field_Prog: "department"}, //القسم
      {Field_ID: "74362", Field_Prog: "notes"}, //ملاحظات
    ];

    Fields.forEach((Field) => {
      if (this.form_data[Field.Field_Prog] == null) {
        document.getElementById(Field.Field_ID).style.visibility = "collapse";
      }
    });

    let Groups_ID = [
      "35833_group", //نوع الملك
      "35834_group", //معلومات الملك الحكومي
    ];

    Groups_ID.forEach((groupId) => {
      document.getElementById(groupId).style.display = "none";
    });
  }
}