// 锁屏时间
function updateTime(){
  document.getElementById("lock-time").innerText = new Date().toLocaleTimeString();
}
setInterval(updateTime,1000);
updateTime();

function unlock(){
  document.getElementById("lockscreen").style.display="none";
  document.getElementById("desktop").style.display="flex";
}

// 打开 App
function openApp(url){
  window.location.href = url;
}