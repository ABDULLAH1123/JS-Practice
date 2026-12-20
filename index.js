let profileCard = document.getElementById('profile-card');
let statusBtn = document.getElementById('status-btn')





let names = ['Saleh', 'Ali'];
let jobs = ['Markting', 'HR'];


function copyProfile(){
  for(let item in names, jobs){
    let copy = profileCard.cloneNode(true);
    let name = copy.querySelector('#name');
    let job = copy.querySelector('#job');
    name.textContent = names[item]
    job.textContent = jobs[item]
    document.body.appendChild(copy);
  }
}

copyProfile();


document.addEventListener('click', (event) => {
    let button = event.target.closest('button');
    let icon = button.querySelector('i');
    let newIcon = document.createElement('i');
    
    if(icon.classList.contains('fa-toggle-on')){
      newIcon.className = 'fa-solid fa-toggle-off';
      newIcon.style.color = '#bfafaf'
    }else{
      newIcon.className = 'fa-solid fa-toggle-on';
    }
    
    icon.replaceWith(newIcon);
})