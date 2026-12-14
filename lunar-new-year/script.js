document.addEventListener("DOMContentLoaded", (event)=>{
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
        });
})

    // back_buttons.addEventListener('click', event =>{
    //     console.log('back')
    //     event_menu.classList.remove('active');
    //     specific_event_windows.forEach(win => win.classList.remove('active'));
    //     isEventMenuOpenBB();
    // })

    //FLOWER MARKET FAIR EVENT 1-------------------------------

    const flower_event_button = document.getElementById('flower_title_button');
    const flower_window = document.getElementById('flower_window');
    const flower_event_title = document.getElementById('flower_title');
    const flower_event_icon_top = document.getElementById('flower_event_icon_top');
    const flower_map_icon_bottom = document.getElementById('flower_map_icon_bottom');
    const flower_map_icon_text = document.getElementById('basketball_map_icon_text');

    

    // function basketballActive(){
    //     basketball_map_icon.style.fill = '#F3BC56';
    //     basketball_map_icon.style.stroke = ' #C31515';
    //     basketball_map_icon.style.strokeWidth = '2px';
    //     basketball_map_icon_text.style.fill='#C31515';
    // }
    
    // function isEventMenuOpenBB(){
    //     if (event_menu.classList.contains('active')){
    //         eventMenuOpen=false;
    //         basketballActive();
    //     }
    //     else{
    //         eventMenuOpen=true;
    //         basketball_map_icon.style.fill = '#C31515';
    //         basketball_map_icon.style.strokeWidth = '0px';
    //         basketball_map_icon_text.style.fill='#fdf5e3';
    //     }
    // }



    // //click label
    // basketball_event_button.addEventListener('click', event =>{
    //     console.log('clicked bball');
    //     basketball_event_title.classList.toggle('active');
    //     basketball_window.classList.toggle('active');
    //     event_menu.classList.toggle('active');
    //     basketballActive();
    //     isEventMenuOpenBB();
    // })
    // // hover on label
    // basketball_event_button.addEventListener('mouseenter', event=>{
    //     console.log('bball hover');
    //     basketball_event_icon.classList.toggle('active');
    //     basketball_event_title.style.color = '#C31515';
    //     basketballActive();

    // })
    // basketball_event_button.addEventListener('mouseleave', event=>{
    //     console.log('bball hover');
    //     basketball_event_icon.classList.toggle('active');
    //     basketball_event_title.style.color = '#5A0808';
    //     basketball_map_icon.style.fill = '#C31515';
    //     basketball_map_icon_text.style.fill='#fdf5e3';
    //     isEventMenuOpenBB();
        
    // })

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

