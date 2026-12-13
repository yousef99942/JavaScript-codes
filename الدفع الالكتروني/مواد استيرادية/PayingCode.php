$userBill = [];
foreach($this->paymentItems as $payment_item){
$total_price = $payment_item->cost;
$ratios = [];

//معلومات المشروع وصاحب المشروع
$Material_Type = $this->serviceRequest->estMatesttype; //نوع تقدير الحاجة
//مضمون الطلب يتضمن قائمة بالمواد المطلوب استيرادها
$Material_Number = $this->serviceRequest->estMatQuantity; //عدد المواد المطلوب استيرادها

dd(gettype($Material_Number););

if($Material_Type === "مواد أولية"){

}elseif($Material_Type === "خط إنتاجي"){

}else{
    $total_price = 0;
}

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