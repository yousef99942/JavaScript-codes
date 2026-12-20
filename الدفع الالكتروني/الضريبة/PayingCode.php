$pgwid = [];

$Directorate = $this->data->directname;

if($Directorate === "الجهاز التنفيذي لمحو الامية"){
    $pgwid = [308];
}elseif($Directorate === "شركة النهرين العامة لطباعة وانتاج المستلزمات التربوية"){
    $pgwid = [309];
}elseif($Directorate === "المديرية العامة للتقويم والامتحانات"){
    $pgwid = [310];
}elseif($Directorate === "المديرية العامة للتخطيط التربوي"){
    $pgwid = [311];
}elseif($Directorate === "المديرية العامة للتعليم المهني"){
    $pgwid = [312];
}elseif($Directorate === "المديرية العامة لتربية كربلاء"){
    $pgwid = [313];
}elseif($Directorate === "المديرية العامة لتربية البصرة"){
    $pgwid = [314];
}elseif($Directorate === "المديرية العامة لتربية بابل"){
    $pgwid = [315];
}elseif($Directorate === "المديرية العامة لتربية النجف"){
    $pgwid = [316];
}elseif($Directorate === "المديرية العامة للتعليم العام والاهلي والاجنبي"){
    $pgwid = [317];
}elseif($Directorate === "المديرية التلفزيون التربوي"){
    $pgwid = [318];
}elseif($Directorate === "المديرية العامة لاعداد المعلمين والتدريب والتطوير التربوي"){
    $pgwid = [319];
}elseif($Directorate === "كلية بغداد"){
    $pgwid = [320];
}elseif($Directorate === "المديرية العامة للشؤون المالية"){
    $pgwid = [321];
}elseif($Directorate === "المديرية العامة للمناهج"){
    $pgwid = [322];
}elseif($Directorate === ){
    $pgwid = [];
}elseif($Directorate === ){
    $pgwid = [];
}elseif($Directorate === ){
    $pgwid = [];
}elseif($Directorate === ){
    $pgwid = [];
}elseif($Directorate === ){
    $pgwid = [];
}

return collect($pgwid);