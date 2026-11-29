{
    //جلب المعلومات من بوابة اور
    this.inputFormField.fname = this.user.first_name; //جلب الاسم الاول
    document.getElementsByName("fname")[0].disabled = true; //قفل حقل الاسم الاول

    this.inputFormField.sname = this.user.middle_name; //جلب الاسم الثاني
    document.getElementsByName("sname")[0].disabled = true; //قفل حقل الاسم الثاني

    this.inputFormField.tname = this.user.last_name; //جلب الاسم الثالث
    document.getElementsByName("tname")[0].disabled = true; //قفل حقل الاسم الثالث

    this.inputFormField.foname = this.user.forth_name; //جلب الاسم الرابع
    document.getElementsByName("foname")[0].disabled = true; //قفل حقل الاسم الرابع

    //------------------------------------------------------------------------------------------
    
}