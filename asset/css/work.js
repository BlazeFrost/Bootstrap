document.getElementById('showToastBtn').addEventListener('click',function(){
    var toastEl = document.getElementById('toast');
    var toast = new bootstrap.Toast(toastEl);

    var toast = new bootstrap.Toast(document.getElementById('toast'));
    var sound = new Audio('./asset/bootstrap-extra/yamete-kudasai-sound-effect-made-with-Voicemod.mp3');
    sound.play();

    /*const sound = document.getElementById('toast-sound')
    sound.currentTime=0;
    sound.play().catch(()=>{});*/

    toast.show();
})