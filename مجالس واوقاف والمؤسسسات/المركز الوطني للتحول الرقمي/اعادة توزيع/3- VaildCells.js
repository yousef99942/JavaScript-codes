{
    let Selected_Value = ["قسم المشاريع الوطنية الرقمية", "قسم البيانات والحلول وإدارة الخدمات الرقمية", "قسم البنى التحتية", "قسم السياسات والامتثال والجودة"];

    if (Selected_Value.includes(this.inputFormField.vvv)) {
    if (
      this.inputFormField["bbb"] == null ||
      this.inputFormField["bbb"] == ""
    ) {
      this.evalErr.push(`الحقل ${this.group_of_form[0].fields[5].label} مطلوب`);
    }
  }

  let Result = this.inputFormField.sss;

  if(Result.length > 2){
    this.evalErr.push("يجب اختيار دائرتين فقط");
  }
}