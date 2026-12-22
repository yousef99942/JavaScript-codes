$userBill = [];
foreach($this->paymentItems as $payment_item){
$total_price = $payment_item->cost;
$ratios = [];

//معلومات المشروع وصاحب المشروع
$Material_Type = $this->serviceRequest->estMatesttype; //نوع تقدير الحاجة
//مضمون الطلب يتضمن قائمة بالمواد المطلوب استيرادها
$Material_Number = $this->serviceRequest->estMatQuantity; //عدد المواد المطلوب استيرادها

$StringToNumber = (int) $Material_Number;
$OnesValue = 0;
$TensValue = 0;
$SubTotal = 0;

if($StringToNumber === 1){
    $SubTotal = 500500;
}elseif($StringToNumber === 2){
    $SubTotal = 1001000;
}elseif($StringToNumber >= 3 && $StringToNumber <= 10){
    $SubTotal = 1501500;
}elseif($StringToNumber > 10){
    // استخراج خانة العشرات
    $TensValue = intdiv($value, 10);

    // استخراج خانة الآحاد
    $OnesValue = $value % 10;

    $SubTotal += (1501500 * $TensValue);
    if($OnesValue === 1){
        $SubTotal += 500500;
    }elseif($OnesValue === 2){
        $SubTotal += 1001000;
    }elseif($OnesValue >= 3 && $OnesValue <= 10){
        $SubTotal += 1501500;
    }else{
        $SubTotal += 0;
    }
}else{
    $SubTotal = 0;
}

$total_price = $SubTotal;

foreach($this->ratios as $ratio){
array_push($ratios, [
'payment_transaction_ratio_id' => $ratio->id,
'value' => $ratio->ratio * 0.01 * $total_price
]);}

array_push($userBill,[
'user_id' => $this->userId,
'service_id' => $this->serviceId,
'service_request_id' => $this->serviceRequestId,
'payment_item_id' => $payment_item->id,
'quantity' => 1,
'total_price' => $total_price,
'ratios' => $ratios
]
);
}
return $userBill;