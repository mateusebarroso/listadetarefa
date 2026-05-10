class CrudController{

    constructor(){
        this._inputEl = document.querySelector("#inputEl");
        this._btnEl = document.querySelector(".buttonEl");
        this._content = document.querySelector(".content");
        this._iconMenu = document.querySelector(".icon-menu");
        this._navContent =  document.querySelector(".nav-content");
        this.create();
        this.enter();
        this.initialize();
     
    }


    initialize(){
        this._iconMenu.addEventListener("click", e=>{
       
         this._navContent.classList.toggle('active')
            console.log(this._navContent)
            return this;
         /* if(navContent) {
           navContent.style.justifyContent = 'flex-end';
           navContent.style.left = '10%'
           navContent.style.trasition = '400ms';
        
          } else{
             console.log(navContent)
          }*/


         // navContent.classList.toggle('show')
          
        })
    }

    create(){
        this._btnEl.addEventListener('click', e=>{
          
            
       


                    let liEl = document.createElement('li');

                    console.log(liEl.textContent.length)
                if(this._inputEl.value == ''){
                    alert('Por favor preencher esse campo!...')
                }else{
                        liEl.textContent = this._inputEl.value;

                        this._content.appendChild(liEl);
                    this._inputEl.value = ""

                }




           
        });

       
    }

    enter(){
         this._inputEl.addEventListener('keyup', e=>{
            switch(e.key){
                case 'Enter':
                     

         
                    let liEl = document.createElement('li');
                if(this._inputEl == ''){
                    alert('Por favor preencher esse campo!...')
                }else{
                        liEl.textContent = this._inputEl.value;

                        this._content.appendChild(liEl);
                    this._inputEl.value = ""

                }

                    break;
            }
        })
    }



}