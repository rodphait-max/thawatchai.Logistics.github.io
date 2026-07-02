document.getElementById("btn").addEventListener("click", async ()=>{
 const dest=document.getElementById("destination").value.trim();
 if(!dest){alert("กรุณากรอกปลายทาง");return;}
 try{
   const res=await fetch(`${API_URL}?destination=${encodeURIComponent(dest)}`);
   const data=await res.json();
   document.getElementById('result').style.display='block';
   document.getElementById('distance').textContent=data.distance+' กม.';
   document.getElementById('duration').textContent=data.durationText;
   document.getElementById('price').textContent=data.price+' บาท';
 }catch(e){alert('เกิดข้อผิดพลาด '+e.message)}
});