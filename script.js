    let present = new Date();
    let months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'June', 'July', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
    let Days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday']
    let now = document.querySelector('#timings')
    let day = document.querySelector('.DayDate')
    let butn = document.querySelector('#btn')
    let is24hours = false;

    day.innerHTML = `${months[present.getMonth()]}, ${Days[present.getDay()]} ${present.getDate()}`

    function time() {
        let nowdate = new Date();
        let hours = nowdate.getHours();
        let minutes = nowdate.getMinutes();
        let seconds = nowdate.getSeconds();
        let session = "AM";
        if(!is24hours)
        {
            if(hours >= 12)
                session = "PM";
            if(hours > 12) hours -= 12;
            
            if(hours === 0) hours = 12;
        }
        if(hours<10) hours = `0${hours}`
        if(minutes<10) minutes = `0${minutes}`
        if(seconds<10) seconds = `0${seconds}`

        now.innerHTML = is24hours ? `${hours} : ${minutes} : ${seconds}` : `${hours} : ${minutes} : ${seconds} <span>${session}</span>`
    }
    time();
    setInterval(time, 1000)


    butn.addEventListener('click',()=>{
    is24hours = !is24hours;
    butn.innerHTML = is24hours ? "Switch to 12 hours format" : "Switch to 24 hours format";
    time();

    })