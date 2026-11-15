{
  let Values = [
    {
      Selected_Value: "طلب منح حصة جديدة",
      Showed_Groups: ["35925_group"],
      Hidden_Groups: [
        "35903_group", //مجموعة بيانات المخول
        "35789_group", // كتاب الناحية / مجلس المحافظة
        "35859_group", // معلومات كتاب التجديد
        "35923_group", // معلومات المتنازل اليه
      ],
    },
    {
      Selected_Value: "طلب استبدال محرك او رأس توليد او إعادة كشف",
      Showed_Groups: ["35857_group"],
      Hidden_Groups: [
        "35903_group", //مجموعة بيانات المخول
        "35789_group", // كتاب الناحية / مجلس المحافظة
        "35859_group", // معلومات كتاب التجديد
        "35923_group", // معلومات المتنازل اليه
      ],
    },
    {
      Selected_Value: "طلب تجديد حصة",
      Showed_Groups: ["35858_group"],
      Hidden_Groups: [
        "35903_group", //مجموعة بيانات المخول
        "35789_group", // كتاب الناحية / مجلس المحافظة
        "35859_group", // معلومات كتاب التجديد
        "35923_group", // معلومات المتنازل اليه
      ],
    },
    {
      Selected_Value: "طلب تنازل الى شخص آخر",
      Showed_Groups: ["35860_group"],
      Hidden_Groups: [
        "35903_group", //مجموعة بيانات المخول
        "35789_group", // كتاب الناحية / مجلس المحافظة
        "35859_group", // معلومات كتاب التجديد
        "35923_group", // معلومات المتنازل اليه
      ],
    },
    {
      Selected_Value: "طلب تخصيص مخول",
      Showed_Groups: ["35925_group"],
      Hidden_Groups: [
        "35903_group", //مجموعة بيانات المخول
        "35789_group", // كتاب الناحية / مجلس المحافظة
      ],
    },
  ];

  let Result = Values.find(
    (Checking) => this.form_data.Dnm === Checking.Selected_Value,
  );

  if (Result) {
    Result.Showed_Groups.forEach((Group) => {
      document.getElementById(Group).style.display = "block";
    });
  }
}
