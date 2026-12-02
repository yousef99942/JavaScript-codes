{
    if (this.form_data.Typesone === "نقل خارجي") {
        document.getElementsByClassName("48291")[0].style.display = "block"; //الوثائق الدراسية المصدقة (في حال النقل الخارجي)
    }

    if (this.form_data.status === "نعم") {
        document.getElementsByClassName("48289")[0].style.display = "block"; //كتاب حضانة الأم للطالب في حال انفصال الوالدين
    }

    if (this.form_data.maritals === "نعم") {
        document.getElementsByClassName("48290")[0].style.display = "block"; //كتاب حجة الوصاية الشرعية في حال وفاة الأب
    }
}