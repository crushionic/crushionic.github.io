document.addEventListener("DOMContentLoaded", (event)=>{
    
    
    //time change code
    // const mockTime = new Date('2027-01-18T12:00:00Z').getTime();
    // const OriginalDate = Date;

    // window.Date = class extends OriginalDate {
    // constructor(...args) {
    //     super(...(args.length === 0 ? [mockTime] : args));
    // }
    // static now() {
    //     return mockTime;
    // }
    // };


    const watch_so_far = document.getElementById('watch_so_far');
    const until_the = document.querySelector('.until_the');
    const year_of_the_fire_goat = document.querySelector('.year_of_the_fire_goat');
    const countdown = document.querySelector('.countdown');
    const happyNewYear = document.querySelector('.happy_new_year');

    // COUNTDOWN------------------
        function addZero(x){
            return String(x).padStart(2, '0');
        } 

        var countdownDate = new Date("Feb 6, 2027 10:56:00")

        var update = setInterval(function(){

            var now = new Date().getTime();
            var distance = countdownDate - now;

            var days = Math.floor(distance / (1000 * 60 * 60 * 24));
            var hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
            var minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
            var seconds = Math.floor((distance % (1000 * 60)) / 1000);

            if (distance <= 0){
                document.querySelector('.countdown_event_wrapper').style.visibility = 'hidden';
                until_the.style.visibility = 'hidden';
                year_of_the_fire_goat.style.visibility = 'hidden';
                happyNewYear.style.visibility = 'visible';

                watch_so_far.innerHTML = "Watch Back";

            }
            else{
            countdown.innerHTML = addZero(days) + ":" + addZero(hours) +":"+ addZero(minutes)+":"+addZero(seconds);
            }

        })

    //home page dates
        var dayToday = new Date().getDate();
        var monthToday = new Date().getMonth()+1;

        const yesterday = new Date();
        yesterday.setDate(yesterday.getDate() - 1);
        var dayYesterday = yesterday.getDate();
        
        // const twodaysago = new Date();
        // twodaysago.setDate(twodaysago.getDate() - 2);
        // var dayTwoDaysAgo = twodaysago.getDate();

        const tomorrow = new Date();
        tomorrow.setDate(tomorrow.getDate() + 1);
        var dayOneDayLater = tomorrow.getDate();
        
        // const overmorrow = new Date();
        // overmorrow.setDate(overmorrow.getDate() + 2);
        // var dayTwoDaysLater = overmorrow.getDate();

        const lastMonth = new Date();
        lastMonth.setMonth(lastMonth.getMonth()-1)
        var monthBefore = lastMonth.getMonth() + 1;

        const nextMonth = new Date();
        nextMonth.setDate(1);
        nextMonth.setMonth(nextMonth.getMonth()+1);
        var monthAfter = nextMonth.getMonth()+1;
        


        // console.log(dayToday);
        // console.log(yesterday);
        // console.log(dayYesterday);
        console.log(lastMonth);
        console.log(monthBefore);
        console.log(`the month after is ${monthAfter}`);
        console.log(`the month right now is ${nextMonth}`);

        //if today's day is less than yesterday, month is monthBefore
        // if today's day is greater than tomorrow, month is month after

        const displayDate1DayAgo = document.getElementById('1dayago_date');
        const displayDateToday = document.getElementById('today_date');
        const displayDate1DayLater = document.getElementById('1daylater_date')

        if (dayToday < dayYesterday){
            displayDate1DayAgo.innerHTML = monthBefore + "/" + dayYesterday;
            displayDateToday.innerHTML = monthToday + "/" + dayToday;
            displayDate1DayLater.innerHTML = monthToday + "/" + dayOneDayLater;
        }
        else if (dayToday > dayOneDayLater){
            displayDate1DayAgo.innerHTML = monthToday + "/" + dayYesterday;
            displayDateToday.innerHTML = monthToday + "/" + dayToday;
            displayDate1DayLater.innerHTML = monthAfter + "/" + dayOneDayLater;

        }
        else{
            displayDate1DayAgo.innerHTML = monthToday + "/" + dayYesterday;
            displayDateToday.innerHTML = monthToday + "/" +dayToday;
            displayDate1DayLater.innerHTML = monthToday + "/" +(dayOneDayLater);
        }


    
        // const displayDate2DaysAgo = document.getElementById('2daysago_date').innerHTML = monthToday + "/" + (dayTwoDaysAgo);
        
        // const displayDate1DayAgo = document.getElementById('1dayago_date').innerHTML = monthToday + "/" + dayYesterday;
        // const displayDateToday = document.getElementById('today_date').innerHTML = monthToday + "/" +dayToday;
        // const displayDate1DayLater = document.getElementById('1daylater_date').innerHTML = monthToday + "/" +(dayOneDayLater);
        
        // const displayDate2DaysLater = document.getElementById('2dayslater_date').innerHTML = monthToday + "/" +(dayTwoDaysLater);

    //BACKGROUND ANIMATION
        const frames = [
            'animation/frame_01.png',
            'animation/frame_02.png',
            'animation/frame_03.png',
            'animation/frame_04.png',
            'animation/frame_05.png',
            'animation/frame_06.png',
            'animation/frame_07.png',
            'animation/frame_08.png',
            'animation/frame_09.png',
            'animation/frame_10.png',
            'animation/frame_11.png',
            'animation/frame_12.png',
            'animation/frame_13.png',
            'animation/frame_14.png',
            'animation/frame_15.png',
            'animation/frame_16.png',
            'animation/frame_17.png',
            'animation/frame_18.png',
            'animation/frame_19.png',
            'animation/frame_20.png',
            'animation/frame_21.png',
            'animation/frame_22.png',
            'animation/frame_23.png',
            'animation/frame_24.png',
            'animation/frame_25.png',
            'animation/frame_26.png',
            'animation/frame_27.png',
            'animation/frame_28.png',
            'animation/frame_29.png',
            'animation/frame_30.png',
            'animation/frame_31.png',
            'animation/frame_32.png',
            'animation/frame_33.png',
            'animation/frame_34.png',
            'animation/frame_35.png',
            'animation/frame_36.png',
            'animation/frame_37.png',
            'animation/frame_38.png',
            'animation/frame_39.png',
            'animation/frame_40.png',
            'animation/frame_41.png',
            'animation/frame_42.png',
            'animation/frame_43.png',
            'animation/frame_44.png',
            'animation/frame_45.png',
            'animation/frame_46.png'
        ]

        var now = new Date().getTime();
        var distance = countdownDate - now;
        var days = Math.floor(distance / (1000 * 60 * 60 * 24));

        //REAL CODE
        var lastFrameIndex = -(days) + 38;
        console.log(days);

        //FOR TEST ONLY
        // var lastFrameIndex = 30;
        console.log(`last frame index is ${lastFrameIndex}`);

        // frames.forEach(src => {new Image().src = src;});
        const currentFrame = document.getElementById('current_frame');
        // let i = 0;

        // setInterval(() => {
        //     i = (i+1) % frames.length;
        //     currentFrame.src = frames[i];

        // }, 1000/6);

        // frameindex stuff
        if (lastFrameIndex < 0){
            currentFrame.src = frames[0];
        }
        else if(lastFrameIndex > 45){
            var lastFrameIndex = 45;
            console.log(lastFrameIndex);
            currentFrame.src = frames[lastFrameIndex];
        }
        else{
            currentFrame.src = frames[lastFrameIndex];
        }

        console.log(lastFrameIndex);
        
        
        let animationPlaying = false;

        function playAnimation() {
            if (animationPlaying) return;
            animationPlaying = true;

            const animationSpeed = 1000/6;
            const start = performance.now();
            let lastFrame = -1;

            function step(now) {
                const i = Math.floor((now-start)/animationSpeed);
                if (i >= lastFrameIndex){
                    animationPlaying = false;
                    return;
                }
                if (i !== lastFrame){
                    currentFrame.src = frames[i];
                    lastFrame = i;
                }
                requestAnimationFrame(step);

            }
            requestAnimationFrame(step);

        }

        
        watch_so_far.addEventListener('click', event=>{
            console.log('anim start');
            playAnimation();
        })

    });