
        window.addEventListener("DOMContentLoaded",()=>{
        const loading=document.getElementById('loading')
        const userlist=document.getElementById('userslist')
        const usertoggle=document.querySelectorAll('#user-toggle button')
        const usertypeinfo=document.querySelector('.table-header>h2')
        const searchInput=document.getElementById('searchByuserInp')
        const emptyWrapper=document.querySelector('.empty-wrapper')
        const firstnameInp=document.getElementById('firstname')
        const lastnameInp=document.getElementById('lastname')
        const AchievementsInp=document.getElementById('achievements')
        const ageInp=document.getElementById('age')
        const create=document.getElementById('create')
        const modal=document.getElementById('modal')
        const Closemodal=document.getElementById('close-modal')
        const save=document.getElementById('userForm')
        const cancel=document.getElementById('cancel')
        const facultyInp=document.getElementById('faculty')
        const sortIcn=document.querySelectorAll(".sort-icons")

        let editingUserId= null;



        const Api='http://localhost:3000'
        let getAchievers='Achievers'
        let dataStorage=[]
        ///get data api
        async function getData(api) {
            try {
                loading.style.display='flex'
                const response= await fetch(api)
                const js= await response.json()
                dataStorage=js;
        Showdata(dataStorage);
            } catch (err) {
                console.log(err.message)
            }finally{
                loading.style.display='none'
            }
        
        };
        getData(`${Api}/${getAchievers}`);

        ///post data
        async function Postdata(api,user) {
            try {
                loading.style.display='flex'
                const re = await fetch(api,{
                    method:"post",
                    headers:{
                    "content-type":"application/json"
                    },
                    body:JSON.stringify(user)
                })
                if(!re.ok){
                    throw new Error("We couldnt add Information");
                    
                }
                alert("malumot qoshildi")
                getData(`${Api}/${getAchievers}`)
            } catch (err) {
                console.log(err.message)
                
            }finally{
                loading.style.display='none'

            }
            
        }

        ////delete dataa
      async function deletedata(api, id) {
    try {
        loading.style.display='flex'
        const res = await fetch(`${api}/${id}`, { method: "DELETE" });
        if(!res.ok) throw new Error("Could not delete user");
        await getData(`${Api}/${getAchievers}`); 
        alert('User deleted successfully');
    } catch (error) {
        console.log(error.message);            
    } finally {
        loading.style.display='none'
    }
}



        ////update data
        async function Update(api,user) {
            try {
                loading.style.display='flex'
                const re= await fetch(api,{
                    method:"PUT",
                    headers:{
                        'Content-Type':"application/json"
                    },
                    body:JSON.stringify(user)
                })  
                console.log('failing:',re)
                if(!re.ok) throw new Error("DIDNT UPDATE");
                
                await getData(`${Api}/${getAchievers}`);
            } catch (error) {
                console.log(error.message)
            } finally{
                loading.style.display='none'
                alert('Updated Sucessfully')
            }
        

            
        }


        ////show data
        function Showdata(data) {

            if(getAchievers==="Achievers"){
                usertypeinfo.textContent="Achievers"
            }else if(getAchievers==='Losers'){
                usertypeinfo.textContent="Losers"
            }
        userlist.innerHTML=''
        if(!data.length){
            emptyWrapper.style.display='flex'
            return;
        }else{
            emptyWrapper.style.display='none'
        }

        data.forEach((user,i)=>{
        const tr=document.createElement('tr')
        const {firstname,lastname,Achievements,age,faculty}=user;
        tr.innerHTML=`    <td>${i+1}</td>
                <td>${firstname}</td>
                <td>${lastname}</td>
                <td class="high">${Achievements}</td>
                <td>${age}</td>
            
                <td>${faculty}</td>
                <td class="actions">
                    <button class="btn-edit">Edit</button>
                    <button class="btn-delete">Delete</button>
                </td>`
                userlist.append(tr)
                const editBtn=tr.querySelector('.btn-edit')
                editBtn.addEventListener('click',()=>{
                                editingUserId=user.id
                                firstnameInp.value=user.firstname
                                lastnameInp.value=user.lastname
                                AchievementsInp.value=user.Achievements
                                ageInp.value=user.age
                                facultyInp.value=user.faculty
                    OpenModal(user)
                })
                const deltebtn=tr.querySelector('.btn-delete')
                deltebtn.addEventListener('click',()=>{
                    deletedata(`${Api}/${getAchievers}`,user.id );   
                })

        })
            
        }

        usertoggle.forEach((btn)=>{
            btn.addEventListener('click',()=>{
        usertoggle.forEach(button=>button.classList.remove('active'))
        btn.classList.add('active')

        getAchievers=btn.textContent
        getData(`${Api}/${getAchievers}`);
        })
        })
            searchInput.addEventListener('input',(e)=>{
                const filter=e.target.value.toLowerCase();

                const filtered=dataStorage.filter(data=>data.firstname.toLowerCase().includes(filter)||data.lastname.toLowerCase().includes(filter)||data.Achievements.toLowerCase().includes(filter)||data.faculty.toLowerCase().includes(filter))
                Showdata(filtered)
        })
        save.addEventListener("submit",(e)=>{
        e.preventDefault()

        const firstname=firstnameInp.value
        const lastname=lastnameInp.value
        const Achievements=AchievementsInp.value
        const age=ageInp.value
        const faculty=facultyInp.value
        const newUser={
        id: editingUserId || Date.now(),
            firstname,
            lastname,
            Achievements,
            age,
            faculty} 

        
        if(editingUserId===null){
            Postdata(`${Api}/${getAchievers}`,newUser);
        }
        else{
            Update(`${Api}/${getAchievers}/${editingUserId}`,newUser);    
        }
        editingUserId=null;
            CloseModal()
        })  
        


        function OpenModal(e) {
            modal.style.display='flex'
        }
        function CloseModal(e) {
            modal.style.display='none'
        }
        create.addEventListener('click',(e)=>{
            e.preventDefault()
            OpenModal()
        })
        Closemodal.addEventListener('click',CloseModal)


        sortIcn.forEach(btn => {
        let checkingSorted = false;
            btn.addEventListener('click', () => {
                const sortField = btn.dataset.sort;

                const sortedData = (sortField === 'age')
                    ? dataStorage.toSorted((a,b) => checkingSorted ? a[sortField] - b[sortField] : b[sortField] - a[sortField])
                    : dataStorage.toSorted((a,b) => checkingSorted ? a[sortField].localeCompare(b[sortField]) : b[sortField].localeCompare(a[sortField]));

                Showdata(sortedData);
                checkingSorted = !checkingSorted; 
            })
        })

        });
