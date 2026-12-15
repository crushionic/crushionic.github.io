

document.addEventListener("DOMContentLoaded", (event)=>{
    
    // const mockTime = new Date('2027-01-15T12:00:00Z').getTime();
    // const OriginalDate = Date;

    // window.Date = class extends OriginalDate {
    // constructor(...args) {
    //     super(...(args.length === 0 ? [mockTime] : args));
    // }
    // static now() {
    //     return mockTime;
    // }
    // };



    //back button from events
    // const back_to_landing_button = document.querySelector('.bottom_menu_back_button');

    // back_to_landing_button.addEventListener('click', event=>{

    // })
    
    // COUNTDOWN------------------
    function addZero(x){
        return String(x).padStart(2, '0');
    } 
    var countdownDate = new Date("Feb 6, 2027 10:56:00")


    const countdown = document.querySelector('.countdown');
    var update = setInterval(function(){

        var now = new Date().getTime();
        var distance = countdownDate - now;

        var days = Math.floor(distance / (1000 * 60 * 60 * 24));
        var hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        var minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
        var seconds = Math.floor((distance % (1000 * 60)) / 1000);

            if (distance <= 0){
                document.querySelector('.countdown_event_wrapper').style.visibility = 'hidden';
                document.getElementById('map_happy_new_year').style.visibility = 'visible';

            }
            else{
            countdown.innerHTML = addZero(days) + ":" + addZero(hours) +":"+ addZero(minutes)+":"+addZero(seconds);
            }
    })

//BACKGROUND ANIMATION
    // const frames = [
    //     'animation/frame_01.png',
    //     'animation/frame_02.png',
    //     'animation/frame_03.png',
    //     'animation/frame_04.png',
    //     'animation/frame_05.png',
    //     'animation/frame_06.png',
    //     'animation/frame_07.png',
    //     'animation/frame_08.png',
    //     'animation/frame_09.png',
    //     'animation/frame_10.png',
    //     'animation/frame_11.png',
    //     'animation/frame_12.png',
    //     'animation/frame_13.png',
    //     'animation/frame_14.png',
    //     'animation/frame_15.png',
    //     'animation/frame_16.png',
    //     'animation/frame_17.png',
    //     'animation/frame_18.png',
    //     'animation/frame_19.png',
    //     'animation/frame_20.png',
    //     'animation/frame_21.png',
    //     'animation/frame_22.png',
    //     'animation/frame_23.png',
    //     'animation/frame_24.png',
    //     'animation/frame_25.png',
    //     'animation/frame_26.png',
    //     'animation/frame_27.png',
    //     'animation/frame_28.png',
    //     'animation/frame_29.png',
    //     'animation/frame_30.png',
    //     'animation/frame_31.png',
    //     'animation/frame_32.png',
    //     'animation/frame_33.png',
    //     'animation/frame_34.png',
    //     'animation/frame_35.png',
    //     'animation/frame_36.png',
    //     'animation/frame_37.png',
    //     'animation/frame_38.png',
    //     'animation/frame_39.png',
    //     'animation/frame_40.png',
    //     'animation/frame_41.png',
    //     'animation/frame_42.png',
    //     'animation/frame_43.png',
    //     'animation/frame_44.png',
    //     'animation/frame_45.png',
    //     'animation/frame_46.png'
    // ]

    // var now = new Date().getTime();
    // var distance = countdownDate - now;
    // var days = Math.floor(distance / (1000 * 60 * 60 * 24));

    // var frameIndex = -days + 38;
    // console.log(frameIndex);

    // // frames.forEach(src => {new Image().src = src;});
    // // const currentFrame = document.getElementById('current_frame');
    // // let i = 0;

    // // setInterval(() => {
    // //     i = (i+1) % frames.length;
    // //     currentFrame.src = frames[i];

    // // }, 1000/6);
    
    // let animationPlaying = false;

    // function playAnimation() {
    //     if (animationPlaying = true){
    //         return;
    //     }
    //     animationPlaying = true;

    //     const animationSpeed = 1000/6;
    //     const start = performance.now();
    //     let lastFrame = -1;

    //     function step(now) {
    //         const i = Math.floor((now-start)/animationSpeed);
    //         if (i >= frames.length){
    //             animationPlaying = false;
    //             return;
    //         }
    //         if (i !== last){
    //             currentFrame.src = frames[i];
    //             last = i;
    //         }
    //         requestAnimationFrame(step);

    //     }
    //     requestAnimationFrame(step);

    // }

    // const watch_so_far = document.getElementById('watch_so_far');
    // watch_so_far.addEventListener('click', event=>{
    //     console.log('anim start');
    //     playAnimation();
    // })
    

// MAP------------------------------
    const map = document.querySelector('.map');
    const event_menu = document.querySelector('.event_menu');
    const back_buttons = document.querySelectorAll('.back_button');

    let eventMenuOpen=true;

    const specific_event_windows = document.querySelectorAll('.specific_event_window');
    //back button

    back_buttons.forEach(btn=>{
        btn.addEventListener('click', event =>{
            console.log('back');
            event_menu.classList.remove('active');
            specific_event_windows.forEach(win => win.classList.remove('active'));
            isEventMenuOpenBB();
            isEventMenuOpenFlower();
        });
})

    // back_buttons.addEventListener('click', event =>{
    //     console.log('back')
    //     event_menu.classList.remove('active');
    //     specific_event_windows.forEach(win => win.classList.remove('active'));
    //     isEventMenuOpenBB();
    // })

    //FLOWER MARKET FAIR EVENT 1-------------------------------

    // const flower_event_button = document.getElementById('flower_title_button');
    const flower_event = document.getElementById('flower_event');
    const flower_event_title = document.getElementById('flower_title');
    const flower_map_icon_top = document.getElementById('flower_map_icon_top');
    const flower_map_icon_bottom = document.getElementById('flower_map_icon_bottom');
    const flower_map_icon_text_top = document.getElementById('flower_map_icon_top_text');
    const flower_map_icon_text_bottom = document.getElementById('flower_map_icon_text_bottom')
    const flower_event_icon = document.getElementById('flower_event_icon');
    const flower_market_window = document.getElementById('flower_market_window');
    const flower_map_line = document.getElementById('flower_map_line');
    

    function flowerActive(){
        //map icons
        flower_map_icon_top.style.fill = '#F3BC56';
        flower_map_icon_top.style.stroke = ' #C31515';
        flower_map_icon_top.style.strokeWidth = '2px';
        flower_map_icon_text_top.style.fill='#C31515';

        flower_map_icon_bottom.style.fill = '#F3BC56';
        flower_map_icon_bottom.style.stroke = ' #C31515';
        flower_map_icon_bottom.style.strokeWidth = '2px';
        flower_map_icon_text_bottom.style.fill='#C31515';

        flower_map_line.style.stroke= '#F3BC56';
        //text
        // flower_event_title.style.color = '#C31515';
        // flower_event_icon.classList.toggle('active');

        
    }
    
    function isEventMenuOpenFlower(){
        if (event_menu.classList.contains('active')){
            eventMenuOpen=false;
            flowerActive();
        }
        else{
            eventMenuOpen=true;
            flower_map_icon_top.style.fill = '#C31515';
            flower_map_icon_top.style.strokeWidth = '0px';
            flower_map_icon_text_top.style.fill='#fdf5e3';
            
            flower_map_icon_bottom.style.fill = '#C31515';
            flower_map_icon_bottom.style.strokeWidth = '0px';
            flower_map_icon_text_bottom.style.fill='#fdf5e3';

            flower_map_line.style.stroke= '#C31515';
        }
    }



    //click label
    flower_event.addEventListener('click', event =>{
        console.log('clicked flower');
        flower_market_window.classList.toggle('active');
        event_menu.classList.toggle('active');
        eventMenuOpen = false;
        flowerActive();
        isEventMenuOpenFlower();
    })
    // hover on label
    flower_event.addEventListener('mouseenter', event=>{
        console.log('flower hover');
        flower_event_title.style.color = '#C31515';
        flower_event_icon.classList.toggle('active');
        flowerActive();
        // isEventMenuOpenFlower();

    })
    flower_event.addEventListener('mouseleave', event=>{
        flower_event_icon.classList.remove('active');
        flower_event_title.style.color = '#5A0808';
        isEventMenuOpenFlower();
        
    })

    // //click on map
    // basketball_map_icon.addEventListener('click', event =>{
    //     console.log('clicked bball');
    //     basketball_event_title.classList.toggle('active');
    //     basketball_window.classList.toggle('active');
    //     event_menu.classList.toggle('active');
    //     basketballActive();
    //     isEventMenuOpenBB();
    // })

    // //hover on map
    // basketball_map_icon.addEventListener('mouseenter', event=>{
    //     console.log('bball hover');
    //     basketball_event_icon.classList.toggle('active');
    //     basketball_event_title.style.color = '#C31515';
    //     basketballActive();

    // })
    // basketball_map_icon.addEventListener('mouseleave', event=>{
    //     console.log('bball hover');
    //     basketball_event_icon.classList.toggle('active');
    //     basketball_event_title.style.color = '#5A0808';
    //     basketball_map_icon.style.fill = '#C31515';
    //     basketball_map_icon_text.style.fill='#fdf5e3';
    //     isEventMenuOpenBB();
        
    // })













    // BASKETBALL EVENT 4 ----------------------------------------------------------------
    const basketball_event_button = document.getElementById('basketball_event');
    const basketball_window = document.getElementById('basketball_jamboree');
    const basketball_event_title = document.getElementById('basketball_event_title');
    const basketball_event_icon = document.getElementById('basketball_event_icon');
    const basketball_map_icon = document.getElementById('basketball_map_icon')
    const basketball_map_icon_text = document.getElementById('basketball_map_icon_text');

    

    function basketballActive(){
        basketball_map_icon.style.fill = '#F3BC56';
        basketball_map_icon.style.stroke = ' #C31515';
        basketball_map_icon.style.strokeWidth = '2px';
        basketball_map_icon_text.style.fill='#C31515';
    }
    
    function isEventMenuOpenBB(){
        if (event_menu.classList.contains('active')){
            eventMenuOpen=false;
            basketballActive();
        }
        else{
            eventMenuOpen=true;
            basketball_map_icon.style.fill = '#C31515';
            basketball_map_icon.style.strokeWidth = '0px';
            basketball_map_icon_text.style.fill='#fdf5e3';
        }
    }



    //click label
    basketball_event_button.addEventListener('click', event =>{
        console.log('clicked bball');
        basketball_event_title.classList.toggle('active');
        basketball_window.classList.toggle('active');
        event_menu.classList.toggle('active');
        basketballActive();
        isEventMenuOpenBB();
    })
    // hover on label
    basketball_event_button.addEventListener('mouseenter', event=>{
        console.log('bball hover');
        basketball_event_icon.classList.toggle('active');
        basketball_event_title.style.color = '#C31515';
        basketballActive();

    })
    basketball_event_button.addEventListener('mouseleave', event=>{
        console.log('bball hover');
        basketball_event_icon.classList.toggle('active');
        basketball_event_title.style.color = '#5A0808';
        basketball_map_icon.style.fill = '#C31515';
        basketball_map_icon_text.style.fill='#fdf5e3';
        isEventMenuOpenBB();
        
    })

    //click on map
    basketball_map_icon.addEventListener('click', event =>{
        console.log('clicked bball');
        basketball_event_title.classList.toggle('active');
        basketball_window.classList.toggle('active');
        event_menu.classList.toggle('active');
        basketballActive();
        isEventMenuOpenBB();
    })

    //hover on map
    basketball_map_icon.addEventListener('mouseenter', event=>{
        console.log('bball hover');
        basketball_event_icon.classList.toggle('active');
        basketball_event_title.style.color = '#C31515';
        basketballActive();

    })
    basketball_map_icon.addEventListener('mouseleave', event=>{
        console.log('bball hover');
        basketball_event_icon.classList.toggle('active');
        basketball_event_title.style.color = '#5A0808';
        basketball_map_icon.style.fill = '#C31515';
        basketball_map_icon_text.style.fill='#fdf5e3';
        isEventMenuOpenBB();
        
    })


    


    
    
    
    // const basketball_jamboree_button = document.querySelector('.basketball_jamboree_icon');
    // const basketball_jamboree_window = document.getElementById('basketball_jamboree');
    // const event_menu = document.querySelector('.event_menu');
    // const basketball_event = document.querySelector('basketball_event')
    // const map = document.querySelector('.map');
    // const basketball_jamboree_event_icon = map.querySelector('.basketball_jamboree_icon');

    // //click for icon
    // basketball_jamboree_button.addEventListener('click', (event) =>{
    //     console.log("4 lcikced");
    //     basketball_jamboree_button.classList.toggle('active');
    //     basketball_jamboree_window.classList.toggle('active');
    //     event_menu.classList.toggle('active');
    // })
    // //click for label
    // basketball_event.addEventListener('click', (event) =>{
    //     console.log("label lcikced");
    //     basketball_jamboree_button.classList.toggle('active');
    //     basketball_jamboree_window.classList.toggle('active');
    //     event_menu.classList.toggle('active');
    // })

    // basketball_event.addEventListener('mouseenter', (event)=>{
    //     console.log("hover");
    //     test_bball_jamboree.style.color = '#C31515';
    //     basketball_jamboree_button.classList.toggle('active');

    // })
    // basketball_event.addEventListener('mouseleave', (event)=>{
    //     console.log("hover");
    //     test_bball_jamboree.style.color = '#5A0808';
    //     basketball_jamboree_button.classList.toggle('active');
    // })


})

