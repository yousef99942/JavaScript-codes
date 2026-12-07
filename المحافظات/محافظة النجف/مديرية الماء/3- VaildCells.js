{
  if (this.inputFormField.sel != "فتح اشتراك جديد") {
   if (
      this.inputFormField["oname"] == null ||
      this.inputFormField["oname"] == ""
    ) {
        this.evalErr.push(`الحقل ${this.group_of_form[0].fields[14].label} مطلوب`); 
    }
    
   if (
      this.inputFormField["nosub"] == null ||
      this.inputFormField["nosub"] == ""
    ) {
        this.evalErr.push(`الحقل ${this.group_of_form[0].fields[15].label} مطلوب`);
    }
  }
}