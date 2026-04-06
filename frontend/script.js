const API="http://localhost:3000/api/notes";

let editId=null;

async function loadNotes(){
    const res=await fetch(API);
    const data=await res.json();

    const div=document.getElementById("notes");
    div.innerHTML="";

    data.forEach(n=>{
        div.innerHTML+=`
        <div class="note">
            <h3>${n.judul}</h3>
            <p>${n.isi}</p>
            <small>${n.tanggal_dibuat}</small>
            <div class="actions">
                <button onclick="edit(${n.id})">Edit</button>
                <button onclick="hapus(${n.id})">Hapus</button>
            </div>
        </div>`;
    });
}

async function saveNote(){

    const judul=document.getElementById("judul").value;
    const isi=document.getElementById("isi").value;

    if(editId){
        await fetch(API+"/"+editId,{
            method:"PUT",
            headers:{'Content-Type':'application/json'},
            body:JSON.stringify({judul,isi})
        });
        editId=null;
    }else{
        await fetch(API,{
            method:"POST",
            headers:{'Content-Type':'application/json'},
            body:JSON.stringify({judul,isi})
        });
    }

    document.getElementById("judul").value="";
    document.getElementById("isi").value="";
    loadNotes();
}

async function hapus(id){
    await fetch(API+"/"+id,{method:"DELETE"});
    loadNotes();
}

async function edit(id){
    const res=await fetch(API+"/"+id);
    const data=await res.json();

    document.getElementById("judul").value=data.judul;
    document.getElementById("isi").value=data.isi;
    editId=id;
}

loadNotes();